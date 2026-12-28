"""Use the bridge gate with a local scanner. Only valid for tiny blobs."""
import sys
import numpy as np
from PIL import Image
import white_gate

def scan(path, thr, amin):
    a = np.array(Image.open(path).convert("RGBA"))
    h, w = a.shape[:2]
    white = set(zip(*np.where((a[:,:,3] >= amin) & (a[:,:,:3].min(2) >= thr))))
    sizes = []
    while white:
        todo = [white.pop()]
        blob = []
        while todo:
            y, x = todo.pop()
            blob.append((y, x))
            for i in range(y-1, y+2):
                for j in range(x-1, x+2):
                    if (i,j) in white:
                        white.remove((i,j))
                        todo.append((i,j))
        if any(y in (0,h-1) or x in (0,w-1) for y,x in blob):
            continue
        sizes.append(len(blob))
        if len(blob) >= white_gate.FAIL_MIN_SIZE:
            raise ValueError("Original scan.py required to measure r_ext")
        yield dict(size=len(blob), r_ext=None)
    print(thr, sorted(sizes), file=sys.stderr)

white_gate.SCAN_PATH = __file__
if __name__ == "__main__":
    sys.exit(white_gate.main(sys.argv))
