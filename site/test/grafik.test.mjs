// node test/grafik.test.mjs : the pure parts behind the charts
import assert from 'node:assert/strict';
import { eksenAdim, tarihTikleri, mikro } from '../src/grafik.js';
import { haftaKova, tonaj, hareketliOrt, egim, rekorNoktalari, degisim, rekorListesi, pzt, GUN } from '../src/gelisim.js';
const simdi = new Date(2026, 10, 25, 20).getTime(); // a Wednesday
const mon = pzt(simdi);
const oturum = (t, kg, tkr, extra = {}) => ({ t, ad: 'a', har: [{ h: 'bench_press', set: [{ kg: String(kg), t: String(tkr) }, { kg: String(kg), t: String(tkr) }] }], ...extra });

// tonnage: kg x reps, bodyweight sets add nothing
assert.equal(tonaj(oturum(1, 50, 10)), 1000);
assert.equal(tonaj({ har: [{ h: 'x', set: [{ kg: '', t: '12' }, { kg: '62,5', t: '8' }] }] }), 500);

// weekly buckets: oldest first, last = this week, free sessions do not count as workouts
const l = [oturum(mon + 2 * 3600000, 60, 8), oturum(mon - 3 * GUN, 60, 10), oturum(mon - 9 * GUN, 55, 10, { serbest: true })];
const k = haftaKova(l, 4, simdi);
assert.equal(k.length, 4);
assert.equal(k[3].t, mon);
assert.equal(k[2].t, mon - 7 * GUN);
assert.deepEqual(k.map((x) => x.antr), [0, 0, 1, 1]);
assert.deepEqual(k.map((x) => x.set), [0, 1 * 2 - 2 + 2, 2, 2].map((x, i) => (i === 1 ? 2 : x)));
assert.equal(k[3].ton, 960);
assert.equal(k[2].ton, 1200);
assert.equal(haftaKova([], 3, simdi).every((x) => x.set === 0 && x.ton === 0), true);

// moving average over 7 days
const a = [0, 1, 2, 8].map((g, i) => ({ t: simdi + g * GUN, v: [70, 72, 71, 80][i] }));
const m = hareketliOrt(a, 7);
assert.equal(m[0].v, 70);
assert.equal(m[1].v, 71);
assert.equal(m[2].v, 71);
assert.equal(m[3].v, (71 + 80) / 2, 'only points less than 7 days back count');

// slope per week
const d = [0, 7, 14, 21].map((g, i) => ({ t: simdi - (21 - g) * GUN, v: 80 - i * 0.4 }));
assert.ok(Math.abs(egim(d, 28, simdi) + 0.4) < 1e-9);
assert.equal(egim(d.slice(0, 1), 28, simdi), null);
assert.equal(egim([{ t: simdi - 2 * GUN, v: 1 }, { t: simdi, v: 2 }], 28, simdi), null, 'too short a span');

// records: only points that beat everything before; the first is the start
assert.deepEqual(rekorNoktalari([{ v: 50 }, { v: 55 }, { v: 54 }, { v: 55 }, { v: 56 }]), [1, 4]);
assert.deepEqual(rekorNoktalari([{ v: 5 }]), []);
const r = rekorListesi([oturum(1000, 60, 5), oturum(2000, 70, 5), oturum(3000, 65, 5)]);
assert.equal(r.length, 1);
assert.equal(r[0].gun, 2000);
assert.equal(r[0].agir.kg, 70);

// change over a window
const p = [{ t: simdi - 50 * GUN, v: 100 }, { t: simdi - 20 * GUN, v: 104 }, { t: simdi, v: 110 }];
assert.equal(degisim(p, 28, simdi).fark, 10, 'against the last point before the window');
assert.equal(Math.round(degisim(p, 28, simdi).yuzde), 10);
assert.equal(degisim(p.slice(2), 28, simdi), null);
assert.equal(degisim([{ t: simdi - 3 * GUN, v: 1 }, { t: simdi - 1 * GUN, v: 2 }], 28, simdi).fark, 1, 'no point before the window: the first inside it');

// axis ticks
let e = eksenAdim(0, 23, 4);
assert.deepEqual(e.tikler, [0, 10, 20, 30]);
e = eksenAdim(71.2, 74.9, 4);
assert.ok(e.a <= 71.2 && e.u >= 74.9);
assert.ok(e.tikler.length >= 3 && e.tikler.length <= 8);
e = eksenAdim(5, 5, 4);
assert.ok(e.a < 5 && e.u > 5, 'a flat series still gets a range');
e = eksenAdim(0, 0.9, 4);
assert.ok(e.u >= 0.9 && e.adim <= 0.5);

// date ticks
const t = tarihTikleri(simdi - 30 * GUN, simdi, 4);
assert.equal(t.length, 4);
assert.ok(t.every((x, i) => !i || x > t[i - 1]));
assert.equal(tarihTikleri(simdi, simdi, 4).length, 1);

// sparkline string
assert.equal(mikro([{ t: 1, v: 1 }]), '');
assert.ok(mikro([{ t: 1, v: 1 }, { t: 2, v: 3 }]).startsWith('<svg'));
console.log('grafik ok');
