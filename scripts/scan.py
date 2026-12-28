#!/usr/bin/env python3
"""White-leftover blob detector (reimplementation of the recheck10 detector).

White pixel: alpha >= amin and min(R,G,B) >= thr.
Blobs: 8-connected components of white pixels, excluding blobs that touch
the image border. For blobs >= 4px, neighbour composition is measured:
  r_ext  = share of perimeter neighbours that are transparent (alpha < 128)
  r_dark = share of perimeter neighbours that are opaque and dark (lum < 140)
An enclosed leftover pocket has r_ext ~= 0 (fully surrounded by the body).
"""
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage

STRUCT = np.ones((3, 3), dtype=int)


def scan(path, thr, amin):
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im).astype(np.int32)
    alpha = a[:, :, 3]
    minrgb = a[:, :, :3].min(axis=2)
    white = (alpha >= amin) & (minrgb >= thr)
    lab, n = ndimage.label(white, structure=STRUCT)
    blobs = []
    if n == 0:
        return blobs
    h, w = white.shape
    sizes = np.bincount(lab.ravel(), minlength=n + 1)
    border_labels = set(np.unique(np.concatenate(
        [lab[0, :], lab[-1, :], lab[:, 0], lab[:, -1]])).tolist())
    border_labels.discard(0)
    lum = (0.299 * a[:, :, 0] + 0.587 * a[:, :, 1] + 0.114 * a[:, :, 2])
    transp = alpha < 128
    dark = (alpha >= amin) & (lum < 140)
    objs = ndimage.find_objects(lab)
    for i, sl in enumerate(objs, start=1):
        if i in border_labels:
            continue
        ys, xs = sl
        size = int(sizes[i])
        r_ext = r_dark = None
        if size >= 4:
            # padded slice around the blob
            y0, y1 = max(ys.start - 1, 0), min(ys.stop + 1, h)
            x0, x1 = max(xs.start - 1, 0), min(xs.stop + 1, w)
            m = lab[y0:y1, x0:x1] == i
            dil = ndimage.binary_dilation(m, structure=STRUCT)
            neigh = dil & ~m
            nn = int(neigh.sum())
            if nn:
                r_ext = round(float((neigh & transp[y0:y1, x0:x1]).sum() / nn), 3)
                r_dark = round(float((neigh & dark[y0:y1, x0:x1]).sum() / nn), 3)
        blobs.append({
            "size": size,
            "bbox": [int(xs.start), int(ys.start), int(xs.stop) - 1, int(ys.stop) - 1],
            "r_ext": r_ext,
            "r_dark": r_dark,
        })
    blobs.sort(key=lambda b: -b["size"])
    return blobs


if __name__ == "__main__":
    path = sys.argv[1]
    thr = int(sys.argv[2]) if len(sys.argv) > 2 else 235
    amin = int(sys.argv[3]) if len(sys.argv) > 3 else 200
    print(json.dumps(scan(path, thr, amin)))
