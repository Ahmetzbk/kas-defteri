/* The day's card: a 9:16 picture of the finished workout to post (a story) or keep, in three looks:
   'sahne'  the figure with the day's muscles lit, the numbers and the groups that worked most (dark)
   'harita' the figure from the front and the back with the share of each muscle group (light)
   'seffaf' no background: the figure and the numbers, to lay over one's own photo
   The figure is taken from the stage as it stands (fotolar.on, and fotolar.arka from behind). */
import { HAREKETLER as H, GRUP, KAS } from './veri.js';
import { sayi } from './gelisim.js';
import { gunAd } from './program.js';
import { t, tarih, sayi as sayiYaz } from './dil.js';
import { agYaz, kgdan, kgMetin } from './birim.js';

const G = 1080;
const Y = 1920;
const YAZI = '-apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';
const MARKA = t('Kas Defteri'); // Boga outside Turkish
export const KALIPLAR = ['sahne', 'harita', 'seffaf'];
export const kalipAd = (k) => ({ sahne: t('Sahne'), harita: t('Kas haritası'), seffaf: t('Şeffaf') })[k];

const font = (c, agirlik, boy) => (c.font = `${agirlik} ${boy}px ${YAZI}`);
function yuvarlak(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
/* one line of text shrunk until it fits */
function sigdir(c, metin, x, y, en, boy, agirlik = 800) {
  let b = boy;
  do font(c, agirlik, b);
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
/* the figure fitted into a box, standing on its bottom */
function figur(c, foto, kutu) {
  if (!foto) return;
  const r = dolu(foto);
  const o = Math.min(kutu.w / r.w, kutu.h / r.h);
  const w = r.w * o;
  const h = r.h * o;
  c.drawImage(foto, r.x, r.y, r.w, r.h, kutu.x + (kutu.w - w) / 2, kutu.y + kutu.h - h, w, h);
}

/* what the card tells: the numbers, the records, each muscle group's share of the day's work */
export function kartVeri(o, k) {
  const sets = o.har.reduce((a, x) => a + x.set.length, 0);
  const dk = Math.max(1, Math.round((o.sn || 60) / 60));
  const ton = o.har.reduce((a, x) => a + x.set.reduce((b, y) => b + sayi(y.kg) * sayi(y.t), 0), 0);
  const top = Object.values(GRUP).reduce((a, g) => a + g.k.reduce((b, i) => b + (k[i] || 0), 0), 0) || 1;
  const gruplar = Object.values(GRUP)
    .map((g) => ({ ad: t(g.ad), v: g.k.reduce((b, i) => b + (k[i] || 0), 0) }))
    .filter((g) => g.v > 0)
    .map((g) => ({ ...g, pay: Math.round((g.v / top) * 100) }))
    .sort((a, b) => b.v - a.v);
  /* the single muscles, for the map: their share of all the day's muscle work */
  const hep = Object.entries(k).filter(([i]) => KAS[i]);
  const topK = hep.reduce((a, [, v]) => a + v, 0) || 1;
  const kaslar = hep
    .map(([i, v]) => ({ ad: t(KAS[i]), v, pay: Math.max(1, Math.round((v / topK) * 100)) }))
    .sort((a, b) => b.v - a.v);
  const sayilar = [
    [String(dk), t('dakika')],
    [String(sets), t('set')],
    ton ? [sayiYaz(Math.round(kgdan(ton))), kgMetin(t('kg yük'))] : [String(o.har.length), t('hareket')],
  ];
  return { sayilar, gruplar, kaslar, rekor: (o.rekor || []).slice(0, 3) };
}

function ust(c, o, renk, soluk) {
  c.textBaseline = 'alphabetic';
  c.fillStyle = renk;
  font(c, 800, 40);
  c.fillText(MARKA, 72, 118);
  c.fillStyle = soluk;
  font(c, 500, 34);
  c.textAlign = 'right';
  c.fillText(tarih(new Date(o.t), { day: 'numeric', month: 'long', weekday: 'long' }), G - 72, 118);
  c.textAlign = 'left';
}
function baslik(c, o, vurgu, renk, y = 232) {
  c.fillStyle = vurgu;
  font(c, 700, 34);
  if ('letterSpacing' in c) c.letterSpacing = '4px';
  c.fillText(t('Antrenman tamam').toLocaleUpperCase(), 72, y);
  if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.fillStyle = renk;
  sigdir(c, gunAd(o.ad || 'Bugün'), 72, y + 104, G - 144, 108);
}
/* three numbers in a row, thin lines between */
function sayiSirasi(c, sayilar, y, renk, soluk, cizgi) {
  const w = (G - 144) / 3;
  sayilar.forEach(([s, a], i) => {
    const x = 72 + i * w;
    if (i) {
      c.fillStyle = cizgi;
      c.fillRect(x, y - 92, 2, 128);
    }
    c.textAlign = 'center';
    c.fillStyle = renk;
    sigdir(c, s, x + w / 2, y, w - 40, 92);
    c.fillStyle = soluk;
    font(c, 500, 32);
    c.fillText(a, x + w / 2, y + 48);
  });
  c.textAlign = 'left';
}
/* a muscle group per line: name, bar, share */
function grupSatirlari(c, gruplar, y, n, renk, iz, dolgu) {
  const en = gruplar[0]?.pay || 1;
  for (const g of gruplar.slice(0, n)) {
    c.fillStyle = renk;
    sigdir(c, g.ad, 72, y, 400 - 72 - 24, 40, 600);
    c.textAlign = 'right';
    font(c, 700, 40);
    c.fillText(sayiYaz(g.pay / 100, { style: "percent" }), G - 72, y);
    c.textAlign = 'left';
    const bx = 400;
    const bw = G - 72 - 130 - bx;
    c.fillStyle = iz;
    yuvarlak(c, bx, y - 26, bw, 18, 9);
    c.fill();
    c.fillStyle = dolgu;
    yuvarlak(c, bx, y - 26, Math.max(18, (bw * g.pay) / en), 18, 9);
    c.fill();
    y += 76;
  }
  return y;
}
function rekorlar(c, rekor, y, vurgu, renk) {
  c.fillStyle = vurgu;
  font(c, 800, 36);
  c.fillText(rekor.length > 1 ? t('Yeni rekorlar') : t('Yeni rekor'), 72, y);
  for (const r of rekor) {
    y += 60;
    c.fillStyle = renk;
    font(c, 600, 38);
    c.fillText(t(H[r.h].ad), 72, y);
    c.textAlign = 'right';
    c.fillText(`${r.kg ? agYaz(r.kg) + ' × ' : ''}${r.t}`, G - 72, y);
    c.textAlign = 'left';
  }
  return y;
}
function alt(c, renk) {
  c.fillStyle = renk;
  font(c, 500, 30);
  c.textAlign = 'center';
  c.fillText(/kas-defteri/.test(location.host) ? location.host : MARKA, G / 2, Y - 64);
  c.textAlign = 'left';
}

function sahne(c, o, v, f) {
  c.fillStyle = '#121212';
  c.fillRect(0, 0, G, Y);
  const isik = c.createRadialGradient(G / 2, 860, 40, G / 2, 860, 640);
  isik.addColorStop(0, 'rgba(255,107,74,.42)');
  isik.addColorStop(0.55, 'rgba(200,50,26,.14)');
  isik.addColorStop(1, 'rgba(200,50,26,0)');
  c.fillStyle = isik;
  c.fillRect(0, 200, G, 1300);
  ust(c, o, '#fff', 'rgba(255,255,255,.6)');
  baslik(c, o, '#FF6B4A', '#fff');
  figur(c, f.on, { x: 120, y: 400, w: G - 240, h: 820 });
  sayiSirasi(c, v.sayilar, 1352, '#fff', 'rgba(255,255,255,.6)', 'rgba(255,255,255,.14)');
  if (v.rekor.length) rekorlar(c, v.rekor, 1520, '#FFB547', '#fff');
  else if (v.gruplar.length) {
    c.fillStyle = 'rgba(255,255,255,.6)';
    font(c, 700, 32);
    c.fillText(t('Bugün çalışan kaslar'), 72, 1500);
    grupSatirlari(c, v.gruplar, 1576, 3, '#fff', 'rgba(255,255,255,.12)', '#FF6B4A');
  }
  alt(c, 'rgba(255,255,255,.5)');
}

function harita(c, o, v, f) {
  c.fillStyle = '#F6F3EE';
  c.fillRect(0, 0, G, Y);
  ust(c, o, '#161616', 'rgba(22,22,22,.55)');
  baslik(c, o, '#C8321A', '#161616');
  /* front and back, side by side, on a soft floor */
  c.fillStyle = 'rgba(22,22,22,.05)';
  yuvarlak(c, 48, 380, G - 96, 860, 48);
  c.fill();
  const yari = (G - 96) / 2;
  figur(c, f.on, { x: 60, y: 430, w: yari - 24, h: 740 });
  figur(c, f.arka || f.on, { x: 48 + yari + 12, y: 430, w: yari - 24, h: 740 });
  c.fillStyle = 'rgba(22,22,22,.5)';
  font(c, 700, 28);
  c.textAlign = 'center';
  if ('letterSpacing' in c) c.letterSpacing = '3px';
  c.fillText(t('Ön').toLocaleUpperCase(), 48 + yari / 2, 1212);
  c.fillText(t('Arka').toLocaleUpperCase(), 48 + yari * 1.5, 1212);
  if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.textAlign = 'left';
  c.fillStyle = 'rgba(22,22,22,.6)';
  font(c, 500, 34);
  c.fillText(v.sayilar.map(([s, a]) => `${s} ${a}`).join('  ·  '), 72, 1300);
  c.fillStyle = '#161616';
  font(c, 800, 44);
  c.fillText(t('Hangi kas ne kadar çalıştı'), 72, 1392);
  grupSatirlari(c, v.kaslar, 1476, 5, '#161616', 'rgba(22,22,22,.08)', '#C8321A');
  alt(c, 'rgba(22,22,22,.45)');
}

function seffaf(c, o, v, f) {
  c.shadowColor = 'rgba(0,0,0,.55)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 2;
  baslik(c, o, '#FF6B4A', '#fff', 200);
  c.shadowColor = 'transparent';
  figur(c, f.on, { x: 140, y: 420, w: G - 280, h: 1040 });
  c.shadowColor = 'rgba(0,0,0,.55)';
  sayiSirasi(c, v.sayilar, 1600, '#fff', 'rgba(255,255,255,.85)', 'rgba(255,255,255,.35)');
  c.fillStyle = '#fff';
  font(c, 800, 34);
  c.textAlign = 'center';
  c.fillText(MARKA, G / 2, Y - 96);
  c.textAlign = 'left';
  c.shadowColor = 'transparent';
}

export async function kartCiz(o, k, fotolar = {}, kalip = 'sahne') {
  const f = fotolar instanceof HTMLCanvasElement ? { on: fotolar } : fotolar || {};
  const cv = document.createElement('canvas');
  cv.width = G;
  cv.height = Y;
  const c = cv.getContext('2d');
  ({ sahne, harita, seffaf })[KALIPLAR.includes(kalip) ? kalip : 'sahne'](c, o, kartVeri(o, k), f);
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
