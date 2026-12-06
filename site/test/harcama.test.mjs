// node test/harcama.test.mjs : the expenditure measured from the log, and the target made from it
import assert from 'node:assert/strict';
import { harcamaTahmin, eksikMetin, KG_KCAL } from '../src/harcama.js';
import { hedefHesap, gunAnahtar } from '../src/yemek.js';

const GUN = 86400000;
const simdi = new Date(2026, 11, 3, 20, 0).getTime();
const gunT = (n) => new Date(2026, 11, 3 - n, 12).getTime();
/* n days back, each with kcal k (a single entry) */
const yemek = (gunler, k) => Object.fromEntries(gunler.map((n) => [gunAnahtar(gunT(n)), [{ t: gunT(n), k, p: 100, c: 0, y: 0 }]]));
const kilo = (l) => l.map(([n, kg]) => ({ t: gunT(n), kg }));
const say = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* steady weight: the expenditure is what was eaten */
let h = harcamaTahmin(
  yemek(say(1, 20), 2500),
  kilo([
    [20, 80],
    [14, 80],
    [7, 80],
    [1, 80],
  ]),
  simdi,
);
assert.equal(h.kcal, 2500);
assert.equal(h.haftalik, 0);
assert.equal(h.guven, 'orta'); // 20 days, 4 weigh-ins

/* losing half a kilo a week on 2000 kcal: 2000 + 0.5 × 7700 / 7 = 2550 */
h = harcamaTahmin(yemek(say(1, 27), 2000), kilo(say(0, 9).map((i) => [27 - i * 3, 82 - (0.5 / 7) * i * 3])), simdi);
assert.equal(h.kcal, Math.round((2000 + (0.5 * KG_KCAL) / 7) / 10) * 10);
assert.equal(h.haftalik, -0.5);
assert.equal(h.guven, 'iyi');

/* gaining: the expenditure is under what was eaten */
h = harcamaTahmin(
  yemek(say(1, 21), 3000),
  kilo([
    [21, 70],
    [14, 70.25],
    [7, 70.5],
    [1, 70.75],
  ]),
  simdi,
);
assert.ok(h.kcal < 3000 && h.kcal > 2600, String(h.kcal));

/* today and days older than four weeks do not count; days under the threshold neither */
h = harcamaTahmin(
  {
    ...yemek(say(1, 11), 2500),
    ...yemek([0], 9000),
    ...yemek(say(30, 40), 9000),
  },
  kilo([
    [20, 80],
    [14, 80],
    [7, 80],
    [1, 80],
  ]),
  simdi,
);
assert.equal(h.kcal, null);
assert.equal(h.eksik, 'gun');
assert.equal(h.gun, 11);
h = harcamaTahmin(
  { ...yemek(say(1, 12), 2500), ...yemek(say(13, 20), 400) },
  kilo([
    [20, 80],
    [14, 80],
    [7, 80],
    [1, 80],
  ]),
  simdi,
);
assert.equal(h.kcal, 2500);
assert.equal(h.gun, 12);

/* too few weigh-ins, or all in one week */
h = harcamaTahmin(
  yemek(say(1, 20), 2500),
  kilo([
    [7, 80],
    [1, 80],
  ]),
  simdi,
);
assert.equal(h.eksik, 'tarti');
assert.match(eksikMetin(h), /2 tartı/);
h = harcamaTahmin(
  yemek(say(1, 20), 2500),
  kilo([
    [6, 80],
    [4, 80],
    [2, 80],
    [1, 80],
  ]),
  simdi,
);
assert.equal(h.eksik, 'aralik');
/* nonsense (a big loss on little logged food) is not shown */
h = harcamaTahmin(
  yemek(say(1, 20), 1000),
  kilo([
    [20, 90],
    [14, 87],
    [7, 84],
    [1, 81],
  ]),
  simdi,
);
assert.ok(h.kcal > 4500 && h.kcal < 4700, String(h.kcal)); // 1000 + ~0.47 kg a day × 7700: possible, so shown
h = harcamaTahmin(
  yemek(say(1, 20), 1000),
  kilo([
    [20, 100],
    [14, 95],
    [7, 90],
    [1, 85],
  ]),
  simdi,
);
assert.equal(h.kcal, null);
assert.equal(h.eksik, 'tuhaf');
/* empty */
assert.equal(harcamaTahmin(undefined, undefined, simdi).eksik, 'gun');

/* the target: the measured expenditure replaces the formula's, the floors stay */
const b = { boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'koru' };
const f = hedefHesap(b, 80);
assert.equal(f.olcum, false);
assert.equal(f.tdee, f.formul);
const m = hedefHesap({ ...b, olcum: 2900 }, 80);
assert.equal(m.olcum, true);
assert.equal(m.tdee, 2900);
assert.equal(m.formul, f.formul);
assert.equal(m.kcal, 2900);
assert.equal(hedefHesap({ ...b, hedef: 'ver', olcum: 1600 }, 80).kcal, Math.round(Math.max(1500, 10 * 80 + 6.25 * 180 - 150 + 5) / 10) * 10);
assert.equal(hedefHesap({ ...b, olcum: 99999 }, 80).olcum, false); // out of range: ignored
console.log('harcama: all ok');
