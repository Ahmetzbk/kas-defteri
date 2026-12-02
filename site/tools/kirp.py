# crops the cards' pictures to the figure, square: python tools/kirp.py <dir of the png files>
# the muscle pictures (k-*-kas<n>) are cropped close to the muscle's part of the body
import glob, os, re, sys, numpy as np
from PIL import Image

# part of the body: (centre from the top of the figure, side of the square as a share of its height)
UST, KARIN, KALCA, BACAK, BALDIR = (0.34, 0.5), (0.44, 0.44), (0.52, 0.44), (0.6, 0.46), (0.8, 0.42)
YER = {10: KARIN, 11: KARIN, 17: KARIN, 18: KARIN, 19: KARIN, 20: BACAK, 21: KALCA, 22: BACAK, 23: BACAK, 24: BACAK, 25: BACAK, 26: BALDIR, 27: BALDIR}
for f in glob.glob(os.path.join(sys.argv[1], "k-*.png")):
    m = Image.open(f).convert("RGBA")
    a = np.asarray(m)
    y, x = np.where(a[..., 3] > 200)
    x0, x1, y0, y1 = x.min(), x.max(), y.min(), y.max()
    k = re.search(r"-kas(\d+)\.png$", f)
    if k:
        c, s = YER.get(int(k.group(1)), UST)
        w = (y1 - y0) * s
        cx, cy = (x0 + x1) / 2, y0 + (y1 - y0) * c
    else:
        if "pulldown" in f:  # the tall tower is cut
            y0 = int(y1 - (y1 - y0) * 0.92)
        w = max(x1 - x0, y1 - y0) * 1.06
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    n = 300 if k else 420
    o = m.crop((int(cx - w / 2), int(cy - w / 2), int(cx + w / 2), int(cy + w / 2))).resize((n, n), Image.LANCZOS)
    o.save(os.path.join("veri", os.path.basename(f).replace(".png", ".webp")), quality=84, alpha_quality=90)
