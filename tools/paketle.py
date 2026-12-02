# Packs the rendered frames (render.py) into kas/: shading with levels stretched, and lossless id maps.
# python paketle.py <render dir> <out dir>
import sys, os, glob
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
tot = 0
for f in sorted(glob.glob(os.path.join(src, "s*.png"))):
    n = os.path.basename(f)[1:4]
    a = np.array(Image.open(f).convert("RGBA")).astype(np.float32)
    g = a[..., 0] / 255
    m = a[..., 3] > 128
    if n == "000":
        print("levels", np.percentile(g[m], [1, 10, 50, 90, 99]))
    g = np.clip((g - 0.09) / 0.67, 0, 1) ** 0.88
    o = np.dstack([g * 255] * 3 + [a[..., 3]]).astype(np.uint8)
    p = os.path.join(out, "s%s.webp" % n)
    Image.fromarray(o, "RGBA").save(p, quality=78, method=6, alpha_quality=90)
    i = np.array(Image.open(os.path.join(src, "i%s.png" % n)).convert("RGBA"))
    v = np.where(i[..., 3] > 100, np.rint(i[..., 0] / 8.0).astype(int) * 8, 0).astype(np.uint8)
    q = os.path.join(out, "i%s.webp" % n)
    Image.fromarray(np.dstack([v] * 3), "RGB").save(q, lossless=True, method=6)
    tot += os.path.getsize(p) + os.path.getsize(q)
print("total KB", tot // 1024)
