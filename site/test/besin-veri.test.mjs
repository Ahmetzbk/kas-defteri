// Checks the food data: unique ids, complete fields, sane numbers, energy balance, unique names.
import { BESINLER } from '../src/besin-veri.js';

const KATS = ['meyve','sebze','tahil','baklagil','et','tavuk','balik','yumurta','sut','yag','tatli','icecek','yemek','fastfood','atistirmalik','takviye','sos'];
// Foods allowed to break the energy check, each with a reason.
const ISTISNA = {
  bira: 'alcohol (about 3.9 g/100 ml, 7 kcal/g) is not in p/c/y',
  sarap: 'alcohol (about 9.5 g/100 ml) is not in p/c/y',
  raki: 'alcohol (about 32 g/100 ml) is not in p/c/y',
  sirke: 'acetic acid (about 5 g/100 ml, 3.5 kcal/g) is not in p/c/y',
  limonsuyu: 'citric acid and rounding on a very low-energy liquid',
};
const katlar = {};
const hatalar = [];
const ids = new Set();
const adlar = new Map();
const fold = (s) => s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/\s+/g,' ').trim();

for (const b of BESINLER) {
  const e = (m) => hatalar.push(`${b.id}: ${m}`);
  if (!/^[a-z0-9]+$/.test(b.id || '')) e('id must be short lower-case ascii');
  if (ids.has(b.id)) e('duplicate id');
  ids.add(b.id);
  if (!b.ad) e('missing ad');
  if (!Array.isArray(b.es)) e('es must be an array');
  if (!KATS.includes(b.kat)) e('bad kat ' + b.kat);
  if (b.kay !== 'usda' && b.kay !== 'tarif') e('bad kay');
  for (const f of ['k','p','c','y','lif']) if (typeof b[f] !== 'number' || !isFinite(b[f]) || b[f] < 0) e('bad ' + f);
  if (b.p > 100 || b.c > 100 || b.y > 100 || b.k > 900) e('number out of range');
  if (b.p + b.c + b.y > 100.5) e('p+c+y over 100 g');
  if (b.lif > b.c + 0.01) e('fibre above carbohydrate');
  if (!Array.isArray(b.ol) || !b.ol.length) e('no portion');
  else for (const o of b.ol) if (!Array.isArray(o) || typeof o[0] !== 'string' || !(o[1] > 0)) e('bad portion ' + JSON.stringify(o));
  // Energy: 4p + 4c + 9y, with fibre counted at 0..4 kcal/g; 15% (or 5 kcal) tolerance.
  const hi = 4 * b.p + 4 * b.c + 9 * b.y;
  const lo = hi - 4 * b.lif;
  const tol = Math.max(0.15 * Math.max(b.k, 1), 5);
  const uzak = b.k < lo - tol || b.k > hi + tol;
  if (uzak && !ISTISNA[b.id]) e(`energy ${b.k} vs ${lo.toFixed(0)}..${hi.toFixed(0)}`);
  if (!uzak && ISTISNA[b.id]) e('listed as exception but passes; remove from ISTISNA');
  katlar[b.kat] = (katlar[b.kat] || 0) + 1;
  for (const n of [b.ad, ...(b.es || [])]) {
    const f = fold(n);
    const onceki = adlar.get(f);
    if (onceki && onceki !== b.id) e(`name/alias "${n}" also on ${onceki}`);
    adlar.set(f, b.id);
  }
}
if (hatalar.length) {
  console.error(hatalar.join('\n'));
  console.error(`besin-veri FAILED: ${hatalar.length} problems`);
  process.exit(1);
}
console.log('besin-veri ok', BESINLER.length);
console.log(JSON.stringify(katlar));
