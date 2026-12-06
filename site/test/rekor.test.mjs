// node test/rekor.test.mjs : a record cheered at once, after one set
import assert from 'node:assert/strict';
import { setRekorMu } from '../src/gelisim.js';
const ot = (t, id, l) => ({
  t,
  ad: 'a',
  har: [{ h: id, set: l.map(([kg, r]) => ({ kg: String(kg), t: String(r) })) }],
});
const gec = [
  ot(1, 'pulldown', [
    [60, 8],
    [60, 8],
  ]),
];
assert.equal(setRekorMu([], 'pulldown', { kg: '60', t: '8' }), false, 'no history, no record');
assert.equal(setRekorMu(gec, 'pulldown', { kg: '65', t: '8' }), true, 'heavier, same reps');
assert.equal(setRekorMu(gec, 'pulldown', { kg: '60', t: '8' }), false, 'same set');
assert.equal(setRekorMu(gec, 'pulldown', { kg: '60', t: '6' }), false, 'same weight, fewer reps');
assert.equal(setRekorMu(gec, 'pulldown', { kg: '82,5', t: '8' }), true, 'comma decimals');
const vucut = [
  ot(1, 'sinav', [
    ['', 10],
    ['', 12],
  ]),
];
assert.equal(setRekorMu(vucut, 'sinav', { kg: '', t: '15' }), true, 'bodyweight, more reps');
assert.equal(setRekorMu(vucut, 'sinav', { kg: '', t: '12' }), false, 'bodyweight, same reps');
assert.equal(setRekorMu(vucut, 'sinav', { kg: '20', t: '10' }), false, 'mixed: weighted vs bodyweight history');
assert.equal(setRekorMu(gec, 'pulldown', { kg: '', t: '30' }), false, 'mixed: bodyweight vs weighted history');
console.log('rekor ok');
