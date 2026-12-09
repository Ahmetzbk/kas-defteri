/* moves, file set 4: see hareket.js and hareket-a1.js for the kit and the conventions.
   Bench presses and flies, cable chest work, push-ups, and the back's pulls. The frames and the bodies lying on a bench are
   made the way hareket-a1.js does them (their helpers are not exported, so the small ones are here again). */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, dambil, ayakY, govde, bakis, kuyruk, sac, kurek, omuz, boy, bacakOnu } from './gerec.js';
import A3 from './hareket-a3.js';
import { HAREKET } from './hareket.js';

const X = V(1, 0, 0);
const ZEM = (m) => m.j.zemin;
const ORTA = (m) => V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
const kol = (m) => [m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L')), m.h('wrist.L').distanceTo(m.h('lowerarm01.L'))];
const bacakL = (m) => [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
const dbKoy = (m, e, i, q, u) => {
  e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
  e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u.clone().normalize());
};

/* ---------------------------------------------------------------- shared kit */
/* a barbell with plates of radius r, its sleeves cut short by k */
function barra(r = 1.7, k = 0) {
  const g = new T.Group();
  g.add(sil(0.13, 13.2 - 2 * k, M.celik, 0, 0, 0));
  for (const s of [1, -1]) g.add(sil(0.24, 4.0, M.celik, s * (8.5 - k), 0, 0), sil(0.4, 0.2, M.celik, s * (6.6 - k), 0, 0), plaka(r, 0.62, M.mavi, s * (7.1 - k)), plaka(r * 0.78, 0.42, M.lastik, s * (7.66 - k)), sil(0.36, 0.3, M.koyu, s * (8.05 - k), 0, 0));
  return g;
}
/* a box laid between two points */
function cubuk(a, b, k, mat) {
  const m = kutu(k, k, a.distanceTo(b), mat, 0, 0, 0);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.lookAt(b);
  return m;
}
/* a unit tube along y that bagla() stretches between two points */
const boru = (r, mat = M.celik) => sil(r, 1, mat, 0, 0, 0, 'y');
const tel = () => boru(0.05, M.kablo);
function bagla(c, a, b) {
  const u = b.clone().sub(a);
  const l = Math.max(u.length(), 0.001);
  c.scale.y = l;
  c.position.copy(a).addScaledVector(u, 0.5);
  c.quaternion.setFromUnitVectors(V(0, 1, 0), u.multiplyScalar(1 / l));
}
const dolgu = (w, h, d, x = 0, y = 0, z = 0, mat = M.minder) => parca(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.4), mat, x, y, z);

/* the trunk turned `on` degrees about x, its hip joints' middle brought to P */
function kalca(m, on, P) {
  m.don('root', on);
  const r = m.h('root').clone().sub(ORTA(m)).applyAxisAngle(X, on * D);
  m.k.root.position.copy(P.clone().add(r));
}
/* a body lying on its back, head toward -z: it turns about the back's contact point C (on the surface), the hips `phi` degrees lower
   than the shoulders (negative: higher). Gives the hip joint's place and the torso's direction. */
const SIRT_L = 4.3;
function sirt(m, C, phi, ho) {
  const a = phi * D;
  const dir = V(0, -Math.sin(a), Math.cos(a));
  const n = V(0, Math.cos(a), Math.sin(a));
  const H = C.clone().addScaledVector(dir, SIRT_L).addScaledVector(n, ho);
  kalca(m, -90 + phi, H);
  return { H, dir, n };
}
const ayakDon = (m, q, a, yaw = 0) => m.dunyaKoy('foot' + q, new T.Quaternion().setFromEuler(new T.Euler(a * D, yaw * D, 0, 'YXZ')));
/* lying on the back on a surface through C (flat by default), the spine settled; returns the hip joint's place */
function yerSirt(m, C, phi = 0) {
  const { H } = sirt(m, C, phi, m.kiz ? 0.85 : 0.8);
  m.don('spine03', 3);
  m.don('spine01', m.kiz ? 12 : 4);
  m.don('kuyruk0', -60, -70, 0);
  if (m.kiz) m.don('sac0', -70, 0, 25);
  kurek(m, -4, -8);
  return H;
}
/* the 30 degree bench: the back pad through C, the hip over the seat */
const INC = 30;
function incl(m, inc = INC) {
  const z0 = ZEM(m);
  const ys = z0 + 3.9;
  const a = inc * D;
  const dir = V(0, -Math.sin(a), Math.cos(a));
  const n = V(0, Math.cos(a), Math.sin(a));
  const H0 = V(0, ys + 1.15, -0.2);
  const C = H0.clone().addScaledVector(dir, -SIRT_L).addScaledVector(n, -(m.kiz ? 0.85 : 0.8));
  return { C, H0, dir, n, ys };
}
/* a flat bench along z, its pad's top at `top`, from z1 to z2 (the head end first) */
function bank(g, z0, top, z1, z2) {
  const zc = (z1 + z2) / 2;
  g.add(kutu(2.1, 0.55, z2 - z1, M.minder, 0, top - 0.28, zc), kutu(0.5, 0.3, z2 - z1 - 1.6, M.govde, 0, top - 0.7, zc));
  for (const z of [z1 + 1.1, z2 - 1.1]) g.add(kutu(0.45, top - z0 - 0.7, 0.45, M.govde, 0, (top - 0.7 + z0) / 2, z), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, z));
}
/* the incline bench of incline_db, added to g */
function egimBank(g, m) {
  const z0 = ZEM(m);
  const { C, dir, n, ys } = incl(m);
  const sa = -8.2;
  const sb = (C.y - ys) / Math.sin(INC * D) + 0.6;
  const pad = kutu(2.1, 0.55, sb - sa, M.minder, 0, 0, 0);
  pad.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.28);
  pad.rotation.x = INC * D;
  const sup = kutu(0.5, 0.3, sb - sa - 2.4, M.govde, 0, 0, 0);
  sup.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.7);
  sup.rotation.x = INC * D;
  g.add(pad, sup);
  g.add(kutu(2.1, 0.55, 4.6, M.minder, 0, ys - 0.28, 1.1), kutu(0.5, 0.3, 4.4, M.govde, 0, ys - 0.7, 1.1));
  const zr = C.z + dir.z * (sa + 2.2);
  const yr = C.y + dir.y * (sa + 2.2) - 0.7;
  g.add(kutu(0.45, yr - z0, 0.45, M.govde, 0, (yr + z0) / 2, zr), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, zr));
  g.add(kutu(0.45, ys - 0.7 - z0, 0.45, M.govde, 0, (ys - 0.7 + z0) / 2, 3.0), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, 3.0));
  g.add(kutu(0.5, 0.3, 3.0 - zr + 0.6, M.govde, 0, z0 + 0.15, (3.0 + zr) / 2));
}
/* two uprights with J-hooks: rafKur makes them, rafKoy puts them under a bar held at height y and place z (the posts reach y1) */
function rafKur(g) {
  const r = [1, -1].map((s) => {
    const q = new T.Group();
    q.add(kutu(0.5, 1, 0.5, M.govde, 0, 0, -0.9), kutu(0.5, 0.4, 1.0, M.celik, 0, 0, -0.2), kutu(0.5, 0.4, 2.8, M.govde, 0, 0, -1.0));
    q.position.x = 5.0 * s;
    g.add(q);
    return q;
  });
  return r;
}
function rafKoy(r, z0, y, z, y1) {
  const ust = Math.max(y1, y + 0.8);
  for (const q of r) {
    q.position.z = z;
    const [post, hook, foot] = q.children;
    post.scale.y = ust - z0;
    post.position.y = (ust + z0) / 2;
    hook.position.y = y - 0.4;
    foot.position.y = z0 + 0.2;
  }
}

const A = {};
export default A;

/* ---------------------------------------------------------------- barbell on the bench */
/* the bar over an inclined bench: shared by the free bar and the Smith machine */
function egimBar(m, e, d, smith) {
  const { C, dir, n } = incl(m);
  const H = yerSirt(m, C, INC);
  for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.3), V(0.45 * s, 1, 0.2), 14 * s * D);
  kurek(m, -4, -12);
  const L = boy(m);
  const S = omuz(m, '.L');
  const gx = m.kiz ? 2.9 : 3.4;
  const p0 = S.clone().addScaledVector(n, 1.55).addScaledVector(dir, 1.2);
  const p1 = V(0, S.y + L + 0.7, S.z + 0.55);
  const p = V(0, kar(p0.y, p1.y, d), smith ? kar(p0.z, p1.z, 0.5) : kar(p0.z, p1.z, d));
  for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.12), V(0.8 * s, -1, 0.5));
  m.yumruk(1);
  bakis(m, 0);
  return { p, p1 };
}
A.incline_bb = {
  tempo: [1.3, 0.3, 1.7, 0.35],
  kamera: [1.0, 6.9, 8.7, -2.2, 9.4],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    egimBank(g, m);
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar, raf: rafKur(g), z0: ZEM(m) };
  },
  poz(m, d, t, e) {
    const { p, p1 } = egimBar(m, e, d, false);
    e.bar.position.copy(p);
    rafKoy(e.raf, e.z0, p1.y, p1.z, p1.y + 1.2);
  },
};

/* the flat bench under a free or Smith bar: bar over the chest, from the chest to straight arms */
function benchBar(m, e, d, smith) {
  const H = yerSirt(m, V(0, e.top, -4.6));
  for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.5), V(0.45 * s, 1, 0.2), 14 * s * D);
  kurek(m, -4, -12);
  const L = boy(m);
  const gx = m.kiz ? 2.9 : 3.4;
  const S = omuz(m, '.L');
  const y1 = S.y + L + 0.7;
  const z = smith ? S.z + 0.6 : kar(S.z + (m.kiz ? 1.15 : 0.9), S.z + 0.2, d);
  const p = V(0, kar(e.top + 2.62, y1, d), z);
  for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.12), V(0.8 * s, -1, 0.5));
  m.yumruk(1);
  bakis(m, 0);
  return { p, y1 };
}

/* ---- decline: the head lower than the hips, the shins pinned under rollers */
const DEC = -20;
function declPlan(m) {
  const z0 = ZEM(m);
  const C = V(0, z0 + 3.2, -3.6);
  const a = DEC * D;
  const dir = V(0, -Math.sin(a), Math.cos(a));
  const n = V(0, Math.cos(a), Math.sin(a));
  const H = C.clone().addScaledVector(dir, SIRT_L).addScaledVector(n, m.kiz ? 0.85 : 0.8);
  const A = V(0, H.y - 3.5, H.z + 3.7);
  return { z0, C, dir, n, H, A };
}
A.decline_bb = {
  tempo: [1.3, 0.3, 1.7, 0.35],
  kamera: [1.0, 5.6, 7.4, -2.0, 9.6],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const { z0, C, dir, n, A } = declPlan(m);
    const sa = -4.6;
    const sb = SIRT_L + 3.4;
    const pad = kutu(2.1, 0.55, sb - sa, M.minder, 0, 0, 0);
    pad.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.28);
    pad.rotation.x = DEC * D;
    const sup = kutu(0.5, 0.3, sb - sa - 1.6, M.govde, 0, 0, 0);
    sup.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.7);
    sup.rotation.x = DEC * D;
    g.add(pad, sup);
    for (const so of [sa + 1.0, sb - 1.0]) {
      const P = C.clone().addScaledVector(dir, so).addScaledVector(n, -0.7);
      g.add(kutu(0.45, P.y - z0, 0.45, M.govde, 0, (P.y + z0) / 2, P.z), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, P.z));
    }
    const P1 = C.clone().addScaledVector(dir, sa + 1.0);
    const P2 = C.clone().addScaledVector(dir, sb - 1.0);
    g.add(kutu(0.5, 0.3, P2.z - P1.z + 0.6, M.govde, 0, z0 + 0.15, (P1.z + P2.z) / 2));
    /* the foot plate and the roller pads over the insteps, on a post */
    const zp = A.z + 2.4;
    g.add(kutu(5.0, 0.3, 3.4, M.govde, 0, A.y - (ayakY(m) - z0) - 0.15, A.z + 0.7));
    g.add(kutu(0.5, A.y + 1.0 - z0, 0.5, M.govde, 0, (A.y + 1.0 + z0) / 2, zp), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, zp));
    g.add(sil(0.5, 4.8, M.minder, 0, A.y + 0.95, A.z + 0.5), cubuk(V(0, A.y + 1.0, A.z + 0.5), V(0, A.y + 1.0, zp), 0.4, M.govde));
    g.add(sil(0.5, 4.8, M.minder, 0, A.y + 0.2, A.z + 1.55));
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar, raf: rafKur(g), z0 };
  },
  poz(m, d, t, e) {
    const { C, A } = declPlan(m);
    const H = yerSirt(m, C, DEC);
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.7 * s, A.y, A.z), V(0.3 * s, 1, 0.1), 8 * s * D);
    }
    kurek(m, -4, -12);
    const L = boy(m);
    const gx = m.kiz ? 3.0 : 3.5;
    const S = omuz(m, '.L');
    const { dir, n } = declPlan(m);
    const p0 = S.clone().addScaledVector(n, 1.55).addScaledVector(dir, 2.0);
    const y1 = S.y + L + 0.7;
    const p = V(0, kar(p0.y, y1, d), kar(p0.z, S.z + 0.45, d));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.12), V(0.8 * s, -1, 0.5));
    m.yumruk(1);
    bakis(m, 0);
    void H;
    e.bar.position.copy(p);
    rafKoy(e.raf, e.z0, y1, S.z + 0.45, y1 + 1.2);
  },
};

/* ---- the Smith machine: a bar fixed to rails that go up and down on two posts */
function smithKur(g, z0, ust) {
  const sm = new T.Group();
  const car = [];
  for (const s of [1, -1]) {
    sm.add(kutu(0.6, ust - z0, 0.7, M.govde, 6.3 * s, (ust + z0) / 2, -1.0), kutu(0.5, 0.35, 4.8, M.govde, 6.3 * s, z0 + 0.18, -1.0));
    sm.add(sil(0.09, ust - z0 - 0.6, M.celik, 6.3 * s, (ust + z0) / 2, -0.55, 'y'));
    const c = kutu(0.9, 1.5, 1.5, M.koyu, 6.3 * s, 0, -0.3);
    sm.add(c);
    car.push(c);
    /* the safety pegs along the rail */
    for (let i = 0; i < 6; i++) sm.add(kutu(0.5, 0.18, 0.5, M.celik, 6.3 * s, z0 + 2.4 + i * 1.6, -0.62));
  }
  sm.add(kutu(13.2, 0.6, 0.7, M.govde, 0, ust, -1.0), kutu(13.2, 0.4, 0.5, M.govde, 0, z0 + 0.2, -1.0));
  g.add(sm);
  return { sm, car };
}
const smithKoy = (sj, y, z) => {
  sj.sm.position.z = z;
  for (const c of sj.car) c.position.y = y;
};

A.smith_bench = {
  tempo: [1.3, 0.3, 1.7, 0.35],
  kamera: [1.0, 5.8, 6.8, -1.6, 10.4],
  kapak: [1, 1.0],
  ust: 0.16,
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const top = z0 + 3.9;
    bank(g, z0, top, -10.2, 1.0);
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar, top, sj: smithKur(g, z0, z0 + 12.8) };
  },
  poz(m, d, t, e) {
    const { p } = benchBar(m, e, d, true);
    e.bar.position.copy(p);
    smithKoy(e.sj, p.y, p.z);
  },
};
A.smith_incline = {
  tempo: [1.3, 0.3, 1.7, 0.35],
  kamera: [1.0, 6.4, 8.0, -1.6, 10.4],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    egimBank(g, m);
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar, sj: smithKur(g, ZEM(m), ZEM(m) + 14.2) };
  },
  poz(m, d, t, e) {
    const { p } = egimBar(m, e, d, true);
    e.bar.position.copy(p);
    smithKoy(e.sj, p.y, p.z);
  },
};

/* ---------------------------------------------------------------- dumbbell flies */
/* the body lying on a flat (top) or the 30 degree bench, the feet planted */
function yatBody(m, top) {
  if (top === undefined) {
    const { C, dir, n } = incl(m);
    const H = yerSirt(m, C, INC);
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.3), V(0.45 * s, 1, 0.2), 14 * s * D);
    kurek(m, -4, -12);
    return { dir, n };
  }
  const H = yerSirt(m, V(0, top, -4.6));
  for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.5), V(0.45 * s, 1, 0.2), 14 * s * D);
  kurek(m, -4, -12);
  return { dir: V(0, 0, 1), n: V(0, 1, 0) };
}
/* the arms in a bow over the chest: from the dumbbells together to wide, the elbows soft */
/* "up" from the chest: the bench's normal, a little toward the sky, so the hands meet over the chest, not the face */
const gogusUstu = (n) => n.clone().lerp(V(0, 1, 0), 0.25).normalize();
function flyYon(al, s, n) {
  const u = gogusUstu(n);
  return V(Math.sin(al) * s, 0, 0).addScaledVector(u, Math.cos(al) * 0.97 - 0.12 * Math.sin(al)).add(V(0, 0, 0.02)).normalize();
}
function flyKollar(m, e, d, n = V(0, 1, 0)) {
  const L = boy(m);
  const al = kar(8, 82, yum(d)) * D;
  const R = L * 0.93 + 0.3;
  IKI.forEach(([q, s], i) => {
    const S = omuz(m, q);
    const dir = flyYon(al, s, n);
    const p = S.clone().addScaledVector(dir, R);
    p.x = Math.max(p.x * s, 0.45) * s;
    m.tut(q, p, V(0, 0, 1), dir, V(s, -0.6, 0.1));
    dbKoy(m, e, i, q, V(0, 0, 1));
  });
  m.yumruk(1);
}
const flyDb = (egim) => ({
  tempo: [1.5, 0.45, 1.9, 0.35],
  kamera: egim ? [1.0, 6.4, 7.8, -2.2, 9.0] : [1.0, 5.4, 6.2, -2.4, 8.8],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const ds = [dambil(0.9), dambil(0.9)];
    g.add(...ds);
    if (egim) egimBank(g, m);
    else bank(g, ZEM(m), ZEM(m) + 3.9, -10.2, 1.0);
    return { g, ds, top: ZEM(m) + 3.9 };
  },
  poz(m, d, t, e) {
    const { n } = yatBody(m, egim ? undefined : e.top);
    flyKollar(m, e, d, n);
    bakis(m, 0);
  },
});
A.db_fly = flyDb(false);
A.incline_fly = flyDb(true);

/* ---------------------------------------------------------------- bodyweight */
/* a wide bench (along x) top at hb, from z1 to z2 */
function enBank(g, z0, hb, z1, z2) {
  const zc = (z1 + z2) / 2;
  g.add(kutu(8.4, 0.55, z2 - z1, M.minder, 0, hb - 0.28, zc), kutu(7.4, 0.3, 0.5, M.govde, 0, hb - 0.7, zc));
  for (const x of [-3.2, 3.2]) g.add(kutu(0.45, hb - z0 - 0.7, 0.45, M.govde, x, (hb - 0.7 + z0) / 2, zc), kutu(0.5, 0.3, 2.6, M.govde, x, z0 + 0.15, zc));
}
A.bench_dips = {
  tempo: [1.4, 0.3, 1.6, 0.4],
  kamera: [0.9, 5.4, 7.2, -0.6, 8.8],
  kapak: [1, 0.85],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const hb = z0 + 4.2;
    enBank(g, z0, hb, -4.2, -2.1);
    return { g, hb, z0 };
  },
  poz(m, d, t, e) {
    const L = boy(m) * 0.985 + 0.4;
    const gx = m.kiz ? 2.3 : 2.9;
    const on = kar(6, 14, d);
    govde(m, on, 0, 0);
    m.don('spine02', -2);
    kurek(m, kar(-4, 4, d), kar(-4, 6, d));
    const S = omuz(m, '.L');
    /* the hands on the bench's front edge, the shoulders in front of and above them */
    const hz = -2.5;
    const sy = e.hb + kar(L - 0.6, 3.3, d);
    m.k.root.position.add(V(0, sy - S.y, hz + 0.6 + kar(0, 0.0, d) - S.z));
    const H = V(0, m.dp('upperleg01.L').y, m.dp('upperleg01.L').z);
    for (const [q, s] of IKI) m.bacak(q, V(1.1 * s, ayakY(m), H.z + 7.2), V(0.15 * s, 1, 0.1), 6 * s * D);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, e.hb + 0.12, hz), V(s, 0, 0.1), V(-0.1 * s, 0, 1), V(0.3 * s, 0.15, -1));
    m.yumruk(0.1);
    bakis(m, -on * 0.5);
    kuyruk(m, t, -10);
    sac(m, -on * 0.4, t);
  },
};

/* a push-up at hand height hb (0 on the floor), the hands gx apart: the toes are the pivot */
function sinavPoz(m, d, t, hb, gx, dirsek, ic) {
  const z0 = ZEM(m);
  const bB = bacakL(m)[0] + bacakL(m)[1];
  const R = bB + 4.55;
  const A0 = V(0, z0 + 1.25, -8.2);
  const s0 = Math.min(0.97, 0.317 + hb / R);
  const sB = Math.max(0.05, s0 - 0.195);
  const aci = Math.asin(kar(s0, sB, d)) + (m.kiz ? 0.012 : 0);
  const A = A0.clone();
  const kal = A.clone().add(V(0, Math.sin(aci), Math.cos(aci)).multiplyScalar(bB * 0.998));
  const on = 90 - aci / D;
  m.don('root', on);
  const k = V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
  const rr = m.h('root').clone().sub(k).applyAxisAngle(X, on * D);
  m.k.root.position.copy(kal.add(rr));
  for (const [q, s] of IKI) {
    m.bacak(q, V(0.75 * s, A.y, A.z), V(0.1 * s, -1, 0.1), 0);
    m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(X, 62 * D));
    m.don('toe1-1' + q, -48);
  }
  kurek(m, kar(0, -4, d), kar(10, -8, d));
  const a0 = Math.asin(s0);
  const el = V(0, z0 + hb + 0.1, A.z + Math.cos(a0) * R - 0.35);
  for (const [q, s] of IKI) m.tut(q, V(gx * s, el.y, el.z), V(s, 0, 0.12), V(-(ic || 0.12) * s, 0, 1), V(dirsek * s, 0.35, -1));
  m.yumruk(0.08);
  bakis(m, -40 + hb * 4);
  kuyruk(m, t, -38);
  sac(m, -20, t);
  return el;
}
A.sinav_dar = {
  tempo: [1.6, 0.2, 1.0, 0.4],
  kamera: [1.15, 3.8, 5.6, -0.6, 9.4],
  kapak: [0.2, 1.15],
  ust: 0.16,
  kur: () => ({ g: new T.Group() }),
  poz(m, d, t) {
    sinavPoz(m, d, t, 0, m.kiz ? 1.0 : 1.25, 0.1, 0.35);
  },
};
A.sinav_egim = {
  tempo: [1.6, 0.2, 1.0, 0.4],
  kamera: [1.15, 4.6, 6.4, -0.6, 9.4],
  kapak: [0.2, 1.15],
  ust: 0.16,
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    enBank(g, z0, z0 + 3.9, -1.3, 1.3);
    return { g };
  },
  poz(m, d, t, e) {
    const el = sinavPoz(m, d, t, 3.9, m.kiz ? 2.5 : 3.25, 0.75, 0.12);
    /* the bench goes under the hands, its top 0.1 below the palms */
    e.g.position.z = el.z;
  },
};

/* an overhead bar on two posts behind it; y is the bar's height */
function rig(m, y, gx) {
  const g = new T.Group();
  const z0 = ZEM(m);
  const px = gx + 4.2;
  const pz = -6.2;
  g.add(sil(0.15, 2 * px + 1, M.celik, 0, y, 0));
  for (const s of [1, -1]) {
    g.add(kutu(0.5, y - z0 + 0.5, 0.5, M.govde, s * px, (y + z0) / 2 - 0.25, pz), kutu(0.5, 0.35, 5, M.govde, s * px, z0 + 0.18, pz + 1.2), kutu(0.45, 0.45, -pz + 0.5, M.govde, s * px, y - 0.1, pz / 2));
    const br = kutu(0.3, 0.3, 7, M.govde, s * px, z0 + (y - z0) * 0.5, pz + 2.2);
    br.rotation.x = -0.6;
    g.add(br);
  }
  return g;
}
/* the legs hung from the hips: thigh forward by fi, the shin by psi (degrees from straight down), a little apart by xa */
function bacakAsil(m, fi, psi, xa = 0) {
  const [l1, l2] = bacakL(m);
  for (const [q, s] of IKI) {
    const H = m.dp('upperleg01' + q);
    const K = H.clone().add(V(0, -Math.cos(fi * D), Math.sin(fi * D)).multiplyScalar(l1));
    const Aa = K.clone().add(V(0, -Math.cos(psi * D), Math.sin(psi * D)).multiplyScalar(l2 * 0.999));
    Aa.x = H.x;
    const mid = H.clone().add(Aa).multiplyScalar(0.5);
    m.bacak(q, Aa, K.clone().sub(mid).add(V(0, 0, 0.05)), 6 * s * D);
    m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(X, 40 * D));
  }
  void xa;
}

/* ---- chin-up: the pull-up with the palms turned to the face */
A.chinup = {
  tempo: [1.5, 0.35, 1.6, 0.5],
  kamera: [0.6, 11.2, 11.8],
  kapak: [1, 0.6],
  kur(m) {
    const bar_y = ZEM(m) + 21;
    return { g: rig(m, bar_y, m.kiz ? 2.4 : 2.9), bar_y };
  },
  poz(m, d, t, e) {
    const gx = m.kiz ? 2.4 : 2.9;
    const L = boy(m) * 0.99 + 0.95;
    govde(m, -kar(0, 10, d), 0, 0);
    m.don('spine02', kar(0, 2, d));
    kurek(m, kar(6, -2, d), kar(0, -4, d));
    const S = omuz(m, '.L');
    const yS = kar(e.bar_y - L, e.bar_y - 2.0, d);
    m.k.root.position.add(V(0, yS - S.y, kar(0.0, -1.0, d) - S.z));
    bacakAsil(m, kar(-4, -10, d), kar(-8, -35, d), 0);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, e.bar_y, 0.0), V(-s, 0, 0), V(0, 1, -0.2), V(0.15 * s, -1, kar(0.3, 0.9, d)));
    m.yumruk(1);
    bakis(m, kar(0, 24, d));
    kuyruk(m, t, 20);
    sac(m, kar(0, -6, d), t);
  },
};

/* ---- inverted row: the body straight under a bar at the waist, the heels fixed */
A.inv_row = {
  tempo: [1.3, 0.4, 1.7, 0.4],
  kamera: [1.0, 5.6, 6.8, 3.0, 11.6],
  kapak: [1, 1.0],
  kur(m) {
    const by = ZEM(m) + 9.6;
    return { g: rig(m, by, m.kiz ? 3.1 : 3.6), by };
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const [l1, l2] = bacakL(m);
    const Lb = (l1 + l2) * 0.995;
    const ho = m.kiz ? 0.85 : 0.8;
    const gx = m.kiz ? 3.1 : 3.6;
    const L = boy(m) * 0.985 + 0.8;
    const reach = kar(L, 2.0, yum(d));
    const ankle = V(0, ayakY(m), 10.6);
    /* the body's tilt a: the shoulder joint's distance from the bar must equal the arm's reach */
    const sh = (a) => {
      const u = V(0, Math.sin(a), -Math.cos(a));
      const n = V(0, Math.cos(a), Math.sin(a));
      const H = ankle.clone().addScaledVector(u, -Lb * 0.0).addScaledVector(V(0, Math.sin(a), -Math.cos(a)), Lb);
      return { u, n, H, S: H.clone().addScaledVector(u, SIRT_L).addScaledVector(n, ho + 0.7) };
    };
    let lo = 0.05;
    let hi = 1.3;
    for (let i = 0; i < 40; i++) {
      const a = (lo + hi) / 2;
      const S = sh(a).S;
      const dist = Math.hypot(S.y - e.by, S.z);
      if (dist > reach) lo = a;
      else hi = a;
    }
    const { H, u, n } = sh(lo);
    const a = lo / D;
    kalca(m, -90 + a, H);
    m.don('spine03', 3);
    m.don('spine01', m.kiz ? 8 : 2);
    m.don('kuyruk0', -60, -70, 0);
    if (m.kiz) m.don('sac0', -70, 0, 25);
    for (const [q, s] of IKI) {
      m.bacak(q, V(0.9 * s, ankle.y, ankle.z), V(0.2 * s, 0.4, 0.6), 0);
      ayakDon(m, q, -a - 20);
    }
    kurek(m, kar(0, -4, d), kar(-4, -12, d));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, e.by, 0), V(s, 0, 0), V(0, 1, -0.2), V(0.5 * s, -0.6, kar(0.3, 0.9, d)));
    m.yumruk(1);
    bakis(m, kar(10, 22, d));
    void n;
  },
};

/* ---- barbell shrug */
A.shrug_bb = {
  tempo: [0.9, 0.5, 1.5, 0.35],
  kamera: [2.6, 9.4, 9.2],
  kapak: [1, 2.6],
  kur() {
    const g = new T.Group();
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar };
  },
  poz(m, d, t, e) {
    govde(m, 1, 0.12, 0.05);
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.5 : 1.85) * s, ayakY(m), 0), V(0.18 * s, 0, 1), 10 * s * D);
    kurek(m, kar(-4, 22, d), 0);
    const L = boy(m) * 0.985 + 0.85;
    const gx = m.kiz ? 2.1 : 2.6;
    const S = omuz(m, '.L');
    const y = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
    const z = bacakOnu(m, y, S, 0.95);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, y, z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0, -1));
    m.yumruk(1);
    e.bar.position.set(0, y, z);
    bakis(m, 0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

/* ---------------------------------------------------------------- cable towers */
/* a weight stack tower at (x, z) whose cable leaves at height hp from its face turned toward fz (+1 faces +z); the top `nk` plates rise */
function kule(g, z0, x, z, hp, fz, h = 15.5) {
  const ust = z0 + h;
  const n = 13;
  const nk = 4;
  for (const s of [1, -1]) g.add(kutu(0.4, h, 0.5, M.govde, x + s * 1.5, z0 + h / 2, z), sil(0.07, h - 1.2, M.celik, x + s * 0.6, z0 + h / 2, z, 'y'));
  g.add(kutu(3.4, 0.5, 0.7, M.govde, x, ust, z), kutu(4.0, 0.4, 2.8, M.govde, x, z0 + 0.2, z + 0.5), kutu(2.4, 0.5, 1.4, M.govde, x, ust + 0.5, z));
  g.add(sil(0.55, 0.3, M.koyu, x, ust - 0.55, z + 0.55));
  const sk = new T.Group();
  for (let i = 0; i < n; i++) (i < nk ? sk : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, x, z0 + 0.9 + (n - 1 - i) * 0.4, z));
  const kb = tel();
  g.add(sk, kb);
  const p = V(x, hp, z + fz * 0.9);
  g.add(kutu(1.2, 0.8, 0.5, M.koyu, x, hp, z + fz * 0.9), sil(0.45, 0.3, M.celik, x, hp, z + fz * 0.9, 'x'));
  return { sk, kb, x, z, p, py: ust - 0.55, top: z0 + 0.9 + (n - 1) * 0.4 + 0.2, L0: null };
}
/* the cable from a handle at a to the tower's pulley; the stack rises with what the cable gains */
function halat2(k, c, a) {
  bagla(c, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.abs(L - k.L0);
  k.sk.position.y = lift;
  bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}
/* a handle: a short vertical grip with a ring */
const tutak = () => {
  const g = new T.Group();
  g.add(sil(0.2, 1.3, M.celik, 0, 0, 0, 'y'), sil(0.32, 0.18, M.koyu, 0, 0.7, 0, 'y'));
  return g;
};
/* split stance, left foot forward */
function stag(m, on, alcal, hz, zf, zb, gx = 1.4) {
  govde(m, on, alcal, hz);
  m.bacak('.L', V(gx, ayakY(m), zf), V(0.15, 1, 0.5), 8 * D);
  m.bacak('.R', V(-gx, ayakY(m), zb), V(-0.15, 1, 0.5), -8 * D);
}
/* a pair of towers (or one) and a handle with a cable for each hand */
function kablolar(hp, xs, z, fz) {
  return function kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const ks = xs.map((x) => kule(g, z0, x, z, z0 + hp, fz));
    const hd = ks.map(() => ({ c: tel(), h: tutak() }));
    for (const x of hd) g.add(x.c, x.h);
    return { g, ks, hd, z0 };
  };
}
const elTut = (m, e, i, q, s, G, f, hint) => {
  m.tut(q, G, V(0, -1, 0), f, hint);
  e.hd[i].h.position.copy(G);
  halat2(e.ks[Math.min(i, e.ks.length - 1)], e.hd[i].c, G.clone().add(V(0, 0.7, 0)));
};

/* ---- low-to-high crossover: the pulleys low at the sides, the hands scoop up and in to the face */
A.cross_alt = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [0.45, 7.4, 9.0, 0.4, 11.5],
  kapak: [1, 0.45],
  kur: kablolar(1.4, [9.2, -9.2], 0, 1),
  poz(m, d, t, e) {
    stag(m, 14, 0.5, -0.5, 1.8, -1.4);
    m.don('spine02', -2);
    kurek(m, -2, 2);
    const R = boy(m) * 0.93 + 0.4;
    const a = V(0, 0, 0);
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const dir = V(kar(0.78, 0.1, yum(d)) * s, kar(-0.62, 0.32, d), kar(0.12, 0.93, d)).normalize();
      const G = S.clone().addScaledVector(dir, R);
      elTut(m, e, i, q, s, G, dir, V(0.3 * s, -1, 0.2));
      a.add(G);
    });
    m.yumruk(1);
    bakis(m, -14 + 10 * d);
    kuyruk(m, t, 8);
    sac(m, -16, t);
  },
};
/* ---- high-to-low crossover */
A.cross_ust = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [0.45, 8.0, 9.4, 0.4, 11.5],
  kapak: [1, 0.45],
  kur: kablolar(13.6, [9.2, -9.2], 0, 1),
  poz(m, d, t, e) {
    stag(m, 22, 0.55, -0.5, 1.8, -1.4);
    m.don('spine02', -3);
    kurek(m, -2, 2);
    const R = boy(m) * 0.93 + 0.4;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const dir = V(kar(0.95, 0.12, yum(d)) * s, kar(0.3, -0.85, d), kar(0.1, 0.62, d)).normalize();
      const G = S.clone().addScaledVector(dir, R);
      elTut(m, e, i, q, s, G, dir, V(0.3 * s, -1, 0.2));
    });
    m.yumruk(1);
    bakis(m, -20);
    kuyruk(m, t, 12);
    sac(m, -16, t);
  },
};
/* ---- single-arm cable fly: the tower at the figure's left, the right hand sweeps across the chest, the left rests on the hip */
A.cable_fly_tek = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [0.45, 8.0, 9.4, 0.4, 11.5],
  kapak: [1, 0.45],
  kur: kablolar(11.4, [9.2], 0, 1),
  poz(m, d, t, e) {
    stag(m, 12, 0.5, -0.5, 1.8, -1.4);
    m.don('spine02', -2);
    kurek(m, -2, 2);
    const R = boy(m) * 0.93 + 0.4;
    const S = omuz(m, '.L');
    /* swinging from out to the side to across the chest */
    const th = kar(-4, 100, yum(d)) * D;
    const dir = V(Math.cos(th), 0.0, Math.sin(th));
    const G = S.clone().addScaledVector(dir, R);
    G.y -= 0.3;
    elTut(m, e, 0, '.L', 1, G, dir, V(0.3, -1, 0.2));
    /* the free hand on the hip */
    const P = m.tasi('root', -2.6, 1.8, 0.4);
    m.tut('.R', P, V(0, 0, 1), V(0, -1, 0.2), V(-1, 0, -1));
    m.yumruk(1, '.L');
    m.yumruk(0.3, '.R');
    bakis(m, -12);
    kuyruk(m, t, 8);
    sac(m, -16, t);
  },
};
/* ---- standing cable press: the towers behind at chest height, the handles pushed forward from the chest */
A.cable_press = {
  tempo: [1.2, 0.3, 1.7, 0.35],
  kamera: [0.9, 8.0, 9.8, -3.0, 12.4],
  kapak: [1, 1.0],
  kur: kablolar(11.0, [9.2, -9.2], -9, -1),
  poz(m, d, t, e) {
    stag(m, 12, 0.45, -0.4, 1.8, -1.4);
    m.don('spine02', -2);
    kurek(m, kar(-2, 6, d), kar(-2, 6, d));
    const L = boy(m) * 0.985;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const G = V(S.x - 0.4 * s * d + 0.5 * s * (1 - d), S.y - kar(0.5, 0.1, d), S.z + kar(1.0, L, yum(d)) + 0.5);
      G.x = (kar(2.1, 0.5, d) * (m.kiz ? 0.92 : 1)) * s;
      elTut(m, e, i, q, s, G, V(0, 0, 1), V(0.9 * s, 0.2, -0.6));
    });
    m.yumruk(1);
    bakis(m, -8);
    kuyruk(m, t, 8);
    sac(m, -10, t);
  },
};
/* ---- fly on an incline bench between two low pulleys */
A.cable_incline_fly = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [1.0, 6.4, 7.8, -2.2, 9.6],
  kapak: [1, 1.0],
  kur(m) {
    const o = kablolar(1.3, [10.8, -10.8], -2.6, 1)(m);
    egimBank(o.g, m);
    return o;
  },
  poz(m, d, t, e) {
    const { n } = yatBody(m);
    const L = boy(m);
    const al = kar(8, 82, yum(d)) * D;
    const R = L * 0.93 + 0.3;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const dir = flyYon(al, s, n);
      const G = S.clone().addScaledVector(dir, R);
      G.x = Math.max(G.x * s, 0.45) * s;
      m.tut(q, G, V(0, -1, 0), V(0, 0, 1), V(s, -0.6, 0.1));
      e.hd[i].h.position.copy(G);
      e.hd[i].h.rotation.z = Math.PI / 2;
      halat2(e.ks[i], e.hd[i].c, G);
    });
    m.yumruk(1);
    bakis(m, 0);
  },
};
/* ---- straight-arm cable pulldown (pullover): a high pulley in front, a short bar swept from over the head to the thighs */
A.cable_pullover = {
  tempo: [1.3, 0.4, 1.8, 0.4],
  kamera: [1.2, 9.0, 10.2, 3.0, 10.6],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = kule(g, z0, 0, 9.6, z0 + 16.8, -1, 17.4);
    const bar = new T.Group();
    bar.add(sil(0.13, 4.6, M.celik, 0, 0, 0), sil(0.19, 1.3, M.lastik, 1.2, 0, 0), sil(0.19, 1.3, M.lastik, -1.2, 0, 0));
    const cab = tel();
    g.add(bar, cab);
    return { g, k, bar, cab, z0 };
  },
  poz(m, d, t, e) {
    govde(m, 22, 0.3, -0.4);
    m.don('spine02', -3);
    for (const [q, s] of IKI) m.bacak(q, V(1.7 * s, ayakY(m), 0), V(0.15 * s, 1, 0.9), 9 * s * D);
    kurek(m, kar(8, -4, d), kar(2, -6, d));
    const R = boy(m) * 0.985 + 0.3;
    const th = kar(142, 22, yum(d)) * D;
    let G0 = V(0, 0, 0);
    for (const [q, s] of IKI) {
      const S = omuz(m, q);
      const dir = V(0.04 * s, -Math.cos(th), Math.sin(th));
      const G = S.clone().addScaledVector(dir, R);
      G.x = 1.3 * s * (m.kiz ? 0.9 : 1);
      m.tut(q, G, V(s, 0, 0), V(0, 0.2, 1), V(0.4 * s, -0.4, -1));
      G0 = G;
    }
    m.yumruk(1);
    bakis(m, kar(-10, -22, d));
    e.bar.position.set(0, G0.y + 0.1, G0.z);
    halat2(e.k, e.cab, V(0, G0.y + 0.1, G0.z + 0.2));
    kuyruk(m, t, 10);
    sac(m, 10, t);
  },
};

/* ---------------------------------------------------------------- the lat pulldown family (the lat pulldown of hareket.js with other grips) */
const PD = () => HAREKET.pulldown;
const CR = () => HAREKET.cable_row;
/* a close V handle at the origin: two grips along z, set a little apart */
function vTutak() {
  const g = new T.Group();
  g.add(cubuk(V(0, 0.55, 0), V(0.55, -0.1, 0), 0.16, M.celik), cubuk(V(0, 0.55, 0), V(-0.55, -0.1, 0), 0.16, M.celik));
  for (const s of [1, -1]) g.add(sil(0.17, 2.6, M.lastik, 0.55 * s, -0.25, 0, 'z'), kutu(0.2, 0.7, 0.2, M.celik, 0.55 * s, 0.1, 0));
  g.add(kutu(0.34, 0.5, 0.2, M.celik, 0, 0.6, 0));
  return g;
}
const pdKur = (degis) => (m) => {
  const e = PD().kur(m);
  degis(m, e);
  return e;
};
const pdBase = { tempo: [1.1, 0.3, 1.9, 0.35], kamera: [2.2, 9.6, 8.6] };
/* close neutral grip */
A.pulldown_v = {
  ...pdBase,
  kapak: [1, 1.0],
  kur: pdKur((m, e) => {
    e.bar.clear();
    e.bar.add(vTutak());
  }),
  poz(m, d, t, e) {
    PD().poz(m, d, t, e);
    const b = e.bar.position;
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V(0.55 * s, -0.25, 0)), V(0, 0, 1), V(0, 1, 0.1), V(0.45 * s, -1, kar(-0.1, -0.9, d)));
    m.yumruk(1);
  },
};
/* underhand grip at shoulder width */
A.pulldown_ters = {
  ...pdBase,
  kapak: [1, 1.0],
  kur: pdKur((m, e) => {
    for (const c of e.bar.children.slice(1, 3)) c.visible = false;
  }),
  poz(m, d, t, e) {
    PD().poz(m, d, t, e);
    const b = e.bar.position;
    const gx = m.kiz ? 2.3 : 2.8;
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V(gx * s, -0.25, 0)), V(-s, 0, 0), V(0, 1, -0.15), V(0.2 * s, -1, kar(-0.1, -0.9, d)));
    m.yumruk(1);
  },
};
/* one arm on a short handle, the other resting on the thigh */
A.pulldown_tek = {
  ...pdBase,
  kapak: [1, 1.0],
  kur: pdKur((m, e) => {
    e.bar.clear();
    e.bar.add(sil(0.17, 2.0, M.lastik, 0, -0.3, 0, 'z'), kutu(0.2, 0.7, 0.2, M.celik, 0, 0.1, 0), kutu(0.34, 0.5, 0.2, M.celik, 0, 0.5, 0));
  }),
  poz(m, d, t, e) {
    PD().poz(m, d, t, e);
    const S = omuz(m, '.L');
    const b = e.bar.position;
    b.x = S.x * 0.9;
    m.tut('.L', b.clone().add(V(0, -0.3, 0)), V(0, 0, 1), V(0, 1, 0.1), V(0.4, -1, kar(-0.1, -0.9, d)));
    const k = m.dp('lowerleg01.R');
    m.tut('.R', k.clone().add(V(-0.3, 0.95, 0.5)), V(-1, 0, 0.1), V(0.1, 0, 1), V(-0.5, -0.5, -1));
    m.yumruk(1, '.L');
    m.yumruk(0.2, '.R');
    bagla(e.kablo, b.clone().add(V(0, 0.5, 0)), V(0, e.ust, 1.55));
  },
};
/* the machine: two handles on levers that swing down from the top */
A.pulldown_m = {
  ...pdBase,
  kapak: [1, 1.0],
  kur: pdKur((m, e) => {
    e.bar.visible = false;
    e.kablo.visible = false;
    e.rod = [1, 2].map(() => boru(0.2, M.govde));
    e.gr = [1, 2].map(() => sil(0.17, 2.0, M.lastik, 0, 0, 0, 'z'));
    e.g.add(...e.rod, ...e.gr);
    e.cab = tel();
    e.g.add(e.cab);
  }),
  poz(m, d, t, e) {
    PD().poz(m, d, t, e);
    const b = e.bar.position;
    const kz = e.kule;
    IKI.forEach(([q, s], i) => {
      const H = V((kar(3.6, 2.3, yum(d)) * (m.kiz ? 0.85 : 1)) * s, b.y - 0.3, b.z);
      m.tut(q, H, V(0, 0, 1), V(0.1 * s, 1, 0.1), V(0.5 * s, -1, kar(-0.1, -0.9, d)));
      e.gr[i].position.copy(H);
      bagla(e.rod[i], V(3.4 * s, e.ust - 1.0, kz - 2.6), H.clone().add(V(0, 0.2, 0)));
    });
    m.yumruk(1);
    bagla(e.cab, V(0, e.ust, 1.55), b.clone().add(V(0, 0.5, b.z > 0 ? 0 : 0)));
    e.cab.visible = false;
  },
};

/* ---------------------------------------------------------------- seated cable rows (the cable row of hareket.js) */
const crBase = { tempo: [1.1, 0.3, 1.8, 0.35], kamera: [1.25, 6.4, 6.8, 2.6, 10.4] };
A.row_genis = {
  ...crBase,
  kapak: [1, 1.0],
  kur(m) {
    const e = CR().kur(m);
    e.kol.clear();
    e.kol.add(sil(0.15, 7.4, M.celik, 0, 0, 0), sil(0.2, 1.5, M.lastik, 2.6, 0, 0), sil(0.2, 1.5, M.lastik, -2.6, 0, 0), kutu(0.34, 0.5, 0.2, M.celik, 0, 0.3, 0));
    return e;
  },
  poz(m, d, t, e) {
    CR().poz(m, d, t, e);
    const p = e.kol.position;
    const gx = m.kiz ? 2.9 : 3.4;
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 0.02, 1), V(1.0 * s, kar(0.1, 0.4, d), -0.5));
    m.yumruk(1);
  },
};
A.row_tek = {
  ...crBase,
  kapak: [1, 1.0],
  kur(m) {
    const e = CR().kur(m);
    e.kol.clear();
    /* a D-handle held upright: the grip vertical, its frame reaching forward to the cable */
    e.kol.add(sil(0.17, 1.2, M.lastik, 0, 0, 0, 'y'), kutu(0.16, 0.16, 0.8, M.celik, 0, 0.68, 0.38), kutu(0.16, 0.16, 0.8, M.celik, 0, -0.68, 0.38), kutu(0.16, 1.5, 0.16, M.celik, 0, 0, 0.78));
    return e;
  },
  poz(m, d, t, e) {
    CR().poz(m, d, t, e);
    const p = e.kol.position;
    p.x = 0.9;
    m.tut('.L', p.clone(), V(0, -1, 0), V(-0.15, 0, 1), V(0.6, -0.2, -1)); // neutral grip, thumb up
    const k = m.dp('lowerleg01.R');
    m.tut('.R', k.clone().add(V(-0.15, 0.5, 0.05)), V(-1, 0, 0.1), V(0.1, -0.25, 1), V(-0.5, -0.5, -1)); // the free hand rests on the knee
    m.yumruk(1, '.L');
    m.yumruk(0.45, '.R');
    const a = p.clone().add(V(0, 0, 0.86));
    bagla(e.kablo, a, V(0, e.ky, e.kz));
  },
};

/* ---------------------------------------------------------------- T-bar row */
/* the trunk bent over with soft knees, feet planted wide enough for the plates between them */
function egil(m, on, alcal, z, gen) {
  govde(m, on, alcal, z);
  m.don('spine03', -3);
  m.don('spine01', -3);
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), 0), V(0.2 * s, 0, 1), 8 * s * D);
}
A.tbar = {
  tempo: [1.0, 0.3, 1.7, 0.4],
  kamera: [1.0, 6.4, 8.6, 2.2, 11.0],
  kapak: [1, 1.15],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const A0 = V(0, z0 + 0.8, 11.5);
    g.add(kutu(1.4, 1.0, 1.4, M.govde, 0, z0 + 0.5, 11.9), kutu(3.2, 0.3, 3.0, M.govde, 0, z0 + 0.15, 11.9));
    const shaft = boru(0.13);
    const pl = [0, 1, 2].map(() => boru(1.05, M.lastik));
    const cap = boru(0.3, M.koyu);
    const hd = vTutak();
    g.add(shaft, ...pl, cap, hd);
    return { g, A0, shaft, pl, cap, hd, z0 };
  },
  poz(m, d, t, e) {
    const on = 62;
    egil(m, on, 1.1, -1.6, m.kiz ? 2.1 : 2.4);
    kurek(m, kar(0, -3, d), kar(6, -12, d));
    const S = omuz(m, '.L');
    const L = boy(m) * 0.985 + 0.9;
    const y0 = S.y - Math.sqrt(Math.max(1, L * L - (0.6 - S.x) ** 2));
    const z0 = bacakOnu(m, y0, S, 0.95);
    const y1 = S.y - Math.sqrt(Math.max(1, L * L - (0.6 - S.x) ** 2 - (z0 - S.z) ** 2));
    const hedef = m.tasi('spine04', 0, 3.6, m.kiz ? 2.1 : 2.2);
    const dd = yum(d);
    const p = V(0, kar(y1, hedef.y, dd), kar(z0, hedef.z + 0.2, dd));
    for (const [q, s] of IKI) m.tut(q, p.clone().add(V(0.55 * s, -0.25, 0)), V(0, 0, -1), V(0, -1, 0), V(0.5 * s, 0.1, -1));
    m.yumruk(1);
    bakis(m, -on * 0.5);
    e.hd.position.copy(p);
    /* the bar from its pivot on the floor in front, under the handle, on to the plates */
    const q = p.clone().add(V(0, -1.3, 0));
    const u = q.clone().sub(e.A0).normalize();
    const E = q.clone().addScaledVector(u, 3.0);
    bagla(e.shaft, e.A0, E);
    e.pl.forEach((c, i) => bagla(c, E.clone().addScaledVector(u, -0.2 - 0.5 * i), E.clone().addScaledVector(u, -0.5 - 0.5 * i)));
    bagla(e.cap, E.clone().addScaledVector(u, -0.1), E.clone().addScaledVector(u, 0.1));
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

/* ---------------------------------------------------------------- sumo deadlift */
function erim(m) {
  if (!m.a4erim) {
    m.sifirla();
    const S = omuz(m, '.L');
    m.tut('.L', S.clone().add(V(0, -50, 0)), V(1, 0, 0), V(0, -1, 0), V(0.6, 0.1, -1));
    m.a4erim = m.dp('wrist.L', m.el('.L').g.clone()).distanceTo(S);
    m.sifirla();
  }
  return m.a4erim;
}
A.sumo_dl = {
  tempo: [1.7, 0.3, 1.5, 0.5],
  kamera: [1.0, 8.2, 9.0, 0.2, 10.4],
  kapak: [0.6, 1.0],
  kur(m) {
    erim(m);
    const g = new T.Group();
    const bar = barra(1.7);
    g.add(bar);
    return { g, bar };
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const gx = m.kiz ? 1.0 : 1.2;
    const fx = m.kiz ? 3.0 : 3.5;
    const on0 = 50;
    const L = erim(m) * 0.998;
    const yz = 2.25;
    const ayak = () => {
      for (const [q, s] of IKI) m.bacak(q, V(fx * s, ayakY(m), 0), V(0.9 * s, 0, 1), 28 * s * D);
    };
    const hz = (dd) => kar(-1.0, -0.1, yum(dd));
    const kur = (alcal, dd, on_) => {
      m.sifirla();
      govde(m, on_, alcal, hz(dd));
      m.don('spine03', kar(-2, -3, dd));
      m.don('spine01', kar(-3, -4, dd));
      ayak();
      kurek(m, kar(-4, -2, dd), -6);
      const S = omuz(m, '.L');
      const zz = 0.5;
      return [S, S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (zz - S.z) ** 2)), zz];
    };
    let al0 = 3;
    for (let i = 0; i < 5; i++) al0 += kur(al0, 0, on0)[1] - (z0 + yz + 0.03);
    const on = kar(on0, 2, Math.pow(yum(d), 1.25));
    const [, y, z] = kur(kar(al0, 0.12, yum(Math.min(1, d * 1.1))), d, on);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, Math.max(y, z0 + yz), z), V(s, 0, 0), V(0, -1, 0), V(0.4 * s, 0.1, -1));
    m.yumruk(1);
    bakis(m, -on * 0.4);
    const gm = m.dp('wrist.L', m.el('.L').g.clone()).add(m.dp('wrist.R', m.el('.R').g.clone())).multiplyScalar(0.5);
    e.bar.position.set(0, Math.max(gm.y, z0 + yz), gm.z);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

/* ---------------------------------------------------------------- assisted pull-up machine */
A.assist_pull = {
  tempo: [1.5, 0.35, 1.6, 0.5],
  kamera: [0.6, 10.8, 11.6],
  kapak: [1, 0.6],
  kur(m) {
    const z0 = ZEM(m);
    const bar_y = z0 + 21;
    const g = rig(m, bar_y, m.kiz ? 3.0 : 3.4);
    const pad = dolgu(4.6, 0.8, 3.2);
    const col = kutu(0.9, 1, 0.9, M.govde, 0, 0, 0);
    g.add(pad, col, kutu(4.4, 0.35, 5, M.govde, 0, z0 + 0.18, -1.0));
    kule(g, z0, 0, -9.4, z0 + 3, 1, 14);
    return { g, bar_y, pad, col, z0 };
  },
  poz(m, d, t, e) {
    const gx = m.kiz ? 3.0 : 3.4;
    const L = boy(m) * 0.99 + 0.95;
    govde(m, -kar(0, 8, d), 0, 0);
    m.don('spine02', kar(0, 2, d));
    kurek(m, kar(6, -2, d), kar(0, -4, d));
    const S = omuz(m, '.L');
    const yS = kar(e.bar_y - L, e.bar_y - 1.25, d);
    m.k.root.position.add(V(0, yS - S.y, kar(0.0, -0.8, d) - S.z));
    /* kneeling: the thighs hang, the shins lie back on the pad */
    const [l1] = bacakL(m);
    bacakAsil(m, kar(2, 4, d), -90, 0);
    m.dunyaKoy('foot.L', new T.Quaternion().setFromAxisAngle(X, -70 * D));
    m.dunyaKoy('foot.R', new T.Quaternion().setFromAxisAngle(X, -70 * D));
    const K = m.dp('lowerleg01.L');
    e.pad.position.set(0, K.y - 0.85, K.z - 0.9);
    bagla(e.col, V(0, e.z0 + 0.3, K.z - 0.9), V(0, K.y - 1.25, K.z - 0.9));
    e.col.scale.x = 1;
    for (const [q, s] of IKI) m.tut(q, V(gx * s, e.bar_y, 0.0), V(s, 0, 0), V(0, 1, -0.2), V(0.3 * s, -1, kar(0, 0.3, d)));
    m.yumruk(1);
    bakis(m, kar(0, 14, d));
    kuyruk(m, t, 20);
    sac(m, kar(0, -6, d), t);
    void l1;
  },
};

/* ---------------------------------------------------------------- reverse pec deck */
A.ters_pec = {
  tempo: [1.5, 0.4, 1.8, 0.4],
  kamera: [0.8, 7.2, 10.2, 1.2, 10.4],
  kapak: [1, 0.8],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const hy = z0 + 5.9;
    g.add(kutu(0.8, 0.4, 14, M.govde, 0, z0 + 0.2, 3.0), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6), kutu(6.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 9.4));
    const koltuk = dolgu(5.0, 0.7, 4.2);
    const pad = dolgu(5.4, 7.0, 0.9);
    g.add(koltuk, pad, kutu(0.5, 1, 0.5, M.govde, 0, 0, 0));
    const st = g.children[g.children.length - 1];
    const col = boru(0.5, M.govde);
    const lv = IKI.map(() => ({ rod: boru(0.26, M.govde), grip: boru(0.17, M.celik), cap: sil(0.5, 0.8, M.koyu, 0, 0, 0, 'y') }));
    for (const l of lv) g.add(...Object.values(l));
    g.add(col);
    return { g, hy, z0, koltuk, pad, st, col, lv };
  },
  poz(m, d, t, e) {
    const hy = e.hy;
    govde(m, 6, m.h('upperleg01.L').y - hy, 0);
    m.don('spine03', -2);
    for (const [q, s] of IKI) m.bacak(q, V(1.75 * s, ayakY(m), m.h('upperleg01.L').z + 3.6), V(0.2 * s, 1, 0.3), 9 * s * D);
    kurek(m, kar(0, 3, d), kar(-2, -10, d));
    e.koltuk.position.set(0, hy - 1.2, m.h('upperleg01.L').z + 0.4);
    const S0 = omuz(m, '.L');
    const yh = S0.y - 0.2;
    const zp = S0.z + 2.0;
    e.pad.position.set(0, S0.y - 1.4, zp + 0.5);
    bagla(e.st, V(0, e.z0 + 0.1, zp + 1.4), V(0, S0.y - 4.2, zp + 1.4));
    const th = kar(96, -10, d) * D;
    /* the arms nearly straight (elbows soft, ~20 degrees), swung round the shoulder as one piece at shoulder height */
    const l1 = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
    const l2 = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
    const R = Math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos(20 * D)) + 0.75;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const dir = V(s * Math.cos(th), 0, Math.sin(th));
      const G = S.clone().addScaledVector(dir, R);
      G.y = yh;
      /* the elbow points out to the side when the arms are in front, back when they are open */
      m.tut(q, G, V(0, -1, 0), dir, V(s * Math.sin(th), -0.1, -Math.cos(th)));
      const l = e.lv[i];
      const P = V(0.9 * s, yh, zp + 2.0);
      l.cap.position.copy(P);
      bagla(l.rod, P, V(G.x, yh + 0.0, G.z));
      bagla(l.grip, V(G.x, yh - 0.8, G.z), V(G.x, yh + 0.1, G.z));
    });
    bagla(e.col, V(0, e.z0 + 0.1, zp + 2.0), V(0, yh - 0.4, zp + 2.0));
    m.yumruk(1);
    bakis(m, -4);
    kuyruk(m, t, 6);
    sac(m, 8, t);
  },
};

/* ---------------------------------------------------------------- chest press machines (the seated chest press of hareket-a3.js) */
const CP = A3.chest_press;
A.decline_m = {
  tempo: [1.5, 0.35, 1.8, 0.4],
  kamera: CP.kamera,
  kapak: CP.kapak,
  kur: (m) => CP.kur(m),
  poz(m, d, t, e) {
    CP.poz(m, d, t, e);
  },
};
/* the right arm of the figure (its bones and its lever) kept apart from the left: the arms take turns */
const SAG = /(clavicle|upperarm|lowerarm|wrist|finger).*\.R$/;
A.iso_press = {
  tempo: [1.5, 0.35, 1.8, 0.4],
  kamera: CP.kamera,
  kapak: CP.kapak,
  kur: (m) => CP.kur(m),
  poz(m, d, t, e) {
    const kemik = m.mesh.skeleton.bones.filter((b) => SAG.test(b.name));
    const lv = Object.values(e.lv[1]);
    CP.poz(m, 1 - d, t, e);
    const q = kemik.map((b) => b.quaternion.clone());
    const tr = lv.map((o) => [o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
    m.sifirla();
    CP.poz(m, d, t, e);
    kemik.forEach((b, i) => b.quaternion.copy(q[i]));
    lv.forEach((o, i) => {
      o.position.copy(tr[i][0]);
      o.quaternion.copy(tr[i][1]);
      o.scale.copy(tr[i][2]);
    });
  },
};
