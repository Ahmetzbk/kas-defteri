/* What the log says: pure functions over the sessions, no AI.
   A session: { t: ms, ad, not, har: [{ h, set: [{ kg, t, kal }] }] }  (t reps, kal = reps left, may be null) */
import { HAREKETLER as H, GRUP, KAS } from './veri.js';
import { ALT, hedefSet, kat, grupDe } from './program.js';

export const GUN = 86400000;
export const sayi = (x) => {
  const n = parseFloat(String(x ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
};
/* estimated one-rep max (Epley), from sets of up to 12 reps plus the ones left in the tank */
export function birTM(s) {
  const kg = sayi(s.kg);
  const r = sayi(s.t) + (s.kal ?? 0);
  return kg > 0 && sayi(s.t) > 0 && r <= 15 ? kg * (1 + r / 30) : 0;
}
export const bas = (t) => new Date(t).setHours(0, 0, 0, 0);
/* the Monday of that day's week */
export const pzt = (t) => {
  const d = new Date(bas(t));
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};

/* how tired each muscle still is, 0 fresh … 1 spent: every set leaves fatigue by the muscle's share,
   and it fades in a straight line, over about two and a half days for the big groups and under two for the rest */
const SAAT = 3600000;
const DINLEN = { bacak: 66, sirt: 60, gogus: 60 };
const KASG = {};
for (const g in GRUP) for (const id of GRUP[g].k) KASG[id] = g;
export function yorgunluk(gecmis, simdi) {
  const k = {};
  for (const o of gecmis) {
    const h = (simdi - o.t) / SAAT;
    if (h < 0 || h > 72) continue;
    for (const x of o.har) {
      const hr = H[x.h];
      if (!hr) continue;
      for (const id in hr.k) {
        if (!KAS[id]) continue;
        const kal = 1 - h / (DINLEN[KASG[id]] || 44);
        if (kal > 0) k[id] = (k[id] || 0) + x.set.length * hr.k[id] * 0.13 * kal;
      }
    }
  }
  for (const id in k) k[id] = Math.min(1, k[id]);
  return k;
}
/* each group: how fresh (0-100, its most tired muscle decides) and in how many hours it will be */
export function toparlanma(gecmis, simdi) {
  const ust = (k, g) => Math.max(0, ...GRUP[g].k.map((id) => k[id] || 0));
  const k = yorgunluk(gecmis, simdi);
  return Object.keys(GRUP).map((g) => {
    const y = ust(k, g);
    let saat = 0;
    if (y >= 0.2) for (saat = 2; saat < 72 && ust(yorgunluk(gecmis, simdi + saat * SAAT), g) >= 0.2; saat += 2);
    return { g, ad: GRUP[g].ad, dinc: Math.round((1 - y) * 100), saat };
  });
}

/* sets per muscle in the sessions since `den` */
export function yapilan(gecmis, den, kadar = Infinity) {
  const k = {};
  let set = 0;
  for (const o of gecmis)
    if (o.t >= den && o.t < kadar)
      for (const x of o.har) {
        set += x.set.length;
        if (H[x.h]) kat(k, H[x.h], x.set.length);
      }
  const grup = grupDe(k);
  for (const x of ['c', 'b', 's']) delete k[x];
  return { k, grup, set };
}

/* a move over time: one point per session, its best set */
export function cizgi(gecmis, id) {
  const l = [];
  for (const o of [...gecmis].sort((a, b) => a.t - b.t)) {
    const x = o.har.find((y) => y.h === id);
    if (!x || !x.set.length) continue;
    const kgli = x.set.some((s) => sayi(s.kg) > 0);
    const iyi = x.set.reduce((a, s) => (kgli ? birTM(s) > birTM(a) : sayi(s.t) > sayi(a.t)) ? s : a, x.set[0]);
    l.push({ t: o.t, v: kgli ? birTM(iyi) : sayi(iyi.t), iyi, set: x.set, kgli });
  }
  return l;
}

const ADIM = { bar: 2.5, dambil: 1, makine: 5, kablo: 2.5, vucut: 0 };
const YUV = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
/* what to load next time: double progression inside the rep range */
export function sonraki(gecmis, x) {
  const l = cizgi(gecmis, x.h);
  if (!l.length) return null;
  const s = l[l.length - 1].set;
  const h = H[x.h];
  const kg = Math.max(...s.map((y) => sayi(y.kg)));
  const hepUst = s.length >= Math.min(2, x.set) && s.every((y) => sayi(y.t) >= x.t[1]);
  const altta = s.filter((y) => sayi(y.t) < x.t[0]).length;
  if (!kg) return hepUst ? { kg: '', neden: `Geçen sefer hepsi ${x.t[1]} oldu. Bu kez birer tekrar artır ya da zor halini dene.` } : { kg: '', neden: 'Aynı devam, her sete bir tekrar eklemeyi dene.' };
  if (hepUst) return { kg: YUV(kg + (ADIM[h.alet] || 2.5)), yon: 1, neden: `Geçen sefer bütün setler ${x.t[1]} tekrara ulaştı, kiloyu artır.` };
  if (altta >= 2) return { kg: YUV(Math.max(kg * 0.9, kg - 5)), yon: -1, neden: `İki set ${x.t[0]} tekrarın altında kaldı, kiloyu biraz düşür.` };
  return { kg: YUV(kg), yon: 0, neden: 'Kilo aynı. Hedef, her sete bir tekrar eklemek.' };
}

/* weeks in a row with at least one session, counted back from now */
export function seri(gecmis, simdi) {
  const h = new Set(gecmis.map((o) => pzt(o.t)));
  let w = pzt(simdi);
  let n = 0;
  if (!h.has(w)) w = pzt(w - GUN);
  while (h.has(w)) {
    n++;
    w = pzt(w - GUN);
  }
  return n;
}

/* does a move stand still: no better point in the last three sessions than before them */
export function plato(l) {
  if (l.length < 5) return false;
  const once = Math.max(...l.slice(0, -3).map((x) => x.v));
  return Math.max(...l.slice(-3).map((x) => x.v)) <= once * 1.005;
}

/* at most four plain sentences, the most useful first */
export function oneriler(gecmis, prog, simdi) {
  const o = [];
  if (!gecmis.length) return o;
  const son = Math.max(...gecmis.map((x) => x.t));
  const ara = Math.floor((simdi - son) / GUN);
  if (ara >= 14) o.push({ tip: 'ara', ad: `${ara} gün ara verdin`, metin: 'İlk antrenmanda kiloları yüzde 10 düşür, setleri üçte bir azalt. Bir hafta içinde eski yerine gelirsin.' });
  const ids = [...new Set(gecmis.flatMap((x) => x.har.map((y) => y.h)))];
  const hep = ids.map((id) => ({ id, l: cizgi(gecmis, id) }));
  const art = hep
    .filter(({ l }) => l.length >= 3 && l[0].v > 0 && l[0].kgli === l[l.length - 1].kgli)
    .map(({ id, l }) => ({ id, p: (l[l.length - 1].v / l[0].v - 1) * 100, l }))
    .sort((a, b) => b.p - a.p);
  for (const { id, l } of hep)
    if (plato(l)) {
      o.push({ tip: 'plato', id, ad: `${H[id].ad} yerinde sayıyor`, metin: l[0].kgli ? 'Son 3 antrenmanda ilerlemedi. Kiloyu yüzde 10 düşür, temiz tekrarla yeniden çık. Uykun ve yemeğin yerindeyse haftaya bir set ekle.' : 'Son 3 antrenmanda tekrar artmadı. Hareketin biraz zor halini dene ya da bir set ekle.' });
      break;
    }
  const alt = prog?.a ? hedefSet(prog.a) : ALT[1];
  const iki = yapilan(gecmis, simdi - 14 * GUN).grup;
  if (simdi - Math.min(...gecmis.map((x) => x.t)) > 10 * GUN && ara < 14) {
    const z = Object.keys(GRUP)
      .filter((g) => g !== 'karin')
      .map((g) => [g, iki[g] / 2])
      .sort((a, b) => a[1] - b[1])[0];
    if (z[1] < alt * 0.75) o.push({ tip: 'az', grup: z[0], ad: `${GRUP[z[0]].ad} az çalışıyor`, metin: `Son iki haftada haftalık ortalaması ${YUV(z[1])} set, hedef ${alt}. Programına bir ${GRUP[z[0]].ad.toLocaleLowerCase('tr')} hareketi ya da set ekle.` });
    const itis = iki.gogus;
    const cekis = iki.sirt;
    if (itis > cekis * 1.5 && itis > 4) o.push({ tip: 'denge', ad: 'İtiş, çekişten fazla', metin: 'Omuz sağlığı için sırt setin göğüsten az olmasın. Bir row ya da pulldown ekle.' });
  }
  if (art.length && art[0].p >= 3) o.push({ tip: 'iyi', id: art[0].id, ad: `${H[art[0].id].ad} yüzde ${Math.round(art[0].p)} arttı`, metin: `${art[0].l.length} antrenmanda en çok burada ilerledin. Aynı şekilde devam et.` });
  return o.slice(0, 4);
}

/* an example log for looking around: six weeks of the program, one move standing still */
export function ornek(prog, simdi) {
  const g = [];
  const dur = prog.gunler[0].har.find((x) => H[x.h].alet !== 'vucut')?.h;
  const ilk = { bar: 30, dambil: 8, makine: 40, kablo: 25, vucut: 0 };
  let n = 0;
  for (let w = 6; w >= 1; w--)
    prog.gunler.forEach((d, i) => {
      if (w === 4 && i === prog.gunler.length - 1) return;
      n++;
      g.push({
        t: pzt(simdi) - (w - 1) * 7 * GUN + ((d.gun ?? i * 2) - 7) * GUN + 18 * 3600000,
        ad: d.ad,
        not: n % 5 === 0 ? 'Uykum azdı, yine de hepsini yaptım.' : '',
        ornek: true,
        har: d.har.map((x, k) => {
          const b = ilk[H[x.h].alet] * (H[x.h].b ? 1 : 0.5);
          const adim = (ADIM[H[x.h].alet] || 0) * (x.h === dur ? Math.min(2, 6 - w) : Math.floor((6 - w) * (H[x.h].b ? 0.5 + 0.2 * (k % 2) : 0.25)));
          return { h: x.h, set: Array.from({ length: x.set }, (_, j) => ({ kg: b ? String(b + adim) : '', t: String(Math.max(x.t[0], x.t[1] - j - ((w + k) % 2) + (b ? 0 : 6 - w))), kal: 2 })) };
        }),
      });
    });
  return g.filter((x) => x.t < simdi);
}
