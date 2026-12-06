// node test/yemek.test.mjs : reading what was eaten, the targets, the day's sums, the merge of two copies
import assert from 'node:assert/strict';
import { adimla } from '../src/yemek.js';
import { yemekCoz, hedefHesap, gunToplam, enCok, haftaOrt, gunAnahtar, gunKaydir, ogunSaat, beslenmeBirlestir, yemekKirp, porsiyonG, hesapla, miktarYaz, katla, besinBul, ogunlerimBirlestir, ogunlerimListe, ogunlerimKirp, ogunKopya, suToplam } from '../src/yemek.js';

/* a small stand-in list in the data file's shape (the real one is src/besin-veri.js) */
const B = [
  { id: 'muz', ad: 'Muz', es: ['banana'], kat: 'meyve', k: 89, p: 1.1, c: 22.8, y: 0.3, ol: [['adet', 118], ['küçük', 90], ['büyük', 136]] },
  { id: 'yumurta', ad: 'Yumurta', es: ['egg'], kat: 'yumurta', k: 143, p: 12.6, c: 0.7, y: 9.5, ol: [['adet', 50], ['büyük', 60]] },
  { id: 'sucuklu-yumurta', ad: 'Sucuklu yumurta', es: [], kat: 'yemek', k: 250, p: 14, c: 1, y: 21, ol: [['porsiyon', 150]] },
  { id: 'ekmek', ad: 'Beyaz ekmek', es: ['ekmek', 'francala'], kat: 'tahil', k: 265, p: 8.9, c: 49, y: 3.2, ol: [['dilim', 25], ['yarım', 125], ['tam', 250]] },
  { id: 'tam-bugday', ad: 'Tam buğday ekmeği', es: ['kepek ekmeği'], kat: 'tahil', k: 247, p: 13, c: 41, y: 3.4, ol: [['dilim', 30]] },
  { id: 'tavuk-gogus', ad: 'Tavuk göğsü (ızgara)', es: ['chicken breast'], kat: 'tavuk', k: 165, p: 31, c: 0, y: 3.6, ol: [['porsiyon', 150]] },
  { id: 'tavuk-but', ad: 'Tavuk but', es: [], kat: 'tavuk', k: 209, p: 26, c: 0, y: 10.9, ol: [['adet', 120]] },
  { id: 'tavuk-durum', ad: 'Tavuk döner dürüm', es: ['tavuk dürüm'], kat: 'fastfood', k: 230, p: 14, c: 25, y: 8, ol: [['adet', 250]] },
  { id: 'mercimek-corbasi', ad: 'Mercimek çorbası', es: [], kat: 'yemek', ml: 1, k: 60, p: 3.5, c: 9, y: 1.2, ol: [['kase', 250], ['kepçe', 125]] },
  { id: 'sut', ad: 'Süt (yarım yağlı)', es: ['milk'], kat: 'sut', ml: 1, k: 46, p: 3.3, c: 4.8, y: 1.5, ol: [['su bardağı', 200]] },
  { id: 'ayran', ad: 'Ayran', es: [], kat: 'icecek', ml: 1, k: 38, p: 1.7, c: 2.5, y: 2.1, ol: [['bardak', 200], ['kutu', 250]] },
  { id: 'pilav', ad: 'Pirinç pilavı', es: ['pilav'], kat: 'tahil', k: 160, p: 2.8, c: 30, y: 3.4, ol: [['porsiyon', 150]] },
  { id: 'whey', ad: 'Whey protein', es: ['whey', 'protein tozu'], kat: 'takviye', k: 390, p: 78, c: 8, y: 6, ol: [['ölçek', 30]] },
  { id: 'zeytinyagi', ad: 'Zeytinyağı', es: ['zeytin yağı'], kat: 'yag', k: 884, p: 0, c: 0, y: 100, ol: [['yemek kaşığı', 13.5], ['tatlı kaşığı', 4.5]] },
  { id: 'badem', ad: 'Badem', es: [], kat: 'yag', k: 579, p: 21, c: 22, y: 50, ol: [['avuç', 28], ['adet', 1.2]] },
  { id: 'beyaz-peynir', ad: 'Beyaz peynir', es: ['peynir'], kat: 'sut', k: 264, p: 14, c: 4, y: 21, ol: [['dilim', 30]] },
  { id: 'kasar', ad: 'Kaşar peyniri', es: ['kaşar'], kat: 'sut', k: 380, p: 25, c: 1, y: 30, ol: [['dilim', 20]] },
  { id: 'cay', ad: 'Çay (şekersiz)', es: ['çay'], kat: 'icecek', ml: 1, k: 1, p: 0, c: 0.3, y: 0, ol: [['çay bardağı', 100]] },
  { id: 'lahmacun', ad: 'Lahmacun', es: [], kat: 'yemek', k: 235, p: 11, c: 33, y: 7, ol: [['adet', 160]] },
  { id: 'yogurt', ad: 'Yoğurt', es: ['yogurt'], kat: 'sut', k: 61, p: 3.5, c: 4.7, y: 3.3, ol: [['kase', 200], ['yemek kaşığı', 20]] },
];
const bir = (s, kendi) => {
  const l = yemekCoz(s, B, kendi);
  assert.equal(l.length, 1, `${s}: one item, got ${l.length}`);
  return l[0];
};
const bak = (s, besin, miktar, birim, g) => {
  const x = bir(s);
  assert.equal(x.besin, besin, `${s}: food ${x.besin}, candidates ${x.adaylar}`);
  assert.equal(x.miktar, miktar, `${s}: amount`);
  assert.equal(x.birim, birim, `${s}: unit`);
  assert.equal(x.g, g, `${s}: grams`);
  return x;
};

// folding
assert.equal(katla('GÖĞSÜ Işık İçi'), 'gogsu isik ici');

// the spec's examples
let x = bak('1 muz', 'muz', 1, 'adet', 118);
assert.equal(x.k, 105);
assert.equal(x.p, 1.3);
assert.equal(x.ad, 'Muz');
bak('muz', 'muz', 1, 'adet', 118);
bak('2 yumurta', 'yumurta', 2, 'adet', 100);
bak('yarım ekmek', 'ekmek', 0.5, 'tam', 125);
bak('2 dilim tam buğday ekmeği', 'tam-bugday', 2, 'dilim', 60);
x = bak('100 g tavuk göğsü', 'tavuk-gogus', 100, 'g', 100);
assert.equal(x.k, 165);
assert.equal(x.p, 31);
bak('1 kase mercimek çorbası', 'mercimek-corbasi', 1, 'kase', 250);
bak('200 ml süt', 'sut', 200, 'ml', 200);
bak('1 bardak ayran', 'ayran', 1, 'bardak', 200);
bak('bir buçuk porsiyon pilav', 'pilav', 1.5, 'porsiyon', 225);
bak('1 ölçek whey', 'whey', 1, 'ölçek', 30);
x = bak('2 yemek kaşığı zeytinyağı', 'zeytinyagi', 2, 'yemek kaşığı', 27);
assert.equal(x.y, 27);
bak('1 avuç badem', 'badem', 1, 'avuç', 28);
let l = yemekCoz('3 yumurta, 1 dilim peynir ve çay', B);
assert.deepEqual(l.map((z) => [z.besin, z.miktar, z.birim, z.g]), [['yumurta', 3, 'adet', 150], ['beyaz-peynir', 1, 'dilim', 30], ['cay', 1, 'çay bardağı', 100]]);
bak('lahmacun', 'lahmacun', 1, 'adet', 160);
bak('1 tavuk dürüm', 'tavuk-durum', 1, 'adet', 250);
bak('200gr yoğurt', 'yogurt', 200, 'g', 200);
bak('çeyrek ekmek', 'ekmek', 0.25, 'tam', 62.5);

// the line from the screen's test, several items in one line
l = yemekCoz('1 muz, 2 yumurta ve yarım ekmek', B);
assert.deepEqual(l.map((z) => z.besin), ['muz', 'yumurta', 'ekmek']);
assert.equal(gunToplam(l).k, 105 + 143 + 331);
assert.equal(yemekCoz('muz + yumurta\nayran; çay', B).length, 4);
assert.equal(yemekCoz('', B).length, 0);
assert.equal(yemekCoz(' , ve ', B).length, 0);

// amounts
bak('1,5 muz', 'muz', 1.5, 'adet', 177);
bak('1.5 muz', 'muz', 1.5, 'adet', 177);
bak('½ muz', 'muz', 0.5, 'adet', 59);
bak('1½ muz', 'muz', 1.5, 'adet', 177);
bak('1/2 muz', 'muz', 0.5, 'adet', 59);
bak('iki muz', 'muz', 2, 'adet', 236);
bak('üç yumurta', 'yumurta', 3, 'adet', 150);
bak('on badem', 'badem', 10, 'adet', 12);
bak('2 buçuk dilim ekmek', 'ekmek', 2.5, 'dilim', 62.5);
bak('1 yarım muz', 'muz', 1.5, 'adet', 177);
bak('2 tane yumurta', 'yumurta', 2, 'adet', 100);
bak('2x yumurta', 'yumurta', 2, 'adet', 100);
// a food's own portion wins, and its size words are portions
bak('1 büyük muz', 'muz', 1, 'büyük', 136);
bak('1 küçük muz', 'muz', 1, 'küçük', 90);
// units
bak('0,5 kg yoğurt', 'yogurt', 500, 'g', 500);
bak('1 l ayran', 'ayran', 1000, 'ml', 1000);
bak('1 su bardağı süt', 'sut', 1, 'su bardağı', 200);
bak('1 bardak süt', 'sut', 1, 'su bardağı', 200);
bak('1 çay bardağı süt', 'sut', 1, 'çay bardağı', 100);
bak('1 fincan süt', 'sut', 1, 'fincan', 70);
bak('1 tatlı kaşığı zeytinyağı', 'zeytinyagi', 1, 'tatlı kaşığı', 4.5);
bak('1 çay kaşığı zeytinyağı', 'zeytinyagi', 1, 'çay kaşığı', 5);
bak('1 yemek kaşığı yoğurt', 'yogurt', 1, 'yemek kaşığı', 20);
bak('1 kepçe mercimek çorbası', 'mercimek-corbasi', 1, 'kepçe', 125);
bak('1 kutu ayran', 'ayran', 1, 'kutu', 250);
bak('1 tabak pilav', 'pilav', 1, 'tabak', 300);
bak('1 dilim kaşar', 'kasar', 1, 'dilim', 20);
// the amount after the food
bak('tavuk göğsü 150 g', 'tavuk-gogus', 150, 'g', 150);
bak('yumurta 2', 'yumurta', 2, 'adet', 100);
bak('yumurta 2 adet', 'yumurta', 2, 'adet', 100);

// matching: folding, plurals and suffixes, other names, typos
bak('MUZ', 'muz', 1, 'adet', 118);
bak('2 muzlar', 'muz', 2, 'adet', 236);
bak('yumurtalar', 'yumurta', 1, 'adet', 50);
bak('banana', 'muz', 1, 'adet', 118);
bak('2 egg', 'yumurta', 2, 'adet', 100);
bak('tavuk gogsu', 'tavuk-gogus', 1, 'porsiyon', 150);
bak('tavuk göğüs', 'tavuk-gogus', 1, 'porsiyon', 150);
bak('zeytin yağı', 'zeytinyagi', 1, 'yemek kaşığı', 13.5);
bak('mercimek corbasi', 'mercimek-corbasi', 1, 'kase', 250);
bak('yumurrta', 'yumurta', 1, 'adet', 50);
bak('lahmacunn', 'lahmacun', 1, 'adet', 160);
bak('pirinc pilavi', 'pilav', 1, 'porsiyon', 150);
bak('protein tozu', 'whey', 1, 'ölçek', 30);
bak('kepek ekmeği', 'tam-bugday', 1, 'dilim', 30);
bak('yarım yağlı süt', 'sut', 1, 'su bardağı', 200);
// "yumurtalı" is not "yumurta"; "sucuklu yumurta" is its own dish
x = bir('yumurtalı');
assert.equal(x.besin, null);
assert.ok(x.adaylar.includes('yumurta'), 'but it is a candidate');
assert.equal(bir('sucuklu yumurta').besin, 'sucuklu-yumurta');
assert.equal(bir('yumurta').besin, 'yumurta');
// unknown and unclear ones: no food, candidates
x = bir('2 tavuk');
assert.equal(x.besin, null);
assert.equal(x.miktar, 2);
assert.ok(['tavuk-gogus', 'tavuk-but'].every((i) => x.adaylar.includes(i)), String(x.adaylar));
assert.equal(x.k, 0);
x = bir('1 dilim karpuz');
assert.equal(x.besin, null);
assert.equal(x.ham, '1 dilim karpuz');
assert.equal(x.birim, 'dilim');
assert.ok(x.adaylar.length <= 5);
// own foods count first
const kendi = { 'ozel-1': { id: 'ozel-1', ad: 'Annemin keki', es: [], kat: 'ozel', k: 320, p: 6, c: 0, y: 0, ol: [['porsiyon', 100]], kendi: 1 } };
x = bir('2 annemin keki', kendi);
assert.equal(x.besin, 'ozel-1');
assert.equal(x.k, 640);
assert.equal(x.p, 12);

// portions and the numbers of an amount
assert.equal(porsiyonG(B[0]), 118);
assert.equal(porsiyonG(B[0], 'g'), 1);
assert.equal(porsiyonG(B[0], 'avuç'), 30, 'the general table when the food has no such portion');
assert.equal(porsiyonG({ id: 'x', ad: 'X', k: 100 }, null), 100, 'no portions: 100 g');
assert.deepEqual(hesapla(B[1], 3, 'adet'), { g: 150, k: 215, p: 18.9, c: 1.1, y: 14.3 });
assert.equal(miktarYaz(1.5, 'adet'), '1,5 adet');
assert.equal(miktarYaz(200, 'g'), '200 g');
assert.equal(miktarYaz(0.5, 'ekmek'), 'yarım ekmek');
assert.equal(miktarYaz(0.25, 'ekmek'), 'çeyrek ekmek');

// targets: Mifflin-St Jeor, by hand
// a man, 80 kg, 180 cm, 30, 3-5 days a week, keep: BMR 800 + 1125 - 150 + 5 = 1780; TDEE 1780 x 1.55 = 2759
let h = hedefHesap({ boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'koru' }, 80);
assert.equal(h.bmr, 1780);
assert.equal(h.tdee, 2760);
assert.equal(h.kcal, 2760);
assert.equal(h.p, 145, '1.8 x 80 = 144 -> 145');
assert.equal(h.y, 75, '2760 x 0.25 / 9 = 76.7 -> 75');
assert.equal(h.c, 375, '(2760 - 580 - 675) / 4 = 376.25 -> 375');
assert.equal(h.taban, false);
assert.equal(hedefHesap({ boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'al' }, 80).kcal, 3010, '2759 + 250');
assert.equal(hedefHesap({ boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'ver' }, 80).kcal, 2360, '2759 - 400');
assert.equal(hedefHesap({ boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'ver' }, 80).p, 160, '2.0 g/kg when losing');
// a woman, 60 kg, 165 cm, 25, 1-3 days, lose: BMR 600 + 1031.25 - 125 - 161 = 1345.25; TDEE x 1.375 = 1849.7; - 400 = 1449.7
h = hedefHesap({ boy: 165, yas: 25, cins: 'k', aktivite: 1.375, hedef: 'ver' }, 60);
assert.equal(h.bmr, 1350);
assert.equal(h.tdee, 1850);
assert.equal(h.kcal, 1450);
assert.equal(h.p, 120);
assert.equal(h.y, 40, '1450 x 0.25 / 9 = 40.3');
assert.equal(h.c, 155, '(1450 - 480 - 360) / 4 = 152.5 -> 155');
// the floors: never under 1200 for a woman, 1500 for a man, never under BMR
h = hedefHesap({ boy: 155, yas: 60, cins: 'k', aktivite: 1.2, hedef: 'ver' }, 45); // BMR 957.75, TDEE - 400 = 749
assert.equal(h.kcal, 1200);
assert.equal(h.taban, true);
h = hedefHesap({ boy: 165, yas: 50, cins: 'e', aktivite: 1.2, hedef: 'ver' }, 55); // BMR 1336.25, TDEE - 400 = 1203.5
assert.equal(h.kcal, 1500);
h = hedefHesap({ boy: 180, yas: 40, cins: 'e', aktivite: 1.2, hedef: 'ver' }, 90); // BMR 1830, TDEE - 400 = 1796
assert.equal(h.kcal, 1830, 'not under BMR');
assert.equal(h.taban, true);
// not enough to say
assert.equal(hedefHesap({ boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'koru' }, 0), null);
assert.equal(hedefHesap({ boy: 180, yas: 30, aktivite: 1.55, hedef: 'koru' }, 80), null);
assert.equal(hedefHesap(null, 80), null);

// days
const simdi = new Date(2026, 11, 3, 13, 30).getTime(); // a Thursday
assert.equal(gunAnahtar(simdi), '2026-12-03');
assert.equal(gunKaydir('2026-12-01', -1), '2026-11-30');
assert.equal(gunKaydir('2026-03-29', 1), '2026-03-30');
assert.equal(ogunSaat(new Date(2026, 0, 1, 8).getTime()), 'kahvalti');
assert.equal(ogunSaat(new Date(2026, 0, 1, 13).getTime()), 'ogle');
assert.equal(ogunSaat(new Date(2026, 0, 1, 19).getTime()), 'aksam');
assert.equal(ogunSaat(new Date(2026, 0, 1, 16, 30).getTime()), 'ara');
assert.equal(ogunSaat(new Date(2026, 0, 1, 23).getTime()), 'ara');
assert.deepEqual(gunToplam([{ k: 105, p: 1.3, c: 26.9, y: 0.35 }, { k: 143, p: 12.6, c: 0.7, y: 9.5 }]), { k: 248, p: 13.9, c: 27.6, y: 9.9 });
assert.deepEqual(gunToplam([]), { k: 0, p: 0, c: 0, y: 0 });

// the most eaten in 14 days, with the last amount
const e = (t, besin, miktar = 1, birim = 'adet', k = 100, p = 10) => ({ t, ogun: 'ara', ad: besin, besin, miktar, birim, g: 100, k, p, c: 0, y: 0 });
const GUN = 86400000;
const Y = {
  '2026-12-03': [e(simdi - 1000, 'muz'), e(simdi - 500, 'yumurta', 3)],
  '2026-12-02': [e(simdi - GUN, 'muz'), e(simdi - GUN + 1, 'yumurta', 2)],
  '2026-12-01': [e(simdi - 2 * GUN, 'muz', 2), e(simdi - 2 * GUN + 1, null)],
  '2026-11-10': [e(simdi - 23 * GUN, 'ayran'), e(simdi - 23 * GUN + 1, 'ayran'), e(simdi - 23 * GUN + 2, 'ayran')],
};
const ec = enCok(Y, simdi);
assert.deepEqual(ec.map((z) => z.besin), ['muz', 'yumurta']);
assert.equal(ec[0].say, 3);
assert.equal(ec[0].miktar, 1, 'the last amount used');
assert.equal(ec[1].miktar, 3);

// four weeks: the average per day over the days with entries
const w = haftaOrt({ '2026-12-03': [e(1, 'a', 1, 'adet', 2000, 100)], '2026-12-01': [e(2, 'a', 1, 'adet', 1000, 50)], '2026-11-24': [e(3, 'a', 1, 'adet', 1800, 120)], '2026-10-01': [e(4, 'a', 1, 'adet', 9999, 9)], '2026-12-04': [e(5, 'a', 1, 'adet', 9999, 9)] }, simdi);
assert.equal(w.length, 4);
assert.equal(w[3].t, new Date(2026, 10, 30).getTime(), 'this Monday');
assert.deepEqual(w.map((z) => [z.k, z.p, z.gun]), [[0, 0, 0], [0, 0, 0], [1800, 120, 1], [1500, 75, 2]]);

// two copies into one: by day, entries by t, the deleted stay deleted, the last edited wins
const A = { yemek: { '2026-12-03': [e(10, 'muz'), e(11, 'yumurta'), { ...e(12, 'ayran', 2), d: 50 }] }, yemekSil: [20], kendiBesin: { 'ozel-1': { id: 'ozel-1', ad: 'A' } }, beden: { boy: 180, t: 100 } };
const Bs = { yemek: { '2026-12-03': [e(10, 'muz'), e(20, 'pilav'), { ...e(12, 'ayran', 1), d: 40 }], '2026-12-02': [e(5, 'cay')] }, yemekSil: [11], kendiBesin: { 'ozel-2': { id: 'ozel-2', ad: 'B' } }, beden: { boy: 181, t: 200 } };
let m = beslenmeBirlestir(A, Bs, A, Bs);
assert.deepEqual(m.yemek['2026-12-03'].map((z) => z.t), [10, 12], 'deleted on either side: gone');
assert.equal(m.yemek['2026-12-03'][1].miktar, 2, 'the entry edited last');
assert.deepEqual(Object.keys(m.yemek).sort(), ['2026-12-02', '2026-12-03']);
assert.deepEqual(m.yemekSil.sort(), [11, 20]);
assert.deepEqual(Object.keys(m.kendiBesin).sort(), ['ozel-1', 'ozel-2']);
assert.equal(m.beden.boy, 181, 'the newer body data');
m = beslenmeBirlestir({ beden: { boy: 170, t: 300 } }, Bs, Bs, { beden: { boy: 170, t: 300 } });
assert.equal(m.beden.boy, 170);
assert.equal(m.yemek['2026-12-02'].length, 1, 'one side only');
assert.deepEqual(beslenmeBirlestir({}, {}, {}, {}), {}, 'nothing to merge: nothing added');
// saved meals: by key, the newer t wins, a deletion is kept so it does not come back
const og = (ad, t, n = 1) => ({ ad, t, l: Array.from({ length: n }, () => ({ ad: 'Muz', besin: 'muz', miktar: 1, birim: 'adet', g: 118, k: 105, p: 1.3, c: 27, y: 0.4 })) });
const OA = { a: og('Kahvaltı', 10), b: og('Eski ad', 10), c: og('Silinecek', 10), d: { sil: 1, t: 50 } };
const OB = { a: og('Kahvaltı', 10), b: og('Yeni ad', 20), c: { sil: 1, t: 30 }, d: og('Geri gelmez', 40), e: og('Öğle', 5, 2) };
let mo = ogunlerimBirlestir(OA, OB);
assert.equal(mo.b.ad, 'Yeni ad', 'the newer name');
assert.equal(mo.c.sil, 1, 'deleted on one side, newer: stays deleted');
assert.equal(mo.d.sil, 1, 'a deletion newer than the other side: stays deleted');
assert.equal(mo.e.l.length, 2, 'one side only');
assert.deepEqual(ogunlerimListe(mo).map((x) => x.ad), ['Kahvaltı', 'Öğle', 'Yeni ad'], 'the live ones, by name');
mo = ogunlerimBirlestir(OB, { ...OB, c: og('Geri geldi', 60) });
assert.equal(mo.c.ad, 'Geri geldi', 'saved again after the deletion: back');
m = beslenmeBirlestir({ ogunlerim: OA }, { ogunlerim: OB }, { ogunlerim: OA }, { ogunlerim: OB });
assert.equal(m.ogunlerim.b.ad, 'Yeni ad', 'through the whole merge');
assert.equal(beslenmeBirlestir({ ogunlerim: OA }, {}, {}, { ogunlerim: OA }).ogunlerim.a.ad, 'Kahvaltı');
assert.ok(!('ogunlerim' in beslenmeBirlestir({ yemek: {} }, {}, {}, { yemek: {} })), 'none on either side: no key');
// at most 30 kept (the newest), and 60 deletions
const cokO = {};
for (let i = 0; i < 40; i++) cokO['o' + i] = og('Ö' + i, 100 + i);
for (let i = 0; i < 70; i++) cokO['s' + i] = { sil: 1, t: 100 + i };
const ko = ogunlerimKirp(cokO);
assert.equal(ogunlerimListe(ko).length, 30);
assert.ok(ko.o39 && !ko.o9, 'the newest 30');
assert.equal(Object.values(ko).filter((x) => x.sil).length, 60);
assert.ok(ko.s69 && !ko.s9);
// a meal's entries as items: water and unknown ones left out, no t or meal
const it = ogunKopya([{ t: 1, ogun: 'kahvalti', ad: 'Muz', besin: 'muz', miktar: 1, birim: 'adet', g: 118, k: 105, p: 1.3, c: 27, y: 0.4, d: 5 }, { t: 2, ogun: 'kahvalti', ad: 'Su', besin: 'su', miktar: 1, birim: 'bardak', g: 200, k: 0, p: 0, c: 0, y: 0 }, { t: 3, ogun: 'kahvalti', ad: 'x', besin: null }]);
assert.deepEqual(it, [{ ad: 'Muz', besin: 'muz', miktar: 1, birim: 'adet', g: 118, k: 105, p: 1.3, c: 27, y: 0.4 }]);
// the day's water in ml
assert.equal(suToplam([{ besin: 'su', g: 200 }, { besin: 'su', g: 500 }, { besin: 'ayran', g: 200 }]), 700);
assert.equal(suToplam([]), 0);
assert.equal(suToplam(undefined), 0);
// the last 400 days are kept
const cok = {};
for (let i = 0; i < 410; i++) cok[gunKaydir('2026-12-03', -i)] = [e(i, 'muz')];
const kp = yemekKirp(cok);
assert.equal(Object.keys(kp).length, 400);
assert.ok(!kp[gunKaydir('2026-12-03', -405)] && kp['2026-12-03']);

// the spec's examples against the real food list: every one is found, with grams
const { BESINLER } = await import('../src/besin-veri.js');
const ORNEK = ['1 muz', 'muz', '2 yumurta', 'yarım ekmek', '2 dilim tam buğday ekmeği', '100 g tavuk göğsü', '1 kase mercimek çorbası', '200 ml süt', '1 bardak ayran', 'bir buçuk porsiyon pilav', '1 ölçek whey', '2 yemek kaşığı zeytinyağı', '1 avuç badem', '3 yumurta, 1 dilim peynir ve çay', 'lahmacun', '1 tavuk dürüm', '200gr yoğurt', 'çeyrek ekmek'];
for (const s of ORNEK) {
  const r = yemekCoz(s, BESINLER);
  assert.equal(r.length, s.includes(',') ? 3 : 1, s);
  for (const z of r) assert.ok(z.besin && z.g > 0 && z.k >= 0, `${s}: ${z.ham} → ${z.besin} (${z.adaylar})`);
}
const ilk = (s) => yemekCoz(s, BESINLER)[0];
assert.equal(ilk('1 muz').besin, 'muz');
assert.equal(ilk('2 yumurta').g, 100);
assert.equal(ilk('100 g tavuk göğsü').g, 100);
assert.equal(ilk('200 ml süt').g, 200);
assert.equal(ilk('bir buçuk porsiyon pilav').miktar, 1.5);
assert.equal(ilk('yarım ekmek').besin, ilk('çeyrek ekmek').besin);
assert.ok(ilk('yarım ekmek').g > ilk('çeyrek ekmek').g);
assert.equal(ilk('yumurtalı').besin, null);

/* speech: numbers as words, no commas */
const coz = (s) => yemekCoz(s, B).map((x) => `${x.besin}:${x.miktar}:${x.birim}`).join(' | ');
assert.equal(coz('iki yumurta bir muz yarım ekmek'), 'yumurta:2:adet | muz:1:adet | ekmek:0.5:tam');
assert.equal(coz('yüz elli gram tavuk göğsü'), 'tavuk-gogus:150:g');
assert.equal(coz('iki yüz ml süt'), 'sut:200:ml');
assert.equal(coz('on iki badem'), 'badem:12:adet');
assert.equal(coz('kırk beş gram yoğurt'), 'yogurt:45:g');
assert.equal(coz('bin iki yüz ml ayran'), 'ayran:1200:ml');
assert.equal(coz('tavuk göğsü 150 gram'), 'tavuk-gogus:150:g');
assert.equal(coz('2 yumurta 1 dilim peynir çay'), 'yumurta:2:adet | beyaz-peynir:1:dilim | cay:1:çay bardağı');
assert.equal(coz('bir kase mercimek çorbası sonra bir bardak ayran'), 'mercimek-corbasi:1:kase | ayran:1:bardak');
assert.equal(coz('bir buçuk porsiyon pilav'), 'pilav:1.5:porsiyon');
assert.equal(coz('sucuklu yumurta'), 'sucuklu-yumurta:1:porsiyon');
assert.equal(coz('tavuk dürüm'), 'tavuk-durum:1:adet');
/* calories alone */
let hz = yemekCoz('350 kcal', B)[0];
assert.equal(hz.besin, 'hizli');
assert.equal(hz.k, 350);
assert.equal(hz.ad, 'Hızlı kalori');
hz = yemekCoz('tost 420 kalori', B)[0];
assert.equal(hz.k, 420);
assert.equal(hz.ad, 'Tost');
assert.equal(yemekCoz('1 muz, 200 kcal', B).length, 2);
assert.equal(hesapla(besinBul('hizli', B), 250, 'kcal').k, 250);

/* the ± steps: less than half a portion can be told */
assert.equal(adimla('porsiyon', 1, -1), 0.75);
assert.equal(adimla('porsiyon', 0.5, -1), 0.25);
assert.equal(adimla('porsiyon', 0.25, -1), 0.25);
assert.equal(adimla('porsiyon', 0.75, 1), 1);
assert.equal(adimla('porsiyon', 1, 1), 1.5);
assert.equal(adimla('g', 100, -1), 90);
assert.equal(adimla('g', 20, -1), 15);
assert.equal(adimla('g', 5, -1), 5);
assert.equal(adimla('kcal', 100, -1), 50);
assert.equal(adimla('kcal', 50, -1), 10);

console.log('yemek: all ok');
