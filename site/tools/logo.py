# The app's mark (horns rising from a dumbbell bar), from the picture made with Gemini, cleaned to two flat colours.
# python tools/logo.py <picture>  -> simge/logo-1024.png, icon-512.png, icon-192.png, apple-touch.png, simge/favicon.svg
import os
import sys
import numpy as np
from PIL import Image, ImageFilter
from skimage.measure import find_contours, approximate_polygon

K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'simge')
KIRMIZI, KREM = np.array((200, 50, 26), float), np.array((245, 241, 234), float)  # #C8321A, #F5F1EA

a = np.asarray(Image.open(sys.argv[1]).convert('RGB').resize((1024, 1024), Image.LANCZOS), float)
# how much of each pixel is the cream mark: by its distance from the red, smoothed a little at the edge
t = np.clip((a - KIRMIZI) @ (KREM - KIRMIZI) / ((KREM - KIRMIZI) @ (KREM - KIRMIZI)), 0, 1)
t = np.clip((t - 0.5) * 2.2 + 0.5, 0, 1)
maske = Image.fromarray((t * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.6))
m = np.asarray(maske, float)[..., None] / 255
logo = Image.fromarray((KIRMIZI * (1 - m) + KREM * m).astype('uint8'))
logo.save(os.path.join(K, 'logo-1024.png'))
for ad, n in (('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch.png', 180)):
    logo.resize((n, n), Image.LANCZOS).save(os.path.join(K, ad))

# the favicon as a vector: the mark's outlines on a rounded red square
k = np.asarray(maske.resize((256, 256), Image.LANCZOS), float) / 255
yol = []
for c in find_contours(np.pad(k, 1), 0.5):
    c = approximate_polygon(c - 1, tolerance=0.35)
    if len(c) > 3:
        yol.append('M' + 'L'.join('%.1f %.1f' % (x, y) for y, x in c) + 'Z')
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="56" fill="#C8321A"/>'
       '<path fill="#F5F1EA" fill-rule="evenodd" d="%s"/></svg>\n' % ''.join(yol))
open(os.path.join(K, 'favicon.svg'), 'w').write(svg)
print('ok', len(yol), 'outlines', len(svg), 'bytes')
