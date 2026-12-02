/* Two small helps at the bar: which plates go on each side, and the warm-up sets before the first working set. */
import { HAREKETLER as H } from './veri.js';

const BAR = 20;
const PLAKA = [25, 20, 15, 10, 5, 2.5, 1.25];
const yaz = (n) => String(Math.round(n * 100) / 100).replace('.', ',');

/* the plates on one side for a total on a 20 kg bar; null when it cannot be made */
export function plakalar(kg) {
  let k = (kg - BAR) / 2;
  if (!(k >= 0)) return null;
  const l = [];
  for (const p of PLAKA)
    while (k >= p - 1e-9) {
      l.push(p);
      k -= p;
    }
  return k > 0.01 ? null : l;
}
export function plakaMetin(kg) {
  const n = parseFloat(String(kg ?? '').replace(',', '.'));
  if (!(n > 0)) return '';
  if (n < BAR) return `Bar tek başına ${BAR} kg, bundan hafifi için EZ bar ya da dambıl.`;
  if (n === BAR) return `Boş bar, ${BAR} kg.`;
  const l = plakalar(n);
  if (!l) {
    const y = BAR + Math.round((n - BAR) / 2.5) * 2.5;
    return `${yaz(n)} kg tam çıkmaz, en yakını ${yaz(y)} kg: her yana ${plakalar(y).map(yaz).join(' + ')}.`;
  }
  return `Her yana: ${l.map(yaz).join(' + ')} <small>(bar ${BAR} kg)</small>`;
}

/* warm-up for a big lift: lighter sets with fewer reps on the way to the working weight */
export function isinma(id, kg) {
  const h = H[id];
  const n = parseFloat(String(kg ?? '').replace(',', '.'));
  if (!h?.b || !(n > 0) || !['bar', 'dambil', 'makine', 'kablo'].includes(h.alet)) return [];
  const adim = h.alet === 'bar' ? 2.5 : h.alet === 'dambil' ? 1 : 5;
  const en = h.alet === 'bar' ? BAR : adim;
  const l = [];
  if (h.alet === 'bar' && n >= 40) l.push({ kg: BAR, t: 10 });
  for (const [p, t] of [
    [0.5, 8],
    [0.7, 5],
    [0.85, 3],
  ]) {
    const k = Math.max(en, Math.round((n * p) / adim) * adim);
    if (k < n && !l.some((x) => x.kg === k)) l.push({ kg: k, t });
  }
  return n < 15 && h.alet !== 'bar' ? l.slice(-1) : l;
}
export function isinmaHtml(id, kg) {
  const l = isinma(id, kg);
  if (!l.length) return '';
  const bar = H[id].alet === 'bar';
  return `<details class="aciklir isin"><summary>Isınma setleri <small class="sol">${l.length} hafif set, sayılmaz</small></summary>
    <ol class="isin-l">${l.map((x) => `<li><b class="say">${yaz(x.kg)} kg × ${x.t}</b>${bar ? `<small class="sol">${x.kg === BAR ? 'boş bar' : 'her yana ' + (plakalar(x.kg) || []).map(yaz).join(' + ')}</small>` : ''}</li>`).join('')}</ol>
    <p class="kck sol">Aralarında kısa dinlen. Isınma setlerini kaydetmen gerekmez.</p></details>`;
}
