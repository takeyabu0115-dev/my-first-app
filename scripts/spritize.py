import sys
from PIL import Image
import numpy as np
from collections import deque

def spritize(src, dst):
    im = Image.open(src).convert('RGB')
    w, h = im.size
    a = np.array(im).astype(int)
    bg = (np.abs(a - 255).sum(axis=2) < 60)
    seen = np.zeros((h, w), bool)
    dq = deque()
    for x in range(w):
        for y in (0, h - 1):
            if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if bg[y, x] and not seen[y, x]: seen[y, x] = True; dq.append((x, y))
    while dq:
        x, y = dq.popleft()
        for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny, nx] and bg[ny, nx]:
                seen[ny, nx] = True; dq.append((nx, ny))
    alpha = np.where(seen, 0, 255).astype(np.uint8)
    ys, xs = np.where(alpha > 0)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    out = np.dstack([np.array(im), alpha])[y0:y1+1, x0:x1+1]
    img = Image.fromarray(out, 'RGBA')
    nw = 168
    nh = max(1, round(img.height * nw / img.width))
    img = img.resize((nw, nh), Image.NEAREST)
    img.save(dst)
    print(dst, img.size)

if __name__ == '__main__':
    spritize(sys.argv[1], sys.argv[2])
