/* Two small helps at the bar: which plates go on each side, and the warm-up sets before the first working set. */
import { HAREKETLER as H } from './veri.js';
import { t as t0, sayi } from './dil.js';
import { barB, plakaB, adimB, kgMetin, lbMi, agB } from './birim.js';

/* all in the person's unit (kg or lb): the bar, the plates, the steps; the words say lb where they say kg */
const t = (s, v) => kgMetin(t0(s, v));
const yaz = (n) => sayi(Math.round(n * 100) / 100, { maximumFractionDigits: 2, useGrouping: false });

/* the plates on one side for a total on an Olympic bar (20 kg / 45 lb); null when it cannot be made */
export function plakalar(kg) {
  const BAR = barB();
  let k = (kg - BAR) / 2;
  if (!(k >= 0)) return null;
  const l = [];
  for (const p of plakaB())
    while (k >= p - 1e-9) {
      l.push(p);
      k -= p;
    }
  return k > 0.01 ? null : l;
}
export function plakaMetin(kg) {
  const n = parseFloat(String(kg ?? '').replace(',', '.'));
  if (!(n > 0)) return '';
  const BAR = barB();
  if (n < BAR) return t('Bar tek başına {bar} kg, bundan hafifi için EZ bar ya da dambıl.', { bar: BAR });
  if (n === BAR) return t('Boş bar, {bar} kg.', { bar: BAR });
  const l = plakalar(n);
  if (!l) {
    const c = lbMi() ? 5 : 2.5; // the smallest pair of plates
    const y = BAR + Math.round((n - BAR) / c) * c;
    return t('{n} kg tam çıkmaz, en yakını {y} kg: her yana {l}.', { n: yaz(n), y: yaz(y), l: plakalar(y).map(yaz).join(' + ') });
  }
  return t('Her yana: {l} <small>(bar {bar} kg)</small>', { l: l.map(yaz).join(' + '), bar: BAR });
}

/* warm-up for a big lift (kg: the working weight in the person's unit): lighter sets with fewer reps on the way to the working weight */
export function isinma(id, kg) {
  const h = H[id];
  const n = parseFloat(String(kg ?? '').replace(',', '.'));
  if (!h?.b || !(n > 0) || !['bar', 'dambil', 'makine', 'kablo'].includes(h.alet)) return [];
  const BAR = barB();
  const adim = adimB(h.alet, n);
  const en = h.alet === 'bar' ? BAR : adim;
  const l = [];
  if (h.alet === 'bar' && n >= 2 * BAR) l.push({ kg: BAR, t: 10 });
  for (const [p, t] of [
    [0.5, 8],
    [0.7, 5],
    [0.85, 3],
  ]) {
    const k = Math.max(en, Math.round((n * p) / adim) * adim);
    if (k < n && !l.some((x) => x.kg === k)) l.push({ kg: k, t });
  }
  return n < (lbMi() ? 33 : 15) && h.alet !== 'bar' ? l.slice(-1) : l;
}
export function isinmaHtml(id, kg) {
  const l = isinma(id, kg);
  if (!l.length) return '';
  const bar = H[id].alet === 'bar';
  const BAR = barB();
  return `<details class="aciklir isin"><summary>${t('Isınma setleri')} <small class="sol">${t('{n} hafif set, sayılmaz', { n: l.length })}</small></summary>
    <ol class="isin-l">${l.map((x) => `<li><b class="say">${yaz(x.kg)} ${agB()} × ${x.t}</b>${bar ? `<small class="sol">${x.kg === BAR ? t('boş bar') : t('her yana {l}', { l: (plakalar(x.kg) || []).map(yaz).join(' + ') })}</small>` : ''}</li>`).join('')}</ol>
    <p class="kck sol">${t('Aralarında kısa dinlen. Isınma setlerini kaydetmen gerekmez.')}</p></details>`;
}
