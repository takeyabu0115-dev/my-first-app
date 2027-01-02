"""Run from repo root: python study19/render.py /path/to/bridge/scripts"""
import math
import re
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, sys.argv[1])
from white_gate import gate, load_scan

# id, 方式, 最大角度, 支点, 可動域（原寸座標、空なら全身）, 判定根拠
cases = [
    ('microrap','翼',6,(114,43),[(108,36),(111,-4),(172,-4),(172,37),(120,46)],'広げた奥の前翼を肩で振る。後翼と頭は固定'),
    ('anchiornis','翼',4,(99,76),[(87,73),(110,83),(90,110),(62,110)],'脚を接地させたまま手前の長い風切羽を振る'),
    ('changyuraptor','尾',5,(68,67),[(0,55),(65,63),(65,80),(0,100)],'腕羽は脚に重なるため、左に張り出す尾羽を使う'),
    ('wulong','尾',5,(59,28),[(0,0),(56,0),(56,42),(0,65)],'二股の長い尾羽を一束で振り、短い脚を隠さない'),
    ('aurornis','尾',4,(51,36),[(0,0),(47,0),(47,54),(75,67),(75,83),(0,83)],'立ち姿を保ち、弓なりの尾羽の先に動きを出す'),
    ('ambopteryx','翼',5,(138,49),[(126,50),(151,39),(168,87),(121,87),(119,61)],'下向きの膜翼を小さく開閉し、後脚は固定'),
    ('hydra','微動',1,(80,99),None,'首が交差し尾は水面と一体。水際を軸に全身を揺らす'),
    ('kraken','微動',1,(85,91),None,'触腕と飛沫が重なるため腕を分けず水面付近で傾ける'),
    ('typhon','翼',4,(78,43),[(0,0),(75,0),(77,62),(0,77)],'蛇の下半身から離れた左の翼端だけを振る'),
    ('surtr','微動',0.8,(80,126),None,'炎と四肢の境界が曖昧。足元を軸に重心を移す'),
    ('anomalocaris','ヒレ',6,(22,45),[(0,0),(20,0),(24,49),(0,55)],'側葉は重なるため独立した尾扇をヒレとして振る'),
    ('ammonite','微動',1.6,(67,65),None,'触腕の根元が殻の縁に密着。殻を中心に漂わせる'),
    ('perisphinctes','微動',1.5,(46,48),None,'長い触腕が扇状に広がるため小傾斜でも先端が動く'),
    ('douvilleiceras','微動',1.3,(56,57),None,'太い触腕と殻口を一体に保ち、重い殻をゆっくり傾ける'),
    ('placenticeras','微動',1.2,(47,48),None,'細い触腕の隙間を保ち、殻の中心で揺らす'),
    ('baculites','微動',1.8,(89,21),None,'直線状の硬い殻は曲げず両端を上下させる'),
    ('cameroceras','微動',1.4,(95,16),None,'直殻と頭部の継ぎ目を固定し、長い殻先を上下させる'),
    ('trilobite','微動',0.9,(84,35),None,'背面図で脚が見えないため甲板全体を小さく振る'),
    ('phacops','微動',0.8,(85,60),None,'脚先が腹縁と重なり個別に踏み出せない。低く揺らす'),
    ('paradoxides','微動',0.8,(83,41),None,'細脚と甲板の棘が密集。接地線付近で揺らす'),
    ('arthropleura','微動',0.7,(83,24),None,'短い多数の脚を二群に分けると波状歩行が失われるため小さく傾ける'),
    ('eurypterus','尾',6,(61,26),[(0,0),(58,0),(58,44),(0,44)],'はさみを固定し、細長い尾節を左右に振る'),
    ('eurypterid','尾',5,(58,21),[(0,0),(55,0),(55,49),(0,49)],'歩脚から離れた尖った尾を振り、前のはさみを残す'),
    ('tullimonstrum','ヒレ',8,(24,25),[(0,0),(21,0),(21,42),(0,42)],'口吻と眼柄を固定し、上下に広い尾ビレで推進を示す'),
    ('pterygotus','ヒレ',7,(64,33),[(61,32),(74,34),(73,51),(46,51)],'はさみと区別できる手前の遊泳脚をパドルとして振る'),
]

out = Path(__file__).parent
names = dict(re.findall(r"id: '([^']+)', name: '([^']+)'", Path('index.html').read_text()))
scan = load_scan()
rows = []
for key, mode, angle, pivot, region, note in cases:
    path = Path('sprites') / (key + '.png')
    result = gate(scan, str(path))
    src = Image.open(path).convert('RGBA')
    pad = 10
    base = Image.new('RGBA', (src.width+2*pad, src.height+2*pad))
    base.paste(src, (pad,pad))
    center = tuple(v+pad for v in pivot)
    moving = base.copy()
    if region:
        mask = Image.new('L', src.size)
        ImageDraw.Draw(mask).polygon(region, fill=255)
        moving = Image.new('RGBA', base.size)
        moving.paste(src, (pad,pad), mask)
        # Leave a narrow overlap at the root to cover the cut during rotation.
        inner = mask.copy()
        cut = Image.new('L', src.size)
        ImageDraw.Draw(cut).polygon(region, fill=255, outline=0, width=2)
        area = (6, 6, src.width-6, src.height-5)
        inner.paste(cut.crop(area), area)
        base.paste((0,0,0,0), (pad,pad,pad+src.width,pad+src.height), inner)
    else:
        base = Image.new('RGBA', moving.size)
    frames = []
    for i in range(24):
        rot = moving.rotate(angle*math.sin(math.tau*i/24), center=center)
        frames.append(Image.alpha_composite(base, rot))
    target = out / (key+'.webp')
    with tempfile.TemporaryDirectory() as tmp:
        preview = Path(tmp)/target.name
        frames[0].save(preview, save_all=True, append_images=frames[1:], lossless=True,
                       duration=120 if mode=='微動' else 85, loop=0)
        with Image.open(preview) as anim:
            for i in range(anim.n_frames):
                anim.seek(i)
                anim.save(Path(tmp)/'frame.png')
                if gate(scan, str(Path(tmp)/'frame.png'))['verdict'] != 'PASS' and not result['fail_blobs']:
                    raise ValueError((key, i))
        if result['fail_blobs']:
            status = f"保留 FAIL（{len(result['fail_blobs'])}件）"
            target.unlink(missing_ok=True)
        else:
            target.write_bytes(preview.read_bytes())
            status = f"PASS ![{key}]({target.name})"
    group = 'G' if len(rows)<6 else 'O'
    rows.append(f"|{group}|{names[key]}（{key}）|{mode} ±{angle}°|{note}|{status}|")
(out/'README.md').write_text("""# タスク19　滑空・その他の検品シート

タスク9追補の glide.csv（8be0dd5）に基づく。提出21種、保留4種。原画と書き出し後の全コマを白抜き門で検査。FAIL件数は2閾値の延べ検出数で、白抜き忘れの確定数ではない。保留は原画を再確認してから再検査する。

原寸で1周期を見て、翼・尾・ヒレは根元の隙間と残像、微動は足滑りと揺れ幅を確認する。微動は全身の傾きのみ。多脚類は歩行表現が必要なら別途脚の描き分けを検討する。水面や炎も原画に含むため揺れに追従する。

|分類|種|候補と振幅|判定と見る箇所|白抜き門・試作|
|---|---|---|---|---|
""" + '\n'.join(rows) + """

## 再現
リポジトリ直下で `python study19/render.py /path/to/bridge/scripts` を実行する。Pillow（WebP対応）、NumPy、SciPy と omega/bridge-tooling（5e5603f）の scripts を使用。原画の矩形内で指定した多角形を支点回転する比較用試作。24位相、微動は約2.9秒、それ以外は約2秒。保留種は一時生成のみ。ゲームへの登録や量産用の分割は行わない。
""")
