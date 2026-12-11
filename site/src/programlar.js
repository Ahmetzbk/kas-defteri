/* Programs over time. Each program has an id; each workout remembers the program it was done in (o.p), so a program
   taken up again starts from its own last weights and reps (gelisim.js progGecmis), and its saved place in the week or
   cycle comes back with it. d is the app's state (ortak.js D): d.prog the program in use, d.eskiProg the saved ones, newest
   first. No screen code here (node tests import it); programim.js wires it to D and the save. */
import { cizgi } from './gelisim.js';

export const SAKLI = 12; // saved programs kept
const hareketler = (p) => new Set((p.gunler || []).flatMap((g) => g.har.map((x) => x.h)));

/* ids for programs that have none, and a program for old workouts that have none: the program whose day of that
   index holds most of the workout's moves (a move elsewhere in it counts half), among the programs in use at the time
   (a saved one only before it was put away); on a tie the program in use. A workout matching none stays without. */
export function kimlikVer(d) {
  let deg = false;
  /* a program from before ids gets one from its content, so two devices give it the same id before they sync */
  const var_ = new Set([d.prog, ...(d.eskiProg || [])].map((p) => p?.id).filter(Boolean));
  const icerik = (p) => {
    let h = 5381;
    for (const c of JSON.stringify([p.ad, p.gunler])) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
    let id = 'e' + h.toString(36);
    for (let k = 2; var_.has(id); k++) id = 'e' + h.toString(36) + '-' + k;
    var_.add(id);
    return id;
  };
  if (d.prog && !d.prog.id) (d.prog.id = icerik(d.prog)), (deg = true);
  for (const p of d.eskiProg || []) if (!p.id) (p.id = icerik(p)), (deg = true);
  const aday = [...(d.prog ? [{ p: d.prog, son: Infinity }] : []), ...(d.eskiProg || []).map((p) => ({ p, son: p.kaydedildi || 0 }))].map((a) => ({ ...a, hep: hareketler(a.p) }));
  if (!aday.length) return deg;
  for (const o of d.gecmis || []) {
    if (o.p || o.serbest || !Array.isArray(o.har)) continue;
    let en = null;
    let enP = 0;
    for (const a of aday) {
      if (o.t >= a.son) continue;
      const gun = new Set((a.p.gunler?.[o.gun]?.har || []).map((x) => x.h));
      const puan = o.har.reduce((s, x) => s + (gun.has(x.h) ? 1 : a.hep.has(x.h) ? 0.5 : 0), 0);
      if (puan > enP) (en = a.p), (enP = puan);
    }
    if (en) (o.p = en.id), (deg = true);
  }
  return deg;
}

/* the program in use goes to the saved ones with its place (before another takes its place) */
export function programSakla(d, simdi = Date.now()) {
  if (!d.prog) return;
  kimlikVer(d);
  const { yeni, ...p } = d.prog;
  void yeni;
  const yer = { sira: d.sira || 0, ...(d.dongu ? { dongu: d.dongu } : {}) };
  d.eskiProg = [{ ...p, kaydedildi: simdi, yer }, ...(d.eskiProg || []).filter((x) => x.id !== p.id)].slice(0, SAKLI);
}

/* take a saved program up again, where it was left */
export function programaGec(d, id, simdi = Date.now()) {
  const i = (d.eskiProg || []).findIndex((p) => p.id === id);
  if (i < 0) return false;
  const [p] = d.eskiProg.splice(i, 1);
  programSakla(d, simdi);
  const { kaydedildi, yer, ...prog } = p;
  void kaydedildi;
  Object.assign(d, { prog, sira: yer?.sira || 0, oturum: null });
  if (yer?.dongu) d.dongu = yer.dongu;
  else delete d.dongu;
  delete d.secGun;
  return true;
}

export function programSil(d, id) {
  const n = (d.eskiProg || []).length;
  d.eskiProg = (d.eskiProg || []).filter((p) => p.id !== id);
  return d.eskiProg.length < n;
}

export function programAdi(d, id, ad) {
  ad = String(ad || '').trim().slice(0, 60);
  const p = d.prog?.id === id ? d.prog : (d.eskiProg || []).find((x) => x.id === id);
  if (!p || !ad) return false;
  p.ad = ad;
  return true;
}

/* the workouts done in a program: how many, the last one's time */
export function programOzet(p, gecmis) {
  const l = (gecmis || []).filter((o) => o.p === p.id);
  return { n: l.length, son: l.length ? Math.max(...l.map((o) => o.t)) : 0 };
}

/* each move of a program with its last session in that program (null when never done there), in the program's order */
export function programSonlari(p, gecmis) {
  const l = (gecmis || []).filter((o) => o.p === p.id);
  return p.gunler.map((g) => ({
    ad: g.ad,
    har: g.har.map((x) => {
      const c = cizgi(l, x.h);
      return { x, son: c[c.length - 1] || null };
    }),
  }));
}

/* the saved programs as a list, newest put away first */
export const sakliProgramlar = (d) => (d.eskiProg || []).map((p) => ({ p, gun: p.gunler.length, har: p.gunler.reduce((s, g) => s + g.har.length, 0), t: p.kaydedildi || 0, ...programOzet(p, d.gecmis) }));
