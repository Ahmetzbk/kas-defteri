/* The expenditure the log shows: what was eaten on average over the last four weeks, less the energy of the weight
   gained (or plus the weight lost), at about 7700 kcal a kilo. Formulas guess; this measures, once there is enough:
   twelve fully logged days and four weigh-ins two weeks apart. Pure: no page, no data file. */
import { gunToplam, anahtarT } from './yemek.js';
import { t } from './dil.js';

const GUN = 86400000;
export const KG_KCAL = 7700;
export const ASGARI = { gun: 12, tarti: 4, aralik: 14 };

/* the slope of y over x by least squares */
function egim(n) {
  const mx = n.reduce((a, p) => a + p[0], 0) / n.length;
  const my = n.reduce((a, p) => a + p[1], 0) / n.length;
  let ust = 0;
  let alt = 0;
  for (const [x, y] of n) {
    ust += (x - mx) * (y - my);
    alt += (x - mx) ** 2;
  }
  return alt ? ust / alt : 0;
}

/* yemek: D.yemek, kilo: D.kilo [{t, kg}], simdi: now; esik: the kcal under which a day counts as not fully logged
   → { kcal, alim, haftalik, gun, tarti, guven: 'iyi'|'orta' } or { kcal: null, gun, tarti, eksik: 'gun'|'tarti'|'aralik'|'tuhaf' } */
export function harcamaTahmin(yemek, kilo, simdi, { gun: n = 28, esik = 1000 } = {}) {
  const bugun = new Date(simdi);
  bugun.setHours(0, 0, 0, 0);
  const bas = bugun.getTime() - n * GUN;
  /* today is not over: it does not count */
  const gunler = Object.entries(yemek || {})
    .map(([k, e]) => ({ t: anahtarT(k), k: gunToplam(e || []).k }))
    .filter((x) => x.t >= bas && x.t < bugun.getTime() && x.k >= esik);
  const tartilar = (kilo || []).filter((x) => x.t >= bas && x.t <= simdi && x.kg > 0).map((x) => [x.t / GUN, x.kg]);
  const ozet = { gun: gunler.length, tarti: tartilar.length };
  if (gunler.length < ASGARI.gun) return { kcal: null, ...ozet, eksik: 'gun' };
  if (tartilar.length < ASGARI.tarti) return { kcal: null, ...ozet, eksik: 'tarti' };
  const ts = tartilar.map((x) => x[0]);
  if (Math.max(...ts) - Math.min(...ts) < ASGARI.aralik) return { kcal: null, ...ozet, eksik: 'aralik' };
  const alim = gunler.reduce((a, x) => a + x.k, 0) / gunler.length;
  const e = egim(tartilar); // kg a day
  const kcal = alim - e * KG_KCAL;
  if (!(kcal >= 1200 && kcal <= 5000)) return { kcal: null, ...ozet, eksik: 'tuhaf' };
  return {
    kcal: Math.round(kcal / 10) * 10,
    alim: Math.round(alim / 10) * 10,
    haftalik: Math.round(e * 7 * 100) / 100,
    ...ozet,
    guven: gunler.length >= 21 && tartilar.length >= 8 ? 'iyi' : 'orta',
  };
}

/* the line that says what is missing */
export function eksikMetin(h) {
  if (!h || h.kcal) return '';
  if (h.eksik === 'gun') return t('Son 4 haftada tam yazılmış {gun} gün var; {asgari} gün olunca hesaplanır.', { gun: h.gun, asgari: ASGARI.gun });
  if (h.eksik === 'tarti') return t('Son 4 haftada {tarti} tartı var; en az {asgari} tartı gerekir.', { tarti: h.tarti, asgari: ASGARI.tarti });
  if (h.eksik === 'aralik') return t('Tartılar en az iki haftaya yayılınca hesaplanır.');
  return t('Kayıtlar tutarsız görünüyor (eksik yazılmış günler olabilir); şimdilik formül kullanılıyor.');
}
