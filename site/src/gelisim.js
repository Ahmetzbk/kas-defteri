/* What the log says: pure functions over the sessions, no AI.
   A session: { t: ms, ad, not, har: [{ h, set: [{ kg, t, kal }] }] }  (t reps, kal = reps left, may be null) */
import { HAREKETLER as H, GRUP, KAS } from './veri.js';
import { ALT, hedefSet, kat, grupDe } from './program.js';
import { t, DIL, sayi as sy } from './dil.js';
import { sonAgri, agriBolgeleri, bolgeAd } from './atla.js';
import { kgdan, kgSakla, adimB, barB, lbMi } from './birim.js';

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
    return { g, ad: t(GRUP[g].ad), dinc: Math.round((1 - y) * 100), saat };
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

/* does one finished set beat every earlier session's best of that move? (same rule as the workout's end) */
export function setRekorMu(gecmis, id, set) {
  const l = cizgi(gecmis, id);
  if (!l.length) return false;
  const [p] = cizgi([{ t: 0, har: [{ h: id, set: [set] }] }], id);
  if (!p) return false;
  return p.v > Math.max(...l.map((q) => q.v)) * 1.001 && p.kgli === l[l.length - 1].kgli;
}

/* the example log's steps (kept in kg, as every log) */
const ORNEK_ADIM = { bar: 2.5, dambil: 1, makine: 5, kablo: 2.5, vucut: 0, kettlebell: 2, bant: 1 };
/* The arithmetic below is done in the person's unit (kg or lb, see birim.js), so the steps are the gym's own
   (2.5 kg on a bar, 5 lb in the US); the answer goes back as the stored kg string. */
/* in lb the answer lands on the 2.5 lb grid every US plate and dumbbell sits on (a log kept in kg reads 110.2 lb otherwise) */
const YUV = (u) => kgSakla(lbMi() ? Math.round(u / 2.5) * 2.5 : Math.round(u * 10) / 10);
/* rounded down to what the equipment can load; never under the empty bar */
const asagi = (u, alet) => {
  const a = adimB(alet, u);
  return Math.max(alet === 'bar' ? barB() : a, Math.floor(u / a + 1e-9) * a);
};
/* the sessions a move's numbers come from in a program (pid): the ones done in that program when there are any, else all.
   A program taken up again starts from its own last numbers, not from another program's rep range. */
export function progGecmis(gecmis, id, pid) {
  if (!pid) return gecmis;
  const l = gecmis.filter((o) => o.p === pid && o.har.some((x) => x.h === id && x.set.length));
  return l.length ? l : gecmis;
}

/* the weight for a move's next session, from its last one (double progression inside the rep range): the working sets'
   reps against the plan's range, the reps left (kal) against the plan's own, a stall, a long break, a skip for pain of
   this move and pain in the same region on another move. pid (the program in use) picks progGecmis's sessions. simdi is given when the session is about to start (the break
   counts then). A lighter weight is rounded down to what the equipment can load. */
export function sonraki(gecmis, x, simdi, pid) {
  const l = cizgi(progGecmis(gecmis, x.h, pid), x.h);
  const agri = sonAgri(gecmis, x.h, simdi);
  const bolge = (b) => bolgeAd(b).toLocaleLowerCase(DIL);
  if (!l.length) return agri ? { kg: '', yon: -1, neden: t('Geçen sefer {b} ağrısı yüzünden atladın. Hafif başla; keskin ağrı, uyuşma ya da şişlik olursa dur.', { b: bolge(agri.b) }) } : null;
  const son = l[l.length - 1];
  const h = H[x.h];
  const kg = Math.max(...son.set.map((y) => sayi(y.kg)));
  const s = kg ? son.set.filter((y) => sayi(y.kg) >= kg * 0.85) : son.set; // working sets; lighter warm-up sets are left out
  const hepUst = s.length >= x.set && s.every((y) => sayi(y.t) >= x.t[1]);
  const altta = s.filter((y) => sayi(y.t) < x.t[0]).length;
  const cokAlt = kg > 0 && s.some((y) => sayi(y.kg) === kg && sayi(y.t) <= x.t[0] - 2); // the top set missed the range by 2+
  const kal = s.map((y) => y.kal).filter((k) => k != null);
  const ortKal = kal.length ? kal.reduce((a, b) => a + b, 0) / kal.length : null;
  const kolay = s.length >= x.set && kal.length === s.length && Math.min(...kal) >= (x.kal ?? 2) + 2; // all planned sets done, all easy // easy against the plan's own reps left
  const hep = pid ? cizgi(gecmis, x.h) : l; // a break counts from the move's last session in any program
  const ara = simdi ? Math.floor((simdi - hep[hep.length - 1].t) / GUN) : 0;
  const kes = ara >= 56 ? 0.7 : ara >= 28 ? 0.8 : 0.9;
  const bolgeAgri = agriBolgeleri(gecmis, simdi || son.t).find((b) => (h.uzak || []).includes(b));
  if (!kg) {
    if (agri) return { kg: '', yon: -1, neden: t('Geçen sefer {b} ağrısı yüzünden atladın. Kolay haliyle başla; keskin ağrı, uyuşma ya da şişlik olursa dur.', { b: bolge(agri.b) }) };
    if (ara >= 14) return { kg: '', yon: -1, neden: t('Bu harekete {n} gündür ara verdin. Geçen seferden biraz azıyla başla.', { n: ara }) };
    if (altta >= 2) return { kg: '', yon: -1, neden: x.sure ? t('İki set {n} saniyenin altında kaldı. Aynı süreyi hedefle ya da kolay halini dene.', { n: x.t[0] }) : t('İki set {n} tekrarın altında kaldı. Aynı hedefle devam et ya da kolay halini dene.', { n: x.t[0] }) };
    if (hepUst) return { kg: '', yon: 1, neden: x.sure ? t('Geçen sefer hepsi {n} saniye oldu. Bu kez her sete 5 saniye ekle ya da zor halini dene.', { n: x.t[1] }) : t('Geçen sefer hepsi {n} oldu. Bu kez birer tekrar artır ya da zor halini dene.', { n: x.t[1] }) };
    return { kg: '', yon: 0, neden: x.sure ? t('Aynı devam, her sete 5 saniye eklemeyi dene.') : t('Aynı devam, her sete bir tekrar eklemeyi dene.') };
  }
  /* a lighter weight; when the equipment cannot go lighter, the reps come down instead */
  const u = kgdan(kg); // the top set in the person's unit
  const dus = (oran, neden) => {
    const y = asagi(u * oran, h.alet);
    return y >= u ? { kg: YUV(u), yon: 0, neden: neden + ' ' + t('Kilo zaten en hafif yerinde; tekrarları azaltarak başla.') } : { kg: YUV(y), yon: -1, neden };
  };
  const adim = adimB(h.alet, u);
  if (agri) return dus(0.75, t('Geçen sefer {b} ağrısı yüzünden atladın. Kiloyu yüzde 25 düşürdüm. Keskin ağrı, uyuşma ya da şişlik olursa dur.', { b: bolge(agri.b) }));
  if (ara >= 14) return dus(kes, t('Bu harekete {n} gündür ara verdin. Kiloyu yüzde {p} düşürdüm, birkaç antrenmanda eski yerine gelirsin.', { n: ara, p: Math.round((1 - kes) * 100) }));
  if (altta >= 2 || cokAlt) return dus(Math.max(0.9, (u - (lbMi() ? 10 : 5)) / u), t('Setler {n} tekrarın altında kaldı, kiloyu biraz düşür.', { n: x.t[0] }));
  const artacak = hepUst || (kolay && !altta);
  if (artacak && bolgeAgri) return { kg: YUV(u), yon: 0, neden: t('Yakın zamanda {b} ağrın oldu ve bu hareket o bölgeyi de zorlar. Kiloyu şimdilik artırma.', { b: bolge(bolgeAgri) }) };
  if (hepUst && kolay && 2 * adim <= u * 0.1) return { kg: YUV(u + 2 * adim), yon: 1, neden: t('Geçen sefer bütün setler {n} tekrara ulaştı ve planladığından çok tekrar kaldı. Kiloyu iki adım artır.', { n: x.t[1] }) };
  if (hepUst) return { kg: YUV(u + adim), yon: 1, neden: t('Geçen sefer bütün setler {n} tekrara ulaştı, kiloyu artır.', { n: x.t[1] }) };
  if (kolay && !altta) return { kg: YUV(u + adim), yon: 1, neden: t('Geçen sefer her sette planladığından çok tekrar kaldı: kilo hafif geldi. Bir adım artır.') };
  if (plato(l)) {
    // a stall with easy sets wants harder sets, not less weight
    if (ortKal != null && ortKal >= 2.5) return { kg: YUV(u), yon: 0, neden: t('Üç antrenmandır ilerleme yok ama setleri rahat bitiriyorsun. Kiloyu düşürme; setleri 1-2 tekrar kala bitirene kadar zorla.') };
    // a stall at the weight of the last few sessions; once lighter, the weight climbs again by the rules above, never a second cut in a row
    if (kg >= Math.max(...l.slice(-4, -1).map((p) => sayi(p.iyi.kg)))) return dus(0.9, t('Üç antrenmandır ilerleme yok. Kiloyu yüzde 10 düşür, tekrarları artırarak yeniden yüksel.'));
  }
  return { kg: YUV(u), yon: 0, neden: t('Kilo aynı. Hedef, her sete bir tekrar eklemek.') };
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
  if (ara >= 14) o.push({ tip: 'ara', ad: t('{n} gün ara verdin', { n: ara }), metin: t('İlk antrenmanda kiloları yüzde 10 düşür, setleri üçte bir azalt. Bir hafta içinde eski yerine gelirsin.') });
  const ids = [...new Set(gecmis.flatMap((x) => x.har.map((y) => y.h)))];
  const hep = ids.map((id) => ({ id, l: cizgi(gecmis, id) }));
  const art = hep
    .filter(({ l }) => l.length >= 3 && l[0].v > 0 && l[0].kgli === l[l.length - 1].kgli)
    .map(({ id, l }) => ({ id, p: (l[l.length - 1].v / l[0].v - 1) * 100, l }))
    .sort((a, b) => b.p - a.p);
  for (const { id, l } of hep)
    if (plato(l)) {
      o.push({ tip: 'plato', id, ad: t('{ad} yerinde sayıyor', { ad: t(H[id].ad) }), metin: l[0].kgli ? t('Son 3 antrenmanda ilerlemedi. Kiloyu yüzde 10 düşür, temiz tekrarla yeniden çık. Uykun ve yemeğin yerindeyse haftaya bir set ekle.') : t('Son 3 antrenmanda tekrar artmadı. Hareketin biraz zor halini dene ya da bir set ekle.') });
      break;
    }
  const alt = prog?.a ? hedefSet(prog.a) : ALT[1];
  const iki = yapilan(gecmis, simdi - 14 * GUN).grup;
  if (simdi - Math.min(...gecmis.map((x) => x.t)) > 10 * GUN && ara < 14) {
    const z = Object.keys(GRUP)
      .filter((g) => g !== 'karin')
      .map((g) => [g, iki[g] / 2])
      .sort((a, b) => a[1] - b[1])[0];
    if (z[1] < alt * 0.75) o.push({ tip: 'az', grup: z[0], ad: t('{ad} az çalışıyor', { ad: t(GRUP[z[0]].ad) }), metin: t('Son iki haftada haftalık ortalaması {o} set, hedef {h}. Programına bir {ad} hareketi ya da set ekle.', { o: sy(z[1], { maximumFractionDigits: 1 }), h: alt, ad: DIL === 'de' ? t(GRUP[z[0]].ad) : t(GRUP[z[0]].ad).toLocaleLowerCase(DIL) }) });
    const itis = iki.gogus;
    const cekis = iki.sirt;
    if (itis > cekis * 1.5 && itis > 4) o.push({ tip: 'denge', ad: t('İtiş, çekişten fazla'), metin: t('Omuz sağlığı için sırt setin göğüsten az olmasın. Bir row ya da pulldown ekle.') });
  }
  if (art.length && art[0].p >= 3) o.push({ tip: 'iyi', id: art[0].id, ad: t('{ad} yüzde {p} arttı', { ad: t(H[art[0].id].ad), p: Math.round(art[0].p) }), metin: t('{n} antrenmanda en çok burada ilerledin. Aynı şekilde devam et.', { n: art[0].l.length }) });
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
        gun: i,
        not: n % 5 === 0 ? t('Uykum azdı, yine de hepsini yaptım.') : '',
        ornek: true,
        har: d.har.map((x, k) => {
          const b = ilk[H[x.h].alet] * (H[x.h].b ? 1 : 0.5);
          const adim = (ORNEK_ADIM[H[x.h].alet] || 0) * (x.h === dur ? Math.min(2, 6 - w) : Math.floor((6 - w) * (H[x.h].b ? 0.5 + 0.2 * (k % 2) : 0.25)));
          return { h: x.h, set: Array.from({ length: x.set }, (_, j) => ({ kg: b ? String(b + adim) : '', t: String(Math.max(x.t[0], x.t[1] - j - ((w + k) % 2) + (b ? 0 : 6 - w))), kal: 2 })) };
        }),
      });
    });
  return g.filter((x) => x.t < simdi);
}

/* ---------------------------------------------------------------- numbers for the charts (pure) */
/* kg x reps of one session, warm-ups and bodyweight sets (no kg) count as 0 */
export const tonaj = (o) => o.har.reduce((a, x) => a + x.set.reduce((b, s) => b + sayi(s.kg) * sayi(s.t), 0), 0);
/* `n` weeks, oldest first, the last one is the week of `simdi`: sessions, sets, tonnage and sets per group */
export function haftaKova(gecmis, n, simdi) {
  const son = pzt(simdi);
  const k = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(son);
    d.setDate(d.getDate() - i * 7);
    const t = d.getTime();
    const e = new Date(d);
    e.setDate(e.getDate() + 7);
    const o = gecmis.filter((x) => x.t >= t && x.t < e.getTime());
    k.push({ t, antr: o.filter((x) => !x.serbest).length, set: yapilan(gecmis, t, e.getTime()).set, ton: o.reduce((a, x) => a + tonaj(x), 0), grup: yapilan(gecmis, t, e.getTime()).grup });
  }
  return k;
}
/* the mean of the points inside the last `gun` days, for each point */
export function hareketliOrt(l, gun = 7) {
  return l.map((p, i) => {
    let s = 0;
    let c = 0;
    for (let j = i; j >= 0 && p.t - l[j].t < gun * GUN; j--) {
      s += l[j].v;
      c++;
    }
    return { t: p.t, v: s / c };
  });
}
/* kg (or any unit) per week over the last `gun` days, by a straight line through the points; null when it cannot be told */
export function egim(l, gun, simdi) {
  const p = l.filter((x) => x.t > simdi - gun * GUN && x.t <= simdi);
  if (p.length < 2 || p[p.length - 1].t - p[0].t < 5 * GUN) return null;
  const mx = p.reduce((a, x) => a + x.t, 0) / p.length;
  const my = p.reduce((a, x) => a + x.v, 0) / p.length;
  let a = 0;
  let b = 0;
  for (const x of p) {
    a += (x.t - mx) * (x.v - my);
    b += (x.t - mx) ** 2;
  }
  return b ? (a / b) * 7 * GUN : null;
}
/* the indexes of points that beat everything before them (the first point is only the start) */
export function rekorNoktalari(l) {
  const r = [];
  let en = -Infinity;
  l.forEach((p, i) => {
    if (i && p.v > en) r.push(i);
    en = Math.max(en, p.v);
  });
  return r;
}
/* change of a series over the last `gun` days: against the last point before the window, else the first one inside it */
export function degisim(l, gun, simdi) {
  if (l.length < 2) return null;
  const son = l[l.length - 1];
  const sinir = simdi - gun * GUN;
  const once = l.filter((x) => x.t <= sinir);
  const ref = once.length ? once[once.length - 1] : l.find((x) => x.t > sinir);
  if (!ref || ref === son) return null;
  return { fark: son.v - ref.v, yuzde: ref.v ? (son.v / ref.v - 1) * 100 : 0, ref, son };
}
/* each move's best estimate and heaviest set, with their dates, the newest record first */
export function rekorListesi(gecmis) {
  const ids = [...new Set(gecmis.flatMap((o) => o.har.map((x) => x.h)))];
  const r = [];
  for (const id of ids) {
    const c = cizgi(gecmis, id);
    if (!c.length) continue;
    const kgli = c.some((x) => x.kgli);
    const k = kgli ? c.filter((x) => x.kgli) : c;
    let en = k[0];
    for (const x of k) if (x.v >= en.v) en = x;
    let agir = null;
    if (kgli)
      for (const x of c)
        for (const s of x.set) {
          const kg = sayi(s.kg);
          if (kg > 0 && sayi(s.t) > 0 && (!agir || kg > agir.kg || (kg === agir.kg && sayi(s.t) >= agir.t))) agir = { kg, t: sayi(s.t), gun: x.t };
        }
    r.push({ id, kgli, v: en.v, gun: en.t, agir, say: k.length });
  }
  return r.sort((a, b) => b.gun - a.gun);
}
