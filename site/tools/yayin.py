# Builds dist/ (the static site for Cloudflare Workers assets) from scratch each run, by overwriting; nothing is deleted.
# python tools/yayin.py [https://the-site.example]   (the address is optional: it makes the share tags absolute)
# Needs: node/npx (esbuild is in node_modules), and once: python tools/font.py, python tools/simge.py (Pillow).
import base64, glob, gzip, hashlib, html, json, os, re, shutil, subprocess, sys

K = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
D = os.path.join(K, 'dist')
SITE = (sys.argv[1] if len(sys.argv) > 1 else '').rstrip('/')
AD = 'Kas Defteri'
ACIKLAMA = 'Kas Defteri: sana uygun antrenman programını kurar, hareketleri 3B bir modelle gösterir ve gelişimini kaydeder. Deneme sürümü.'
CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://world.openfoodfacts.org; media-src 'none'; object-src 'none'; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"


def yaz(yol, icerik):
    p = os.path.join(D, yol)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'wb' if isinstance(icerik, bytes) else 'w', **({} if isinstance(icerik, bytes) else {'encoding': 'utf8', 'newline': '\n'})) as f:
        f.write(icerik)


def kopya(kaynak, yol):
    p = os.path.join(D, yol)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    shutil.copyfile(kaynak, p)


def tam(y):
    return (SITE + y) if SITE else y


# 1. the script
os.makedirs(os.path.join(D, 'js'), exist_ok=True)
subprocess.run('npx esbuild src/app.js --bundle --minify --format=esm --outfile=dist/js/app.js --log-level=warning', cwd=K, shell=True, check=True)

subprocess.run('npx esbuild src/pdf.js --bundle --minify --format=esm --outfile=dist/js/pdf.js --log-level=error', cwd=K, shell=True, check=True)  # only loaded when a pdf is picked

# 2. the model files: the artifact host needs gzip in base64 text, and the page asks for those .txt files, so they are made here when missing or old
for n in ('boga', 'kiz'):
    b, t = os.path.join(K, 'veri', n + '.bin'), os.path.join(K, 'veri', n + '.txt')
    if os.path.exists(b) and (not os.path.exists(t) or os.path.getmtime(t) < os.path.getmtime(b)):
        with open(b, 'rb') as f, open(t, 'wb') as g:
            g.write(base64.b64encode(gzip.compress(f.read(), 9)))
        print('made', t)
    kopya(t, f'veri/{n}.txt')
for f in glob.glob(os.path.join(K, 'veri', '*.webp')):
    kopya(f, 'veri/' + os.path.basename(f))

# 3. fonts, icons
if not os.path.exists(os.path.join(K, 'font', 'font.css')):
    sys.exit('font/font.css is missing: run python tools/font.py')
for f in glob.glob(os.path.join(K, 'font', 'archivo-*.woff2')) + [os.path.join(K, 'font', 'LISANS.txt')]:
    kopya(f, 'font/' + os.path.basename(f))
if not os.path.exists(os.path.join(K, 'simge', 'kapak.jpg')):
    subprocess.run([sys.executable, os.path.join(K, 'tools', 'simge.py')], check=True)
for a, b in (('kapak.jpg', 'kapak.jpg'), ('favicon.svg', 'favicon.svg'), ('icon-192.png', 'simge/icon-192.png'), ('icon-512.png', 'simge/icon-512.png'), ('apple-touch.png', 'simge/apple-touch.png')):
    kopya(os.path.join(K, 'simge', a), b)

# 4. the page: index.html is a fragment (title, style, markup); this makes the full document around it
src = open(os.path.join(K, 'index.html'), encoding='utf8').read()
stil = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
govde = src[src.index('</style>') + len('</style>'):].strip()
# the one inline script (the user's light/dark pick before the first paint) is allowed by its hash
TEMA = re.search(r'<script>(.*?)</script>', govde, re.S).group(1)
CSP = CSP.replace("script-src 'self'", "script-src 'self' 'sha256-" + base64.b64encode(hashlib.sha256(TEMA.encode('utf8')).digest()).decode() + "'")
# the script's address carries its build, so a kept old copy is never paired with a new page
JSV = hashlib.sha256(open(os.path.join(D, 'js', 'app.js'), 'rb').read()).hexdigest()[:10]
govde = govde.replace('src="js/app.js"', f'src="/js/app.js?v={JSV}"')
fontcss = open(os.path.join(K, 'font', 'font.css'), encoding='utf8').read().strip()
on = ''.join(f'<link rel="preload" as="font" type="font/woff2" crossorigin href="/font/{n}.woff2">' for n in ('archivo-latin', 'archivo-latin-ext'))
og = f'''<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="{AD}"><meta property="og:title" content="{AD}"><meta property="og:description" content="{html.escape(ACIKLAMA)}"><meta property="og:image" content="{tam('/kapak.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{AD}"><meta name="twitter:description" content="{html.escape(ACIKLAMA)}"><meta name="twitter:image" content="{tam('/kapak.jpg')}">'''
sayfa = f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f2f2f7">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000000">
<title>{AD}</title>
<meta name="description" content="{html.escape(ACIKLAMA)}">
{og}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/simge/apple-touch.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{AD}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
{on}
<style>
{fontcss}
{stil.strip()}
</style>
</head>
<body>
{govde}
</body>
</html>
'''
yaz('index.html', sayfa)

ACIK = '--acik' in sys.argv  # open to search engines; closed while it is being tested
yaz('robots.txt', 'User-agent: *\n' + ('Allow' if ACIK else 'Disallow') + ': /\n')
yaz('manifest.webmanifest', json.dumps({
    'id': '/', 'name': AD, 'short_name': AD, 'description': ACIKLAMA, 'lang': 'tr', 'dir': 'ltr', 'start_url': '/#bugun', 'scope': '/', 'display': 'standalone',
    'orientation': 'portrait', 'categories': ['health', 'fitness', 'sports'],
    'shortcuts': [{'name': 'Antrenmana başla', 'short_name': 'Başla', 'url': '/#antrenman', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]},
                  {'name': 'Gelişim', 'url': '/#gelisim', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]},
                  {'name': 'Hareketler', 'url': '/#ogren', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]}],
    'background_color': '#f2f2f7', 'theme_color': '#f2f2f7',
    'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'}, {'src': '/simge/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
              {'src': '/simge/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
}, ensure_ascii=False, indent=1) + '\n')
# outside Turkish the app is called Boga: src/dil.js points the page at this manifest
AD_EN = 'Boga'
yaz('manifest-en.webmanifest', json.dumps({
    'id': '/', 'name': AD_EN, 'short_name': AD_EN, 'description': 'Boga builds a training program that fits you, shows every move on a 3D model and keeps your progress. Beta.',
    'lang': 'en', 'dir': 'ltr', 'start_url': '/#bugun', 'scope': '/', 'display': 'standalone',
    'orientation': 'portrait', 'categories': ['health', 'fitness', 'sports'],
    'shortcuts': [{'name': 'Start workout', 'short_name': 'Start', 'url': '/#antrenman', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]},
                  {'name': 'Progress', 'url': '/#gelisim', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]},
                  {'name': 'Exercises', 'url': '/#ogren', 'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192'}]}],
    'background_color': '#f2f2f7', 'theme_color': '#f2f2f7',
    'icons': [{'src': '/simge/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'}, {'src': '/simge/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
              {'src': '/simge/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
}, ensure_ascii=False, indent=1) + '\n')

# 5. headers (Cloudflare reads dist/_headers for the static files)
KISA = 'Cache-Control: public, max-age=300, must-revalidate'
yaz('_headers', f'''/*
  X-Content-Type-Options: nosniff
  X-Robots-Tag: {'all' if ACIK else 'noindex'}
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(self), microphone=(self), geolocation=(), payment=(), usb=(), interest-cohort=()
  Content-Security-Policy: {CSP}
/
  {KISA}
/index.html
  {KISA}
/js/*
  {KISA}
/font/*
  Cache-Control: public, max-age=31536000, immutable
/veri/*
  Cache-Control: public, max-age=2592000
/simge/*
  Cache-Control: public, max-age=86400
/kapak.jpg
  Cache-Control: public, max-age=86400
/sw.js
  Cache-Control: no-cache
''')

# 6. the service worker: the site opens offline; its version is the hash of everything else built
h = hashlib.sha256()
for a, _, fs in sorted(os.walk(D)):
    for f in sorted(fs):
        if f != 'sw.js':
            h.update(f.encode())
            h.update(open(os.path.join(a, f), 'rb').read())
ONCE = ['/', f'/js/app.js?v={JSV}', '/manifest.webmanifest', '/favicon.svg', '/simge/icon-192.png'] + ['/font/' + os.path.basename(x) for x in sorted(glob.glob(os.path.join(D, 'font', 'archivo-latin*.woff2')))]
sw = open(os.path.join(K, 'tools', 'sw.js'), encoding='utf8').read().replace('__SURUM__', h.hexdigest()[:12]).replace('__ONCE__', json.dumps(ONCE))
yaz('sw.js', sw)

toplam = sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(D) for f in fs)
print('dist ready,', round(toplam / 1e6, 1), 'MB in', sum(len(fs) for _, _, fs in os.walk(D)), 'files')
