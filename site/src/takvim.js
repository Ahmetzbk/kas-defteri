/* The calendar of a program. A weekly program has its days on weekdays (g.gun 0-6). A cycle ("3 days on, 1 off")
   has prog.dongu = { off: [n per day] }: the training days in order, each followed by n off days, round and round.
   In a cycle the off days come from the calendar: the days after the last finished workout (D.dongu = { gun, t })
   are off until the off run is over; a day missed is not an off day used up, the cycle waits.
   Pure: the program, the last finished workout and the time in, the plan out. */
import { bas, GUN } from './gelisim.js';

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
  if (donguMu(p)) return durum(p, D.dongu, simdi).i;
  return (D.sira || 0) % p.gunler.length;
}

/* after a finished workout of day `gun` */
export function bitti(p, D, gun, simdi = Date.now()) {
  delete D.secGun;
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
      const i = p.gunler.findIndex((g) => g.gun === wd);
      l.push({ t, tip: t < bugun ? null : i >= 0 ? 'gun' : 'off', i });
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
  for (let d = 0; d < say; d++) {
    const t = bas(t0 + d * GUN + 2 * 3600000);
    if (t < bugun) {
      l.push({ t, tip: null, i: -1 });
      continue;
    }
    const k = gunFark(bugun, t);
    const x = z[(pos + k) % n];
    l.push({ t, tip: x < 0 ? 'off' : 'gun', i: x });
  }
  return l;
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
  return `${p.gunler.length} gün antrenman, ${off ? `${off} gün off` : 'off yok'} · ${dizi(p).length} günde bir döner`;
}
