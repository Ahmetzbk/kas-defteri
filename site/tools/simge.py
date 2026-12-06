# Makes the site's icons and the share picture from the mascot's resting pictures (Pillow needed).
# python tools/simge.py  -> simge/icon-192.png, icon-512.png, apple-touch.png, kapak.jpg, favicon.svg
import os
import numpy as np
from PIL import Image

K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ORTA, KENAR = (110, 22, 30), (10, 8, 9)  # the stage's red glow and its black edge
V = lambda n: Image.open(os.path.join(K, 'veri', n)).convert('RGBA')
boga, kiz = V('k-boga-durus.webp'), V('k-kiz-durus.webp')
os.makedirs(os.path.join(K, 'simge'), exist_ok=True)


def zemin(w, h):
    # the stage's black with the red light in its middle
    k, d = np.array(ORTA, float), np.array(KENAR, float)
    y, x = np.mgrid[0:h, 0:w]
    r = np.clip(np.hypot((x - w / 2) / (w * 0.62), (y - h * 0.45) / (h * 0.7)), 0, 1)[..., None]
    return Image.fromarray((k * (1 - r) + d * r).astype('uint8'), 'RGB')


def koy(im, fig, x, taban, yuk):
    # the figure cut to its own box, scaled to height `yuk`, centred on x, feet on `taban`
    f = fig.crop(fig.getbbox())
    f = f.resize((round(f.width * yuk / f.height), yuk), Image.LANCZOS)
    im.paste(f, (round(x - f.width / 2), taban - yuk), f)


# the icon is the bust (head and shoulders), which reads at a home screen's size; simge/bust-boga.png is a
# 1024 px render of the standing figure cut at the chest (made once from the 3D stage)
BUST = os.path.join(K, 'simge', 'bust-boga.png')


def simge(n):
    im = zemin(n, n)
    if os.path.exists(BUST):
        w = int(n * 0.78)  # the horns stay inside the 80% safe circle of a maskable icon
        b = Image.open(BUST).convert('RGBA').resize((w, w), Image.LANCZOS)
        im.paste(b, ((n - w) // 2, n - w), b)
    else:
        koy(im, boga, n / 2, int(n * 0.9), int(n * 0.74))
    return im


for n, ad in ((192, 'icon-192.png'), (512, 'icon-512.png'), (180, 'apple-touch.png')):
    simge(n).save(os.path.join(K, 'simge', ad), optimize=True)
kp = zemin(1200, 630)
koy(kp, boga, 430, 600, 520)
koy(kp, kiz, 770, 600, 520)
kp.save(os.path.join(K, 'simge', 'kapak.jpg'), quality=88, optimize=True)
open(os.path.join(K, 'simge', 'favicon.svg'), 'w').write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0b0c"/>'
    '<path d="M10 32h44M17 20v24M24 24v16M47 20v24M40 24v16" fill="none" stroke="#e3202f" stroke-width="5" stroke-linecap="round"/></svg>\n'
)
print('ok')
