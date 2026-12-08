/* A move skipped in a workout: why, and where it hurt. Kept in the workout's record as atla: [{h, n, b}]
   (h the move, n a reason key from NEDEN, b a region key from BOLGE when n is 'agri'). */
import { t } from './dil.js';

const GUN = 86400000;
export const NEDEN = [
  ['agri', 'Eklem ağrısı ya da sakatlık'],
  ['alet', 'Alet dolu ya da yok'],
  ['vakit', 'Vaktim yetmedi'],
  ['yorgun', 'Çok yorgunum'],
  ['bilmiyorum', 'Nasıl yapılacağından emin değilim'],
  ['diger', 'Başka bir neden'],
];
/* bel, omuz and diz are the same keys as the program's pain answers and the moves' uzak lists */
export const BOLGE = [
  ['bel', 'Bel'],
  ['omuz', 'Omuz'],
  ['diz', 'Diz'],
  ['kalca', 'Kalça'],
  ['boyun', 'Boyun'],
  ['el', 'Dirsek ya da bilek'],
  ['diger', 'Başka bir yer'],
];
export const nedenAd = (n) => t((NEDEN.find((x) => x[0] === n) || NEDEN[NEDEN.length - 1])[1]);
export const bolgeAd = (b) => t((BOLGE.find((x) => x[0] === b) || BOLGE[BOLGE.length - 1])[1]);

/* was this move skipped for pain since it was last done (and within 30 days of simdi, when given)? {t, b} or null.
   A skip for another reason in between does not clear it: only doing the move again does. */
export function sonAgri(gecmis, h, simdi) {
  for (const o of [...gecmis].sort((a, b) => b.t - a.t)) {
    if (simdi && o.t < simdi - 30 * GUN) return null;
    const a = (o.atla || []).find((x) => x.h === h && x.n === 'agri'); // a move can be skipped after a set or two
    if (a) return { t: o.t, b: a.b || 'diger' };
    if (o.har.some((x) => x.h === h && x.set.length)) return null;
  }
  return null;
}

/* the regions skipped for pain on any move in the 14 days up to simdi */
export function agriBolgeleri(gecmis, simdi) {
  const l = new Set();
  for (const o of gecmis) if (o.t > simdi - 14 * GUN && o.t <= simdi) for (const a of o.atla || []) if (a.n === 'agri' && a.b) l.add(a.b);
  return [...l];
}
