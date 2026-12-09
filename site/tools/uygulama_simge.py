# The store app's icons and splash screens from the logo (simge/logo-1024.png: the white horns + dumbbell on red).
# python tools/uygulama_simge.py   (Pillow; writes into android/ and ios/, overwriting Capacitor's placeholders)
# Android: the legacy square and round icons per density, and the adaptive icon's foreground (the mark alone, inside
# the 66% safe circle) over the red background colour. iOS: the one 1024 icon (no alpha) and the 2732 splash.
# Splash: the mark small in the middle of black, the app's dark launch colour.
import os
from PIL import Image, ImageDraw

K = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
LOGO = Image.open(os.path.join(K, 'simge', 'logo-1024.png')).convert('RGB')
KIRMIZI = '#C8321A'

# the white mark as an alpha mask (the logo's light pixels)
gri = LOGO.convert('L')
maske = gri.point(lambda v: 0 if v < 150 else min(255, (v - 150) * 3))
isaret = Image.new('RGBA', LOGO.size, (245, 240, 232, 255))
isaret.putalpha(maske)
isaret = isaret.crop(maske.getbbox())


def ortala(boy, oran, zemin=(0, 0, 0, 0)):
    """the mark scaled so its longer side is oran of boy, centred on a boy x boy canvas"""
    c = Image.new('RGBA', (boy, boy), zemin)
    s = boy * oran / max(isaret.size)
    m = isaret.resize((round(isaret.width * s), round(isaret.height * s)), Image.LANCZOS)
    c.alpha_composite(m, ((boy - m.width) // 2, (boy - m.height) // 2))
    return c


RES = os.path.join(K, 'android', 'app', 'src', 'main', 'res')
for ad, px in [('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)]:
    d = os.path.join(RES, 'mipmap-' + ad)
    kare = LOGO.resize((px, px), Image.LANCZOS)
    kare.save(os.path.join(d, 'ic_launcher.png'))
    yuvarlak = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    m = Image.new('L', (px * 4, px * 4), 0)
    ImageDraw.Draw(m).ellipse((0, 0, px * 4 - 1, px * 4 - 1), fill=255)
    yuvarlak.paste(kare, (0, 0), m.resize((px, px), Image.LANCZOS))
    yuvarlak.save(os.path.join(d, 'ic_launcher_round.png'))
    # adaptive foreground: 108 dp, the mark within the middle 66 dp (the part every launcher mask keeps)
    ortala(round(px * 108 / 48), 0.5).save(os.path.join(d, 'ic_launcher_foreground.png'))
with open(os.path.join(RES, 'values', 'ic_launcher_background.xml'), 'w', encoding='utf8', newline='\n') as f:
    f.write(f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{KIRMIZI}</color>\n</resources>\n')

# the notification's small icon: the mark in plain white on clear (Android tints it; a coloured one shows as a blank square)
beyaz = Image.new('RGBA', isaret.size, (255, 255, 255, 255))
beyaz.putalpha(isaret.getchannel('A'))
for ad, px in [('mdpi', 24), ('hdpi', 36), ('xhdpi', 48), ('xxhdpi', 72), ('xxxhdpi', 96)]:
    d = os.path.join(RES, 'drawable-' + ad)
    os.makedirs(d, exist_ok=True)
    c = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    sc = px * 0.92 / max(beyaz.size)
    m = beyaz.resize((round(beyaz.width * sc), round(beyaz.height * sc)), Image.LANCZOS)
    c.alpha_composite(m, ((px - m.width) // 2, (px - m.height) // 2))
    c.save(os.path.join(d, 'ic_stat_boga.png'))

# Android splash (Capacitor's drawable/splash.png per size and orientation): black with the mark
for kok, _, dosyalar in os.walk(RES):
    for n in dosyalar:
        if n == 'splash.png':
            p = os.path.join(kok, n)
            w, h = Image.open(p).size
            c = Image.new('RGBA', (w, h), (0, 0, 0, 255))
            m = ortala(min(w, h), 0.32)
            c.alpha_composite(m, ((w - m.width) // 2, (h - m.height) // 2))
            c.convert('RGB').save(p)

IOS = os.path.join(K, 'ios', 'App', 'App', 'Assets.xcassets')
LOGO.save(os.path.join(IOS, 'AppIcon.appiconset', 'AppIcon-512@2x.png'))  # 1024, RGB: the App Store refuses alpha
s = Image.new('RGBA', (2732, 2732), (0, 0, 0, 255))
s.alpha_composite(ortala(2732, 0.16))
for n in ('splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'):
    s.convert('RGB').save(os.path.join(IOS, 'Splash.imageset', n))
print('icons and splash written')
