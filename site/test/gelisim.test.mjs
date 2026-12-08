// node test/gelisim.test.mjs : the log's own arithmetic
import assert from 'node:assert/strict';
import { birTM, sonraki, seri, plato, oneriler, yapilan, cizgi, ornek, pzt, GUN } from '../src/gelisim.js';
import { programKur } from '../src/program.js';
const prog = programKur({ seviye: 1, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] });
const simdi = new Date(2026, 10, 25, 20).getTime(); // a Wednesday
assert.equal(new Date(pzt(simdi)).getDate(), 23);
assert.equal(new Date(pzt(new Date(2026, 10, 29, 23).getTime())).getDate(), 23, 'Sunday belongs to the Monday before');
assert.equal(birTM({ kg: '60', t: '10' }), 80);
assert.equal(birTM({ kg: '62,5', t: '8', kal: 2 }).toFixed(2), '83.33');
assert.equal(birTM({ kg: '', t: '10' }), 0);
assert.equal(birTM({ kg: '20', t: '25' }), 0);
const x = { h: 'pulldown', set: 3, t: [8, 10] };
const ot = (t, l) => ({ t, ad: 'a', har: [{ h: 'pulldown', set: l.map(([kg, r]) => ({ kg: String(kg), t: String(r) })) }] });
assert.equal(sonraki([], x), null);
assert.deepEqual([sonraki([ot(1, [[40, 10], [40, 10], [40, 10]])], x).kg, sonraki([ot(1, [[40, 10], [40, 10], [40, 10]])], x).yon], ['42,5', 1]);
assert.equal(sonraki([ot(1, [[40, 10], [40, 9], [40, 8]])], x).yon, 0);
assert.deepEqual([sonraki([ot(1, [[40, 7], [40, 6], [40, 8]])], x).kg, sonraki([ot(1, [[40, 7], [40, 6], [40, 8]])], x).yon], ['35', -1]);
assert.equal(sonraki([ot(1, [['42,5', 10], ['42,5', 10], ['42,5', 10]])], x).kg, '45');
assert.equal(sonraki([ot(1, [['42,5', 10], ['42,5', 10]])], x).yon, 0, 'a set short of the plan does not climb');
/* reps left (kal) against the plan's own (2 here): 4+ left is easy; at the top that is two steps, inside the range one */
const otK = (t, l) => ({ t, ad: 'a', har: [{ h: 'pulldown', set: l.map(([kg, r, k]) => ({ kg: String(kg), t: String(r), kal: k })) }] });
assert.equal(sonraki([otK(1, [[60, 10, 4], [60, 10, 4], [60, 10, 5]])], x).kg, '65');
assert.equal(sonraki([otK(1, [[40, 10, 4], [40, 10, 4], [40, 10, 5]])], x).kg, '42,5', 'two steps would be over 10 per cent');
assert.equal(sonraki([otK(1, [[40, 10, 3], [40, 10, 3], [40, 10, 3]])], x).kg, '42,5', 'the planned reps left are not easy');
assert.deepEqual([sonraki([otK(1, [[40, 9, 4], [40, 8, 4], [40, 8, 5]])], x).kg, sonraki([otK(1, [[40, 9, 4], [40, 8, 4], [40, 8, 5]])], x).yon], ['42,5', 1]);
assert.equal(sonraki([otK(1, [[40, 9, 0], [40, 8, 1], [40, 8, null]])], x).yon, 0);
/* a long break counts only when the session is about to start */
const d0 = new Date(2026, 10, 1).getTime();
assert.deepEqual([sonraki([ot(d0, [[40, 9], [40, 9]])], x, d0 + 20 * GUN).kg, sonraki([ot(d0, [[40, 9], [40, 9]])], x, d0 + 20 * GUN).yon], ['35', -1]);
assert.equal(sonraki([ot(d0, [[40, 9], [40, 9]])], x, d0 + 5 * GUN).yon, 0);
/* skipped for pain last time: 25 per cent lighter; done again since: the rule as usual */
const agriO = { t: d0 + GUN, ad: 'a', har: [], atla: [{ h: 'pulldown', n: 'agri', b: 'omuz' }] };
const ag = sonraki([ot(d0, [[40, 9], [40, 9]]), agriO], x);
assert.deepEqual([ag.kg, ag.yon], ['30', -1]);
assert.ok(ag.neden.includes('omuz'), ag.neden);
assert.equal(sonraki([ot(d0, [[40, 9], [40, 9]]), agriO, ot(d0 + 2 * GUN, [[40, 9], [40, 9]])], x).yon, 0);
assert.equal(sonraki([ot(d0, [[40, 9], [40, 9]]), { ...agriO, atla: [{ h: 'pulldown', n: 'alet' }] }], x).yon, 0);
/* a skip for another reason after the pain does not clear it; a month later it is gone */
assert.equal(sonraki([ot(d0, [[40, 9], [40, 9]]), agriO, { ...agriO, t: d0 + 3 * GUN, atla: [{ h: 'pulldown', n: 'alet' }] }], x).yon, -1);
assert.equal(sonraki([ot(d0, [[40, 9], [40, 9]]), agriO], x, d0 + 40 * GUN).neden.includes('ağrı'), false);
/* skipped for pain the very first time: a word of care, no weight */
assert.equal(sonraki([agriO], x).yon, -1);
/* pain in a region on one move holds the weight of another move that loads it (squat: bel, diz) */
const sq = { h: 'squat', set: 3, t: [6, 10] };
const sqO = (t, kg, r) => ({ t, ad: 'a', har: [{ h: 'squat', set: [0, 1, 2].map(() => ({ kg: String(kg), t: String(r) })) }] });
const dizO = { t: d0 + GUN, ad: 'a', har: [], atla: [{ h: 'leg_press', n: 'agri', b: 'diz' }] };
assert.equal(sonraki([sqO(d0, 60, 10)], sq).kg, '62,5');
assert.deepEqual([sonraki([sqO(d0, 60, 10), dizO], sq, d0 + 2 * GUN).kg, sonraki([sqO(d0, 60, 10), dizO], sq, d0 + 2 * GUN).yon], ['60', 0]);
assert.equal(sonraki([sqO(d0, 60, 10), dizO], sq, d0 + 20 * GUN).yon, -1, 'the break, not the pain, after 20 days');
/* the bar's floor is 20 kg; lighter than that it says to cut the reps */
const bos = sonraki([sqO(d0, 20, 4)], sq);
assert.deepEqual([bos.kg, bos.yon], ['20', 0]);
/* warm-up sets are left out; a top set 2 reps under the range cuts the weight */
const isin = { t: d0, ad: 'a', har: [{ h: 'squat', set: [{ kg: '40', t: '5' }, { kg: '60', t: '10' }, { kg: '60', t: '10' }, { kg: '60', t: '10' }] }] };
assert.equal(sonraki([isin], sq).kg, '62,5');
assert.equal(sonraki([{ t: d0, ad: 'a', har: [{ h: 'squat', set: [{ kg: '100', t: '3' }, { kg: '90', t: '8' }, { kg: '90', t: '8' }] }] }], sq).yon, -1);
/* longer breaks cut more */
assert.equal(sonraki([sqO(d0, 100, 8)], sq, d0 + 30 * GUN).kg, '80');
assert.equal(sonraki([sqO(d0, 100, 8)], sq, d0 + 60 * GUN).kg, '70');
/* dumbbells step by 2 kg from 10 kg */
const db = { h: 'goblet', set: 3, t: [8, 12] };
const dbO = (kg) => ({ t: d0, ad: 'a', har: [{ h: 'goblet', set: [0, 1, 2].map(() => ({ kg: String(kg), t: '12' })) }] });
assert.equal(sonraki([dbO(8)], db).kg, '9');
assert.equal(sonraki([dbO(14)], db).kg, '16');
/* timed moves speak in seconds */
const pl = { h: 'plank', set: 2, t: [20, 40], sure: true };
assert.ok(sonraki([{ t: d0, ad: 'a', har: [{ h: 'plank', set: [{ kg: '', t: '40' }, { kg: '', t: '40' }] }] }], pl).neden.includes('saniye'));
/* a stall at the top weight: one cut of 10 per cent, never a second one in a row; with easy sets, no cut */
assert.equal(sonraki([0, 1, 2, 3, 4].map((i) => otK(d0 + i * GUN, [[40, 9, 3], [40, 9, 3]])), x).yon, 0);
const dur = [0, 1, 2, 3, 4].map((i) => ot(d0 + i * GUN, [[40, 9], [40, 9]]));
assert.deepEqual([sonraki(dur, x).kg, sonraki(dur, x).yon], ['35', -1]);
assert.equal(sonraki([...dur, ot(d0 + 5 * GUN, [[35, 9], [35, 9]])], x).yon, 0);
assert.equal(seri([ot(simdi - 2 * GUN, [[1, 1]]), ot(simdi - 8 * GUN, [[1, 1]])], simdi), 2);
assert.equal(seri([ot(simdi - 8 * GUN, [[1, 1]])], simdi), 1, 'this week may still be empty');
assert.equal(seri([ot(simdi - 20 * GUN, [[1, 1]])], simdi), 0);
const l = (v) => v.map((y, i) => ({ t: i, v: y, kgli: true }));
assert.equal(plato(l([50, 52, 54, 54, 53, 54])), true);
assert.equal(plato(l([50, 52, 54, 54, 55, 56])), false);
assert.equal(plato(l([50, 50, 50])), false);
assert.equal(yapilan([ot(simdi, [[40, 8], [40, 8]])], simdi - GUN).k[14], 2);
assert.equal(yapilan([ot(simdi, [[40, 8], [40, 8]])], simdi - GUN).k[6], 1);
const g = ornek(prog, simdi);
assert.ok(g.length > 14 && g.every((o) => o.t < simdi && o.t > simdi - 60 * GUN));
assert.equal(new Set(g.map((o) => o.t)).size, g.length);
for (const o of g) assert.ok(o.har.every((y) => y.set.every((s) => +s.t > 0)));
const on = oneriler(g, prog, simdi);
assert.ok(on.length >= 2 && on.length <= 4, JSON.stringify(on));
assert.ok(on.some((y) => y.tip === 'plato') && on.some((y) => y.tip === 'iyi'), JSON.stringify(on.map((y) => y.ad)));
assert.equal(oneriler(g, prog, simdi + 20 * GUN)[0].tip, 'ara');
assert.deepEqual(oneriler([], prog, simdi), []);
assert.ok(cizgi(g, 'pulldown').length > 3);
console.log('all ok', on.map((y) => y.ad));
