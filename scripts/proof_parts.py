# 歩行ポーズ合成の検品シート（ゲームと同じ読み方: 奥脚→胴体→手前脚、支点回転）
import json, sys, os, math
import numpy as np
from PIL import Image, ImageDraw

PG = os.path.expanduser('~/workspace/goals/goal-2/hidden_files/pixel-gen/')
PARTS = PG + 'parts/'
SWING = {'leg-far': 9, 'leg-near': 13, 'leg-hind-far': 7, 'leg-front-far': 7, 'leg-hind-near': 11, 'leg-front-near': 11}
PHASE = {'leg-far': math.pi, 'leg-near': 0, 'leg-hind-far': 0, 'leg-front-far': math.pi, 'leg-hind-near': math.pi, 'leg-front-near': 0}
BACK = {'leg-far', 'leg-hind-far', 'leg-front-far'}

def darken(im, f=0.8):
    a = np.array(im).astype(np.float32)
    a[:, :, :3] *= f
    return Image.fromarray(a.astype(np.uint8))

def compose(stem, phase):
    full = Image.open(PG + stem + '-sprite.png')
    W, H = full.size
    meta = json.load(open(PARTS + stem + '-parts.json'))
    canvas = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    order = sorted(meta.keys(), key=lambda p: 0 if p in BACK else (1 if p == 'body' else 2))
    layers = [(p, True) for p in meta if p in BACK] + [('body', False)] + [(p, False) for p in meta if p not in BACK]
    for pname, is_back in layers:
        if pname == 'body':
            canvas.alpha_composite(Image.open(PARTS + stem + '-body.png'))
            continue
        m = meta[pname]
        part_full = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        crop = Image.open(PARTS + f'{stem}-{pname}.png')
        bw, bh = m['box'][2] - m['box'][0], m['box'][3] - m['box'][1]
        if crop.size == (bw, bh):
            part_full.paste(crop, (m['box'][0], m['box'][1]))   # boxサイズ保存（現行形式）
        else:
            part_full.paste(crop, (m['crop'][0], m['crop'][1]))  # 旧タイトクロップ形式
        ang = math.sin(phase + PHASE[pname]) * SWING[pname]
        rot = part_full.rotate(ang, center=tuple(m['pivot']), resample=Image.NEAREST)
        if is_back: rot = darken(rot)
        canvas.alpha_composite(rot)
    return canvas

def sheet(stems):
    cell_w, cell_h = 360, 230
    rows = []
    for stem in stems:
        a = compose(stem, 0.0).resize((336, int(336 * compose(stem, 0.0).height / 168)), Image.NEAREST) if False else None
        pa = compose(stem, 0.6); pb = compose(stem, 0.6 + math.pi)
        sc = 2
        pa = pa.resize((pa.width * sc, pa.height * sc), Image.NEAREST)
        pb = pb.resize((pb.width * sc, pb.height * sc), Image.NEAREST)
        rows.append((stem, pa, pb))
    H = sum(max(pa.height, pb.height) + 26 for _, pa, pb in rows)
    out = Image.new('RGB', (720, H), 'white')
    d = ImageDraw.Draw(out)
    y = 0
    for stem, pa, pb in rows:
        d.text((6, y + 4), stem + ' poseA / poseB', fill='black')
        out.paste(pa, (0, y + 26), pa)
        out.paste(pb, (360, y + 26), pb)
        y += max(pa.height, pb.height) + 26
    dst = os.path.expanduser('~/workspace/goals/goal-2/check-sheets/parts-proof-batch.png')
    out.save(dst)
    print(dst)

if __name__ == '__main__':
    sheet(sys.argv[1:])
