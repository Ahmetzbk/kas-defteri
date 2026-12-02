# Downloads the font (Archivo, SIL OFL) from Google Fonts once, so the site can serve them itself.
# python tools/font.py   -> font/*.woff2 and font/font.css (@font-face rules with swap and unicode-range).
# A generic browser User-Agent is sent so that Google answers with woff2; nothing else is sent.
import os, re, urllib.request

K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'font')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap'
KEEP = ('latin', 'latin-ext')  # Turkish needs latin-ext (ğ ş İ ı)


def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30).read()


os.makedirs(K, exist_ok=True)
css = get(URL).decode()
out = []
for m in re.finditer(r'/\* ([\w-]+) \*/\s*@font-face \{(.*?)\}', css, re.S):
    sub, body = m.group(1), m.group(2)
    if sub not in KEEP:
        continue
    fam = re.search(r"font-family: '([^']+)'", body).group(1)
    wt = re.search(r'font-weight: ([^;]+);', body).group(1)
    st = re.search(r'font-stretch: ([^;]+);', body).group(1)
    ur = re.search(r'unicode-range: ([^;]+);', body).group(1)
    src = re.search(r'url\((https:[^)]+\.woff2)\)', body).group(1)
    ad = f'{fam.lower()}-{sub}.woff2'
    with open(os.path.join(K, ad), 'wb') as f:
        f.write(get(src))
    out.append(f"@font-face{{font-family:{fam};font-style:normal;font-weight:{wt};font-stretch:{st};font-display:swap;src:url(/font/{ad}) format('woff2');unicode-range:{ur}}}")
    print(ad, os.path.getsize(os.path.join(K, ad)))
assert len(out) == 2, 'expected 2 font files'
with open(os.path.join(K, 'font.css'), 'w', encoding='utf8') as f:
    f.write('\n'.join(out) + '\n')
