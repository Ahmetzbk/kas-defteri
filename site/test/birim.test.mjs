// node test/birim.test.mjs : kg/lb and cm/in, and the next weight on the gym's own steps in each unit
import assert from 'node:assert/strict';
import { birimKaynak, kgdan, kgya, kgSakla, kgGir, agYaz, setYaz, adimB, barB, plakaB, cmden, cmye, boyYaz, ftInCm, kgMetin, cmMetin } from '../src/birim.js';
import { sonraki } from '../src/gelisim.js';
import { plakalar, isinma } from '../src/isinma.js';

let B = { a: 'kg', u: 'cm' };
birimKaynak(() => B);

/* kg: nothing changes */
assert.equal(kgSakla('42,5'), '42,5');
assert.equal(kgdan('42,5'), 42.5);
assert.equal(kgMetin('60 kg'), '60 kg');
assert.equal(barB(), 20);
const x = { h: 'pulldown', set: 3, t: [8, 10] };
const ot = (t, l, h = 'pulldown') => ({ t, ad: 'a', har: [{ h, set: l.map(([kg, r]) => ({ kg: String(kg), t: String(r) })) }] });
assert.equal(sonraki([ot(1, [[40, 10], [40, 10], [40, 10]])], x).kg, '42,5');

/* lb */
B = { a: 'lb', u: 'in' };
assert.equal(kgSakla('135'), '61,235');
assert.equal(kgdan('61,235'), 135, '135 lb comes back as 135');
for (const lb of [45, 95, 135, 185, 225, 315, 405, 22.5, 7.5]) assert.equal(kgdan(kgSakla(lb)), lb, lb + ' lb round trip');
assert.equal(kgGir('61,235'), '135');
assert.equal(kgya(100), 45.359);
assert.match(agYaz('61,235'), /^135 lb$/);
assert.match(setYaz({ kg: '61,235', t: '8' }), /^135 lb × 8$/);
assert.equal(setYaz({ kg: '', t: '12' }), '12');
assert.equal(kgMetin('{n} kg toplam'), '{n} lb toplam');
assert.equal(kgMetin('kg yük'), 'lb yük');
assert.equal(barB(), 45);
assert.deepEqual(plakaB().slice(0, 2), [45, 35]);
assert.equal(adimB('bar', 135), 5);
assert.equal(adimB('dambil', 50), 5);

/* the next weight climbs by 5 lb on a cable (pulldown), lands on the lb grid */
const lbSet = (lb, r) => [kgSakla(lb), r];
const n1 = sonraki([ot(1, [lbSet(100, 10), lbSet(100, 10), lbSet(100, 10)])], x);
assert.equal(kgdan(n1.kg), 105);
assert.equal(n1.yon, 1);
/* two short sets: down by 10 lb, floor of the step */
const n2 = sonraki([ot(1, [lbSet(100, 7), lbSet(100, 6), lbSet(100, 8)])], x);
assert.equal(kgdan(n2.kg), 90);
/* a bar never goes under the empty 45 lb bar */
const xb = { h: 'bench_bb', set: 3, t: [6, 8] };
const n3 = sonraki([ot(1, [lbSet(50, 3), lbSet(50, 3), lbSet(50, 3)], 'bench_bb')], xb);
assert.ok(kgdan(n3.kg) >= 45, 'bar floor ' + kgdan(n3.kg));
/* an old kg log read by an lb user: same weight, shown as lb */
const n4 = sonraki([ot(1, [[60, 9], [60, 9], [60, 8]])], x);
assert.equal(kgdan(n4.kg), 132.5, 'on the 2.5 lb grid');

/* plates in lb: 225 = 45 bar + 2 x 45 each side */
assert.deepEqual(plakalar(225), [45, 45]);
assert.deepEqual(plakalar(135), [45]);
assert.deepEqual(plakalar(155), [45, 10]);
const w = isinma('bench_bb', 225);
assert.ok(w.length && w.every((s) => s.kg % 5 === 0 && s.kg < 225), JSON.stringify(w));

/* lengths */
assert.equal(cmden(254), 100);
assert.equal(cmye(10), 25.4);
assert.equal(boyYaz(178), '5′10″');
assert.equal(ftInCm(5, 10), 177.8);
assert.equal(cmMetin('82 cm'), '82 in');
B = { a: 'kg', u: 'cm' };
assert.equal(boyYaz(178), '178 cm');

console.log('all ok');
