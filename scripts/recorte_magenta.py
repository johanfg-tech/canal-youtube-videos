#!/usr/bin/env python3
"""Recorta objetos generados sobre fondo magenta (#FF00FF) a PNG transparente.
    python3 scripts/recorte_magenta.py entrada_dir salida_dir
"""
import sys, os, glob
import numpy as np
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "*.jpg")) + glob.glob(os.path.join(src, "*.png"))):
    a = np.asarray(Image.open(f).convert("RGB")).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = np.minimum(r, b) - g  # cuánto "magenta" tiene el píxel
    alpha = np.clip(1 - (m - 60) / (140 - 60), 0, 1)
    # quitar el tinte magenta de los bordes
    spill = np.clip(m, 0, None) * (1 - alpha * 0.0)
    lim = np.maximum(g, np.minimum(r, b) - spill * 0.9)
    r2, b2 = np.minimum(r, lim + (r - np.minimum(r, b))), np.minimum(b, lim + (b - np.minimum(r, b)))
    out = np.dstack([r2, g, b2, alpha * 255]).clip(0, 255).astype(np.uint8)
    im = Image.fromarray(out, "RGBA")
    bbox = im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()
    if bbox:
        im = im.crop(bbox)
    s = max(im.size) + 40
    sq = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    sq.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    sq.thumbnail((900, 900))
    sq.save(os.path.join(dst, os.path.splitext(os.path.basename(f))[0] + ".png"), optimize=True)
    print(os.path.basename(f), sq.size)
