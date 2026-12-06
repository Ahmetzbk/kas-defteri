/* The day's card: a 9:16 picture of the finished workout to post (a story) or keep.
   The figure is taken from the stage as it stands, with the day's muscles lit. */
import { HAREKETLER as H, KAS } from './veri.js';
import { sayi } from './gelisim.js';
import { gunAd } from './program.js';
import { t, tarih, sayi as sayiYaz } from './dil.js';

const G = 1080;
const Y = 1920;

function yuvarlak(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
/* one line of text shrunk until it fits */
function sigdir(c, metin, x, y, en, boy, agirlik = 800) {
  let b = boy;
  do c.font = `${agirlik} ${b}px Archivo, system-ui, sans-serif`;
  while (c.measureText(metin).width > en && (b -= 4) > 24);
  c.fillText(metin, x, y);
}

/* the part of the stage picture that has the figure (and its shadow) on it */
function dolu(cv) {
  const { width: w, height: h } = cv;
  const d = cv.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y += 2)
    for (let x = 0; x < w; x += 2)
      if (d[(y * w + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 <= x0 || y1 <= y0) return { x: 0, y: 0, w, h };
  const p = Math.round((y1 - y0) * 0.03);
  x0 = Math.max(0, x0 - p);
  y0 = Math.max(0, y0 - p);
  return { x: x0, y: y0, w: Math.min(w, x1 + p) - x0, h: Math.min(h, y1 + p) - y0 };
}

export async function kartCiz(o, k, foto) {
  try {
    await document.fonts.load('800 80px Archivo');
    await document.fonts.load('500 40px Archivo');
  } catch {}
  const cv = document.createElement('canvas');
  cv.width = G;
  cv.height = Y;
  const c = cv.getContext('2d');
  /* the stage's blue */
  const z = c.createRadialGradient(G / 2, Y * 0.36, 60, G / 2, Y * 0.4, Y * 0.75);
  z.addColorStop(0, '#5b82f0');
  z.addColorStop(0.6, '#2f52cc');
  z.addColorStop(1, '#16286e');
  c.fillStyle = z;
  c.fillRect(0, 0, G, Y);
  const zemin = c.createRadialGradient(G / 2, 1180, 10, G / 2, 1180, 420);
  zemin.addColorStop(0, 'rgba(255,255,255,.22)');
  zemin.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = zemin;
  c.fillRect(0, 900, G, 520);
  c.fillStyle = '#fff';
  c.textBaseline = 'alphabetic';
  if ('fontStretch' in c) c.fontStretch = 'expanded';
  c.font = '800 44px Archivo, system-ui, sans-serif';
  c.fillText('Kas Defteri', 72, 120);
  c.font = '500 36px Archivo, system-ui, sans-serif';
  c.globalAlpha = 0.85;
  const tarihYazi = tarih(new Date(o.t), { day: 'numeric', month: 'long', weekday: 'long' });
  c.textAlign = 'right';
  c.fillText(tarihYazi, G - 72, 120);
  c.textAlign = 'left';
  c.globalAlpha = 1;
  c.font = '500 44px Archivo, system-ui, sans-serif';
  c.fillText(t('Antrenman tamam'), 72, 236);
  sigdir(c, gunAd(o.ad || 'Bugün'), 72, 340, G - 144, 104);
  if ('fontStretch' in c) c.fontStretch = 'normal';
  /* the figure, fitted into the middle */
  if (foto) {
    const r = dolu(foto);
    const kutu = { x: 90, y: 390, w: G - 180, h: 870 };
    const o2 = Math.min(kutu.w / r.w, kutu.h / r.h);
    const w = r.w * o2;
    const h = r.h * o2;
    c.drawImage(foto, r.x, r.y, r.w, r.h, kutu.x + (kutu.w - w) / 2, kutu.y + kutu.h - h, w, h);
  }
  /* the numbers */
  const sets = o.har.reduce((a, x) => a + x.set.length, 0);
  const dk = Math.max(1, Math.round((o.sn || 60) / 60));
  const ton = o.har.reduce((a, x) => a + x.set.reduce((b, y) => b + sayi(y.kg) * sayi(y.t), 0), 0);
  const kutular = [
    [String(dk), t('dakika')],
    [String(sets), t('set')],
    ...(ton ? [[sayiYaz(Math.round(ton)), t('kg yük')]] : [[String(o.har.length), t('hareket')]]),
  ];
  const kw = (G - 144 - 2 * 24) / 3;
  kutular.forEach(([s, a], i) => {
    const x = 72 + i * (kw + 24);
    c.fillStyle = 'rgba(10,18,52,.55)';
    yuvarlak(c, x, 1290, kw, 170, 36);
    c.fill();
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    sigdir(c, s, x + kw / 2, 1385, kw - 40, 76);
    c.font = '500 34px Archivo, system-ui, sans-serif';
    c.globalAlpha = 0.8;
    c.fillText(a, x + kw / 2, 1432);
    c.globalAlpha = 1;
  });
  c.textAlign = 'left';
  /* records, else the muscles that worked most */
  let y = 1540;
  const rek = (o.rekor || []).slice(0, 3);
  if (rek.length) {
    c.fillStyle = '#ffc22e';
    c.font = '800 38px Archivo, system-ui, sans-serif';
    c.fillText(rek.length > 1 ? t('Yeni rekorlar') : t('Yeni rekor'), 72, y);
    c.fillStyle = '#fff';
    for (const r of rek) {
      y += 62;
      c.font = '600 40px Archivo, system-ui, sans-serif';
      c.fillText(t(H[r.h].ad), 72, y);
      c.textAlign = 'right';
      c.fillText(`${r.kg ? r.kg + ' kg × ' : ''}${r.t}`, G - 72, y);
      c.textAlign = 'left';
    }
  } else {
    const l = Object.entries(k)
      .filter(([i]) => KAS[i])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([i]) => t(KAS[i]));
    if (l.length) {
      c.font = '800 38px Archivo, system-ui, sans-serif';
      c.fillStyle = '#ffc22e';
      c.fillText(t('Bugün çalışan kaslar'), 72, y);
      c.fillStyle = '#fff';
      c.font = '600 42px Archivo, system-ui, sans-serif';
      y += 66;
      let x = 72;
      for (const m of l) {
        const w = c.measureText(m).width + 48;
        if (x + w > G - 72) {
          x = 72;
          y += 84;
        }
        c.fillStyle = 'rgba(255,255,255,.16)';
        yuvarlak(c, x, y - 46, w, 66, 33);
        c.fill();
        c.fillStyle = '#fff';
        c.fillText(m, x + 24, y);
        x += w + 16;
      }
    }
  }
  c.font = '500 32px Archivo, system-ui, sans-serif';
  c.globalAlpha = 0.7;
  c.textAlign = 'center';
  c.fillText(/kas-defteri/.test(location.host) ? location.host : 'Kas Defteri', G / 2, Y - 64);
  return cv;
}

/* to the share sheet on a phone (a story, a chat), else a download */
export async function kartPaylas(cv, ad) {
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
  if (!blob) return false;
  const dosya = new File([blob], `kas-defteri-${new Date().toISOString().slice(0, 10)}.png`, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [dosya] })) {
    try {
      await navigator.share({ files: [dosya], title: ad });
      return true;
    } catch (e) {
      if (e?.name === 'AbortError') return false;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(dosya);
  a.download = dosya.name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
