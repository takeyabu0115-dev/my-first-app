# パーツ切り分け（v8方式・成分駆動）
# 使い方: python extract_parts.py <config.json>
# config: {"<stem>": {"leg-far": [x0,y0,x1,y1], ...}, ...}
#   5番目の値 [x0,y0,x1,y1,cut] を付けると切断行を絶対y座標で固定できる（毛で脚が胴体に溶ける種向け。2026-12-17 fenrir パイロットで追加。4値なら従来動作）
# 入力: pixel-gen/<stem>-sprite.png / 出力: pixel-gen/parts/<stem>-body.png, <stem>-<part>.png, <stem>-parts.json
import json, sys, os
import numpy as np
from PIL import Image
from collections import deque

PG = os.path.expanduser('~/workspace/goals/goal-2/hidden_files/pixel-gen/')
PARTS = PG + 'parts/'
os.makedirs(PARTS, exist_ok=True)
ROWCAP = 30

def components(mask):
    H, W = mask.shape
    seen = np.zeros((H, W), bool)
    comps = []
    ys, xs = np.where(mask)
    for sy, sx in zip(ys, xs):
        if seen[sy, sx]: continue
        comp = np.zeros((H, W), bool)
        dq = deque([(sx, sy)]); comp[sy, sx] = True; seen[sy, sx] = True
        while dq:
            x, y = dq.popleft()
            for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if 0 <= nx < W and 0 <= ny < H and not seen[ny, nx] and mask[ny, nx]:
                    seen[ny, nx] = True; comp[ny, nx] = True; dq.append((nx, ny))
        comps.append(comp)
    return comps

def extract(name, part_boxes):
    cutfix = {k: v[4] for k, v in part_boxes.items() if len(v) > 4}
    part_boxes = {k: tuple(v[:4]) for k, v in part_boxes.items()}
    im = Image.open(PG + f'{name}-sprite.png').convert('RGBA')
    arr = np.array(im)
    H, W = arr.shape[:2]
    alpha = arr[:, :, 3] > 0
    claimed = np.zeros((H, W), bool)
    farclaimed = np.zeros((H, W), bool)   # PREBRIGHT時: 奥脚の跡は穴埋めしない（body が奥脚の上に描かれ休止姿勢がずれるため）
    meta = {}
    for pname, (x0, y0, x1, y1) in part_boxes.items():
        sub = alpha[y0:y1, x0:x1] & ~claimed[y0:y1, x0:x1]
        ys, xs = np.where(sub)
        if len(ys) == 0:
            print(f'{name}/{pname}: EMPTY'); continue
        if pname in cutfix:
            # cut固定時: box内のcut行以下で最大の連結成分の最下ピクセルを seed にする（散らばった孤立ピクセルを拾わない）
            m2 = np.zeros((H, W), bool); m2[y0:y1, x0:x1] = sub; m2[:cutfix[pname]] = False
            big = max(components(m2), key=lambda c: int(c.sum()))
            ys, xs = np.where(big[y0:y1, x0:x1])
        # 最も下にあるピクセルから flood fill
        bi = np.argmax(ys * 10000 + (x1 - xs))
        seed = (xs[bi] + x0, ys[bi] + y0)
        region = np.zeros((H, W), bool)
        dq = deque([seed]); region[seed[1], seed[0]] = True
        while dq:
            x, y = dq.popleft()
            for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if x0 <= nx < x1 and y0 <= ny < y1 and not region[ny, nx] and alpha[ny, nx] and not claimed[ny, nx]:
                    region[ny, nx] = True; dq.append((nx, ny))
        rows = np.where(region.any(axis=1))[0]
        bottom = rows.max()
        # 下から上へ: 行幅が上限を超えた行で切る
        cut = bottom
        for yy in range(bottom, rows.min() - 1, -1):
            xsr = np.where(region[yy])[0]
            if len(xsr) > ROWCAP:
                cut = yy + 1
                break
            cut = yy
        if pname in cutfix: cut = cutfix[pname]
        leg = np.zeros((H, W), bool)
        leg[cut:bottom + 1] = region[cut:bottom + 1]
        comps = components(leg)
        if not comps:
            print(f'{name}/{pname}: NO COMPONENT'); continue
        leg = max(comps, key=lambda c: int(c.sum()))
        if pname not in cutfix and cut <= rows.min() + 2:
            # 行幅が上限に達しなかった場合は脚の長さの55%地点で切る（腹まで登るのを防ぐ）
            cut = bottom - int((bottom - rows.min()) * 0.55)
            leg = np.zeros((H, W), bool)
            leg[cut:bottom + 1] = region[cut:bottom + 1]
            comps2 = components(leg)
            if comps2: leg = max(comps2, key=lambda c: int(c.sum()))
        xsr = np.where(region[cut])[0]
        pivot = (int(xsr.mean()), int(cut)) if len(xsr) else (int(seed[0]), int(cut))
        part = np.zeros_like(arr)
        part[leg] = arr[leg]
        ys2, xs2 = np.where(leg)
        crop = (int(xs2.min()), int(ys2.min()), int(xs2.max()) + 1, int(ys2.max()) + 1)
        # ゲーム側は box 原点に drawImage するので、box サイズのキャンバスに crop 位置で貼って保存する
        _cv = Image.new('RGBA', (x1 - x0, y1 - y0), (0, 0, 0, 0))
        _cv.paste(Image.fromarray(part[crop[1]:crop[3], crop[0]:crop[2]]), (crop[0] - x0, crop[1] - y0))
        if os.environ.get('PREBRIGHT') and '-far' in pname:
            # ゲームは back レイヤーを 0.8 倍に暗くして描く。元絵で既に暗い奥脚は 1/0.8 倍に明るくして保存し、休止姿勢を全体画像に一致させる（opt-in、2026-12-17 fenrir）
            _a = np.array(_cv).astype(np.float32); _a[:, :, :3] = np.minimum(255, np.round(_a[:, :, :3] / 0.8)); _cv = Image.fromarray(_a.astype(np.uint8))
        _cv.save(PARTS + f'{name}-{pname}.png')
        claimed |= leg
        if os.environ.get('PREBRIGHT') and '-far' in pname: farclaimed |= leg
        meta[pname] = {'box': [x0, y0, x1, y1], 'pivot': list(pivot), 'crop': list(crop), 'px': int(leg.sum())}
        print(f'{name}/{pname}: {int(leg.sum())} px, cut={cut}, pivot={pivot}')
    # body: claimed を抜き、深さ6までの縦スミアで穴埋め
    body = arr.copy()
    body[claimed] = (0, 0, 0, 0)
    out = body.copy()
    depth = np.zeros((H, W), int)
    for yy in range(H):
        for xx in range(W):
            if claimed[yy, xx]:
                depth[yy, xx] = (depth[yy-1, xx] + 1) if yy > 0 else 1
                if depth[yy, xx] <= 6 and yy > 0 and out[yy-1, xx, 3] > 0 and not farclaimed[yy, xx]:
                    c = out[yy-1, xx].astype(np.int16)
                    out[yy, xx] = (max(0, int(c[0]*0.92)), max(0, int(c[1]*0.92)), max(0, int(c[2]*0.92)), 255)
    Image.fromarray(out).save(PARTS + f'{name}-body.png')
    json.dump(meta, open(PARTS + f'{name}-parts.json', 'w'), indent=1)
    print(f'{name}: body done, parts={list(meta)}')

if __name__ == '__main__':
    cfg = json.load(open(sys.argv[1]))
    for name, boxes in cfg.items():
        extract(name, boxes)
