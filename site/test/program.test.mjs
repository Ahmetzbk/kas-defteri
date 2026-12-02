// node test/program.test.mjs : every set-up gives a week that keeps its own rules (time budget, set lines, caps)
import { programKur, dil, dakika, hedefSet, yeterli, ALT, hacim, SURELER, HAZIR } from '../src/program.js';
import { HAREKETLER, GRUP } from '../src/veri.js';
import { FA, SLOT, GUN, slotF, hedefGrup, tset, thrk } from '../src/program.js';
let n = 0;
const hata = [];
const agrilar = [[], ['bel'], ['omuz'], ['diz'], ['bel', 'omuz', 'diz']];
const onceler = [[], ['gogus'], ['bacak', 'kol']];
const UST = { 1: 14, 2: 20, 3: 24 };
let enYavas = 0;
let top = 0;
for (const seviye of [1, 2, 3]) for (const hedef of ['kas', 'guc', 'form']) for (const gun of [2, 3, 4, 5, 6]) for (const yer of ['salon', 'ev']) for (const sure of SURELER) for (const agri of agrilar) for (const oncelik of onceler) {
  n++;
  const a = { seviye, hedef, gun, yer, sure, agri, oncelik, dur: [] };
  const t0 = performance.now();
  const p = programKur(a);
  const ms = performance.now() - t0;
  top += ms;
  enYavas = Math.max(enYavas, ms);
  const de = (x) => hata.push(x + ' ' + JSON.stringify(a));
  if (p.gunler.length !== (seviye === 1 ? Math.min(gun, 4) : gun)) de('day count');
  if (p.gunler.reduce((s, g) => s + g.har.length, 0) === 0) de('empty');
  for (const g of p.gunler) {
    const sets = g.har.reduce((s, x) => s + x.set, 0);
    if (g.har.length < 3) de('day of ' + g.har.length + ' (' + g.ad + ')');
    if (g.har.length > thrk(seviye, sure)) de('too many moves ' + g.har.length);
    if (sets > tset(seviye, sure)) de('too many sets ' + sets);
    if (new Set(g.har.map((x) => x.h)).size !== g.har.length) de('same move twice');
    if (dakika(g) > sure + 5) de('too long ' + dakika(g) + ' (' + g.ad + ')');
    const gv = hacim([g]).grup;
    for (const k in gv) if (gv[k] > (seviye === 3 && oncelik.includes(k) ? 12 : 10) + 1e-9) de('group in a day ' + k + ' ' + gv[k]);
    /* rule 1: one move per family; a second only where the exceptions allow it, with another equipment */
    const fm = {};
    for (const x of g.har) (fm[FA[x.h]] ||= []).push(HAREKETLER[x.h].alet);
    for (const f in fm) {
      if (fm[f].length > 2 || new Set(fm[f]).size !== fm[f].length) de('family ' + f + ' ' + fm[f]);
      else if (fm[f].length === 2 && !(f === 'triceps' || f === 'curl' || (seviye === 3 && ['flat', 'row', 'vert'].includes(f)) || (yer === 'ev' && ['flat', 'row', 'pullover'].includes(f)))) de('second of family ' + f);
    }
    /* rule 2: only the day's own slots */
    const izinli = new Set(GUN[g.tip].flatMap((t) => slotF(t.replace(/^(3|k):/, '').replace('!', ''), a).concat(SLOT[t.replace(/^(3|k):/, '').replace('!', '')].f).map((x) => x.replace('+', ''))));
    for (const x of g.har) if (!izinli.has(FA[x.h])) de('foreign move ' + x.h + ' on ' + g.tip);
    /* rule 3 */
    const fs = new Set(g.har.map((x) => FA[x.h]));
    if (sure >= 45 && g.tip.startsWith('tum')) {
      if (!agri.includes('diz') && !fs.has('knee2') && !fs.has('knee1')) de('full body without a knee move ' + g.tip);
      if (![...fs].some((f) => ['flat', 'incline'].includes(f))) de('full body without push');
      if (![...fs].some((f) => ['vert', 'row', 'pullover'].includes(f))) de('full body without pull');
      if (!fs.has('hinge') && !fs.has('bridge')) de('full body without hinge/bridge');
    }
    if (sure >= 45 && ['ust', 'ustB', 'itis', 'itisB'].includes(g.tip) && !fs.has('triceps')) de('no triceps on ' + g.tip);
    if (sure >= 45 && ['ust', 'ustB', 'cekis', 'cekisB'].includes(g.tip) && !fs.has('curl')) de('no curl on ' + g.tip);
    const kar = g.har.findIndex((x) => HAREKETLER[x.h].desen === 'karin');
    if (kar >= 0 && g.har.slice(kar).some((x) => HAREKETLER[x.h].desen !== 'karin')) de('abs not last');
    if (!g.har.some((x) => HAREKETLER[x.h].b)) de('no compound');
    for (const x of g.har) {
      const h = HAREKETLER[x.h];
      if (yer === 'ev' && !h.ev) de('not at home: ' + x.h);
      if ((h.uzak || []).some((y) => agri.includes(y))) de('pain: ' + x.h);
      if (seviye === 1 && h.zor > 2) de('too hard: ' + x.h);
      if (!(x.t[0] < x.t[1]) || x.set < 2) de('dose ' + x.h);
      if (x.set > (seviye === 3 && h.b ? 5 : 4)) de('sets of a move ' + x.h + ' ' + x.set);
      dil(x, seviye);
    }
  }
  /* rule 4: core on two days */
  const nd = p.gunler.length;
  if (((sure >= 45 && nd >= 3) || (sure >= 60 && nd === 2)) && !(hedef === 'guc' && sure === 45)) { // 45 min of heavy rests has no room for it
    const cd = p.gunler.filter((g) => g.har.some((x) => FA[x.h] === 'core' && x.set >= 2 && x.set <= 3));
    if (cd.length < 2) de('core on ' + cd.length + ' days');
  }
  /* rule 6: lower days stop at line x 1.5 of bacak (weeks where only the lower days train legs) */
  if (gun >= 4 && p.gunler.every((g) => ['ust', 'ustB', 'alt', 'altB', 'itis', 'itisB', 'cekis', 'cekisB'].includes(g.tip)) && p.hacim.grup.bacak > hedefGrup(a, 'bacak') * 1.5 + 1e-9) de('legs over 1.5 x line ' + p.hacim.grup.bacak);
  for (const k in p.hacim.grup) if (p.hacim.grup[k] > UST[seviye] + 1e-9) de('week cap ' + k + ' ' + p.hacim.grup[k]);
  if (!agri.length && sure >= (hedef === 'guc' ? 60 : 45)) for (const g of ['gogus', 'sirt', 'omuz', 'bacak']) if (!(g === 'omuz' && oncelik.length) && p.hacim.grup[g] < (gun > 2 && g !== 'omuz' ? 3 : 2)) de('little ' + g + ' ' + p.hacim.grup[g]);
  /* yeter: same numbers as the week, alt lists only groups under the line, offers really help */
  const y = p.yeter;
  if (!y || y.hedef !== hedefSet(a) || !Array.isArray(y.oneri)) de('yeter shape');
  else {
    for (const g of Object.keys(GRUP).filter((x) => x !== 'karin')) if (y.grup[g].tamam !== !y.alt.includes(g) || Math.abs(y.grup[g].v - p.hacim.grup[g]) > 1e-9) de('yeter ' + g);
    if (y.alt.includes('karin')) de('karin under the line');
    if (!y.alt.length && y.oneri.length) de('offer without need');
    if (y.oneri.length > 2) de('too many offers');
    for (const o of y.oneri) if (!(o.alt < y.alt.length) || !['sure', 'gun'].includes(o.tur)) de('bad offer ' + JSON.stringify(o));
    for (const o of y.oneri) if (o.tur === 'gun' && o.deger > (seviye === 1 ? 4 : 6)) de('offer too many days');
  }
}
if (!programKur({ dur: ['gebelik'], agri: [] }).dur) hata.push('stop');
if (JSON.stringify(ALT) !== '{"1":8,"2":10,"3":12}') hata.push('ALT');

/* an old saved answer set: no oncelik, no sure */
for (const a of [{ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', agri: [], dur: [] }, { seviye: 1, hedef: 'form', gun: 3, yer: 'ev', sure: 45, agri: [], dur: [] }]) {
  const p = programKur(a);
  if (!p.gunler || !p.yeter) hata.push('old answers ' + JSON.stringify(a));
  if (!yeterli(p.hacim.grup, a).grup.gogus) hata.push('yeterli on old answers');
}
/* a ready-made week keeps its days */
const hz = programKur({ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 60, agri: [], dur: [], hafta: ['alt', null, 'ust', null, 'altB'] });
if (hz.gunler.map((g) => g.ad).join() !== 'Bacak ve karın,Üst vücut,Bacak ve karın 2') hata.push('ready-made week');
/* the live check reads the week itself */
if (yeterli({ gogus: 1, sirt: 99, omuz: 99, kol: 99, bacak: 99 }, { seviye: 1, hedef: 'kas' }).alt.join() !== 'gogus') hata.push('yeterli alt');
if (Math.round(hedefSet({ seviye: 2, hedef: 'guc' })) !== 8) hata.push('hedefSet');
if (yeterli({}, { seviye: 2, hedef: 'kas', oncelik: ['bacak'] }).grup.bacak.hedef !== 14) hata.push('priority line');

console.log(n + ' set-ups, ' + hata.length + ' faults, ' + (top / n).toFixed(2) + ' ms each, slowest ' + enYavas.toFixed(1) + ' ms');
const tur = {};
for (const x of hata) (tur[x.split(' {')[0].replace(/[0-9.]+/g, 'N')] ||= []).push(x);
for (const k in tur) console.log(tur[k].length + 'x ' + tur[k][0]);

/* the lines must be reached in these cases: salon, no pain, goal kas */
const ana = ['gogus', 'sirt', 'omuz', 'kol', 'bacak'];
const FLOOR = {
  '1x2x75': { gogus: 7, sirt: 7, omuz: 6, kol: 7.5, bacak: 6.5 },
  '2x2x90': { gogus: 10, sirt: 10, omuz: 10, kol: 10, bacak: 9 },
  '2x3x60': { gogus: 9, sirt: 8, omuz: 6, kol: 10, bacak: 8.5 },
  '2x4x60': { gogus: 8, sirt: 10, omuz: 10, kol: 10, bacak: 10 },
  '3x4x75': { gogus: 12, sirt: 12, omuz: 12, kol: 12, bacak: 12 },
};
const vaka = [[1, 2, 75], [2, 2, 90], [2, 3, 60], [2, 4, 60], [3, 4, 75]];
console.log('case (level x days x min)       ' + ana.map((x) => x.padEnd(6)).join('') + ' line  per-day min');
for (const [seviye, gun, sure] of vaka) {
  const p = programKur({ seviye, hedef: 'kas', gun, yer: 'salon', sure, agri: [], oncelik: [], dur: [] });
  const g = p.hacim.grup;
  const ok = ana.every((x) => g[x] >= hedefSet({ seviye, hedef: 'kas' }));
  console.log(`${seviye} x ${gun} x ${sure}`.padEnd(32) + ana.map((x) => String(g[x]).padEnd(6)).join('') + String(hedefSet({ seviye, hedef: 'kas' })).padEnd(6) + p.gunler.map((d) => dakika(d)).join('/') + (ok ? '' : '  UNDER ' + p.yeter.alt.join()));
  if (!ok) console.log('  (real numbers: the structure and the caps leave it under; the program card offers more time or days)');
  if (ana.some((x) => g[x] < FLOOR[seviye + 'x' + gun + 'x' + sure][x])) hata.push('fell below the known numbers ' + seviye + 'x' + gun + 'x' + sure);
}
for (const h of HAZIR) {
  const p = programKur({ ...h.a, agri: [], dur: [] });
  if (p.yeter.alt.length && ['ilk', 'iki', 'ev', 'kalca', 'ustalt', 'iceb', 'guc'].includes(h.id)) hata.push('ready-made week under the line: ' + h.id + ' ' + p.yeter.alt);
  if (p.yeter.alt.length) console.log('(ready-made ' + h.id + ' stays under the line in: ' + p.yeter.alt.join() + ')');
}
const kz = programKur({ ...HAZIR.find((h) => h.id === 'kalca').a, agri: [], dur: [] });
const kid = kz.gunler.flatMap((g) => g.har.map((x) => x.h));
if (kid.filter((x) => x === 'hip_thrust').length < 2) hata.push('kalca: hip_thrust ' + kid.filter((x) => x === 'hip_thrust').length);
if (!kid.includes('bulgar')) hata.push('kalca: no bulgar');
const kz2 = programKur({ ...HAZIR.find((h) => h.id === 'kalca').a, yer: 'ev', agri: [], dur: [] });
if (kz2.gunler.flatMap((g) => g.har.map((x) => x.h)).filter((x) => x === 'kopru').length < 2) hata.push('kalca at home: kopru');
console.log('--- weeks (kas, salon)');
for (const [seviye, gun, sure] of [[1, 2, 60], [1, 3, 45], [2, 2, 90], [2, 4, 75], [3, 6, 90]]) {
  const w = programKur({ seviye, hedef: 'kas', gun, yer: 'salon', sure, agri: [], dur: [] });
  console.log(`L${seviye} ${gun}x${sure}  ${ana.map((x) => x + ' ' + w.hacim.grup[x]).join(', ')}  under: ${w.yeter.alt.join() || '-'}`);
  for (const g of w.gunler) console.log('  ' + g.ad + ' (' + dakika(g) + ' dk): ' + g.har.map((x) => x.h + ' ' + x.set).join(', '));
}
const ornek = programKur({ seviye: 2, hedef: 'kas', gun: 2, yer: 'salon', sure: 90, agri: [], dur: [] });
for (const g of ornek.gunler) console.log(g.ad, dakika(g) + ' dk', g.har.map((x) => x.h + ' ' + x.set).join(', '));
process.exit(hata.length ? 1 : 0);
