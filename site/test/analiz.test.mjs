// node test/analiz.test.mjs : the detailed analysis of a finished workout (src/analiz.js)
import { programKur, hacim } from '../src/program.js';
import { ornek, yapilan, pzt } from '../src/gelisim.js';
import { HAREKETLER as H } from '../src/veri.js';
import { analiz, analizHtml } from '../src/analiz.js';

let hata = 0;
const de = (...a) => (hata++, console.log('FAIL', ...a));
const prog = programKur({ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] });
const plan = prog.gunler[0].har;
const T = Date.now();
const kop = (x) => JSON.parse(JSON.stringify(x));
const mk = (t, gun, kg, tek) => ({
  t,
  sn: 3000,
  ad: 'x',
  gun,
  not: '',
  rekor: [],
  har: prog.gunler[gun].har.map((p) => ({ h: p.h, set: Array.from({ length: p.set }, () => ({ kg: String(kg).replace('.', ','), t: String(tek), kal: 2 })) })),
});
const eski = mk(T - 7 * 864e5, 0, 40, 10);
const baska = mk(T - 3 * 864e5, 1, 40, 10);
const o = mk(T, 0, 40, 10);
o.har[0].set.forEach((s) => (s.kg = '42,5'));
o.har[1].set.forEach((s) => (s.kg = '30'));
o.har.splice(2, 1); // the third planned move is not done
o.atla = [{ h: plan[2].h, n: 'agri', b: 'diz' }];
const ekId = Object.keys(H).find((id) => !prog.gunler.some((d) => d.har.some((p) => p.h === id)) && H[id].b);
o.har.push({ h: ekId, ek: true, set: [{ kg: '20', t: '10', kal: 1 }] });
const gecmis = [eski, baska, o];
const a = analiz(o, gecmis, prog);
const hr = (id) => a.hareketler.find((x) => x.h === id);

if (hr(plan[0].h)?.durum !== 'ileri') de('progress', hr(plan[0].h));
if (hr(plan[1].h)?.durum !== 'geri') de('drop', hr(plan[1].h));
const at = hr(plan[2].h);
if (at?.durum !== 'atlandi' || at.neden !== 'agri' || at.bolge !== 'diz') de('skipped', at);
const ek = a.hareketler[a.hareketler.length - 1];
if (ek.h !== ekId || !ek.ek || ek.durum !== 'yeni') de('ek last', ek);
if (a.hareketler.slice(0, -1).some((x) => x.ek)) de('ek among planned');
if (a.karsi.onceki?.t !== eski.t) de('onceki must be the same-day record', a.karsi.onceki);
if (a.karsi.set !== o.har.reduce((s, x) => s + x.set.length, 0) || a.karsi.dk !== 50) de('karsi', a.karsi);
const y = yapilan(gecmis, pzt(o.t), o.t + 1).grup;
const hd = hacim(prog.gunler).grup;
for (const g of a.hafta) if (Math.abs(g.yapilan - (y[g.g] || 0)) > 0.06 || Math.abs(g.hedef - (hd[g.g] || 0)) > 0.06) de('hafta', g);
if (!a.hafta.length || a.hafta.some((g, i) => i && g.hedef > a.hafta[i - 1].hedef)) de('hafta order');
if (!a.efor || a.efor.rir < 1.4 || a.efor.rir > 2 || a.efor.n < 3) de('efor', a.efor);
if (!(a.yogunluk > 0)) de('yogunluk', a.yogunluk);

/* the first workout ever, and odd input */
const ilk = analiz(eski, [eski], prog);
if (ilk.karsi.onceki !== null || ilk.hareketler.some((x) => x.durum !== 'yeni')) de('first workout', ilk);
try {
  const b = analiz(o, gecmis, null);
  if (b.hafta.some((g) => g.hedef !== 0)) de('prog null hedef');
  analiz({ ...o, gun: 99 }, [o], prog);
  analiz({ ...o, har: [{ h: 'yok-boyle-bir-hareket', set: [{ kg: '1', t: '1', kal: null }] }, ...o.har] }, [o], prog);
  analizHtml(b);
} catch (e) {
  de('threw', e);
}
const g = ornek(prog, T);
const c = analiz(g[g.length - 1], g, prog);
if (!c.hareketler.length || !c.karsi.onceki) de('sample', c);

/* html */
const h = analizHtml(a);
if (!h.includes('Detaylı analiz') || !h.includes('an-ileri') || !h.includes('an-g')) de('html', h);
const kotu = kop(a);
kotu.hareketler[0].ad = '<img onerror=x>';
const h2 = analizHtml(kotu);
if (h2.includes('<img') || !h2.includes('&#60;img')) de('escape');
if (analizHtml(ilk).includes('Geçen seferle')) de('first html');

if (hata) process.exit(1);
console.log('analiz: all ok');
