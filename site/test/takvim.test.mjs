/* The calendar: weekly days and a "3 on, 1 off" cycle. node test/takvim.test.mjs */
import { dizi, durum, siradaki, bitti, plan, haftalik, donguMetin } from '../src/takvim.js';

let ok = 0;
let fail = 0;
const es = (a, b, ad) => {
  if (JSON.stringify(a) === JSON.stringify(b)) ok++;
  else {
    fail++;
    console.log('FAIL', ad, JSON.stringify(a), '!=', JSON.stringify(b));
  }
};
const GUN = 86400000;
const T = (d, h = 10) => new Date(2026, 10, d, h).getTime(); // November 2026
const p = { gunler: [{ ad: 'Push' }, { ad: 'Pull' }, { ad: 'Legs' }], dongu: { off: [0, 0, 1] } };
es(dizi(p), [0, 1, 2, -1], 'the cycle');
es(haftalik(p), 5, 'about five a week');
es(donguMetin(p), '3 gün antrenman, 1 gün off · 4 günde bir döner', 'the line');

/* a fresh start: day 1 */
const D = {};
es(siradaki(p, D, T(2)), 0, 'first day first');
es(plan(p, D, T(2), T(2), 6).map((x) => `${x.tip}${x.i}`), ['gun0', 'gun1', 'gun2', 'off-1', 'gun0', 'gun1'], 'plan from scratch');

/* Push on the 2nd, Pull on the 3rd, Legs on the 4th */
bitti(p, D, 0, T(2));
es(D.sira, 1, 'after push: pull');
es(durum(p, D.dongu, T(2, 20)).yapti, true, 'trained today');
bitti(p, D, 1, T(3));
bitti(p, D, 2, T(4));
es(D.sira, 0, 'after legs: push again');
const d5 = durum(p, D.dongu, T(5));
es([d5.off, d5.i, d5.kalan], [true, 0, 1], 'the 5th is off');
es(plan(p, D, T(5), T(4), 5).map((x) => `${x.tip}${x.i}`), ['null-1', 'off-1', 'gun0', 'gun1', 'gun2'], 'plan around the off day');
es(plan(p, D, T(4, 21), T(4), 3).map((x) => `${x.tip}${x.i}`), ['gun2', 'off-1', 'gun0'], 'on the day of legs');
const d6 = durum(p, D.dongu, T(6));
es([d6.off, d6.i], [false, 0], 'the 6th is push');
/* missed days: the cycle waits for push */
const d9 = durum(p, D.dongu, T(9));
es([d9.off, d9.i], [false, 0], 'a week later still push');
es(plan(p, D, T(9), T(9), 4).map((x) => `${x.tip}${x.i}`), ['gun0', 'gun1', 'gun2', 'off-1'], 'the plan restarts from push');
/* trained on the off day anyway */
bitti(p, D, 0, T(5));
es(D.sira, 1, 'push on the off day, then pull');
es(durum(p, D.dongu, T(6)).i, 1, 'pull next day');

/* two off days after day 2 and one after day 4 */
const q = { gunler: [{}, {}, {}, {}], dongu: { off: [0, 2, 0, 1] } };
es(dizi(q), [0, 1, -1, -1, 2, 3, -1], 'longer cycle');
const E = {};
bitti(q, E, 1, T(10));
es([durum(q, E.dongu, T(11)).off, durum(q, E.dongu, T(12)).off, durum(q, E.dongu, T(13)).off], [true, true, false], 'two off days');
es(durum(q, E.dongu, T(13)).i, 2, 'then day 3');

/* a weekly program is as before */
const w = { gunler: [{ gun: 0 }, { gun: 2 }, { gun: 4 }] };
const F = { sira: 4 };
es(siradaki(w, F), 1, 'weekly: sira');
bitti(w, F, 2);
es(F.sira, 0, 'weekly: wraps');
es(haftalik(w), 3, 'weekly: three');
/* Monday 2 Nov 2026 */
es(plan(w, F, T(2), T(2), 7).map((x) => x.tip), ['gun', 'off', 'gun', 'off', 'gun', 'off', 'off'], 'weekly plan');

console.log(`${ok} ok, ${fail} fail`);
process.exit(fail ? 1 : 0);
