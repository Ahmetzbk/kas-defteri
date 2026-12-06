/* The free program engine: rules, no AI. From the answers of the set-up to a week. Pure functions, tested by test/program.test.mjs
   The week is built from a time budget (the session's minutes) and a weekly set line per muscle group.
   A day is a list of slots (a move family each), not of muscle patterns: a coach's day, not a bag of sets. */
import { HAREKETLER, GRUP } from './veri.js';
import { t } from './dil.js';

/* a day's or program's name for the screen: the titles made here and "Gün 2" are stored in Turkish, the person's own are kept */
export const gunAd = (ad) => {
  const m = /^Gün (\w+)$/.exec(ad == null ? '' : String(ad));
  return m ? t('Gün {n}', { n: m[1] }) : t(String(ad ?? ''));
};

/* move families: one move per family per day (a few exceptions below) */
export const FAM = {
  knee2: ['squat', 'goblet', 'leg_press', 'hack_squat', 'front_squat', 'smith_squat'],
  knee1: ['bulgar', 'lunge', 'reverse_lunge', 'step_up'],
  hinge: ['rdl', 'rdl_db', 'deadlift', 'sl_rdl'],
  bridge: ['hip_thrust', 'kopru'],
  flat: ['bench_bb', 'bench_db', 'chest_press', 'yer_press', 'sinav', 'sinav_diz', 'smith_bench', 'dips'],
  incline: ['incline_m', 'incline_db', 'incline_bb', 'smith_incline'],
  fly: ['pec_deck', 'cable_fly', 'cross_alt', 'db_fly'],
  ohp: ['press', 'omuz_m', 'smith_ohp', 'arnold', 'ohp_bb'],
  vert: ['pulldown', 'barfiks', 'pulldown_v', 'chinup', 'assist_pull'],
  pullover: ['pullover'],
  row: ['row_m', 'cable_row', 'row_db', 'bb_row', 'row_genis', 'tbar'],
  rear: ['face_pull', 'ters_fly', 'ters_pec'],
  side: ['lateral', 'cable_lateral', 'lat_m'],
  curl: ['curl', 'cable_curl', 'bb_curl', 'ez_curl', 'preacher', 'curl_m'],
  triceps: ['pushdown', 'oh_db', 'oh_cable', 'skull', 'rope_push', 'pushdown_tek'],
  legcurl: ['leg_curl', 'leg_curl_yat'],
  legext: ['leg_ext'],
  calf: ['calf_m', 'calf_db', 'calf_otur', 'calf_press'],
  core: ['plank', 'deadbug', 'crunch', 'mekik', 'bacak_kaldir', 'hanging_raise', 'hanging_knee', 'russian', 'wood', 'pallof', 'yan_plank'],
};
export const FA = {};
for (const f in FAM) for (const id of FAM[f]) FA[id] = f;
/* the group a family mainly works, and the families that are big compounds */
const FG = { knee2: 'bacak', knee1: 'bacak', hinge: 'bacak', bridge: 'bacak', legcurl: 'bacak', legext: 'bacak', calf: 'bacak', flat: 'gogus', incline: 'gogus', fly: 'gogus', ohp: 'omuz', side: 'omuz', rear: 'omuz', vert: 'sirt', row: 'sirt', pullover: 'sirt', curl: 'kol', triceps: 'kol', core: 'karin' };
const FB = new Set(['knee2', 'knee1', 'hinge', 'bridge', 'flat', 'incline', 'ohp', 'vert', 'row']);
/* a slot: the families it can be filled with, in order ('x+' = a second move of a family, with another equipment);
   `rot` rotates the first n of them from one day to the next (vert today, row the next day) */
export const SLOT = {
  knee: { f: ['knee2'] },
  knee1: { f: ['knee1'] },
  kneeB: { f: ['knee1', 'knee2'] }, // a beginner takes the machine or goblet squat here
  hinge: { f: ['hinge', 'bridge'] },
  bridge: { f: ['bridge', 'hinge'] },
  hb: { f: ['hinge', 'bridge'], rot: 2 },
  push: { f: ['flat', 'incline'], rot: 2 },
  fly: { f: ['fly'] },
  push2: { f: ['incline', 'flat'] }, // the one of the two the day does not have
  flat: { f: ['flat', 'flat+'] },
  flat2: { f: ['flat+'] },
  incline: { f: ['incline', 'flat', 'flat+'] },
  pull: { f: ['vert', 'row', 'pullover'], rot: 2 },
  pull2: { f: ['row', 'vert', 'pullover'] },
  vert: { f: ['vert', 'pullover'] },
  row: { f: ['row', 'pullover'] },
  row2: { f: ['row+', 'vert+'] },
  ohp: { f: ['ohp'] },
  side: { f: ['side'] },
  ohpside: { f: ['ohp', 'side'], rot: 2 },
  rear: { f: ['rear'] },
  rearside: { f: ['rear', 'side'], rot: 2 },
  curl: { f: ['curl'] },
  curl2: { f: ['curl+'] },
  triceps: { f: ['triceps'] },
  triceps2: { f: ['triceps+'] },
  legcurl: { f: ['legcurl'] },
  legext: { f: ['legext'] },
  calf: { f: ['calf'] },
  calfleg: { f: ['calf', 'legcurl'], rot: 2 },
  core: { f: ['core'] },
};
export const slotF = (k, a) => (k === 'kneeB' && a.seviye === 1 ? ['knee2'] : SLOT[k].f);
/* the day lists, slot by slot. '!' = the day must hold it when the session is 45 min or more, '3:' = level 3 only.
   The first slots already make a short day. */
export const GUN = {
  tumA: ['!knee', '!push', '!pull', '!hb', 'ohpside', 'curl', 'triceps', 'pull2', 'rearside', 'push2', 'calfleg', 'core'],
  ust: ['!flat', '!row', '!vert', 'ohp', 'side', '!curl', '!triceps', 'incline', 'rear', 'k:fly'],
  ustB: ['!vert', '!incline', '!row', 'side', 'ohp', '!triceps', '!curl', 'rear', 'k:fly'],
  alt: ['!knee', '!hinge', 'legcurl', 'legext', 'calf', 'core', 'knee1', '3:bridge'],
  altB: ['!bridge', 'kneeB', 'legcurl', 'legext', 'calf', 'core'],
  itis: ['!flat', 'ohp', 'incline', 'side', '!triceps', 'triceps2', '3:flat2', 'k:fly'],
  itisB: ['!incline', 'ohp', 'flat', 'side', '!triceps', '3:flat2', 'k:fly'],
  cekis: ['!vert', 'row', 'rear', '!curl', 'curl2', 'core', '3:row2'],
  cekisB: ['!row', 'vert', 'rear', '!curl', 'core', '3:row2'],
  /* the 'Kalça ve bacak' week: three full-body days built round the bridge, one of them with the split squat */
  kA: ['!knee', '!push', '!pull', '!bridge', 'ohpside', 'curl', 'triceps', 'pull2', 'rearside', 'calf', 'core'],
  kB: ['!knee1', '!push', '!pull', '!bridge', 'ohpside', 'curl', 'triceps', 'pull2', 'rearside', 'calf', 'core'],
  kC: ['!knee', '!push', '!pull', '!hb', 'ohpside', 'curl', 'triceps', 'pull2', 'rearside', 'calf', 'core'],
};
GUN.tumB = GUN.tumC = GUN.tumA;
GUN.bacak = GUN.altB;
const AD = { tumA: 'Tüm vücut A', tumB: 'Tüm vücut B', tumC: 'Tüm vücut C', kA: 'Tüm vücut A', kB: 'Tüm vücut B', kC: 'Tüm vücut C', ust: 'Üst vücut', ustB: 'Üst vücut 2', alt: 'Bacak ve karın', altB: 'Bacak ve karın 2', bacak: 'Bacak günü', itis: 'İtiş günü', itisB: 'İtiş günü 2', cekis: 'Çekiş günü', cekisB: 'Çekiş günü 2' };
const HAFTA = {
  2: ['tumA', null, null, 'tumB'],
  3: ['tumA', null, 'tumB', null, 'tumC'],
  4: ['ust', 'alt', null, 'ustB', 'altB'],
  5: ['ust', 'alt', null, 'itis', 'cekis', 'altB'],
  6: ['itis', 'cekis', 'alt', 'itisB', 'cekisB', 'altB'],
};
export const SURELER = [30, 45, 60, 75, 90, 120];
/* weekly set line of a group by goal and level, the cap, and the per-day limits by level */
const SATIR = { kas: { 1: 8, 2: 10, 3: 12 }, guc: { 1: 6, 2: 8, 3: 10 }, form: { 1: 6, 2: 8, 3: 8 } };
export const ALT = SATIR.kas; // the 'kas' lines, kept for the screens that only draw a line
const UST = { 1: 14, 2: 20, 3: 24 };
/* working sets of a session at most, more in a long one */
export const tset = (sev, sure) => ({ 1: sure >= 75 ? 22 : 18, 2: sure >= 90 ? 30 : 25, 3: sure >= 120 ? 36 : 32 })[sev];
export const thrk = (sev, sure) => ({ 1: 8, 2: sure >= 90 ? 11 : 9, 3: 11 })[sev];
export const hedefSet = (a) => (SATIR[a.hedef] || SATIR.kas)[a.seviye] || SATIR.kas[1];
export const hedefGrup = (a, g) => ((a.oncelik || []).includes(g) ? Math.round(hedefSet(a) * 1.4) : hedefSet(a));

/* a: { seviye: 1-3, hedef: 'kas' | 'guc' | 'form', gun: 2-6, yer: 'salon' | 'ev', sure: 30-120, oncelik: [], agri: [], dur: [] } */
export function programKur(a) {
  a = { ...a, agri: a.agri || [], dur: a.dur || [], oncelik: a.oncelik || [] };
  const not = [];
  if (a.dur.length) return { dur: true };
  let gun = a.gun;
  if (a.seviye === 1 && gun > 4) {
    gun = 4;
    not.push('Yeni başlarken haftada 4 günden fazlası toparlanmayı zorlar, 4 güne indirdim.');
  }
  const hafta = a.hafta ? a.hafta : HAFTA[gun];
  const sure = a.sure || 60;
  /* the week is built with a few limits on the optional slots; the one closest to the lines wins, the fuller week on a tie */
  let en = null;
  let y = null;
  let eks = 0;
  for (const mk of [99]) {
    const r = haftaKur(a, hafta, sure, mk);
    const ry = yeterli(hacim(r.gunler).grup, a);
    const re = ry.alt.reduce((s, g) => s + ry.grup[g].hedef - ry.grup[g].v, 0);
    if (!en || ry.alt.length < y.alt.length || (ry.alt.length === y.alt.length && re < eks - 1e-9)) [en, y, eks] = [r, ry, re];
    if (!y.alt.length) break;
  }
  const { ic, ...ac } = a;
  const yeter = { ...y, oneri: [] };
  if (!ic && yeter.alt.length) {
    const say = (b) => programKur({ ...a, ...b, ic: 1 }).yeter.alt.length;
    const o = [];
    const s = SURELER.find((x) => x > sure);
    if (s) o.push({ tur: 'sure', deger: s, alt: say({ sure: s }) });
    if (!a.hafta && gun < (a.seviye === 1 ? 4 : 6)) o.push({ tur: 'gun', deger: gun + 1, alt: say({ gun: gun + 1 }) });
    yeter.oneri = o.filter((x) => x.alt < yeter.alt.length).sort((x, y) => x.alt - y.alt).slice(0, 2);
  }
  if (a.agri.length) not.push('Ağrı yazdığın bölgeyi zorlayan hareketleri çıkardım. Ağrı sürerse önce doktora ya da fizyoterapiste git.');
  if (en.eksik && a.yer === 'ev') not.push('Evde karşılığı olmayan birkaç hareketi atladım.');
  return { gunler: en.gunler, not, hacim: hacim(en.gunler), a: ac, yeter };
}

/* how a week's volume stands against its lines: v is hacim().grup, karin has no line */
export function yeterli(v, a) {
  const grup = {};
  const alt = [];
  for (const g in GRUP) {
    if (g === 'karin') continue;
    const hedef = hedefGrup(a, g);
    const x = (v && v[g]) || 0;
    const tamam = x >= hedef - 1e-9;
    grup[g] = { v: x, hedef, tamam };
    if (!tamam) alt.push(g);
  }
  return { hedef: hedefSet(a), grup, alt };
}

/* n sets of a move into a muscle count. The chest and the back also count the set once (a flat and an incline set are two
   chest sets, though not of the same part), the shoulders their direct sets: keys c, b and s beside the muscle ids */
export function kat(k, h, n) {
  for (const i in h.k) k[i] = (k[i] || 0) + h.k[i] * n;
  const en = (l) => Math.max(0, ...l.map((i) => h.k[i] || 0));
  k.c = (k.c || 0) + en([1, 2]) * n;
  k.b = (k.b || 0) + en([13, 14]) * n;
  k.s = (k.s || 0) + (en([3, 4, 5]) === 1 ? n : 0);
  return k;
}
/* a group's weekly sets: the arm is its weaker half (biceps, triceps), the leg the mean of its three big parts */
export function grupDe(k) {
  const v = (i) => k[i] || 0;
  return { gogus: v('c'), sirt: v('b'), omuz: v('s'), kol: Math.min(v(6), v(9)), bacak: Math.round(((v(20) + v(23) + v(24)) / 3) * 4) / 4, karin: Math.max(v(17), v(18)) };
}
/* groups of a move after it gets ds more sets, only the groups it touches */
const sonra = (k, h, ds) => {
  const r = {};
  const y = grupDe(kat({ ...k }, h, ds));
  for (const g in GRUP) if (GRUP[g].k.some((i) => h.k[i])) r[g] = y[g];
  return r;
};
/* rest after a set, in seconds */
const dinlen = (h, a) => (a.hedef === 'guc' ? (h.b ? 180 : 90) : a.hedef === 'form' ? (h.b ? 90 : 60) : a.sure <= 45 ? (h.b ? 90 : 60) : h.b ? 120 : 75);

function haftaKur(a, hafta, sure, mk) {
  const sev = a.seviye;
  const onc = a.oncelik;
  const puan = (h) => {
    let p = 0;
    if (h.oku) p += 1;
    if (h.pop) p += 0.6;
    if (sev === 1) p -= h.zor * 1.5;
    if (sev === 3) p += h.zor * 0.6;
    if (a.hedef === 'guc') p += h.alet === 'bar' ? 2 : 0;
    if (a.yer === 'salon' && h.alet === 'vucut' && h.desen !== 'karin') p -= 3;
    if (a.yer === 'ev' && h.alet === 'vucut' && sev > 1) p -= 1;
    return p;
  };
  const don = sev === 1 ? 0.9 : 2.2; // a beginner repeats the same few moves
  const uyg = Object.values(HAREKETLER).filter((h) => uygun(h, a));
  const kull = {};
  const donC = {}; // how often a rotating slot was used
  const wk = {}; // the week's muscle volumes
  const dler = [];
  let eksik = 0;
  const bacakTavan = hedefGrup(a, 'bacak') * 1.5; // a lower day stops adding legs here
  const dkOf = (h, s) => (s * (45 + dinlen(h, a))) / 60;
  const gCap = (g) => (sev === 3 && onc.includes(g) ? 12 : 10);
  const mxSet = (h) => (sev === 3 && h.b ? 5 : 4);
  const plusOk = (f) => sev === 3 || a.yer === 'ev' || f === 'triceps' || f === 'curl';
  const izin = (d, h, ds, yeni, zorla, rez = 0, rezS = 0, rezM = 0) => {
    if (d.set + ds + rezS > tset(sev, sure)) return false;
    if (yeni && d.har.length + 1 + rezM > thrk(sev, sure)) return false;
    if (!zorla && d.dk + dkOf(h, ds) + (yeni ? 1 : 0) + rez > sure) return false;
    const dg = sonra(d.k, h, ds);
    const wg = sonra(wk, h, ds);
    for (const g in dg) if (dg[g] > gCap(g) || wg[g] > UST[sev]) return false;
    if (d.alt && wg.bacak > bacakTavan + 1e-9) return false;
    return true;
  };
  const ekle = (d, h, ds, yeni) => {
    kat(d.k, h, ds);
    kat(wk, h, ds);
    d.set += ds;
    d.dk += dkOf(h, ds) + (yeni ? 1 : 0);
    if (yeni) {
      kull[h.id] = (kull[h.id] || 0) + 1;
      d.fam[FA[h.id]] = (d.fam[FA[h.id]] || 0) + 1;
      d.har.push({ h: h.id, ...doz(h, a, d.har.filter((x) => HAREKETLER[x.h].b).length), set: ds });
      return d.har[d.har.length - 1];
    }
    const x = d.har.find((y) => y.h === h.id);
    x.set += ds;
    return x;
  };
  const skor = (x, y) => puan(y) - (kull[y.id] || 0) * don - (puan(x) - (kull[x.id] || 0) * don) || x.id.localeCompare(y.id);
  /* the best move for a slot on a day: the families in order (rotated for a rotating slot), the first that has one */
  const sec = (key, d) => {
    const sl = SLOT[key];
    let f = slotF(key, a);
    if (sl.rot) {
      const k = (donC[key] || 0) % sl.rot;
      f = [...f.slice(k, sl.rot), ...f.slice(0, k), ...f.slice(sl.rot)];
    }
    for (const f0 of f) {
      const plus = f0.endsWith('+');
      const fam = plus ? f0.slice(0, -1) : f0;
      const n = d.fam[fam] || 0;
      if (plus ? n >= 2 || (n && !plusOk(fam)) : n >= 1) continue;
      const alet = d.har.filter((x) => FA[x.h] === fam).map((x) => HAREKETLER[x.h].alet);
      const h = uyg.filter((z) => FA[z.id] === fam && !d.har.some((x) => x.h === z.id) && !alet.includes(z.alet)).sort(skor)[0];
      if (h) {
        if (sl.rot) donC[key] = (donC[key] || 0) + 1;
        return h;
      }
    }
  };

  /* 1. each day: its slots in order, 2 sets each (3 for the first two compounds), while time and caps allow;
     the slots marked '!' (and the core of two days) keep their room while the others are added */
  const gunSay = hafta.filter(Boolean).length;
  const cekirdek = (sure >= 45 && gunSay >= 3) || (sure >= 60 && gunSay === 2);
  const coreGun = [];
  hafta.forEach((g, i) => g && (GUN[g] || GUN.tumA).includes('core') && coreGun.push(i));
  const coreSet = new Set(cekirdek ? [coreGun[0], coreGun[coreGun.length - 1]] : []);
  hafta.forEach((g, i) => {
    if (!g) return;
    const tip = GUN[g] ? g : 'tumA';
    const ham = GUN[tip].filter((x) => (!x.startsWith('3:') || sev === 3) && (!x.startsWith('k:') || (a.hedef === 'kas' && sure >= 90))).map((x) => x.replace(/^(3|k):/, ''));
    const lst0 = ham.map((x) => ({ key: x.replace('!', ''), zor: x.startsWith('!') && sure >= 45, r3: x.startsWith('!') && sure >= 45 }));
    lst0.forEach((x) => x.key === 'core' && coreSet.has(i) && (x.zor = true));
    const grp = (x) => FG[slotF(x.key, a)[0].replace('+', '')];
    const lst = [...lst0.slice(0, 4), ...lst0.slice(4).filter((x) => onc.includes(grp(x))), ...lst0.slice(4).filter((x) => !onc.includes(grp(x)))];
    const d = { gun: i, tip, ad: AD[g] || AD[tip], har: [], k: {}, set: 0, dk: sure === 30 ? 5 : 6, sure, fam: {}, alt: tip === 'alt' || tip === 'altB' };
    for (let ti = 0; ti < lst.length; ti++) {
      if (d.har.length >= thrk(sev, sure)) break;
      if (d.har.length >= mk && !lst[ti].zor) continue; // optional slots stop at the limit, the '!' ones stay
      const h = sec(lst[ti].key, d);
      if (!h) {
        eksik++;
        continue;
      }
      const zorla = d.har.length < 3;
      const son = lst.slice(ti + 1).filter((x) => x.zor && (x.r3 || !lst[ti].r3)); // the core never takes the room of a '!' slot
      const rezM = son.length;
      const rezS = son.length * 2;
      const rezK = son.reduce((s, x) => s + dkOf({ b: FB.has(slotF(x.key, a)[0].replace('+', '')) ? 1 : 0 }, 2) + 1, 0);
      const rez0 = Math.max(0, 2 - d.har.length) * (dkOf({ b: 1 }, 2) + 1); // the first three moves must fit
      const rez = Math.max(rez0, rezK);
      let s = h.b && d.har.filter((x) => HAREKETLER[x.h].b).length < 2 ? 3 : 2;
      if (sure === 30) s = Math.min(s, 3);
      while (s >= 2 && !izin(d, h, s, true, false, rez, rezS, rezM)) s--;
      if (s < 2 && zorla && (!son.length || lst[ti].zor) && izin(d, h, 2, true, true)) s = 2;
      if (s >= 2) ekle(d, h, s, true);
    }
    dler.push(d);
  });

  /* 2. only sets on the moves the day has, never new moves: where a group is furthest below its line (arms and side
     delts take isolations first), then (levels 2-3) up to 'good', never padding past that */
  const artir = (g) => {
    const sirali = dler
      .map((d) => [d, grupDe(d.k)[g]])
      .sort((x, y) => x[1] - y[1] || x[0].dk - y[0].dk)
      .map((x) => x[0]);
    const iso = g === 'kol' || g === 'omuz';
    const once = grupDe(wk)[g];
    /* where the group's own part has the fewest sets this week */
    const geri = (h) => Math.min(...GRUP[g].k.filter((i) => h.k[i] === 1).map((i) => wk[i] || 0));
    for (const d of sirali) {
      const m = d.har.filter((x) => HAREKETLER[x.h].grup.includes(g) && x.set < mxSet(HAREKETLER[x.h]) && sonra(wk, HAREKETLER[x.h], 1)[g] > once).sort((x, y) => (g === 'bacak' ? geri(HAREKETLER[x.h]) - geri(HAREKETLER[y.h]) : 0) || (iso ? !!HAREKETLER[x.h].b - !!HAREKETLER[y.h].b : 0) || x.set - y.set || !!HAREKETLER[y.h].b - !!HAREKETLER[x.h].b);
      for (const x of m) if (izin(d, HAREKETLER[x.h], 1, false, false)) return { d, ds: 1, x: ekle(d, HAREKETLER[x.h], 1, false) };
    }
    return null;
  };
  const gr = Object.keys(GRUP).filter((x) => x !== 'karin');
  for (let t = 0; t < 300; t++) {
    const v = grupDe(wk);
    let f = gr.filter((g) => v[g] < hedefGrup(a, g) - 1e-9);
    if (!f.length && sev > 1) f = gr.filter((g) => v[g] < hedefGrup(a, g) * 1.35 - 1e-9);
    if (!f.length) break;
    f.sort((x, y) => v[x] / hedefGrup(a, x) - v[y] / hedefGrup(a, y));
    if (!f.some((g) => artir(g))) break;
  }
  /* big compounds first, abs last; the order of the list stays inside each kind */
  const gunler = dler.map((d) => {
    d.har.sort((x, y) => (HAREKETLER[x.h].desen === 'karin') - (HAREKETLER[y.h].desen === 'karin') || !!HAREKETLER[y.h].b - !!HAREKETLER[x.h].b);
    return { gun: d.gun, ad: d.ad, tip: d.tip, har: d.har, sure };
  });
  return { gunler, eksik };
}

export const uygun = (h, a) => (a.yer === 'salon' || h.ev) && (h.nv || 1) <= a.seviye && h.zor <= (a.seviye === 1 ? 2 : 3) && !(h.uzak || []).some((x) => (a.agri || []).includes(x));
/* what can take a move's place on a day: the same pattern first, else the same muscles */
export function secenekler(id, a, olan = []) {
  const h = HAREKETLER[id];
  const ana = Object.keys(h.k).filter((k) => h.k[k] === 1);
  return Object.values(HAREKETLER)
    .filter((x) => x.id !== id && !olan.includes(x.id) && uygun(x, a) && (x.desen === h.desen || ana.some((k) => x.k[k] === 1)))
    .sort((x, y) => (y.desen === h.desen) - (x.desen === h.desen) || !!y.oku - !!x.oku || x.zor - y.zor);
}
/* ready-made weeks: answers to the same engine */
export const HAZIR = [
  { id: 'ilk', ad: 'İlk adım', metin: 'Salona yeni başlayan için. Az hareket, çok tekrar edilen teknik.', a: { seviye: 1, hedef: 'kas', gun: 3, yer: 'salon', sure: 75 } },
  { id: 'iki', ad: 'Haftada iki gün', metin: 'Vakti az olan için. İki günde bütün vücut.', a: { seviye: 1, hedef: 'form', gun: 2, yer: 'salon', sure: 75 } },
  { id: 'iki_vg', ad: 'İki günde vücut geliştirme', metin: 'Haftada iki uzun antrenman. İkisinde de bütün vücut.', a: { seviye: 2, hedef: 'kas', gun: 2, yer: 'salon', sure: 90 } },
  { id: 'ev', ad: 'Evde dambılla', metin: 'Bir çift dambıl ve yer minderi yeter.', a: { seviye: 1, hedef: 'form', gun: 3, yer: 'ev', sure: 45 } },
  { id: 'kalca', ad: 'Kalça ve bacak', metin: 'Üç gün bütün vücut, bacak ve kalçaya daha çok set.', a: { seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 90, oncelik: ['bacak'], hafta: ['kA', null, 'kB', null, 'kC'] } },
  { id: 'ustalt', ad: 'Üst / alt', metin: 'Dört gün. Her kas haftada iki kez çalışır.', a: { seviye: 2, hedef: 'kas', gun: 4, yer: 'salon', sure: 75 } },
  { id: 'iceb', ad: 'İtiş, çekiş, bacak', metin: 'Altı gün, yüksek hacim. Toparlanması iyi olan için.', a: { seviye: 3, hedef: 'kas', gun: 6, yer: 'salon', sure: 60 } },
  { id: 'guc', ad: 'Güç', metin: 'Bar ağırlıklı, az tekrar, uzun dinlenme.', a: { seviye: 3, hedef: 'guc', gun: 4, yer: 'salon', sure: 90 } },
];
/* minutes of a day: warm-up, 45 seconds of work and the rest for every set, a minute per move for changing; rounded to 5 */
export const dakika = (g) => Math.max(5, Math.round(((g.sure === 30 ? 5 : 6) + g.har.reduce((s, x) => s + (x.set * (45 + (x.din || 75))) / 60 + 1, 0)) / 5) * 5);

/* the day cut to a time: sets go first (the small moves before the big lifts, from the end of the day),
   then the small moves at the end; the big lifts stay */
export function kisalt(g, dk) {
  const har = g.har.map((x) => ({ ...x }));
  const n = { ...g, har };
  const yeter = () => dakika(n) <= dk;
  while (!yeter()) {
    const c = har
      .map((x, i) => ({ x, i }))
      .filter(({ x }) => x.set > 2)
      .sort((a, b) => (HAREKETLER[a.x.h].b ? 1 : 0) - (HAREKETLER[b.x.h].b ? 1 : 0) || b.i - a.i)[0];
    if (!c) break;
    c.x.set--;
  }
  while (!yeter() && har.length > 2) {
    let i = [...har.keys()].reverse().find((j) => !HAREKETLER[har[j].h].b);
    if (i === undefined) i = har.length - 1;
    har.splice(i, 1);
  }
  return n;
}

export function doz(h, a, sira) {
  let set = h.b && sira < 2 ? 3 : 2;
  if (a.sure === 30) set = Math.min(set, 3);
  const t = h.sure ? [20, 40] : { kas: h.b ? [6, 10] : [10, 15], guc: h.b ? [4, 6] : [8, 12], form: h.b ? [8, 12] : [12, 15] }[a.hedef];
  if (a.seviye === 1 && !h.sure) t[0] = Math.max(t[0], 8);
  if (a.seviye === 1 && !h.sure) t[1] = Math.max(t[1], 10);
  const kal = a.seviye === 1 ? 3 : h.b ? 2 : 1;
  return { set, t, kal, din: dinlen(h, a), sure: !!h.sure };
}

/* weekly sets per group: a direct set counts 1, a helper half (or a quarter) */
export function hacim(gunler) {
  const k = {};
  for (const g of gunler) for (const x of g.har) kat(k, HAREKETLER[x.h], x.set);
  const grup = grupDe(k);
  for (const x of ['c', 'b', 's']) delete k[x];
  return { k, grup };
}

/* how the effort is said to each level */
export function dil(x, seviye) {
  const v = { set: x.set, a: x.t[0], b: x.t[1], kal: x.kal };
  const bas = x.sure ? t('{set} set, {a}-{b} sn', v) : t('{set} set, {a}-{b} tekrar', v);
  if (x.sure) return bas;
  if (seviye === 1) return t('{bas}. Bittiğinde {kal} tekrar daha yapabilecek gibi ol.', { bas, kal: x.kal });
  if (seviye === 2) return t('{bas}, sonda {kal} tekrar sakla (RIR {kal})', { bas, kal: x.kal });
  return t('{bas}, RIR {kal}', { bas, kal: x.kal });
}
