/* node test/hesap.test.js */
const H = require('../js/hesap.js');
let hata = 0;
const ok = (ad, x, y) => {
  const e = JSON.stringify(x) === JSON.stringify(y);
  if (!e) hata++;
  console.log((e ? 'ok   ' : 'FAIL ') + ad + (e ? '' : ' got ' + JSON.stringify(x) + ' want ' + JSON.stringify(y)));
};
/* the plan's sets, as printed on the PDF */
ok('sets', PROGRAM.gunler.map((g) => H.gunSet(g, false)), [19, 14, 19, 0, 17, 14, 19, 0]);
ok('optional', PROGRAM.gunler.map((g) => H.gunSet(g, true)), [0, 0, 2, 0, 0, 0, 2, 0]);
const v = H.planHafta(PROGRAM, false);
ok('side delt/week', H.yuv(v[4].t, 2), H.yuv((8 + 2.5) * 7 / 8, 2));
ok('gastrocnemius is low', v[26].t < 4, true);
/* library sanity */
for (const g of PROGRAM.gunler) for (const x of g.har) if (!HAREKETLER[x.h]) ok('missing ' + x.h, 0, 1);
for (const [id, h] of Object.entries(HAREKETLER)) {
  if (!Object.values(h.k).includes(1)) ok('no main muscle ' + id, 0, 1);
  for (const k in h.k) if (!KAS[k] || ![1, 0.5, 0.25].includes(h.k[k])) ok('bad share ' + id + ' ' + k, 0, 1);
}
/* targets */
const F = { s: 3, r: 'F' };
ok('F', [0, 1, 2].map((i) => H.setHedef(F, i, 3, '')), ['RIR1-2', 'RIR1-2', 'F']);
ok('cable row', H.setHedef({ r: '12' }, 1, 2, ''), 'RIR1-2');
ok('deload target', H.setHedef(F, 2, 3, 'deload'), 'RIR3');
ok('return target', H.setHedef(F, 2, 3, 'donus'), 'RIR2');
ok('deload sets', [1, 2, 3].map((s) => H.setSayi({ s }, 'deload')), [1, 1, 2]);
/* calendar: week 8 mid November, week 16 early January */
ok('week 8', H.haftaNo(PROGRAM, '2026-11-15'), 8);
ok('deload 16', [H.deloadMi(PROGRAM, '2027-01-04'), H.deloadMi(PROGRAM, '2027-01-11')], [true, false]);
ok('today', [H.haftaNo(PROGRAM, '2026-11-24'), H.deloadMi(PROGRAM, '2026-11-24')], [10, false]);
ok('left', H.deloadKalan(PROGRAM, '2026-11-24'), 6);
/* sessions */
const S = (tarih, gun, har, o = {}) => ({ id: tarih, tarih, gun, bitti: true, mod: '', bas: new Date(tarih + 'T18:00').getTime(), har, ...o });
const st = (kg, ...r) => r.map((rep) => ({ kg, rep, rir: 1, ok: true }));
const p = { h: 'leg_curl', a: 10, b: 12, s: 3, r: '1' };
const tek = (kg, ...r) => [{ h: 'leg_curl', set: st(kg, ...r) }];
ok('first', H.oneri([], 'leg_curl', p).tip, 'ilk');
ok('raise', [H.oneri([S('2026-11-01', 2, tek(60, 12, 12, 12))], 'leg_curl', p).tip, H.oneri([S('2026-11-01', 2, tek(60, 12, 12, 12))], 'leg_curl', p).yeniKg], ['artir', 65]);
ok('big step: reps first', H.oneri([S('2026-11-01', 2, tek(40, 12, 12, 12))], 'leg_curl', p).tip, 'tekrar');
ok('big step: then weight', H.oneri([S('2026-11-01', 2, tek(40, 14, 14, 14))], 'leg_curl', p).tip, 'artir');
ok('more reps', H.oneri([S('2026-11-01', 2, tek(60, 12, 11, 10))], 'leg_curl', p).tip, 'tekrar');
ok('go back', [H.oneri([S('2026-11-01', 2, tek(60, 12, 12, 12)), S('2026-11-05', 6, tek(65, 9, 8, 8))], 'leg_curl', p)].map((x) => [x.tip, x.yeniKg])[0], ['geri', 60]);
ok('hold', H.oneri([S('2026-11-01', 2, tek(60, 9, 8, 8))], 'leg_curl', p).tip, 'koru');
ok('two sets are not three', H.oneri([S('2026-11-01', 2, tek(60, 12, 12))], 'leg_curl', p).tip, 'tekrar');
ok('plateau', H.oneri(['01', '05', '09', '13'].map((d) => S('2026-11-' + d, 2, tek(60, 11, 11, 10))), 'leg_curl', p).tip, 'plato');
ok('deload is not judged', H.oneri([S('2026-11-01', 2, tek(60, 12, 12, 12)), S('2026-11-10', 2, tek(60, 8, 8), { mod: 'deload' })], 'leg_curl', p).tip, 'artir');
ok('hammer counts both arms', H.oneri([S('2026-11-01', 1, [{ h: 'hammer', set: st(14, 24, 24) }])], 'hammer', { a: 8, b: 12, s: 2, r: 'F' }).toplam, 24);
/* volume from the log */
const l = [S('2026-11-20', 0, [{ h: 'fly', set: [...st(50, 12, 10), { kg: 50, rep: 9, rir: 5, ok: true }, { kg: 50, rep: 0, ok: false }] }])];
ok('easy and empty sets do not count', H.hacimSeans(l)[2].t, 2);
ok('reps', H.hacimSeans(l)[2].rep, 22);
ok('superset counted once', H.setSay({ har: [{ h: 'hammer', set: st(14, 20, 20) }, { h: 'reverse_curl', ss: true, set: st(20, 10, 10) }] }), 2);
/* next day: an OFF day passes by itself */
ok('next', H.siradaki(PROGRAM, [S('2026-11-20', 0, [])], '2026-11-21').gun, 1);
ok('off day', H.siradaki(PROGRAM, [S('2026-11-20', 2, [])], '2026-11-21').gun, 3);
ok('off passed', H.siradaki(PROGRAM, [S('2026-11-20', 2, [])], '2026-11-22').gun, 4);
ok('cycle end', H.siradaki(PROGRAM, [S('2026-11-20', 6, [])], '2026-11-22').gun, 0);
ok('same day', H.siradaki(PROGRAM, [S('2026-11-20', 6, [])], '2026-11-20').bitti, true);
/* after a break */
ok('return', H.mod(PROGRAM, [S('2026-11-18', 0, tek(60, 10))], '2026-11-24'), 'donus');
ok('second session back', H.mod(PROGRAM, [S('2026-11-16', 0, tek(60, 10)), S('2026-11-23', 1, tek(60, 10))], '2026-11-24'), 'donus');
ok('third session back', H.mod(PROGRAM, [S('2026-11-15', 0, tek(60, 10)), S('2026-11-22', 1, tek(60, 10)), S('2026-11-23', 1, tek(60, 10))], '2026-11-24'), '');
ok('no break', H.mod(PROGRAM, [S('2026-11-23', 0, tek(60, 10))], '2026-11-24'), '');
/* progress */
const g = H.kasGelisim([S('2026-11-01', 2, tek(60, 10)), S('2026-11-20', 2, tek(66, 10))], '');
ok('progress', H.yuv(g[24].y), 10);
ok('tier', [0, 0.5, 4, 9, 13, 20, 30].map((x) => H.kademe(x, AYAR.esikH)), [0, 1, 2, 3, 4, 5, 5]);
/* recovery falls after a session and comes back */
const n = new Date('2026-11-20T19:00').getTime();
const r = [2, 48, 96].map((s) => H.toparlanma([S('2026-11-20', 2, tek(60, 10, 10, 10, 10, 10))], n + s * 36e5)[24]);
ok('recovery rises', r[0] < r[1] && r[1] < r[2], true);
ok('dates', [H.gunEkle('2026-12-31', 1), H.fark('2026-10-24', '2026-10-26')], ['2027-01-01', 2]);
const kl = H.kiloHiz([{ tarih: '2026-11-10', kilo: 85 }, { tarih: '2026-11-14', kilo: 84.8 }, { tarih: '2026-11-18', kilo: 84.5 }, { tarih: '2026-11-21', kilo: 84.5 }], '2026-11-21');
ok('weight rate', H.yuv(kl.hiz, 2), -0.4);
console.log(hata ? hata + ' FAILED' : 'all ok');
process.exit(hata ? 1 : 0);
