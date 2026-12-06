/* The calendar of a program. A weekly program has its days on weekdays (g.gun 0-6). A cycle ("3 days on, 1 off")
   has prog.dongu = { off: [n per day] }: the training days in order, each followed by n off days, round and round.
   In a cycle the off days come from the calendar: the days after the last finished workout (D.dongu = { gun, t })
   are off until the off run is over; a day missed is not an off day used up, the cycle waits.
   Pure: the program, the last finished workout and the time in, the plan out. */
import { bas, GUN } from './gelisim.js';
import { t } from './dil.js';

export const donguMu = (p) => !!(p && p.dongu && Array.isArray(p.dongu.off));

/* the cycle as positions: a day's index, or -1 for an off day */
export function dizi(p) {
  const l = [];
  p.gunler.forEach((g, i) => {
    l.push(i);
    for (let k = 0; k < Math.min(3, p.dongu.off[i] || 0); k++) l.push(-1);
  });
  return l;
}
const gunFark = (a, b) => Math.round((bas(b) - bas(a)) / GUN);

/* Days changed by hand on the calendar: D.takvimEl = { 'YYYY-MM-DD': { i, ad } | { off: 1 } }. A day made off is a day
   the cycle waits (the next ones move on by one); a day given another training day goes on from that day, as a
   finished workout would. The day's name is kept so a new program does not read an old choice. */
const iki = (n) => String(n).padStart(2, '0');
export const tarihAnahtar = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
};
const anahtarT = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
};
/* the hand-made choice for the day of t: { off: true } | { i } | null */
export function elGun(p, D, t) {
  const o = D?.takvimEl?.[tarihAnahtar(t)];
  if (!o || !p?.gunler?.length) return null;
  if (o.off) return { off: true };
  if (o.i >= 0 && o.i < p.gunler.length && (o.ad == null || p.gunler[o.i].ad === o.ad)) return { i: o.i };
  return null;
}
/* set the day of t: x = { i } | { off: true } | null (back to the program); days gone by are dropped */
export function elKoy(p, D, t, x, simdi = Date.now()) {
  const l = { ...(D.takvimEl || {}) };
  const k = tarihAnahtar(t);
  if (!x) delete l[k];
  else l[k] = x.off ? { off: 1 } : { i: x.i, ad: p.gunler[x.i].ad };
  const bugun = bas(simdi);
  for (const y of Object.keys(l)) if (anahtarT(y) < bugun) delete l[y];
  if (Object.keys(l).length) D.takvimEl = l;
  else delete D.takvimEl;
}

/* today in a cycle: { off, i (the next training day), kalan (off days left, today included), yapti (trained today) } */
export function durum(p, son, simdi) {
  const z = dizi(p);
  const n = z.length;
  const sp = son && son.gun != null ? z.indexOf(son.gun) : -1;
  if (sp < 0) return { off: false, i: 0, kalan: 0, yapti: false };
  const q = (sp + 1) % n;
  let r = 0;
  while (r < n && z[(q + r) % n] === -1) r++;
  const i = z[(q + r) % n];
  const k = gunFark(son.t, simdi);
  if (k <= 0) return { off: false, i, kalan: 0, yapti: true, oncekiOff: r };
  if (k <= r) return { off: true, i, kalan: r - k + 1, yapti: false };
  return { off: false, i, kalan: 0, yapti: false };
}

/* the next training day's index, whatever the kind of program */
export function siradaki(p, D, simdi = Date.now()) {
  if (!p?.gunler?.length) return 0;
  /* a day picked by hand for today ("Bu günü yap") */
  if (D.secGun && bas(D.secGun.t) === bas(simdi) && D.secGun.i < p.gunler.length) return D.secGun.i;
  /* a day given by hand on the calendar */
  const e = elGun(p, D, simdi);
  if (e && !e.off) return e.i;
  if (donguMu(p)) return durum(p, D.dongu, simdi).i;
  return (D.sira || 0) % p.gunler.length;
}

/* after a finished workout of day `gun` */
export function bitti(p, D, gun, simdi = Date.now()) {
  delete D.secGun;
  /* today's hand-made choice is used up */
  if (D.takvimEl?.[tarihAnahtar(simdi)]) elKoy(p, D, simdi, null, simdi);
  if (!donguMu(p)) {
    D.sira = (gun + 1) % p.gunler.length;
    return;
  }
  D.dongu = { gun, t: bas(simdi) };
  D.sira = durum(p, D.dongu, simdi + GUN * 40).i; // far ahead: the next training day, past any off run
}

/* the plan from day `t0` for `say` days: [{ t, tip: 'gun' | 'off', i }]; past days are not planned (null) */
export function plan(p, D, simdi, t0, say) {
  const bugun = bas(simdi);
  const l = [];
  if (!donguMu(p)) {
    for (let d = 0; d < say; d++) {
      const t = bas(t0 + d * GUN + 2 * 3600000);
      const wd = (new Date(t).getDay() + 6) % 7;
      const e = t < bugun ? null : elGun(p, D, t);
      const i = e ? (e.off ? -1 : e.i) : p.gunler.findIndex((g) => g.gun === wd);
      l.push({ t, tip: t < bugun ? null : i >= 0 ? 'gun' : 'off', i, el: !!e });
    }
    return l;
  }
  const z = dizi(p);
  const n = z.length;
  const d0 = durum(p, D.dongu, simdi);
  /* the position of today, then one step a day */
  const sp = D.dongu && D.dongu.gun != null ? z.indexOf(D.dongu.gun) : -1;
  let pos;
  if (sp < 0) pos = 0;
  else if (d0.yapti) pos = sp;
  else if (d0.off) pos = (sp + gunFark(D.dongu.t, simdi)) % n;
  else pos = z.indexOf(d0.i);
  /* one step a day from today; a day off by hand does not step, a day given by hand goes on from that day */
  let cur = pos;
  let gun = bugun;
  const adim = (t) => {
    while (gun < t) {
      const e = elGun(p, D, gun);
      if (e?.off) {
        /* the cycle waits */
      } else if (e) cur = z.indexOf(e.i) + 1;
      else cur++;
      gun = bas(gun + GUN + 2 * 3600000);
    }
  };
  for (let d = 0; d < say; d++) {
    const t = bas(t0 + d * GUN + 2 * 3600000);
    if (t < bugun) {
      l.push({ t, tip: null, i: -1 });
      continue;
    }
    adim(t);
    const e = elGun(p, D, t);
    const x = e ? (e.off ? -1 : e.i) : z[((cur % n) + n) % n];
    l.push({ t, tip: x < 0 ? 'off' : 'gun', i: x, el: !!e });
  }
  return l;
}

/* today: off or not, and the next training day after it { off, i, kalan (days to it) } from the plan, hand-made days in */
export function bugunNe(p, D, simdi) {
  const l = plan(p, D, simdi, bas(simdi), 15);
  const off = l[0].tip === 'off';
  const k = l.findIndex((x, d) => d > 0 && x.tip === 'gun');
  return { off, el: l[0].el, i: off ? (k > 0 ? l[k].i : siradaki(p, D, simdi)) : l[0].i, kalan: k > 0 ? k : 1 };
}

/* how many workouts a week the program asks for */
export function haftalik(p) {
  if (!p?.gunler?.length) return 3;
  if (!donguMu(p)) return p.gunler.length;
  return Math.max(1, Math.round((7 * p.gunler.length) / dizi(p).length));
}

/* "3 gün antrenman, 1 gün off" */
export function donguMetin(p) {
  const off = p.dongu.off.reduce((a, x) => a + Math.min(3, x || 0), 0);
  const v = { n: p.gunler.length, off, k: dizi(p).length };
  return off ? t('{n} gün antrenman, {off} gün off · {k} günde bir döner', v) : t('{n} gün antrenman, off yok · {k} günde bir döner', v);
}
