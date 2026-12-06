/* A product by its barcode from Open Food Facts (ODbL): pure functions, no page. The product becomes an own food
   (D.kendiBesin, id 'off-<code>'), per 100 g like the rest; its name is someone else's text, shown escaped. */
import { katla } from './yemek.js';
import { t } from './dil.js';

/* the digits of a code, 8 to 14 of them, or null */
export function kodTemiz(s) {
  const k = String(s ?? '').replace(/[\s-]/g, '');
  return /^\d{8,14}$/.test(k) ? k : null;
}
export const offAdres = (kod) => `https://world.openfoodfacts.org/api/v2/product/${kod}.json?fields=product_name,product_name_tr,brands,nutriments,serving_size,serving_quantity,product_quantity,quantity`;

/* words that would cut a line in two or make it a quick kcal entry when the name is typed ("1 <name>") */
const KES = new Set(['ve', 'ile', 'sonra', 'arti', 'ayrica', 'yaninda', 'ustune', 'kcal', 'kkal', 'kalori', 'cal']);
/* a name the food reader takes whole: no commas, plus signs or brackets, no joining words, at most 60 letters */
export function adTemiz(s) {
  const w = String(s ?? '')
    .replace(/[\u0000-\u001f,;+&/\\()[\]{}|<>"]/g, ' ')
    .split(/\s+/)
    .filter((x) => x && !KES.has(katla(x)));
  let ad = '';
  for (const x of w) {
    if ((ad + ' ' + x).trim().length > 60) break;
    ad = (ad + ' ' + x).trim();
  }
  return ad || w.join(' ').slice(0, 60);
}
const sayi = (x) => {
  const v = typeof x === 'string' ? parseFloat(x.replace(',', '.')) : x;
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
};
const r1 = (x) => Math.round((x || 0) * 10) / 10;
/* the product's numbers as a food, or null when it has no energy (or one no food can have) */
export function offBesin(kod, p) {
  const n = p?.nutriments || {};
  const kj = sayi(n['energy-kj_100g']) ?? sayi(n.energy_100g);
  const k = sayi(n['energy-kcal_100g']) ?? (kj != null ? kj / 4.184 : null);
  if (k == null || k < 0 || k > 950) return null;
  const ad0 = adTemiz(p.product_name_tr || p.product_name);
  const marka = adTemiz(String(p.brands || '').split(',')[0]);
  /* the brand in brackets: shown, and optional when the name is typed */
  const ad = !ad0 ? t('Ürün {kod}', { kod }) : marka && !katla(ad0).includes(katla(marka)) && (ad0 + marka).length <= 58 ? `${ad0} (${marka})` : ad0;
  const pq = sayi(p.serving_quantity);
  const paket = sayi(p.product_quantity);
  const ml = /\d\s*(ml|cl|l)\b/i.test(String(p.serving_size || p.quantity || ''));
  /* "1 <product>": its serving; else the whole pack when it is a small one (a 39 g wafer); else 100 g, shown in grams
     beside it so it can be changed. The pack is always there as "paket" when its weight is known. */
  const pk = paket > 0 && paket <= 3000 ? [['paket', r1(paket)]] : [];
  const ol = pq > 0 && pq <= 3000 ? [['porsiyon', r1(pq)], ...pk] : pk.length && paket <= 300 ? pk : [['porsiyon', 100], ...pk];
  return {
    id: 'off-' + kod,
    ad,
    es: [],
    kat: 'ozel',
    k: Math.round(k),
    p: r1(sayi(n.proteins_100g)),
    c: r1(sayi(n.carbohydrates_100g)),
    y: r1(sayi(n.fat_100g)),
    lif: r1(sayi(n.fiber_100g)),
    ...(ml ? { ml: 1 } : {}),
    ol,
    kay: 'off',
    kod,
    kendi: 1,
  };
}
/* the answer of the lookup → { durum: 'tamam', besin } | 'yok' (not in the list) | 'kcal' (no energy) | 'yogun' (429/503) | 'hata' */
export function offCevap(kod, status, j) {
  if (status === 429 || status === 503) return { durum: 'yogun' };
  if (status === 404 || (status >= 200 && status < 300 && j && j.status === 0)) return { durum: 'yok' };
  if (!(status >= 200 && status < 300) || !j?.product) return { durum: 'hata' };
  const besin = offBesin(kod, j.product);
  return besin ? { durum: 'tamam', besin } : { durum: 'kcal' };
}
/* an own food already made for the code (found before, or written by hand after a scan) */
export const kodluBesin = (kendi, kod) => (kendi?.['off-' + kod] || Object.values(kendi || {}).find((b) => b?.kod === kod)) ?? null;
