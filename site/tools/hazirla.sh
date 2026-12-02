# rebuild and take pictures: bash tools/hazirla.sh <scratch dir> [boga|kiz]   (tools/sun.js 8791 maskot must run)
S=$1
K=${2:-boga}
set -e
$S/bv/Scripts/python -I tools/govde.py $S/mh $S/mh/$K.npz $K | head -1
$S/bv/Scripts/python -I tools/boga.py $S/mh/$K.npz veri/$K.bin
python -c "import gzip, base64; open('veri/$K.txt', 'wb').write(base64.b64encode(gzip.compress(open('veri/$K.bin', 'rb').read(), 9)))"
npx esbuild src/gor.js --bundle --minify --format=esm --outfile=js/gor.js --log-level=error
node tools/cek.js $S/cek $K
cd $S/cek
$S/bv/Scripts/python -c "
from PIL import Image
a=[Image.open(f'pc-{n}.png').crop((500,60,1900,1660) if n[0]=='t' else (300,200,2100,1660)).resize((600,690)) for n in ['tam0.5','tam3.6','tam1.57','yuz0.4','yuz0','yuz1.4']]
o=Image.new('RGB',(1800,1380))
for i,x in enumerate(a): o.paste(x,(i%3*600,i//3*690))
o.save('hep.png')
o=Image.new('RGB',(1960,1400))
o.paste(Image.open('../ref.png').convert('RGB').resize((1050,700)),(0,0))
for i,n in enumerate(['tam0','tam1.57','tam3.14']): o.paste(Image.open(f'pc-{n}.png').crop((650,80,1750,1660)).resize((490,700)),(i*490,700))
o.paste(Image.open('pc-yuz0.4.png').crop((300,200,2100,1660)).resize((860,700)),(1055,0))
for i,n in enumerate(['el0','el1.2']): o.paste(Image.open(f'pc-{n}.png').crop((700,300,1700,1300)).resize((350,350)),(1480,700+i*350))
o.save('kiyas.png')"
