// node test/barkod.test.mjs : a product from Open Food Facts as an own food, the answers of the lookup, the code typed
import assert from 'node:assert/strict';
import { kodTemiz, offAdres, offBesin, offCevap, adTemiz, kodluBesin } from '../src/barkod.js';
import { yemekCoz } from '../src/yemek.js';
import { BESINLER } from '../src/besin-veri.js';

// the code typed: digits, 8 to 14
assert.equal(kodTemiz('8690504012345'), '8690504012345');
assert.equal(kodTemiz(' 869 0504-012345 '), '8690504012345');
assert.equal(kodTemiz('12345678'), '12345678');
assert.equal(kodTemiz('1234567'), null);
assert.equal(kodTemiz('123456789012345'), null);
assert.equal(kodTemiz('86905O4012345'), null);
assert.equal(kodTemiz(''), null);
assert.equal(kodTemiz(null), null);
assert.ok(offAdres('8690504012345').startsWith('https://world.openfoodfacts.org/api/v2/product/8690504012345.json?fields='));

// a product with kcal, a serving and a brand
const P = {
  product_name: 'Chocolate wafer',
  product_name_tr: 'Çikolatalı gofret',
  brands: 'Ülker, Yıldız',
  serving_size: '36 g',
  serving_quantity: 36,
  nutriments: { 'energy-kcal_100g': 521.4, energy_100g: 2182, proteins_100g: 6.3, carbohydrates_100g: 60.15, fat_100g: 28.04, fiber_100g: '1,5' },
};
let b = offBesin('8690504012345', P);
assert.equal(b.id, 'off-8690504012345');
assert.equal(b.ad, 'Çikolatalı gofret (Ülker)', 'the Turkish name, the first brand');
assert.equal(b.k, 521);
assert.equal(b.p, 6.3);
assert.equal(b.c, 60.2);
assert.equal(b.y, 28);
assert.equal(b.lif, 1.5, 'numbers written as text');
assert.deepEqual(b.ol, [['porsiyon', 36]]);
assert.equal(b.kay, 'off');
assert.equal(b.kod, '8690504012345');
assert.equal(b.kat, 'ozel');
assert.ok(!b.ml);
// "1 <its name>" reads as this food, the whole of it
let r = yemekCoz(`1 ${b.ad}`, BESINLER, { [b.id]: b });
assert.equal(r.length, 1);
assert.equal(r[0].besin, b.id);
assert.equal(r[0].k, Math.round(521 * 0.36));

// only kJ: divided by 4.184; no serving: a 100 g pack; ml when the serving is in ml
b = offBesin('5449000000996', { product_name: 'Cola, zero + lemon', brands: 'Coca-Cola', serving_size: '330 ml', nutriments: { energy_100g: 8 } });
assert.equal(b.k, 2);
assert.equal(b.ml, 1);
assert.deepEqual(b.ol, [['porsiyon', 100]]);
/* the pack's weight: a small pack is the default, a big one is there as 'paket' */
assert.deepEqual(offBesin('8690504020509', { product_name: 'Çikolatalı Gofret', product_quantity: '39', quantity: '39 g', nutriments: { 'energy-kcal_100g': 543 } }).ol, [['paket', 39]]);
assert.deepEqual(offBesin('3017620422003', { product_name: 'Nutella', product_quantity: 400, nutriments: { 'energy-kcal_100g': 539 } }).ol, [['porsiyon', 100], ['paket', 400]]);
assert.deepEqual(offBesin('1', { product_name: 'Bar', serving_quantity: 40, product_quantity: 120, nutriments: { 'energy-kcal_100g': 400 } }).ol, [['porsiyon', 40], ['paket', 120]]);
assert.equal(offBesin('1', { product_name: 'Ayran', quantity: '250 ml', product_quantity: 250, nutriments: { 'energy-kcal_100g': 38 } }).ml, 1);
assert.equal(b.ad, 'Cola zero lemon (Coca-Cola)', 'no comma or plus to cut the line');
r = yemekCoz(`1 ${b.ad}`, BESINLER, { [b.id]: b });
assert.equal(r.length, 1);
assert.equal(r[0].besin, b.id);
b = offBesin('5449000000996', { product_name: 'Cola', nutriments: { 'energy-kj_100g': 1000, energy_100g: 5 } });
assert.equal(b.k, 239, 'energy-kj_100g first');
// the brand already in the name is not added again; no name: "Ürün <code>"
assert.equal(offBesin('1', { product_name: 'Ülker Halley', brands: 'Ülker', nutriments: { 'energy-kcal_100g': 440 } }).ad, 'Ülker Halley');
assert.equal(offBesin('12345678', { nutriments: { 'energy-kcal_100g': 100 } }).ad, 'Ürün 12345678');
// joining words and kcal words go: the name stays one food when typed
assert.equal(adTemiz('Peynir ve domatesli 200 kcal sandviç'), 'Peynir domatesli 200 sandviç');
r = yemekCoz('1 Peynir domatesli 200 sandviç', BESINLER, { x: { id: 'x', ad: 'Peynir domatesli 200 sandviç', k: 250, p: 10, c: 30, y: 9, ol: [['paket', 100]] } });
assert.equal(r.length, 1);
assert.equal(r[0].besin, 'x');
assert.ok(adTemiz('a'.repeat(30) + ' ' + 'b'.repeat(40)).length <= 60);
assert.equal(adTemiz('<img src=x onerror=1>'), 'img src=x onerror=1', 'no angle brackets');
// no energy, or one no food has: null
assert.equal(offBesin('1', { product_name: 'Su', nutriments: {} }), null);
assert.equal(offBesin('1', { product_name: 'x', nutriments: { 'energy-kcal_100g': 4000 } }), null);
assert.equal(offBesin('1', { product_name: 'x', nutriments: { 'energy-kcal_100g': -5 } }), null);
assert.equal(offBesin('1', null), null);
assert.equal(offBesin('1', { product_name: 'Su', nutriments: { 'energy-kcal_100g': 0 } }).k, 0, 'zero is a value');

// the answers
assert.equal(offCevap('8690504012345', 200, { status: 1, product: P }).durum, 'tamam');
assert.equal(offCevap('8690504012345', 200, { status: 1, product: P }).besin.k, 521);
assert.equal(offCevap('1', 404, { status: 0, status_verbose: 'product not found' }).durum, 'yok');
assert.equal(offCevap('1', 200, { status: 0 }).durum, 'yok');
assert.equal(offCevap('1', 200, { status: 1, product: { product_name: 'x', nutriments: {} } }).durum, 'kcal');
assert.equal(offCevap('1', 429, null).durum, 'yogun');
assert.equal(offCevap('1', 503, null).durum, 'yogun');
assert.equal(offCevap('1', 500, null).durum, 'hata');
assert.equal(offCevap('1', 200, null).durum, 'hata');

// the own food for a code: found before, or written by hand with the code
assert.equal(kodluBesin({ 'off-123': { id: 'off-123' } }, '123').id, 'off-123');
assert.equal(kodluBesin({ 'ozel-5': { id: 'ozel-5', kod: '456' } }, '456').id, 'ozel-5');
assert.equal(kodluBesin({}, '1'), null);
assert.equal(kodluBesin(undefined, '1'), null);

console.log('barkod: all ok');
