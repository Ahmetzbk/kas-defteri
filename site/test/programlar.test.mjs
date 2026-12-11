// node test/programlar.test.mjs : programs over time (src/programlar.js) and the numbers a program takes up again (gelisim.js)
import assert from 'node:assert/strict';
import { kimlikVer, programSakla, programaGec, programSil, programAdi, programOzet, programSonlari, sakliProgramlar, SAKLI } from '../src/programlar.js';
import { sonraki, progGecmis, GUN } from '../src/gelisim.js';

const gun = (ad, ...h) => ({ ad, har: h.map((id) => ({ h: id, set: 3, t: [8, 10], kal: 2 })) });
const set = (kg, ...r) => r.map((t) => ({ kg: String(kg), t: String(t) }));
const ot = (t, g, har, p) => ({ t, ad: 'x', gun: g, har: Object.entries(har).map(([h, s]) => ({ h, set: s })), ...(p ? { p } : {}) });
const A = () => ({ ad: 'Program 1', gunler: [gun('İtiş', 'bench_bb', 'press'), gun('Çekiş', 'pulldown', 'bb_row')] });
const B = () => ({ ad: 'Program 2', gunler: [gun('Üst', 'bench_bb', 'pulldown'), gun('Alt', 'squat', 'rdl')] });

/* ids from content: the same program gets the same id on two devices; old workouts find their program */
{
  const d1 = { prog: A(), eskiProg: [], gecmis: [] };
  const d2 = { prog: A(), eskiProg: [], gecmis: [] };
  kimlikVer(d1);
  kimlikVer(d2);
  assert.ok(d1.prog.id);
  assert.equal(d1.prog.id, d2.prog.id, 'same program, same id on two devices');
  const d3 = { prog: A(), eskiProg: [A()], gecmis: [] };
  kimlikVer(d3);
  assert.notEqual(d3.prog.id, d3.eskiProg[0].id, 'a saved copy of the same program gets its own id');
}
{
  const d = { prog: B(), eskiProg: [{ ...A(), kaydedildi: 1000 * GUN }], gecmis: [] };
  d.gecmis = [
    ot(10 * GUN, 0, { bench_bb: set(80, 6, 6, 5), press: set(50, 8, 8, 8) }), // Program 1's push day, before it was put away
    ot(11 * GUN, 1, { pulldown: set(60, 10, 10, 9) }),
    ot(1001 * GUN, 0, { bench_bb: set(70, 10, 10, 10), pulldown: set(55, 12, 12, 12) }), // after: only Program 2 was in use
    ot(1002 * GUN, 0, { bench_bb: set(70, 10, 10, 10) }),
    { ...ot(1003 * GUN, 0, { curl: set(10, 12) }), serbest: true },
    ot(1004 * GUN, 0, { kayip_hareket: set(5, 5) }),
  ];
  assert.equal(kimlikVer(d), true);
  const [pa, pb] = [d.eskiProg[0].id, d.prog.id];
  assert.deepEqual(d.gecmis.map((o) => o.p), [pa, pa, pb, pb, undefined, undefined], 'workouts tagged by their moves and time');
  assert.equal(kimlikVer(d), false, 'nothing left to do the second time');
  const yeni = ot(1005 * GUN, 0, { bench_bb: set(72.5, 10) }, 'baska');
  d.gecmis.push(yeni);
  kimlikVer(d);
  assert.equal(yeni.p, 'baska', 'a tagged workout keeps its program');
}
/* a tie between the program in use and a saved one goes to the one in use */
{
  const d = { prog: A(), eskiProg: [{ ...A(), ad: 'Kopya', kaydedildi: 50 * GUN }], gecmis: [ot(10 * GUN, 0, { bench_bb: set(80, 6) })] };
  kimlikVer(d);
  assert.equal(d.gecmis[0].p, d.prog.id);
}

/* switching: the program in use is saved with its place, the other comes back where it was left */
{
  const d = { prog: A(), sira: 1, eskiProg: [], gecmis: [], oturum: { x: 1 } };
  kimlikVer(d);
  const pa = d.prog.id;
  programSakla(d, 5);
  Object.assign(d, { prog: B(), sira: 0 });
  kimlikVer(d);
  const pb = d.prog.id;
  assert.equal(d.eskiProg.length, 1);
  assert.deepEqual(d.eskiProg[0].yer, { sira: 1 });
  d.sira = 1;
  d.dongu = { gun: 1, t: 7 };
  d.secGun = { i: 0, t: 7 };
  assert.equal(programaGec(d, 'yok'), false);
  assert.equal(programaGec(d, pa, 9), true);
  assert.equal(d.prog.id, pa);
  assert.equal(d.prog.ad, 'Program 1');
  assert.equal(d.sira, 1, 'back on the day it was left at');
  assert.equal(d.dongu, undefined, 'Program 1 was no cycle');
  assert.equal(d.secGun, undefined);
  assert.equal(d.oturum, null, 'a workout under way belongs to the other program');
  assert.equal('kaydedildi' in d.prog || 'yer' in d.prog, false);
  assert.deepEqual(d.eskiProg.map((p) => [p.id, p.kaydedildi, p.yer]), [[pb, 9, { sira: 1, dongu: { gun: 1, t: 7 } }]]);
  assert.equal(programaGec(d, pb, 10), true);
  assert.deepEqual(d.dongu, { gun: 1, t: 7 }, 'the cycle comes back with its program');
  assert.equal(d.eskiProg.length, 1, 'never twice in the list');
  assert.equal(programAdi(d, pb, '  Kış bloğu  '), true);
  assert.equal(d.prog.ad, 'Kış bloğu');
  assert.equal(programAdi(d, pa, '   '), false, 'an empty name is refused');
  assert.equal(programAdi(d, pa, 'x'.repeat(90)) && d.eskiProg[0].ad.length, 60);
  assert.equal(programSil(d, pa), true);
  assert.equal(d.eskiProg.length, 0);
  assert.equal(programSil(d, pa), false);
}
{
  const d = { prog: null, eskiProg: [], gecmis: [] };
  programSakla(d);
  assert.deepEqual(d.eskiProg, [], 'nothing to keep');
  for (let i = 0; i < SAKLI + 3; i++) {
    d.prog = { ...A(), ad: 'P' + i };
    programSakla(d, i);
  }
  assert.equal(d.eskiProg.length, SAKLI);
  assert.equal(d.eskiProg[0].ad, 'P' + (SAKLI + 2), 'newest first');
}

/* what a program shows: its workouts and each move's last sets in it */
{
  const d = { prog: A(), eskiProg: [], gecmis: [] };
  kimlikVer(d);
  const pa = d.prog.id;
  d.gecmis = [ot(1, 0, { bench_bb: set(80, 6, 6, 5) }, pa), ot(2, 0, { bench_bb: set(82.5, 6, 6, 6) }, pa), ot(3, 0, { bench_bb: set(60, 12) }, 'baska')];
  assert.deepEqual(programOzet(d.prog, d.gecmis), { n: 2, son: 2 });
  const s = programSonlari(d.prog, d.gecmis);
  assert.deepEqual(s[0].har[0].son.set, set(82.5, 6, 6, 6), 'the last in this program, not the newer one elsewhere');
  assert.equal(s[0].har[1].son, null, 'never done in it');
  assert.equal(s.length, 2);
  d.eskiProg = [{ ...B(), id: 'b', kaydedildi: 4 }];
  assert.deepEqual(sakliProgramlar(d).map((x) => [x.gun, x.har, x.n]), [[2, 4, 0]]);
}

/* the next weight: a program taken up again goes on from its own numbers */
{
  const x = { h: 'bench_bb', set: 3, t: [5, 6], kal: 2 }; // Program 1: heavy
  const y = { h: 'bench_bb', set: 3, t: [10, 12], kal: 2 }; // Program 2: light
  const now = 100 * GUN;
  const g = [
    ot(now - 60 * GUN, 0, { bench_bb: set(80, 6, 6, 6) }, 'p1'),
    ot(now - 3 * GUN, 0, { bench_bb: set(60, 12, 12, 12) }, 'p2'),
  ];
  assert.equal(progGecmis(g, 'bench_bb', 'p1').length, 1);
  assert.equal(progGecmis(g, 'bench_bb', 'yeni').length, 2, 'a program without this move falls back to all');
  assert.equal(progGecmis(g, 'bench_bb').length, 2);
  const o1 = sonraki(g, x, now, 'p1');
  assert.equal(o1.kg, '82,5', 'Program 1 climbs from its own 80 x 6, not from 60 x 12');
  assert.equal(o1.yon, 1, 'and no 60-day break cut: the move was done 3 days ago');
  assert.equal(sonraki(g, y, now, 'p2').kg, '62,5');
  assert.equal(sonraki(g, x, now).kg, '62,5', 'without a program the newest session (60 x 12) decides');
}
console.log('programlar: all ok');
