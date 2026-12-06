/* What was eaten, read from plain words, and the day's numbers: pure functions, no page, no data file.
   A food (see besin-veri.js): { id, ad, es: [other names], kat, k, p, c, y, lif?, ml?, ol: [[portion, grams], ...] }, all per
   100 g (100 ml when ml: 1); the first portion is the default ("1 muz" = 1 adet).
   An entry in D.yemek['YYYY-MM-DD']: { t, ogun, ad, besin, miktar, birim, g, k, p, c, y } (t: when it was written, also its key). */

import { t, sayi, DIL } from './dil.js';

const GUN = 86400000;

/* ---------------------------------------------------------------- words */
/* Turkish lower case, folded to plain letters: "Göğsü" → "gogsu" */
const KATLA = { ı: 'i', i̇: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u', é: 'e' };
export const katla = (s) =>
  String(s ?? '')
    .toLocaleLowerCase('tr')
    .replace(/[ışğüöçâîûé]|i̇/g, (c) => KATLA[c] || c)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
/* words; "1,5", "1.5" and "1/2" stay whole */
const kelimeler = (s) =>
  katla(s)
    .replace(/(\d)[.,](\d)/g, '$1\u0001$2')
    .replace(/(\d)\/(\d)/g, '$1\u0002$2')
    .replace(/[^\p{L}\p{N}½¼¾⅓⅔\u0001\u0002\s]+/gu, ' ')
    .replace(/\u0001/g, ',')
    .replace(/\u0002/g, '/')
    .split(/\s+/)
    .filter(Boolean);
/* a rough stem: plural and the compound ending go, a softened last consonant comes back ("ekmeği" → "ekmek", "muzlar" → "muz").
   "-li / -lu / -siz" (with, without) are kept: "yumurtalı" is not "yumurta". */
function kok(w) {
  let s = w;
  if (s.length >= 6 && /(lar|ler)$/.test(s)) s = s.slice(0, -3);
  if (s.length >= 5 && /(si|su)$/.test(s)) s = s.slice(0, -2);
  else if (s.length >= 4 && /[^aeiou][iu]$/.test(s) && !/(li|lu)$/.test(s)) s = s.slice(0, -1);
  if (s.length >= 3) s = s.replace(/g$/, 'k').replace(/b$/, 'p').replace(/d$/, 't');
  return s;
}
/* edits between two words (adjacent swaps count as one) */
function uzak(a, b, en = 2) {
  if (Math.abs(a.length - b.length) > en) return en + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}
const ekli = (a, b) => a.length > b.length && a.startsWith(b) && /^(li|lu|siz|suz)/.test(a.slice(b.length));
/* how alike two words are: 1 same, 0.9 a small typo, 0 not */
/* the vocabulary is fixed and people type the same words: remember the answers */
const BENZER = new Map();
function benzer(a, b) {
  const k = a + '|' + b;
  let v = BENZER.get(k);
  if (v === undefined) {
    if (BENZER.size > 300000) BENZER.clear();
    BENZER.set(k, (v = benzer0(a, b)));
  }
  return v;
}
function benzer0(a, b) {
  if (a === b || kok(a) === kok(b)) return 1;
  if (ekli(a, b) || ekli(b, a)) return 0;
  const n = Math.min(a.length, b.length);
  const izin = n >= 9 ? 2 : n >= 4 ? 1 : 0;
  return izin && uzak(a, b, izin) <= izin ? 0.9 : 0;
}

/* ---------------------------------------------------------------- amounts and units */
const SAYI = { bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yarim: 0.5, ceyrek: 0.25 };
/* spoken numbers come as words: "yüz elli" = 150, "iki yüz" = 200, "on iki" = 12 */
const ONLAR = { on: 10, yirmi: 20, otuz: 30, kirk: 40, elli: 50, altmis: 60, yetmis: 70, seksen: 80, doksan: 90 };
const BIRLER = { bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9 };
const sayiKelime = (w) => w in ONLAR || w in BIRLER || w === 'yuz' || w === 'bin';
/* a run of number words at the start → [value, words used]; [null, 0] when there is none */
function sayiOku(w) {
  let top = 0;
  let cur = 0;
  let i = 0;
  let son = null; // what the last word was: 'b' ones, 'o' tens, 'y' hundred, 'k' thousand
  for (; i < w.length; i++) {
    const x = w[i];
    if (x in BIRLER && son !== 'b') (cur += BIRLER[x]), (son = 'b');
    else if (x in ONLAR && (son === null || son === 'y' || son === 'k')) (cur += ONLAR[x]), (son = 'o');
    else if (x === 'yuz' && (son === null || son === 'b') && cur < 10) (cur = (cur || 1) * 100), (son = 'y');
    else if (x === 'bin' && son !== 'k') (top += (cur || 1) * 1000), (cur = 0), (son = 'k');
    else break;
  }
  return i ? [top + cur, i] : [null, 0];
}
const KESIR = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };
/* the general table: a unit's grams (or ml) when the food has no portion of that name; null = the food's default portion */
export const BIRIM = [
  [['su bardagi', 'su bardak'], 'su bardağı', 200],
  [['cay bardagi', 'cay bardak'], 'çay bardağı', 100],
  [['yemek kasigi', 'yemek kasik', 'yk'], 'yemek kaşığı', 15],
  [['tatli kasigi', 'tatli kasik'], 'tatlı kaşığı', 10],
  [['cay kasigi', 'cay kasik', 'ck'], 'çay kaşığı', 5],
  [['gram', 'gr', 'g'], 'g', 1],
  [['kilogram', 'kilo', 'kg'], 'kg', 1000],
  [['mililitre', 'ml'], 'ml', 1],
  [['litre', 'lt', 'l'], 'l', 1000],
  [['adet', 'tane'], 'adet', null],
  [['dilim'], 'dilim', 30],
  [['kase'], 'kase', 250],
  [['bardak'], 'bardak', 200],
  [['fincan'], 'fincan', 70],
  [['porsiyon', 'porsyon'], 'porsiyon', null],
  [['tabak'], 'tabak', 300],
  [['avuc'], 'avuç', 30],
  [['kepce'], 'kepçe', 100],
  [['olcek', 'scoop'], 'ölçek', 30],
  [['kutu'], 'kutu', 330],
  [['paket'], 'paket', null],
];
/* the same portion under other names */
const ES_BIRIM = { 'su bardagi': ['bardak'], bardak: ['su bardagi'], adet: ['tane'], tane: ['adet'] };
const OLCU = { g: 'g', kg: 'g', ml: 'ml', l: 'ml' };

/* a number at the start of the words: "2", "1,5", "1.5", "½", "1½", "bir buçuk", "yarım", "2 buçuk" → [amount, words left] */
function miktarAl(w) {
  let i = 0;
  let n = null;
  const m = /^(\d+(?:[.,]\d+)?)?([½¼¾⅓⅔])?$/.exec(w[0] || '');
  if (m && (m[1] || m[2])) {
    n = (m[1] ? parseFloat(m[1].replace(',', '.')) : 0) + (m[2] ? KESIR[m[2]] : 0);
    i = 1;
  } else if (/^\d+\/\d+$/.test(w[0] || '')) {
    const [a, b] = w[0].split('/').map(Number);
    if (b) n = a / b;
    i = 1;
  } else if (sayiKelime(w[0])) {
    [n, i] = sayiOku(w);
  } else if (w[0] in SAYI && !(w[0] === 'yarim' && w[1] === 'yagli')) {
    n = SAYI[w[0]];
    i = 1;
  }
  if (n == null) return [null, w];
  if (w[i] === 'bucuk' || w[i] === 'bucuk.') {
    n += 0.5;
    i++;
  } else if (w[i] === 'yarim' && n >= 1 && Number.isInteger(n)) {
    n += 0.5;
    i++;
  }
  return [n, w.slice(i)];
}
/* the longest unit at the start of the words → [unit row, words left] */
function birimAl(w) {
  for (const n of [2, 1]) {
    if (w.length <= n - 1) continue;
    const s = w.slice(0, n).join(' ');
    for (const b of BIRIM) if (b[0].includes(s)) return [b, w.slice(n)];
  }
  return [null, w];
}

/* ---------------------------------------------------------------- foods */
const hazir = new WeakMap();
/* each food's names as words, the words in brackets optional ("Süt (yarım yağlı)") */
function adlar(b) {
  let a = hazir.get(b);
  if (a) return a;
  a = [b.ad, ...(b.es || [])].filter(Boolean).map((s) => {
    const ana = kelimeler(String(s).replace(/\([^)]*\)/g, ' '));
    const sec = kelimeler((String(s).match(/\(([^)]*)\)/g) || []).join(' '));
    return { ana, sec, bitisik: ana.join('') };
  });
  hazir.set(b, a);
  return a;
}
/* how well the words q name the food b, 0..100 */
function puan(q, b) {
  const qb = q.join('');
  let en = 0;
  for (const { ana, sec, bitisik } of adlar(b)) {
    if (!ana.length) continue;
    if (qb === bitisik || (q.length !== ana.length && qb.length >= 5 && benzer(qb, bitisik) === 1)) {
      en = Math.max(en, 100 - sec.length);
      continue;
    }
    const tum = [...ana, ...sec];
    let mq = 0;
    let ceza = 0;
    let yakin = 0;
    for (const w of q) {
      let s = 0;
      for (const x of tum) s = Math.max(s, benzer(w, x));
      if (s) {
        mq++;
        ceza += s < 1 ? 3 : 0;
      } else if (tum.some((x) => Math.min(x.length, w.length) >= 3 && (x.startsWith(w.slice(0, 4)) || w.startsWith(x.slice(0, 4))))) yakin++;
    }
    const mn = ana.filter((x) => q.some((w) => benzer(w, x))).length;
    const secBos = sec.filter((x) => !q.some((w) => benzer(w, x))).length;
    let p = 0;
    if (mn === ana.length) p = 60 + 40 * (mq / q.length) - ceza - secBos;
    else if (mq === q.length) p = 40 + 10 * (mn / ana.length) - ceza;
    else p = 30 * (mq / q.length) * (mn / ana.length) + 8 * (yakin / q.length);
    en = Math.max(en, p);
  }
  return en;
}
/* own foods first: an object by id or a list */
const liste = (besinler, kendi) => [...(Array.isArray(kendi) ? kendi : Object.values(kendi || {})), ...(besinler || [])];
export const besinBul = (id, besinler, kendi) => (id == null ? null : id === 'hizli' ? HIZLI : liste(besinler, kendi).find((b) => b.id === id) || null);
/* every food's score for the words, remembered while the lists stay the same */
let PUAN = { besinler: null, kendi: null, m: new Map() };
function puanlar(w, besinler, kendi) {
  /* own foods are an object changed in place (or a new empty one each time): known by their contents */
  const ki = JSON.stringify(liste([], kendi).map((b) => [b.id, b.ad, b.es]));
  if (PUAN.besinler !== besinler || PUAN.kendi !== ki || PUAN.m.size > 500) PUAN = { besinler, kendi: ki, m: new Map() };
  const k = w.join(' ');
  let l = PUAN.m.get(k);
  if (!l) PUAN.m.set(k, (l = liste(besinler, kendi).map((b, i) => ({ b, p: puan(w, b) - i * 1e-6 }))));
  return l;
}
/* the best score any food gets for the words */
const enIyi = (w, besinler, kendi) => (w.length ? Math.max(0, ...puanlar(w, besinler, kendi).map((x) => x.p)) : 0);
/* the best food for the words, and the next ones → { besin, adaylar } */
export function besinAra(q, besinler, kendi) {
  const w = Array.isArray(q) ? q : kelimeler(q);
  if (!w.length) return { besin: null, adaylar: [] };
  const l = puanlar(w, besinler, kendi)
    .filter((x) => x.p > 4)
    .sort((x, y) => y.p - x.p);
  const [a, b] = l;
  const tamam = a && (a.p >= 65 || (a.p >= 44 && (!b || b.p < a.p - 3)));
  return { besin: tamam ? a.b.id : null, adaylar: l.slice(tamam ? 1 : 0, tamam ? 4 : 5).map((x) => x.b.id) };
}

/* the grams of one `birim` of the food: its own portion of that name, else the general table, else the default portion */
export function porsiyonG(b, birim) {
  const ol = b?.ol?.length ? b.ol : [['porsiyon', 100]];
  if (!birim) return ol[0][1];
  const k = katla(birim);
  const ad = [k, ...(ES_BIRIM[k] || [])];
  const kendi = ol.find(([x]) => ad.includes(katla(x)));
  if (kendi) return kendi[1];
  if (OLCU[k]) return k === 'kg' || k === 'l' ? 1000 : 1;
  const g = BIRIM.find((x) => x[1] === birim || x[0].includes(k));
  return g?.[2] ?? ol[0][1];
}
/* the numbers of an amount of a food */
const r1 = (x) => Math.round(x * 10 + 1e-9) / 10; // 1.05 is 1.0499... in floats
export function hesapla(b, miktar, birim) {
  if (!b) return { g: 0, k: 0, p: 0, c: 0, y: 0 };
  const g = Math.round(miktar * porsiyonG(b, birim) * 10) / 10;
  const f = g / 100;
  return { g, k: Math.round(b.k * f), p: r1((b.p || 0) * f), c: r1((b.c || 0) * f), y: r1((b.y || 0) * f) };
}
/* A unit's name for the page ("dilim" → "slice"/"slices"): the stored name stays Turkish. A portion called "yarım" or
   "çeyrek" has its own key, since those words as amounts are written as ½ and ¼ outside Turkish. */
const BIRIM_ANAHTAR = { yarım: 'yarım adet', çeyrek: 'çeyrek adet' };
export const birimAd = (birim, n = 1) => t(DIL === 'tr' ? birim : BIRIM_ANAHTAR[birim] || birim, { n });
/* "1 adet", "200 g", "1,5 porsiyon", "yarım ekmek" */
export const miktarYaz = (miktar, birim) => `${miktar === 0.5 ? t('yarım') : miktar === 0.25 ? t('çeyrek') : sayi(Math.round(miktar * 100) / 100, { useGrouping: false })} ${birimAd(birim, miktar)}`;
/* the step of the ± buttons for a unit */
export const adim = (birim) => (birim === 'g' || birim === 'ml' ? 10 : birim === 'kcal' ? 50 : 0.5);
/* one press of − or +: grams by 10 (5 at 20 or less), kcal by 50, portions by a half (a quarter at one or less);
   never under the smallest step, so less than half a portion can be told */
export function adimla(birim, miktar, yon) {
  const ince = birim === 'g' || birim === 'ml';
  const alt = yon < 0 ? miktar <= (ince ? 20 : 1) : miktar < (ince ? 20 : 1);
  const a = ince ? (alt ? 5 : 10) : birim === 'kcal' ? 50 : alt ? 0.25 : 0.5;
  const en = ince ? 5 : birim === 'kcal' ? 10 : 0.25;
  return Math.max(en, Math.round((miktar + yon * a) * 100) / 100);
}

/* ---------------------------------------------------------------- reading a line */
/* "1 muz, 2 yumurta ve yarım ekmek" → [{ ham, besin, adaylar, miktar, birim, g, k, p, c, y, ad }]
   besin is the food's id, or null with up to five candidates in adaylar */
export const parcala = (metin) =>
  String(metin ?? '')
    .split(/\n|;|\+|(?<!\d),|,(?!\d)|\s+(?:ve|ile|bir de)\s+|\s&\s/i)
    .map((s) => s.trim())
    .filter(Boolean);
/* Speech has no commas: "iki yumurta bir muz yarım ekmek". A part is cut again before an amount that follows a
   food's name and has a food after it ("tavuk göğsü 150 gram" stays whole: nothing follows the amount). */
const AYRAC = /\s+(?:sonra|bir de|artı|arti|ayrıca|ayrica|yanında|yaninda|üstüne|ustune)\s+/gi;
function miktarBas(f, i) {
  const w = f.slice(i);
  const x = w[0];
  if (!x) return 0;
  if (x === 'yarim' && w[1] === 'yagli') return 0;
  if (!/^\d/.test(x) && !/^[½¼¾⅓⅔]$/.test(x) && !(x in SAYI) && !sayiKelime(x)) return 0;
  const [n, kalan] = miktarAl(w);
  if (n == null) return 0;
  const [, sonra] = birimAl(kalan);
  return w.length - sonra.length; // words of the amount and its unit
}
function sesBol(ham) {
  const ham2 = ham.replace(/(\d)(?=[a-zçğıöşü])/gi, '$1 ');
  const r = ham2.split(/\s+/).filter(Boolean);
  const f = r.map((x) => kelimeler(x).join(' '));
  if (f.some((x) => !x || x.includes(' '))) return [ham];
  const out = [];
  let bas = 0;
  let ad = false; // a food's word in the part so far
  for (let i = 0; i < f.length; ) {
    const m = miktarBas(f, i);
    if (m) {
      if (ad && i + m < f.length && !miktarBas(f, i + m)) {
        out.push(r.slice(bas, i).join(' '));
        bas = i;
        ad = false;
      }
      i += m;
    } else {
      ad = true;
      i++;
    }
  }
  out.push(r.slice(bas).join(' '));
  return out;
}
/* "350 kcal", "tost 350 kalori": a quick entry of calories alone */
export const HIZLI = { id: 'hizli', ad: 'Hızlı kalori', es: [], kat: 'diger', k: 100, p: 0, c: 0, y: 0, ol: [['kcal', 1]] };
const KCAL = /^(?:(.*?)\s+)?(\d+(?:[.,]\d+)?)\s*(?:kcal|kkal|kalori|cal)\b\s*(.*)$/i;
function hizliCoz(ham) {
  const m = KCAL.exec(ham.trim());
  if (!m) return null;
  const n = Math.round(parseFloat(m[2].replace(',', '.')));
  if (!(n > 0) || n > 5000) return null;
  const ad = `${m[1] || ''} ${m[3] || ''}`.trim();
  return { ham, besin: 'hizli', ad: ad ? ad[0].toLocaleUpperCase('tr') + ad.slice(1) : HIZLI.ad, adaylar: [], miktar: n, birim: 'kcal', ...hesapla(HIZLI, n, 'kcal') };
}
/* two foods said one after the other with no amount between ("peynir çay"): cut when the whole is not a food's
   name but each half is */
/* the words are a food's name as they stand, an amount before them or not ("Üçü bir arada", "çay 1 şekerli") */
function adMi(ham, besinler, kendi) {
  const w = kelimeler(ham);
  return enIyi(w, besinler, kendi) >= 90 || enIyi(w.slice(miktarBas(w, 0)), besinler, kendi) >= 90;
}
function ikiAd(ham, besinler, kendi) {
  const x = tekCoz(ham, besinler, kendi);
  const r = ham.replace(/(\d)(?=[a-zçğıöşü])/gi, '$1 ').split(/\s+/).filter(Boolean);
  const f = r.map((y) => kelimeler(y).join(' '));
  if (f.some((y) => !y || y.includes(' '))) return [x];
  /* the food's words: without the amount before or after them */
  const bas = miktarBas(f, 0);
  let son = f.length;
  for (let i = bas + 1; i < f.length; i++) if (miktarBas(f, i) === f.length - i) (son = i), (i = f.length);
  if (son - bas < 2 || son < f.length || enIyi(f.slice(bas, son), besinler, kendi) >= 90) return [x];
  for (let k = son - 1; k > bas; k--) {
    if (enIyi(f.slice(k, son), besinler, kendi) < 80 || enIyi(f.slice(bas, k), besinler, kendi) < 80) continue;
    return [tekCoz(r.slice(0, k).join(' '), besinler, kendi), tekCoz(r.slice(k).join(' '), besinler, kendi)];
  }
  return [x];
}
export function yemekCoz(metin, besinler, kendi) {
  return parcala(String(metin ?? '').replace(AYRAC, ', '))
    .flatMap((ham) => (KCAL.test(ham.trim()) || adMi(ham, besinler, kendi) ? [ham] : sesBol(ham)))
    .flatMap((ham) => {
      const h = hizliCoz(ham);
      return h ? [h] : ikiAd(ham, besinler, kendi);
    });
}
function tekCoz(ham, besinler, kendi) {
  /* "200gr", "1,5kg", "2x" are split into the number and the rest */
  let w = kelimeler(ham.replace(/(\d)(?=[a-zçğıöşü])/gi, '$1 ').replace(/(\d)\s*x\b/gi, '$1'));
  let [miktar, r] = miktarAl(w);
  const r0 = r;
  let bir = null;
  [bir, r] = birimAl(r);
  /* a unit with nothing after it is a food's name ("kase" alone) */
  if (bir && !r.length) {
    r = r0;
    bir = null;
  }
  /* "tavuk göğsü 150 g", "yumurta 2" */
  if (miktar == null && r.length > 1) {
    for (let i = r.length - 1; i > 0; i--) {
      const [m, sonra] = miktarAl(r.slice(i));
      if (m == null) continue;
      const [b2, kalan] = birimAl(sonra);
      if (kalan.length) continue;
      miktar = m;
      bir = bir || b2;
      r = r.slice(0, i);
      break;
    }
  }
  let ara = besinAra(r, besinler, kendi);
  /* a portion of the food's own ("1 büyük muz", "1 orta elma"): the first word, when the rest is a food that has it */
  let kendiBirim = null;
  if (!bir && r.length > 1) {
    const ikinci = besinAra(r.slice(1), besinler, kendi);
    const b = ikinci.besin && besinBul(ikinci.besin, besinler, kendi);
    const o = b?.ol?.find(([x]) => katla(x) === r[0]);
    if (o && (!ara.besin || ara.besin === ikinci.besin)) {
      ara = ikinci;
      kendiBirim = o[0];
    }
  }
  const b = besinBul(ara.besin, besinler, kendi);
  if (miktar == null) miktar = 1;
  let birim;
  if (kendiBirim) birim = kendiBirim;
  else if (bir && OLCU[bir[1]]) {
    birim = OLCU[bir[1]];
    if (bir[1] === 'kg' || bir[1] === 'l') miktar *= 1000;
  } else if (bir) {
    /* the food's own name for that portion when it has one ("bardak" → its "su bardağı") */
    const ad = [bir[1], ...bir[0]].map(katla).flatMap((x) => [x, ...(ES_BIRIM[x] || [])]);
    const o = b?.ol?.find(([x]) => ad.includes(katla(x)));
    birim = o ? o[0] : bir[2] == null && b?.ol?.length && bir[1] !== 'porsiyon' ? b.ol[0][0] : bir[1];
  } else {
    birim = b?.ol?.length ? b.ol[0][0] : 'porsiyon';
    /* "yarım ekmek", "çeyrek ekmek": a part of the whole loaf when the food has one, not of a slice */
    if (miktar < 1 && b?.ol) {
      const tam = b.ol.find(([x]) => ['tam', 'butun', 'somun'].includes(katla(x)));
      const yar = b.ol.find(([x]) => katla(x) === 'yarim');
      if (tam) birim = tam[0];
      else if (yar) {
        birim = yar[0];
        miktar *= 2;
      }
    }
    /* "10 badem": many of a small thing are pieces, not handfuls */
    const tane = b?.ol?.find(([x]) => ['adet', 'tane'].includes(katla(x)));
    if (miktar >= 5 && tane) birim = tane[0];
  }
  miktar = Math.round(miktar * 1000) / 1000;
  return { ham, besin: b ? b.id : null, ad: b ? b.ad : ham, adaylar: ara.adaylar, miktar, birim, ...hesapla(b, miktar, birim) };
}

/* ---------------------------------------------------------------- targets */
export const AKTIVITE = [
  [1.2, t('Masa başı'), t('Az hareket, spor yok')],
  [1.375, t('Haftada 1-3 gün'), t('Hafif antrenman')],
  [1.55, t('Haftada 3-5 gün'), t('Düzenli antrenman')],
  [1.725, t('Her gün, ağır'), t('Ağır antrenman ya da bedenen ağır iş')],
];
const on = (x) => Math.round(x / 10) * 10;
const bes = (x) => Math.round(x / 5) * 5;
/* D.beden { boy, yas, cins 'e'|'k', aktivite, hedef 'ver'|'koru'|'al' } and the body weight → the day's target, or null.
   BMR by Mifflin-St Jeor; TDEE = BMR × activity; ver = TDEE − 400 but never under BMR or 1500 (e) / 1200 (k);
   al = TDEE + 250. Protein 1.8 g/kg (2.0 when losing), fat 25% of kcal, carbohydrate the rest. kcal to 10, grams to 5. */
export function hedefHesap(beden, kilo) {
  const { boy, yas, cins, aktivite, hedef } = beden || {};
  if (!(boy > 0 && yas > 0 && kilo > 0 && aktivite > 0) || !['e', 'k'].includes(cins) || !['ver', 'koru', 'al'].includes(hedef)) return null;
  const bmr = 10 * kilo + 6.25 * boy - 5 * yas + (cins === 'e' ? 5 : -161);
  const formul = bmr * aktivite;
  /* the expenditure measured from the log (harcama.js), when the person chose to use it */
  const olcum = beden.olcum >= 1200 && beden.olcum <= 5000 ? beden.olcum : null;
  const tdee = olcum || formul;
  let kcal = tdee;
  let taban = false;
  if (hedef === 'ver') {
    const alt = Math.max(bmr, cins === 'e' ? 1500 : 1200);
    kcal = tdee - 400;
    if (kcal < alt) {
      kcal = alt;
      taban = true;
    }
  } else if (hedef === 'al') kcal = tdee + 250;
  kcal = on(kcal);
  const pK = hedef === 'ver' ? 2 : 1.8;
  const p = bes(pK * kilo);
  const y = bes((kcal * 0.25) / 9);
  const c = Math.max(0, bes((kcal - p * 4 - y * 9) / 4));
  return { bmr: on(bmr), tdee: on(tdee), formul: on(formul), olcum: !!olcum, kcal, p, c, y, pK, taban };
}

/* ---------------------------------------------------------------- days */
const iki = (n) => String(n).padStart(2, '0');
export const gunAnahtar = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
};
export const anahtarT = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
};
/* a day moved by n days (calendar days, so a clock change does not skip one) */
export const gunKaydir = (k, n) => {
  const d = new Date(anahtarT(k));
  d.setDate(d.getDate() + n);
  return gunAnahtar(d.getTime());
};
/* the meal by the hour */
export const ogunSaat = (t) => {
  const h = new Date(t).getHours();
  return h >= 4 && h < 11 ? 'kahvalti' : h >= 11 && h < 16 ? 'ogle' : h >= 17 && h < 22 ? 'aksam' : 'ara';
};
/* the meals' names as shown; the keys are what is stored */
export const OGUN = [['kahvalti', t('Kahvaltı')], ['ogle', t('Öğle')], ['aksam', t('Akşam')], ['ara', t('Ara öğün')]];
/* a day's sums */
export function gunToplam(l) {
  const t = { k: 0, p: 0, c: 0, y: 0 };
  for (const e of l || []) for (const x in t) t[x] += +e[x] || 0;
  return { k: Math.round(t.k), p: r1(t.p), c: r1(t.c), y: r1(t.y) };
}
/* the foods eaten most in the last `gun` days, with the amount used last: [{ besin, ad, miktar, birim, say }] */
export function enCok(yemek, simdi, gun = 14, n = 8) {
  const sinir = gunAnahtar(simdi - (gun - 1) * GUN);
  const m = new Map();
  for (const k of Object.keys(yemek || {}).sort()) {
    if (k < sinir || k > gunAnahtar(simdi)) continue;
    for (const e of [...yemek[k]].sort((a, b) => a.t - b.t)) {
      if (!e.besin) continue;
      const x = m.get(e.besin) || { besin: e.besin, ad: e.ad, say: 0 };
      Object.assign(x, { ad: e.ad, miktar: e.miktar, birim: e.birim, say: x.say + 1, son: e.t });
      m.set(e.besin, x);
    }
  }
  return [...m.values()]
    .sort((a, b) => b.say - a.say || b.son - a.son)
    .slice(0, n)
    .map(({ son, ...x }) => x);
}
/* the Monday of a day */
const pzt = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};
/* the last `n` weeks, oldest first: the average kcal and protein per day, over the days something was written */
export function haftaOrt(yemek, simdi, n = 4) {
  const h0 = pzt(simdi);
  const l = Array.from({ length: n }, (_, i) => {
    const d = new Date(h0);
    d.setDate(d.getDate() - (n - 1 - i) * 7);
    return { t: d.getTime(), k: 0, p: 0, gun: 0 };
  });
  for (const [k, e] of Object.entries(yemek || {})) {
    if (!e?.length) continue;
    const t = anahtarT(k);
    if (t > simdi) continue;
    const w = l.find((x) => x.t === pzt(t));
    if (!w) continue;
    const s = gunToplam(e);
    w.k += s.k;
    w.p += s.p;
    w.gun++;
  }
  return l.map((x) => ({ t: x.t, gun: x.gun, k: x.gun ? Math.round(x.k / x.gun) : 0, p: x.gun ? Math.round(x.p / x.gun) : 0 }));
}

/* ---------------------------------------------------------------- two copies into one (hesap.js) */
export const YEMEK_GUN = 400;
/* keep the last `n` days */
export function yemekKirp(yemek, n = YEMEK_GUN) {
  const k = Object.keys(yemek || {}).sort();
  const o = {};
  for (const x of k.slice(-n)) if (yemek[x]?.length) o[x] = yemek[x];
  return o;
}
/* saved meals, D.ogunlerim = { id: { ad, l: [items], t } }; a deleted one stays as { sil: 1, t } so a merge does not bring
   it back. By key, the newer t wins (the same t: the side changed later); at most 30 kept, and the 60 newest deletions */
export const OGUNLERIM_EN = 30;
export const ogunlerimListe = (o) =>
  Object.entries(o || {})
    .filter(([, v]) => v && !v.sil && v.l?.length)
    .map(([id, v]) => ({ id, ...v }))
    .sort((x, y) => String(x.ad).localeCompare(String(y.ad), 'tr'));
export function ogunlerimKirp(o) {
  const l = Object.entries(o || {}).filter(([, v]) => v && v.t > 0).sort((x, y) => y[1].t - x[1].t);
  const r = {};
  for (const [id, v] of l.filter(([, v]) => !v.sil).slice(0, OGUNLERIM_EN)) r[id] = v;
  for (const [id, v] of l.filter(([, v]) => v.sil).slice(0, 60)) r[id] = v;
  return r;
}
export function ogunlerimBirlestir(eski, yeni) {
  const o = { ...eski };
  for (const [id, v] of Object.entries(yeni || {})) if (!o[id] || (v?.t || 0) >= (o[id].t || 0)) o[id] = v;
  return ogunlerimKirp(o);
}
/* a meal's entries as a saved meal's items (water and unknown ones left out) */
export const ogunKopya = (l) => (l || []).filter((e) => e.besin && e.besin !== 'su').map(({ ad, besin, miktar, birim, g, k, p, c, y }) => ({ ad, besin, miktar, birim, g, k, p, c, y }));
/* the day's water in ml: the entries of the food 'su' (ml: 1, so g is ml) */
export const suToplam = (l) => Math.round((l || []).reduce((a, e) => a + (e.besin === 'su' ? +e.g || 0 : 0), 0));

/* a = this device, b = the server's, eski / yeni = the one changed earlier / later: the meal log by day, entries by t
   (the one edited last wins, `d` = when), minus the deleted ones (yemekSil); own foods by key; saved meals by key, the
   newer t; the body's data, the newer */
export function beslenmeBirlestir(a, b, eski, yeni) {
  const o = {};
  const sil = [...new Set([...(a.yemekSil || []), ...(b.yemekSil || [])])].slice(-1000);
  if (sil.length) o.yemekSil = sil;
  if (a.yemek || b.yemek) {
    const s = new Set(sil);
    const y = {};
    for (const k of new Set([...Object.keys(eski.yemek || {}), ...Object.keys(yeni.yemek || {})])) {
      const m = new Map();
      for (const e of [...(eski.yemek?.[k] || []), ...(yeni.yemek?.[k] || [])]) {
        if (!e || s.has(e.t)) continue;
        const v = m.get(e.t);
        if (!v || (e.d || e.t) >= (v.d || v.t)) m.set(e.t, e);
      }
      if (m.size) y[k] = [...m.values()].sort((p, q) => p.t - q.t);
    }
    o.yemek = yemekKirp(y);
  }
  if (a.kendiBesin || b.kendiBesin) o.kendiBesin = { ...eski.kendiBesin, ...yeni.kendiBesin };
  if (a.ogunlerim || b.ogunlerim) o.ogunlerim = ogunlerimBirlestir(eski.ogunlerim, yeni.ogunlerim);
  if (a.beden || b.beden) o.beden = (b.beden?.t || 0) > (a.beden?.t || 0) ? b.beden : a.beden || b.beden;
  return o;
}
