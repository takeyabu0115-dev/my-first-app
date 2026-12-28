"""Run after fresh PREBRIGHT extraction."""
import json, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops

stem = 'peloroplites'
folder = Path('parts')
def filename(key):
    return f'{stem}-{key}.png'

meta = folder / f'{stem}-parts.json'
data = json.loads(meta.read_text())
original = Image.open(filename('sprite')).convert('RGBA')
body = Image.open(folder / filename('body'))
data['tail']['pivot'] = [53,24]
# Retain the original pixels under the vertical tail joint and far legs.
for rect in [(51,0,54,34),(77,38,90,40),(123,37,136,39)]:
    body.paste(original.crop(rect), rect[:2])
for rect in [(50,37,77,53),(106,37,123,53)]:
    body.paste((0,0,0,0),rect)
body.save(folder / filename('body'))
meta.write_text(json.dumps(data, indent=2)+'\n')
parts = []
for key, phase, swing in [('leg-hind-far',0,7),('leg-front-far',math.pi,7),
                          ('body',0,0),('leg-hind-near',math.pi,11),
                          ('leg-front-near',0,11),('tail',0,4)]:
    if key == 'body':
        parts.append(dict(file=filename(key),layer='body'))
        continue
    m = data[key]
    parts.append(dict(file=filename(key),layer='back' if key.endswith('far') else 'front',
                      phase=phase,swing=swing,box=m['box'],pivot=m['pivot']))
entry = dict(pattern='quadruped',w=original.width,h=original.height,parts=parts)
Path(stem+'-parts-entry.json').write_text(json.dumps({stem:entry},indent=2)+'\n')

sheet = Image.new('RGB',(1120,4*216),'#e1ebef')
draw = ImageDraw.Draw(sheet)
for i in range(8):
    frame = Image.new('RGBA',(184,65))
    for p in parts:
        im = Image.open(folder/p['file'])
        if p['layer']=='body':
            frame.alpha_composite(im,(8,6))
            continue
        x,y,r,b = p['box']
        assert im.size == (r-x,b-y)
        if p['layer']=='back':
            im = im.point([round(j*.8) for j in range(256)]*3+list(range(256)))
        layer = Image.new('RGBA',frame.size)
        layer.paste(im,(8+x,6+y))
        px,py = p['pivot']
        angle = math.sin(i*math.pi/4+p['phase'])*p['swing']
        frame.alpha_composite(layer.rotate(-angle,center=(8+px,6+py),resample=Image.NEAREST))
    if i==0:
        diff=ImageChops.difference(original,frame.crop((8,6,176,59)))
        print('neutral visible deltas', ImageChops.difference(original.convert('RGBa'),frame.crop((8,6,176,59)).convert('RGBa')).getextrema())
    x,y = i%2*560,i//2*216
    draw.text((x+18,y+4),f'{i*45} deg',fill='black')
    enlarged=frame.resize((552,195),Image.NEAREST)
    sheet.paste(enlarged,(x,y+20),enlarged)
sheet.save('proof.png')
