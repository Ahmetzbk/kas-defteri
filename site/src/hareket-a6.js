/* moves, file set 6: curls, triceps, squats and hinges, and the cable and machine versions of them (see hareket.js and hareket-a1.js for the kit and the conventions) */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, halter, dambil, ayakY, ayakta, govde, bakis, kuyruk, sac, kurek, omuz, boy, bacakOnu } from './gerec.js';
import A1 from './hareket-a1.js';
import A3 from './hareket-a3.js';

const AX = V(1, 0, 0);
const ZEM = (m) => m.j.zemin;
const kol = (m) => [m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L')), m.h('wrist.L').distanceTo(m.h('lowerarm01.L'))];
const uz = (m) => [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
/* the grip point of a forearm hinged at a fixed elbow: the elbow hangs from the shoulder along dir, the forearm points along yon */
function elGrip(m, S, dir, yon, ek = 0.85) {
  const [l1, l2] = kol(m);
  const E = S.clone().addScaledVector(dir.clone().normalize(), l1);
  return { E, p: E.clone().addScaledVector(yon.clone().normalize(), l2 + ek) };
}
const kurDb = (b = 0.85) => {
  const g = new T.Group();
  const ds = [dambil(b), dambil(b)];
  g.add(...ds);
  return { g, ds };
};
const dbKoy = (m, e, i, q, u) => {
  e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
  e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u.clone().normalize());
};
/* a short barbell with small plates */
function kisaBar(m) {
  const g = new T.Group();
  const bar = new T.Group();
  const px = (m.kiz ? 1.6 : 2.0) + 1.25;
  bar.add(sil(0.13, 2 * px + 1.8, M.celik, 0, 0, 0));
  for (const s of [1, -1]) bar.add(sil(0.2, 1.6, M.celik, s * (px + 0.4), 0, 0), plaka(1.45, 0.36, M.kirmizi, s * px), plaka(1.15, 0.3, M.lastik, s * (px + 0.33)), sil(0.3, 0.2, M.koyu, s * (px + 0.55), 0, 0));
  g.add(bar);
  return { g, bar };
}
/* the hip joint's middle placed at (y, z), the trunk leaned by `on` degrees (negative back) */
const kalca = (m, on, y, z) => govde(m, on, m.h('upperleg01.L').y - y, z - m.h('upperleg01.L').z);
/* the trunk bent over with soft knees, feet planted */
function egil(m, on, alcal, z, gen = 1.7) {
  govde(m, on, alcal, z);
  m.don('spine03', -3);
  m.don('spine01', -3);
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), 0), V(0.2 * s, 0, 1), 8 * s * D);
}
const dolgu = (w, h, d, x = 0, y = 0, z = 0, mat = M.minder) => parca(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.4), mat, x, y, z);
/* a unit tube along y: bagla() stretches it between two points */
const boru = (r, mat = M.celik) => sil(r, 1, mat, 0, 0, 0, 'y');
const tel = () => boru(0.05, M.kablo);
function bagla(c, a, b) {
  const u = b.clone().sub(a);
  const l = Math.max(u.length(), 0.001);
  c.scale.y = l;
  c.position.copy(a).addScaledVector(u, 0.5);
  c.quaternion.setFromUnitVectors(V(0, 1, 0), u.multiplyScalar(1 / l));
}
/* lay a pad (width x, length y, thickness z) on a line a to b of the body, on the side of n */
function yasla(o, a, b, n, th) {
  const y = b.clone().sub(a).normalize();
  const z = n.clone().addScaledVector(y, -n.dot(y)).normalize();
  const x = y.clone().cross(z);
  o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  o.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(z, th / 2);
}

/* tail out of the way of a pad behind */
function geri(m, t) {
  m.don('kuyruk0', 0, 75, 0);
  for (let i = 1; i < 5; i++) m.don('kuyruk' + i, 0, 8, 6 * Math.sin(t * 1.1 - i * 0.6));
}
/* the back's two touching points: buttocks and shoulder blades */
const sirtNok = (m) => [m.tasi('root', 0, 1.3, -1.85), m.tasi('spine01', 0, 5.4, -1.0)];
/* a weight stack tower: uprights, guide rods, plates, a pulley at the top; the top nk plates rise */
function kule(g, z0, x, z, { nk = 4, n = 13, h = 12.5 } = {}) {
  const ust = z0 + h;
  for (const s of [1, -1]) g.add(kutu(0.4, h, 0.5, M.govde, x + s * 1.5, z0 + h / 2, z), sil(0.07, h - 1.2, M.celik, x + s * 0.6, z0 + h / 2, z, 'y'));
  g.add(kutu(3.4, 0.5, 0.7, M.govde, x, ust, z), kutu(4.0, 0.4, 2.8, M.govde, x, z0 + 0.2, z + 0.5), kutu(2.4, 0.5, 1.4, M.govde, x, ust + 0.5, z));
  g.add(sil(0.55, 0.3, M.koyu, x, ust - 0.55, z + 0.55));
  const sk = new T.Group();
  for (let i = 0; i < n; i++) (i < nk ? sk : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, x, z0 + 0.9 + (n - 1 - i) * 0.4, z));
  const kb = tel();
  g.add(sk, kb);
  return { sk, kb, x, z, p: V(x, ust - 0.55, z + 0.55), py: ust - 0.55, top: z0 + 0.9 + (n - 1) * 0.4 + 0.2, L0: null };
}
/* a tower whose cable leaves at height hp from its face turned toward fz (+1 faces +z), at px if given */
function ct(g, z0, x, z, hp, fz, h = 15.5, px = x) {
  const k = kule(g, z0, x, z, { h });
  k.p = V(px, hp, z + fz * 0.9);
  g.add(kutu(1.2, 0.8, 0.5, M.koyu, px, hp, z + fz * 0.9), sil(0.45, 0.3, M.celik, px, hp, z + fz * 0.9, 'x'));
  return k;
}
/* the cable from a to the tower's pulley; the stack rises with what the cable gains or loses */
function halat2(k, c, a) {
  bagla(c, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.abs(L - k.L0);
  k.sk.position.y = lift;
  bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}
const rope = () => ({ c: [0, 1].map(() => boru(0.1, M.lastik)), j: sil(0.22, 0.5, M.koyu, 0, 0, 0, 'y'), kn: [0, 1].map(() => sil(0.3, 0.3, M.koyu, 0, 0, 0, 'y')) });
function ropePoz(r, J, Gs) {
  r.j.position.copy(J);
  Gs.forEach((G, i) => {
    bagla(r.c[i], J, G);
    r.kn[i].position.copy(G);
  });
}

/* ---------------------------------------------------------------- barbell and dumbbell moves */
const ters_curl = {
  tempo: [1.1, 0.25, 1.9, 0.35],
  kamera: [0.6, 9.2, 8.6],
  kapak: [0.9, 0.7],
  kur: kisaBar,
  poz(m, d, t, e) {
    const a = kar(10, 125, d) * D;
    govde(m, 2, 0.12, 0.1);
    m.don('spine02', -1 + 0.5 * Math.sin(t * 1.9));
    ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
    kurek(m, -4, -4);
    const gx = m.kiz ? 1.6 : 2.0;
    let b = null;
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const yon = V(0, -Math.cos(a), Math.sin(a));
      const { p } = elGrip(m, S, V(0.2 * s, -1, kar(0.1, 0.2, d)), yon);
      p.x = gx * s;
      p.z = Math.max(p.z, bacakOnu(m, p.y, S, 0.9));
      /* the back of the hand leads: palms down */
      m.tut(q, p, V(s, 0, 0), yon, V(0.25 * s, -0.4, -1));
      b = p;
    });
    m.yumruk(1);
    bakis(m, 0);
    e.bar.position.copy(b).setX(0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

const spider_curl = {
  tempo: [1.1, 0.25, 1.9, 0.35],
  kamera: [0.9, 6.6, 8.0, 1.6, 10],
  kapak: [0.9, 0.9],
  kur(m) {
    const e = kurDb();
    e.pad = dolgu(5.2, 5.4, 0.9);
    e.post = [boru(0.3, M.govde), boru(0.3, M.govde), boru(0.3, M.govde)];
    e.g.add(e.pad, ...e.post);
    return e;
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const on = 52;
    govde(m, on, 0.5, 0.0);
    m.don('spine03', -2);
    m.don('spine01', -2);
    for (const [q, s] of IKI) m.bacak(q, V(1.5 * s, ayakY(m), -2.4), V(0.2 * s, 0, 1), 8 * s * D);
    kurek(m, 4, -6);
    const a = kar(6, 136, d) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const yon = V(0.05 * s * (1 - d), -Math.cos(a), Math.sin(a));
      const { p } = elGrip(m, S, V(0.05 * s, -1, 0.34), yon, 0.85);
      /* neutral grip turning to palms up */
      const don = yum(Math.min(1, d * 1.7));
      const u = V(-kar(0.1, 1, don) * s, 0, kar(-1, 0, don)).normalize();
      m.tut(q, p, u, yon, V(0.25 * s, -0.4, -1));
      dbKoy(m, e, i, q, u);
    });
    m.yumruk(1);
    bakis(m, -on * 0.6);
    /* the pad under the chest, on posts */
    const c0 = m.tasi('spine01', 0, 1.6, 1.9);
    const c1 = m.tasi('spine01', 0, 5.6, 1.9);
    const f = V(0, -Math.sin(on * D), Math.cos(on * D));
    yasla(e.pad, c0, c1, f, 0.9);
    const u1 = e.pad.position.clone().addScaledVector(f, -0.45);
    const ax = c1.clone().sub(c0).normalize();
    bagla(e.post[0], u1.clone().addScaledVector(ax, 2.0), V(0, z0 + 0.1, u1.z + 2.4));
    bagla(e.post[1], u1.clone().addScaledVector(ax, -2.0), V(0, z0 + 0.1, u1.z - 0.8));
    bagla(e.post[2], V(0, z0 + 0.2, u1.z - 0.8), V(0, z0 + 0.2, u1.z + 2.4));
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

const kickback = {
  tempo: [1.1, 0.35, 1.8, 0.35],
  kamera: [1.1, 7.6, 9.0, 0.4, 9.8],
  kapak: [1, 1.1],
  kur: () => kurDb(),
  poz(m, d, t, e) {
    const on = 62;
    egil(m, on, 1.1, -1.7);
    kurek(m, kar(0, -2, d), kar(5, -12, d));
    const a = kar(14, -72, yum(d)) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const ua = V(0.04 * s, -Math.cos(-(on - 6) * D), Math.sin(-(on - 6) * D));
      const yon = V(0, -Math.cos(a), Math.sin(a));
      const { p } = elGrip(m, S, ua, yon);
      m.tut(q, p, V(0, 0, -1), yon, V(0.3 * s, 1, -0.3));
      dbKoy(m, e, i, q, V(0, 0, -1));
    });
    m.yumruk(1);
    bakis(m, -on * 0.5);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

const farmer = {
  tempo: [1.0, 0.2, 1.0, 0.2],
  kamera: [0.9, 8.6, 9.2, 0.4, 9.6],
  kapak: [0.5, 0.9],
  kur: () => kurDb(1.3),
  poz(m, d, t, e) {
    const sw = Math.cos(Math.PI * d);
    const lift = Math.sin(Math.PI * d);
    govde(m, 1.5, 0.16 + 0.2 * Math.abs(sw), 0.05);
    m.don('spine02', -1);
    for (const [q, s] of IKI) {
      const k = q === '.L' ? 1 : -1;
      m.bacak(q, V((m.kiz ? 1.4 : 1.6) * s, ayakY(m) + 0.9 * lift, 2.0 * sw * k), V(0.1 * s, 0.2, 1), 8 * s * D);
    }
    kurek(m, -8, -3);
    const L = boy(m) * 0.985 + 1.0;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      m.tut(q, S.clone().add(V(0.5 * s, -L, 0.15)), V(0, 0, -1), V(0, -1, 0), V(0.6 * s, 0, -1));
      dbKoy(m, e, i, q, V(0, 0, -1));
    });
    m.yumruk(1);
    bakis(m, 0);
    kuyruk(m, t, 5);
    sac(m, 0, t);
  },
};

/* a kettlebell: the bell under a ring handle, its own axis y (from the bell up to the handle) */
function kurKb() {
  const g = new T.Group();
  const kb = new T.Group();
  kb.add(parca(new T.SphereGeometry(1.2, 28, 20), M.koyu, 0, 0, 0));
  kb.add(parca(new T.TorusGeometry(0.72, 0.15, 10, 28), M.koyu, 0, 1.75, 0));
  g.add(kb);
  return { g, kb };
}
const kb_swing = {
  tempo: [0.9, 0.3, 1.2, 0.3],
  kamera: [1.1, 8.6, 9.8, 0.8, 10.4],
  kapak: [1, 1.1],
  kur: kurKb,
  poz(m, d, t, e) {
    const dd = yum(d);
    const on = kar(66, 4, Math.pow(dd, 0.9));
    govde(m, on, kar(0.55, 0.1, dd), kar(-2.0, 0.1, dd));
    m.don('spine03', kar(-3, 0, dd));
    m.don('spine01', kar(-4, 0, dd));
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 2.1 : 2.4) * s, ayakY(m), 0), V(0.3 * s, 0, 1), 18 * s * D);
    kurek(m, kar(-4, 2, d), -4);
    const S = omuz(m, '.L');
    const L = boy(m) * 0.975 + 0.6;
    const a = kar(-22, 86, dd) * D;
    const yon = V(0, -Math.cos(a), Math.sin(a));
    const H = V(0, S.y, S.z).addScaledVector(yon, L);
    for (const [q, s] of IKI) m.tut(q, H.clone().add(V(0.42 * s, 0, 0)), V(s, 0, 0), yon, V(0.5 * s, -0.3, -1));
    m.yumruk(1);
    bakis(m, -on * 0.4);
    /* the bell hangs beyond the hands along the arms */
    e.kb.position.copy(H).addScaledVector(yon, 2.5);
    e.kb.quaternion.setFromUnitVectors(V(0, 1, 0), yon.clone().negate());
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

const sl_rdl = {
  tempo: [1.9, 0.3, 1.5, 0.5],
  kamera: [1.15, 7.8, 9.6, 0.2, 10.2],
  kapak: [1, 1.15],
  kur: () => kurDb(),
  poz(m, d, t, e) {
    const on = kar(2, m.kiz ? 80 : 76, d);
    govde(m, on, kar(0.1, 0.55, d), kar(0.1, -1.9, yum(d)));
    m.don('spine03', kar(0, -3, d));
    m.don('spine01', kar(0, -4, d));
    kurek(m, kar(-5, -2, d), -5);
    m.bacak('.L', V(1.1, ayakY(m), 0), V(0.1, 0, 1), 6 * D);
    const [l1, l2] = uz(m);
    const H = m.dp('upperleg01.R');
    const g = on * D;
    const dir = V(-0.02, -Math.cos(g), -Math.sin(g));
    const A = H.clone().addScaledVector(dir, (l1 + l2) * 0.992);
    m.bacak('.R', A, V(0, -1, 0.1), 0);
    m.dunyaKoy('foot.R', new T.Quaternion().setFromAxisAngle(AX, g));
    const L = boy(m) * 0.985 + 0.85;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      m.tut(q, S.clone().add(V(0.5 * s, -L, 0.15)), V(0, 0, -1), V(0, -1, 0), V(0.6 * s, 0, -1));
      dbKoy(m, e, i, q, V(0, 0, -1));
    });
    e.ds[0].visible = false;
    m.yumruk(1, '.R');
    m.yumruk(0.5, '.L');
    bakis(m, -on * 0.4);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

const good_morning = {
  tempo: [1.9, 0.25, 1.2, 0.5],
  kamera: [1.15, 8.8, 9.2],
  kapak: [1, 1.15],
  kur() {
    const g = new T.Group();
    const bar = halter();
    g.add(bar);
    return { g, bar };
  },
  poz(m, d, t, e) {
    const on = kar(2, m.kiz ? 66 : 62, d);
    govde(m, on, kar(0.1, 0.5, d), kar(0.1, -1.8, yum(d)));
    m.don('spine03', kar(0, -3, d));
    m.don('spine01', kar(0, -4, d));
    for (const [q, s] of IKI) m.bacak(q, V(1.7 * s, ayakY(m), 0), V(0.12 * s, 0, 1), 8 * s * D);
    kurek(m, 1, -8);
    const b = m.tasi('spine01', 0, m.kiz ? 6.35 : 6.3, m.kiz ? -0.92 : -0.98);
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 2.75 : 3.5) * s, 0, 0)), V(s, 0, 0), V(0.12 * s, 0.9, -0.42), V(0.35 * s, -1, -0.75));
    m.yumruk(1);
    bakis(m, -on * 0.75);
    e.bar.position.copy(b);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

/* ---------------------------------------------------------------- squats, lunges, step-ups */
const bw_squat = {
  tempo: [1.6, 0.25, 1.1, 0.5],
  kamera: [0.75, 8.6, 8.8],
  kapak: [1, 0.75],
  kur: () => ({ g: new T.Group() }),
  poz(m, d, t, e) {
    const on = kar(2, 30, yum(d));
    const H = m.h('upperleg01.L').y - ayakY(m);
    govde(m, on, kar(0.22, H - 3.4, d), 0);
    m.don('spine02', kar(-1, -3, d));
    const c = m.tasi('spine01', 0, 4.6, 0);
    m.k.root.position.z += 0.55 - c.z + kar(0, -0.5, d);
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.15) * s, ayakY(m), -0.1), V(kar(0.25, 0.5, d) * s, 0, 1), 17 * s * D);
    kurek(m, 0, 3);
    /* the hands meet at the chest, the arms reach out for balance on the way down */
    const L = boy(m) * 0.95;
    const dd = yum(d);
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const P0 = m.tasi('spine01', 0.55 * s, 4.7, m.kiz ? 2.35 : 2.55);
      const P1 = V(S.x * 0.5 + 0.7 * s * 0.5, S.y - 0.3, S.z + L);
      const p = P0.clone().lerp(P1, dd);
      m.tut(q, p, V(0, 1, 0).multiplyScalar(s * 0 + 1), V(0, 0.1, 1), V(0.6 * s, -1, 0));
    });
    m.yumruk(0.5);
    bakis(m, -on * 0.7);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

/* the Smith machine: a bar locked between two vertical rails */
const smith_squat = {
  tempo: [1.9, 0.25, 1.2, 0.55],
  kamera: [0.75, 8.8, 9.2, 0.4, 10.2],
  kapak: [1, 0.75],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const bar = new T.Group();
    bar.add(sil(0.13, 15.4, M.celik, 0, 0, 0));
    for (const s of [1, -1]) bar.add(sil(0.24, 2.4, M.celik, s * 6.4, 0, 0), plaka(1.7, 0.5, M.mavi, s * 5.4), plaka(1.3, 0.4, M.lastik, s * 5.9), kutu(0.7, 1.5, 1.3, M.koyu, s * 7.4, 0, 0));
    g.add(bar);
    const bz = -0.4;
    for (const s of [1, -1]) g.add(kutu(0.6, 19, 0.9, M.govde, s * 8.3, z0 + 9.5, bz), kutu(0.5, 0.35, 4, M.govde, s * 8.3, z0 + 0.18, bz), sil(0.08, 18, M.celik, s * 7.9, z0 + 9.5, bz - 0.55, 'y'));
    g.add(kutu(17.2, 0.6, 0.9, M.govde, 0, z0 + 19, bz), kutu(17.2, 0.35, 0.6, M.govde, 0, z0 + 0.18, bz - 1.6));
    return { g, bar, bz };
  },
  poz(m, d, t, e) {
    const on = kar(3, m.kiz ? 22 : 25, yum(Math.min(d * 1.02, 1)));
    const H = m.h('upperleg01.L').y - ayakY(m);
    govde(m, on, kar(0.22, H - (m.kiz ? 3.3 : 3.4), d), 0);
    m.don('spine04', kar(-1, -3, d));
    m.don('spine02', kar(-1, -4, d));
    const B = V(0, m.kiz ? 6.35 : 6.3, m.kiz ? -0.92 : -0.98);
    const ayz = 1.5;
    let b = m.tasi('spine01', B.x, B.y, B.z);
    m.k.root.position.z += e.bz - b.z;
    b = m.tasi('spine01', B.x, B.y, B.z);
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.2) * s, ayakY(m), ayz), V(kar(0.25, 0.52, d) * s, 0, 1), 17 * s * D);
    kurek(m, 1, -8);
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 2.75 : 3.5) * s, 0, 0)), V(s, 0, 0), V(0.12 * s, 0.9, -0.42), V(0.35 * s, -1, -0.75));
    m.yumruk(1);
    bakis(m, -on * 0.72);
    e.bar.position.set(0, b.y, e.bz);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

const reverse_lunge = {
  tempo: [1.9, 0.35, 1.5, 0.45],
  kamera: [1.25, 8.2, 9.8, -1.2, 9.4],
  kapak: [1, 1.25],
  kur: () => kurDb(0.9),
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const dd = yum(d);
    const on = kar(2, 11, dd);
    const Hz = kar(0, -1.9, dd) + 0.3;
    const hy = kar(ayakY(m) + uz(m)[0] + uz(m)[1] - 0.2, z0 + 5.3, dd);
    kalca(m, on, hy, Hz);
    m.don('spine03', kar(0, -3, dd));
    m.don('spine01', kar(0, -3, dd));
    const Fz = 3.3 * 0 + 1.9;
    m.bacak('.L', V(1.1, ayakY(m), Fz), V(0.1, 0, 1), 6 * D);
    /* the rear foot steps back, lifts onto its toes, and returns */
    const lift = 1.3 * Math.sin(Math.PI * Math.min(1, d * 1.0));
    const toe = yum(Math.min(1, dd * 1.4));
    const ra = V(-1.0, kar(ayakY(m), z0 + 1.25, toe) + lift, kar(Fz, -3.1, dd));
    m.bacak('.R', ra, V(0, -1, 0.1), 0);
    m.dunyaKoy('foot.R',new T.Quaternion().setFromAxisAngle(AX, 62 * D * toe));
    m.don('toe1-1.R', -48 * toe);
    kurek(m, -3, -2);
    const L = boy(m);
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      m.tut(q, V(S.x + 0.6 * s, S.y - L - 0.45, S.z + 0.15), V(0, 0, -1), V(0, -1, 0), V(0.4 * s, 0.1, -1));
      e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
      e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), V(0, 0, 1));
    });
    m.yumruk(1);
    bakis(m, -on * 0.7);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

const step_up = {
  tempo: [1.4, 0.4, 1.5, 0.4],
  kamera: [1.2, 9.6, 11.2, 0.6, 9.8],
  kapak: [1, 1.2],
  kur(m) {
    const e = kurDb(0.9);
    const z0 = ZEM(m);
    e.top = z0 + 3.5;
    e.g.add(kutu(7, 3.5, 4.4, M.minder, 0, z0 + 1.75, 2.6), kutu(7.2, 0.14, 4.6, M.koyu, 0, e.top + 0.02, 2.6));
    return e;
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const dd = yum(d);
    const [l1, l2] = uz(m);
    const on = kar(14, 3, dd);
    const Lz = 2.3;
    /* the working foot stays on the box; the hip rises from a bent leg to a straight one */
    const aY = e.top + (ayakY(m) - z0);
    const k = kar(0.74, 0.985, dd);
    const Hz = kar(0.2, 1.6, dd);
    const dz = Lz - Hz;
    const hy = aY + Math.sqrt(Math.max(1, (k * (l1 + l2)) ** 2 - dz * dz));
    kalca(m, on, hy, Hz);
    m.don('spine03', kar(-3, 0, dd));
    m.bacak('.L', V(1.1, aY, Lz), V(0.1, 0, 1), 6 * D);
    /* the trailing foot leaves the floor behind the box and comes up beside it, the knee driven forward */
    const rz = kar(Hz - 1.2, Hz + 1.5, dd);
    const ry = kar(ayakY(m), hy - l1 - 1.6, yum(Math.max(0, d * 1.15 - 0.15)));
    m.bacak('.R', V(-1.1, ry + 0.4 * Math.sin(Math.PI * dd), rz), V(-0.05, 0.3, 1), 0);
    kurek(m, -3, -2);
    const L = boy(m);
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      m.tut(q, V(S.x + 0.6 * s, S.y - L - 0.45, S.z + 0.15), V(0, 0, -1), V(0, -1, 0), V(0.4 * s, 0.1, -1));
      e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
      e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), V(0, 0, 1));
    });
    m.yumruk(1);
    bakis(m, -on * 0.7);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

/* ---------------------------------------------------------------- bench: the same bench press with the grip changed */
const close_grip = {
  ...A1.bench_bb,
  poz(m, d, t, e) {
    A1.bench_bb.poz(m, d, t, e);
    const p = e.bar.position;
    const gx = m.kiz ? 1.35 : 1.55;
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.12), V(0.25 * s, -1, 0.5));
    m.yumruk(1);
  },
};
/* the bar comes down toward the chin with the elbows forward, then presses up and back over the shoulders */
const jm_press = {
  ...A1.skull,
  kapak: [1, 1.0],
  poz(m, d, t, e) {
    A1.skull.poz(m, d, t, e);
    const S = omuz(m, '.L');
    const L = boy(m);
    const dd = yum(d);
    const p = V(0, kar(e.top + 3.5, S.y + L + 0.7, dd), kar(S.z - 2.1, S.z + 0.2, dd));
    e.bar.position.copy(p);
    const gx = m.kiz ? 1.35 : 1.5;
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.1), V(0.3 * s, 0.1, 1));
    m.yumruk(1);
  },
};

/* ---------------------------------------------------------------- cable moves (the tower kit as in hareket-a3.js) */
const kulp = (ek = 'z') => ({ c: tel(), h: sil(0.2, 1.3, M.celik, 0, 0, 0, ek) });
const cubuk = () => sil(0.13, 4.2, M.celik, 0, 0, 0);
/* feet on the floor, hip-wide, the knees soft */
const dur = (m, on, z = 0.1, gen = 1.7) => {
  govde(m, on, 0.1, z);
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), -0.1), V(0.1 * s, 1, 0.5), 9 * s * D);
};
/* a seat with its post, the feet planted ahead */
const oturak = (m, e, hy, z = 0.8) => {
  const sTop = hy - (m.kiz ? 1.15 : 0.9);
  e.koltuk.position.set(0, sTop - 0.35, z);
  bagla(e.kolpost, V(0, sTop - 0.8, z), V(0, ZEM(m) + 0.1, z));
  for (const [q, sg] of IKI) m.bacak(q, V(1.75 * sg, ayakY(m), m.h('upperleg01.L').z + 4.0), V(0.2 * sg, 1, 0.3), 9 * sg * D);
};
const kurOturak = (g) => {
  const koltuk = dolgu(5.6, 0.7, 4.4);
  const kolpost = boru(0.3, M.govde);
  g.add(koltuk, kolpost);
  return { koltuk, kolpost };
};

/* a curl on a bar from the low cable in front: the grip is over or under */
function cableCurl(ters) {
  return {
    tempo: [1.4, 0.4, 1.9, 0.4],
    kamera: [1.25, 8.8, 10.0, 3.6, 10.6],
    kapak: [0.85, 1.25],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const k = ct(g, z0, 0, 9.6, z0 + 1.3, -1);
      const bar = new T.Group();
      bar.add(sil(0.13, 4.2, M.celik, 0, 0, 0), sil(0.19, 1.3, M.lastik, 1.0, 0, 0), sil(0.19, 1.3, M.lastik, -1.0, 0, 0));
      g.add(bar);
      const cab = tel();
      g.add(cab);
      return { g, k, bar, cab, z0 };
    },
    poz(m, d, t, e) {
      govde(m, -2, 0.1, 0.1);
      m.don('spine02', -1);
      for (const [q, sg] of IKI) m.bacak(q, V(1.7 * sg, ayakY(m), -0.1), V(0.1 * sg, 1, 0.5), 9 * sg * D);
      kurek(m, -4, -4);
      const a = kar(6, ters ? 122 : 140, d) * D;
      let c = V(0, 0, 0);
      IKI.forEach(([q, sg]) => {
        const S = omuz(m, q);
        const { p: G } = elGrip(m, S, V(0.25 * sg, -1, 0.1), V(-0.3 * sg, -Math.cos(a), Math.sin(a)), 1.05);
        G.x = 1.5 * sg;
        m.tut(q, G, V(-sg * (ters ? -1 : 1), 0, 0), V(-0.3 * sg, -Math.cos(a), Math.sin(a)), V(0.2 * sg, -0.4, -1));
        c = G;
      });
      m.yumruk(1);
      bakis(m, 3);
      e.bar.position.set(0, c.y, c.z);
      halat2(e.k, e.cab, V(0, c.y, c.z + 0.2));
      kuyruk(m, t, 3);
      sac(m, 0, t);
    },
  };
}
const cable_ters_curl = cableCurl(true);

const cable_preacher = {
  tempo: [1.4, 0.4, 1.9, 0.4],
  kamera: [1.2, 6.8, 8.8, 3.4, 10.4],
  kapak: [0.9, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 11.2, z0 + 1.3, -1);
    const bar = new T.Group();
    bar.add(sil(0.13, 4.2, M.celik, 0, 0, 0), sil(0.19, 1.3, M.lastik, 1.0, 0, 0), sil(0.19, 1.3, M.lastik, -1.0, 0, 0));
    const cab = tel();
    const pad = dolgu(5.6, 6.6, 0.9);
    const post = [boru(0.32, M.govde), boru(0.32, M.govde)];
    g.add(bar, cab, pad, ...post);
    return { g, k, bar, cab, pad, post, ...kurOturak(g), z0 };
  },
  poz(m, d, t, e) {
    const hy = e.z0 + 5.5;
    kalca(m, 10, hy, 0);
    m.don('spine03', -2);
    oturak(m, e, hy, 0.4);
    kurek(m, 2, -4);
    const au = 54 * D;
    const [l1, l2] = kol(m);
    const nu = V(0, Math.sin(au), Math.cos(au));
    const ua = V(0, -Math.cos(au), Math.sin(au));
    const af = au + kar(14, 104, d) * D;
    const yon = V(0, -Math.cos(af), Math.sin(af));
    let G = null;
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const { p, E } = elGrip(m, S, ua.clone().add(V(-0.12 * s, 0, 0)), yon, 1.05);
      p.x = 1.5 * s;
      /* the elbow stays on the pad: aim it at E, off the line shoulder-grip */
      m.tut(q, p, V(-s, 0, 0), yon, E.clone().sub(S.clone().add(p).multiplyScalar(0.5)));
      G = p;
    });
    m.yumruk(1);
    bakis(m, -8);
    /* the slanted pad under the upper arms, on two legs */
    const S = omuz(m, '.L');
    const a = S.clone().addScaledVector(ua, 0.5).addScaledVector(nu, -0.55);
    const b = S.clone().addScaledVector(ua, l1 + 1.6).addScaledVector(nu, -0.55);
    a.x = b.x = 0; // the pad is centred on the body, not on the left shoulder
    e.pad.scale.set(1, 1, 1);
    yasla(e.pad, a, b, nu.clone().negate(), 0.9);
    bagla(e.post[0], b.clone().addScaledVector(nu, -0.9), V(0, e.z0 + 0.1, b.z + 1.4));
    bagla(e.post[1], a.clone().addScaledVector(nu, -0.9), V(0, e.z0 + 0.1, a.z + 0.2));
    e.bar.position.set(0, G.y, G.z);
    halat2(e.k, e.cab, V(0, G.y - 0.1, G.z + 0.2));
    geri(m, t);
    sac(m, 0, t);
  },
};

/* two high pulleys at the sides: the double-biceps pose, the hands brought to the head */
const cable_curl_ust = {
  tempo: [1.4, 0.4, 1.9, 0.4],
  kamera: [0.3, 9.4, 9.0, 0.4, 12.4],
  kapak: [0.9, 0.3],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const ks = IKI.map(([q, s]) => ct(g, z0, 9.6 * s, 0, z0 + 13.2, 0, 15.5, 8.7 * s));
    const hd = IKI.map(() => kulp('z'));
    for (const x of hd) g.add(x.c, x.h);
    return { g, ks, hd, z0 };
  },
  poz(m, d, t, e) {
    govde(m, 0, 0.1, 0.1);
    for (const [q, sg] of IKI) m.bacak(q, V(1.7 * sg, ayakY(m), -0.1), V(0.1 * sg, 1, 0.5), 9 * sg * D);
    kurek(m, 4, 0);
    const f = kar(6, 128, d) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const yon = V(s * Math.cos(f), Math.sin(f), 0.12).normalize();
      const { p } = elGrip(m, S, V(s, -0.05, 0.08), yon, 0.8);
      m.tut(q, p, V(0, 0, 1), yon, V(s, -0.3, -0.5));
      e.hd[i].h.position.copy(p);
      halat2(e.ks[i], e.hd[i].c, p.clone().add(V(s * 0.2, 0.2, 0)));
    });
    m.yumruk(1);
    bakis(m, -2);
    kuyruk(m, t, 3);
    sac(m, 0, t);
  },
};

/* the cable comes from behind: the arm starts behind the body, the elbow stays back, the hand rises to the shoulder */
const bayes_curl = {
  tempo: [1.5, 0.4, 2.0, 0.4],
  kamera: [1.0, 9.0, 10.2, -2.6, 11],
  kapak: [0.9, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 4.4, -9.6, z0 + 1.3, 1, 15.5, 2.6);
    const h = kulp('z');
    g.add(h.c, h.h);
    return { g, k, h, z0 };
  },
  poz(m, d, t, e) {
    govde(m, 7, 0.1, -0.3);
    for (const [q, sg] of IKI) m.bacak(q, V(1.7 * sg, ayakY(m), -0.2), V(0.1 * sg, 1, 0.5), 9 * sg * D);
    kurek(m, -2, 6);
    const S = omuz(m, '.L');
    const b = 40 * D;
    const a = kar(-28, 102, d) * D; // the top stops short of a full fold (the elbow bent ~145, not 157)
    const yon = V(0, -Math.cos(a), Math.sin(a));
    const { p } = elGrip(m, S, V(0.1, -Math.cos(b), -Math.sin(b)), yon, 0.8);
    m.tut('.L', p, V(-0.12 * (1 - d), 0, -1), yon, V(0.5, -0.2, -1));
    const L = boy(m) * 0.985 + 0.85;
    const Sr = omuz(m, '.R');
    m.tut('.R', Sr.clone().add(V(-0.5, -L, 0.15)), V(0, 0, -1), V(0, -1, 0), V(-0.6, 0, -1));
    m.yumruk(1, '.L');
    m.yumruk(0.6, '.R');
    bakis(m, -3);
    e.h.h.position.copy(p);
    halat2(e.k, e.h.c, p.clone().add(V(0, 0, -0.7)));
    kuyruk(m, t, 6);
    sac(m, 0, t);
  },
};

/* seated, the forearms on the thighs, the wrists curl a bar up from the low cable */
const cable_bilek = {
  tempo: [0.9, 0.4, 1.3, 0.4],
  kamera: [1.2, 5.4, 6.8, 3.4, 9.6],
  kapak: [0.9, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 11.6, z0 + 1.3, -1);
    const bar = new T.Group();
    bar.add(sil(0.13, 3.4, M.celik, 0, 0, 0), sil(0.17, 1.2, M.lastik, 0.9, 0, 0), sil(0.17, 1.2, M.lastik, -0.9, 0, 0));
    const cab = tel();
    g.add(bar, cab);
    return { g, k, bar, cab, ...kurOturak(g), z0 };
  },
  poz(m, d, t, e) {
    const hy = e.z0 + 5.5;
    kalca(m, 24, hy, 0);
    m.don('spine03', -3);
    oturak(m, e, hy, 0.4);
    kurek(m, 0, -2);
    const [l1, l2] = kol(m);
    const th = kar(-48, 52, yum(d)) * D;
    const f = V(0, Math.sin(th), Math.cos(th));
    const av = V(0, Math.cos(th), -Math.sin(th));
    let c = V(0, 0, 0);
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const Ey = hy + 2.4;
      const Ex = 1.55 * s;
      const Ez = S.z + Math.sqrt(Math.max(0.5, l1 * l1 * 0.98 - (S.y - Ey) ** 2 - (S.x - Ex) ** 2));
      const W = V(Ex, Ey - 0.1, Ez + l2 * 0.92);
      let nk = W.clone().addScaledVector(f, 0.9).addScaledVector(av, 0.3);
      for (let i = 0; i < 3; i++) {
        m.tut(q, nk, V(-s, 0, 0), f, V(0.5 * s, 0.3, -1));
        nk.add(W.clone().sub(m.dp('wrist' + q)));
      }
      c = nk;
    });
    m.yumruk(1);
    bakis(m, 18);
    e.bar.position.set(0, c.y, c.z);
    e.bar.rotation.z = 0;
    halat2(e.k, e.cab, V(0, c.y, c.z + 0.2));
    geri(m, t);
    sac(m, 0, t);
  },
};

/* triceps from the high cable: the elbows stay at the sides, the forearms push down (hands on a rope or one handle) */
function pushdownPoz(m, d, t, e, cfg) {
  govde(m, 11, 0.2, -0.7);
  m.don('spine02', -2);
  ayakta(m, m.kiz ? 1.3 : 1.6, 8, -0.4);
  kurek(m, -6, -2);
  const [l1, l2] = kol(m);
  const a = kar(102, 14, d) * D;
  const Gs = [];
  for (const [q, s] of IKI) {
    const S = omuz(m, q);
    const E = S.clone().addScaledVector(V(0.1 * s, -1, 0.12).normalize(), l1);
    const yon = V(0, -Math.cos(a), Math.sin(a));
    const p = E.clone().addScaledVector(yon, l2 + 0.72);
    if (cfg.rope) {
      p.x = (m.kiz ? 0.85 : 1.0) * s + s * kar(0, 1.1, d);
      const u = V(s * kar(0.0, 0.6, d), 0, -kar(1, 0.5, d)).normalize();
      m.tut(q, p, u, yon, V(0.5 * s, -0.5, -1));
      Gs.push(p);
    } else if (q === '.L') {
      p.x = E.x;
      m.tut(q, p, V(0, 0, -1), yon, V(0.5 * s, -0.5, -1));
      Gs.push(p);
    }
  }
  if (!cfg.rope) {
    /* the other hand rests on the hip */
    const H = m.dp('upperleg01.R');
    m.tut('.R', H.clone().add(V(-1.9, 1.9, 0.5)), V(0, 0, 1), V(0.3, -0.7, 0.7), V(-0.8, 0.3, -1));
  }
  m.yumruk(1);
  bakis(m, -4);
  if (cfg.rope) {
    const J = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5);
    J.y += 0.9;
    J.z += 0.3;
    ropePoz(e.r, J, Gs);
    halat2(e.k, e.cab, J);
  } else {
    e.h.h.position.copy(Gs[0]);
    halat2(e.k, e.h.c, Gs[0].clone().add(V(0, 0.65, 0)));
  }
  kuyruk(m, t);
  sac(m, 0, t);
}
const rope_push = {
  tempo: [1.0, 0.3, 1.7, 0.35],
  kamera: [1.0, 9.0, 9.2],
  kapak: [0.9, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 5.8, z0 + 18.9, -1, 19.5);
    const r = rope();
    g.add(r.j, ...r.c, ...r.kn);
    const cab = tel();
    g.add(cab);
    return { g, k, r, cab, z0 };
  },
  poz: (m, d, t, e) => pushdownPoz(m, d, t, e, { rope: true }),
};
const pushdown_tek = {
  tempo: [1.0, 0.3, 1.7, 0.35],
  kamera: [0.9, 9.0, 9.2],
  kapak: [0.9, 0.9],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 5.8, z0 + 18.9, -1, 19.5);
    const h = kulp('z');
    g.add(h.c, h.h);
    return { g, k, h, z0 };
  },
  poz: (m, d, t, e) => pushdownPoz(m, d, t, e, { rope: false }),
};

/* the cable comes from the high pulley on the other side: the hand pushes down and across */
const cross_tri = {
  tempo: [1.2, 0.35, 1.7, 0.35],
  kamera: [0.5, 9.0, 9.2, 0.4, 11],
  kapak: [0.9, 0.5],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, -9.0, 2.0, z0 + 16.8, 0, 17.5, -8.1);
    const h = kulp('z');
    g.add(h.c, h.h);
    return { g, k, h, z0 };
  },
  poz(m, d, t, e) {
    govde(m, 6, 0.15, -0.3);
    ayakta(m, m.kiz ? 1.4 : 1.7, 8, -0.2);
    kurek(m, -4, 0);
    const S = omuz(m, '.L');
    const yon = V(kar(-0.8, -0.4, d), kar(0.4, -0.92, d), kar(0.5, 0.1, d)).normalize();
    const { p } = elGrip(m, S, V(0.1, -1, 0.22), yon, 0.8);
    m.tut('.L', p, V(0, 0, -1), yon, V(0.7, -0.3, -1));
    const H = m.dp('upperleg01.R');
    m.tut('.R', H.clone().add(V(-1.9, 1.9, 0.5)), V(0, 0, 1), V(0.3, -0.7, 0.7), V(-0.8, 0.3, -1));
    m.yumruk(1);
    bakis(m, -6);
    e.h.h.position.copy(p);
    halat2(e.k, e.h.c, p.clone().add(V(-0.2, 0.65, 0)));
    kuyruk(m, t, 6);
    sac(m, 0, t);
  },
};

/* bent over, the elbow pinned high, the forearm kicks back against the low cable in front */
const cable_kickback = {
  tempo: [1.1, 0.35, 1.8, 0.35],
  kamera: [1.1, 7.6, 9.0, 1.6, 10.6],
  kapak: [1, 1.1],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 9.8, z0 + 1.3, -1);
    const h = kulp('z');
    g.add(h.c, h.h);
    return { g, k, h, z0 };
  },
  poz(m, d, t, e) {
    const on = 56;
    egil(m, on, 1.0, -1.5);
    kurek(m, kar(0, -2, d), kar(5, -12, d));
    const a = kar(14, -66, yum(d)) * D;
    const S = omuz(m, '.L');
    const ua = V(0.04, -Math.cos(-(on - 6) * D), Math.sin(-(on - 6) * D));
    const yon = V(0, -Math.cos(a), Math.sin(a));
    const { p } = elGrip(m, S, ua, yon);
    m.tut('.L', p, V(0, 0, -1), yon, V(0.3, 1, -0.3));
    const K = m.dp('lowerleg01.R');
    m.tut('.R', K.clone().add(V(-0.1, 1.45, -0.5)), V(0, 0, 1), V(0.0, -0.3, 1), V(-0.6, 0.5, -1));
    m.yumruk(1);
    bakis(m, -on * 0.5);
    e.h.h.position.copy(p);
    halat2(e.k, e.h.c, p.clone().add(V(0, 0, 0.65)));
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};

/* standing, the hands on a bar on the tower, one ankle in a cuff: the leg swings straight back */
const kick_kablo = {
  tempo: [1.2, 0.5, 1.5, 0.4],
  kamera: [1.1, 7.6, 9.4, 2.0, 10.4],
  kapak: [1, 1.1],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 8.4, z0 + 1.3, -1);
    const cab = tel();
    const cuff = sil(0.55, 0.9, M.koyu, 0, 0, 0, 'y');
    const bar = [boru(0.14, M.celik), boru(0.2, M.govde), boru(0.2, M.govde)];
    g.add(cab, cuff, ...bar);
    return { g, k, cab, cuff, bar, z0 };
  },
  poz(m, d, t, e) {
    const on = 16;
    govde(m, on, 0.15, 0.2);
    m.don('spine02', -2);
    m.bacak('.R', V(-1.1, ayakY(m), 0), V(-0.1, 0, 1), -6 * D);
    kurek(m, 0, -4);
    const S = omuz(m, '.L');
    const Lm = boy(m) * 0.93;
    const yb = S.y - 1.6;
    const zb = S.z + Math.sqrt(Math.max(1, Lm * Lm - 2.56 - 1));
    IKI.forEach(([q, s]) => m.tut(q, V(1.3 * s, yb, zb), V(s, 0, 0), V(0, -0.2, 1), V(0.6 * s, 0.1, -1)));
    m.yumruk(1);
    bakis(m, -on * 0.7);
    const g = kar(2, 36, yum(d)) * D;
    const [l1, l2] = uz(m);
    const H = m.dp('upperleg01.L');
    const dir = V(0.05, -Math.cos(g), -Math.sin(g));
    const A = H.clone().addScaledVector(dir, (l1 + l2) * 0.992);
    m.bacak('.L', A, V(0, -1, 0.2), 0);
    m.dunyaKoy('foot.L', new T.Quaternion().setFromAxisAngle(AX, g + 0.35));
    /* bar on the tower, its rods forward */
    bagla(e.bar[0], V(-1.3, yb - 0.2, zb + 0.15), V(1.3, yb - 0.2, zb + 0.15));
    bagla(e.bar[1], V(-1.3, yb - 0.2, zb + 0.15), V(-1.3, yb - 0.2, 8.4 - 0.5));
    bagla(e.bar[2], V(1.3, yb - 0.2, zb + 0.15), V(1.3, yb - 0.2, 8.4 - 0.5));
    const an = m.dp('foot.L');
    e.cuff.position.copy(an).add(V(0, 0.3, 0));
    halat2(e.k, e.cab, an.clone().add(V(0.4, 0.2, 0.1)));
    kuyruk(m, t, 8);
    sac(m, 0, t);
  },
};

/* ---------------------------------------------------------------- machines */
/* a stack's cable from a (lever side) up over the top pulley: the stack rises with what the cable gains */
function halat(k, a) {
  bagla(k.hal, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.max(0, L - k.L0);
  k.sk.position.y = lift;
  bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}
/* a seated figure on the chest-press frame of hareket-a3.js (seat, back pad, levers, tower): the back and seat placed to the body */
function koltukPoz(m, e, on, hy, kur = -4) {
  kalca(m, on, hy, 0);
  m.don('spine03', 1);
  m.don('spine01', 2);
  for (const [q, sg] of IKI) m.bacak(q, V(1.75 * sg, ayakY(m), m.h('upperleg01.L').z + 4.0), V(0.2 * sg, 1, 0.3), 9 * sg * D);
  kurek(m, 0, kur);
  const lean = Math.abs(on) / 40;
  const sTop = hy - (m.kiz ? kar(1.15, 0.35, lean) : kar(0.9, 0.35, lean));
  e.koltuk.position.set(0, sTop - 0.35, 0.8);
  const [pb, ps] = sirtNok(m);
  const u = ps.clone().sub(pb).normalize();
  const a = pb.clone().addScaledVector(u, -0.6);
  const b = ps.clone().addScaledVector(u, 2.6);
  yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
  e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
  bagla(e.st[3], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
  bagla(e.st[4], b.clone().addScaledVector(V(0, -1, 0), 1.5), V(0, e.z0 + 0.1, b.z - 3.0));
  bagla(e.st[0], V(0, sTop - 0.8, 0.8), V(0, e.z0 + 0.1, 0.8));
  for (const i of [1, 2, 5]) e.st[i].visible = false;
}
/* the two levers of that frame: a pivot P (y, z) and the hand's place H(y, z) per hand; the cable on the left one */
function levPoz(e, i, sg, P, H, Gx, grip) {
  const l = e.lv[i];
  const xl = 3.7;
  const Pp = V(xl * sg, P.y, P.z);
  const Hp = V(xl * sg, H.y, H.z);
  bagla(l.arm, Pp, Hp);
  l.cap.position.copy(Pp);
  bagla(l.post, V(Pp.x, e.z0 + 0.1, Pp.z), Pp);
  bagla(l.cross, Hp, V(Gx * sg, H.y, H.z));
  if (grip === 'v') bagla(l.grip, V(Gx * sg, H.y - 0.75, H.z), V(Gx * sg, H.y + 0.75, H.z));
  else bagla(l.grip, V(Gx * sg, H.y, H.z - 0.75), V(Gx * sg, H.y, H.z + 0.75));
  const Q = Pp.clone().lerp(Hp, 0.4);
  bagla(l.tail, Pp, Q);
  if (i === 0) halat(e.k, Q);
}

/* seated dip machine: the hands press two bars down at the sides */
const dip_m = {
  tempo: [1.4, 0.35, 1.8, 0.4],
  kamera: [0.8, 6.8, 9.2, 0.8, 10.2],
  kapak: [1, 0.8],
  kur: (m) => A3.chest_press.kur(m),
  poz(m, d, t, e) {
    const hy = e.hy;
    koltukPoz(m, e, -8, hy);
    const S0 = omuz(m, '.L');
    const L = boy(m) * 0.97;
    const gy = kar(S0.y - 3.4, S0.y - L, yum(d));
    IKI.forEach(([q, sg], i) => {
      const G = V((S0.x + 0.6) * sg, gy, S0.z + 0.3);
      m.tut(q, G, V(0, 0, -1), V(0.5 * sg, -1, 0), V(0.4 * sg, 0, -1));
      levPoz(e, i, sg, V(0, S0.y - 2.2, S0.z - 4.6), G, S0.x + 0.6, 'h');
    });
    m.yumruk(1);
    kurek(m, kar(2, -10, d), -4);
    bakis(m, 3);
    geri(m, t);
    sac(m, 10, t);
  },
};

/* seated triceps extension: the elbows on a slanted pad, the forearms drive two vertical grips down */
const tri_m = {
  tempo: [1.3, 0.4, 1.7, 0.4],
  kamera: [0.9, 6.8, 9.2, 1.4, 10.2],
  kapak: [1, 0.9],
  kur(m) {
    const e = A3.chest_press.kur(m);
    e.pad = dolgu(5.8, 6.4, 0.9);
    e.ppost = boru(0.32, M.govde);
    e.g.add(e.pad, e.ppost);
    return e;
  },
  poz(m, d, t, e) {
    const hy = e.hy;
    koltukPoz(m, e, -6, hy);
    const au = 50 * D;
    const nu = V(0, Math.sin(au), Math.cos(au));
    const ua = V(0, -Math.cos(au), Math.sin(au));
    const [l1] = kol(m);
    const af = au + kar(112, 8, yum(d)) * D;
    const yon = V(0, -Math.cos(af), Math.sin(af));
    const S0 = omuz(m, '.L');
    IKI.forEach(([q, sg], i) => {
      const S = omuz(m, q);
      const { E, p } = elGrip(m, S, ua.clone().add(V(-0.1 * sg, 0, 0)), yon, 0.8);
      p.x = 1.6 * sg;
      /* the upper arm stays on the pad: the elbow aimed at E, off the line shoulder-grip */
      m.tut(q, p, V(0, -1, 0), yon, E.clone().sub(S.clone().add(p).multiplyScalar(0.5)));
      levPoz(e, i, sg, V(0, E.y, E.z), p, 1.6, 'v');
    });
    m.yumruk(1);
    const a = S0.clone().addScaledVector(ua, 0.5).addScaledVector(nu, -0.55);
    const b = S0.clone().addScaledVector(ua, l1 + 1.6).addScaledVector(nu, -0.55);
    a.x = b.x = 0; // the pad is centred on the body, under the upper arms
    yasla(e.pad, a, b, nu.clone().negate(), 0.9);
    bagla(e.ppost, b.clone().addScaledVector(nu, -0.9), V(0, e.z0 + 0.1, b.z + 1.2));
    bakis(m, 4);
    geri(m, t);
    sac(m, 10, t);
  },
};

/* seated hip adduction: the legs start wide and squeeze two pads together (the abduction machine of hareket-a3.js, the pads moved inside the thighs) */
const adductor = {
  ...A3.abductor,
  poz(m, d, t, e) {
    A3.abductor.poz(m, 1 - 0.8 * d, t, e);
    const ph = kar(5, 38, 1 - 0.8 * d) * D;
    const lo = e.hy - 1.5;
    IKI.forEach(([q, sg], i) => {
      const H = m.dp('upperleg01' + q);
      const dir = V(sg * Math.sin(ph), -0.1, Math.cos(ph)).normalize();
      const nrm = V(sg * Math.cos(ph), 0, -Math.sin(ph));
      const c = H.clone().addScaledVector(dir, 2.7).addScaledVector(nrm, -1.45);
      const l = e.lv[i];
      l.pad.position.copy(c);
      const ax0 = V(H.x, lo, H.z);
      bagla(l.rod, ax0, V(c.x, lo, c.z));
      bagla(l.up, V(c.x, lo, c.z), V(c.x, c.y - 1.0, c.z));
      if (i === 0) {
        const k = e.k;
        const a = V(c.x, lo, c.z);
        bagla(k.hal, a, k.p);
        const lift = Math.max(0, k.L0 - a.distanceTo(k.p));
        k.sk.position.y = lift;
        bagla(k.kb, V(k.x, k.base, k.z), V(k.x, k.bot + lift, k.z));
      }
    });
  },
};

/* the hack squat: a back pad and shoulder pads on a sled that runs down an incline toward the foot plate */
const hack_squat = {
  tempo: [1.9, 0.3, 1.5, 0.5],
  kamera: [1.0, 8.8, 11.6, 1.4, 10.2],
  kapak: [0.9, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = { g, z0 };
    e.sirt = dolgu(5.6, 9.4, 0.9);
    e.sh = IKI.map(() => dolgu(1.7, 1.2, 2.2));
    e.rod = [0, 1, 2, 3, 4, 5].map(() => boru(0.22, M.govde));
    e.rail = [0, 1].map(() => boru(0.3, M.govde));
    e.plate = kutu(7, 0.5, 5.4, M.govde, 0, 0, 0);
    e.plate.add(kutu(6.4, 0.12, 4.8, M.lastik, 0, 0.3, 0));
    e.base = [0, 1].map(() => boru(0.3, M.govde));
    e.gr = IKI.map(() => boru(0.2, M.lastik)); // the handles on the shoulder pads
    e.grk = IKI.map(() => boru(0.16, M.govde));
    g.add(e.sirt, ...e.sh, ...e.rod, ...e.rail, e.plate, ...e.base, ...e.gr, ...e.grk);
    return e;
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const phi = 32 * D;
    const [l1, l2] = uz(m);
    const u = V(0, Math.cos(phi), -Math.sin(phi));
    const nb = V(0, -Math.sin(phi), -Math.cos(phi));
    const psi = 24 * D;
    const np = V(0, Math.cos(psi), -Math.sin(psi));
    const ank = ayakY(m) - z0;
    /* the foot plate, the feet on it */
    const Ax = m.kiz ? 1.8 : 2.1;
    const S0 = V(0, z0 + 2.6, 4.4);
    const A = S0.clone().addScaledVector(np, ank + 0.3);
    const th = 0.5 * (l1 + l2) * 0 + 0.972 * (l1 + l2);
    const th0 = 22 * D;
    const H0 = V(0, A.y + Math.cos(th0) * Math.sqrt(th * th - Ax * 0 - 1.2), A.z - Math.sin(th0) * Math.sqrt(th * th - 1.2));
    const Lb = Math.sqrt(l1 * l1 + l2 * l2 - 2 * l1 * l2 * Math.cos(76 * D));
    const Pv = H0.clone().sub(A);
    Pv.x = 0;
    /* the hip along -u by s so that its distance to the ankle (ignoring x) is Lb */
    const bq = -2 * Pv.dot(u);
    const cq = Pv.lengthSq() - (Lb * Lb - (1.1 - Ax) ** 2);
    const smax = (-bq - Math.sqrt(Math.max(0, bq * bq - 4 * cq))) / 2;
    const s = Math.abs(smax) * yum(d);
    const H = H0.clone().addScaledVector(u, -s);
    kalca(m, -phi / D, H.y, H.z);
    m.don('spine03', 2);
    m.don('spine01', 1);
    for (const [q, sg] of IKI) {
      m.bacak(q, V(Ax * sg, A.y, A.z), V(0.3 * sg, 0.15, 1), 12 * sg * D);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, -psi).premultiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 12 * sg * D)));
    }
    kurek(m, 0, -4);
    /* back pad on the torso, rails behind it along the incline */
    const [pb, ps] = sirtNok(m);
    const uu = ps.clone().sub(pb).normalize();
    const a = pb.clone().addScaledVector(uu, -1.4);
    const b = ps.clone().addScaledVector(uu, 2.6);
    yasla(e.sirt, a, b, V(0, -1, -1.3), 0.9);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.3);
    const R0 = e.sirt.position.clone().addScaledVector(nb, 0.9);
    for (const [i, sg] of [[0, 1], [1, -1]]) {
      const lo = R0.clone().addScaledVector(u, -s - 4.5).add(V(3.1 * sg, 0, 0));
      const hi = R0.clone().addScaledVector(u, 11 - s).add(V(3.1 * sg, 0, 0));
      lo.x = hi.x = 3.1 * sg;
      bagla(e.rail[i], lo, hi);
      bagla(e.base[i], V(3.1 * sg, z0 + 0.15, lo.z - 0.5), V(3.1 * sg, lo.y, lo.z));
      const sp = m.tasi('spine01', 1.9 * sg, 7.0, 0.1);
      e.sh[i].position.copy(sp);
      e.sh[i].quaternion.setFromUnitVectors(V(0, 1, 0), u.clone().negate().multiplyScalar(-1));
      bagla(e.rod[i], sp.clone().add(V(0, 0.2, 0)), V(3.1 * sg, sp.y + 0.2, sp.z - 2.0));
    }
    /* the plate under the feet */
    e.plate.position.copy(S0).addScaledVector(np, -0.25);
    e.plate.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(1, 0, 0), np, V(0, 0, 1).cross(V(1, 0, 0)).cross(np).negate()));
    bagla(e.rod[2], S0.clone().add(V(2.8, -0.4, -2.0)), V(2.8, z0 + 0.1, S0.z - 3.5));
    bagla(e.rod[3], S0.clone().add(V(-2.8, -0.4, -2.0)), V(-2.8, z0 + 0.1, S0.z - 3.5));
    bagla(e.rod[4], S0.clone().add(V(2.8, -0.4, 1.8)), V(2.8, z0 + 0.1, S0.z + 2.2));
    bagla(e.rod[5], S0.clone().add(V(-2.8, -0.4, 1.8)), V(-2.8, z0 + 0.1, S0.z + 2.2));
    /* hands on the handles that stick forward from the shoulder pads (they ride with the pads) */
    IKI.forEach(([q, sg], i) => {
      const hp = m.tasi('spine01', 2.75 * sg, 6.3, 1.5);
      m.tut(q, hp, u.clone().negate(), nb.clone().negate().add(V(-0.35 * sg, 0, 0)).normalize(), V(0.7 * sg, -1, -0.2));
      bagla(e.gr[i], hp.clone().addScaledVector(u, -0.7), hp.clone().addScaledVector(u, 0.7));
      bagla(e.grk[i], hp.clone().addScaledVector(u, 0.7), e.sh[i].position);
    });
    m.yumruk(1);
    bakis(m, 28);
    geri(m, t);
    sac(m, 40, t);
  },
};

/* the trunk turned `on` degrees about x, its hip joints' middle brought to P */
function kalcaP(m, on, P) {
  m.don('root', on);
  const k = V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
  const r = m.h('root').clone().sub(k).applyAxisAngle(AX, on * D);
  m.k.root.position.copy(P.clone().add(r));
}

/* lying face down, the heels curled to the buttocks against a roller that swings on the knees' axis */
const leg_curl_yat = {
  tempo: [1.4, 0.4, 1.8, 0.4],
  kamera: [1.2, 5.4, 8.0, -1.6, 12.6],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = { g, z0, top: z0 + 4.2 };
    e.pad = dolgu(5.2, 0.8, 1);
    e.post = [0, 1, 2].map(() => boru(0.3, M.govde));
    e.kol = [0, 1].map(() => boru(0.28, M.govde));
    e.roll = IKI.map(() => sil(0.52, 2.2, M.minder, 0, 0, 0, 'x'));
    e.bar = boru(0.2, M.celik);
    e.lpost = IKI.map(() => boru(0.38, M.koyu));
    e.gr = IKI.map(() => boru(0.17, M.celik));
    e.cab = tel();
    g.add(e.pad, ...e.post, ...e.kol, ...e.roll, e.bar, ...e.lpost, ...e.gr, e.cab);
    e.k = kule(g, z0, 7.4, -8.4, { h: 12.5 });
    return e;
  },
  poz(m, d, t, e) {
    const z0 = e.z0;
    const top = e.top;
    const [l1, l2] = uz(m);
    kalcaP(m, 90, V(0, top + (m.kiz ? 1.45 : 1.55), -0.6));
    m.don('spine03', -3);
    kurek(m, 0, -6);
    const f = kar(4, 100, yum(d)) * D;
    const sd = V(0, Math.sin(f), -Math.cos(f));
    const nr = V(0, Math.cos(f), Math.sin(f));
    let Kn = null;
    for (const [q, s] of IKI) {
      const H = m.dp('upperleg01' + q);
      const K = H.clone().add(V(0.04 * s, -0.1, -1).normalize().multiplyScalar(l1));
      const A = K.clone().addScaledVector(sd, l2 * 0.999);
      const ax = A.clone().sub(H).normalize();
      const pl = K.clone().sub(H);
      pl.addScaledVector(ax, -pl.dot(ax));
      m.bacak(q, A, pl, 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, Math.PI + f * 0.9 - 0.3));
      Kn = K;
    }
    bakis(m, -46);
    /* hands on two grips at the pad's head end */
    const zg = 7.2;
    IKI.forEach(([q, s], i) => {
      m.tut(q, V(2.5 * s, top - 0.2, zg), V(0, -1, 0), V(0, 0.1, 1), V(0.8 * s, -0.3, -0.2));
      bagla(e.gr[i], V(2.5 * s, top - 1.0, zg), V(2.5 * s, top + 0.6, zg));
    });
    m.yumruk(1);
    /* the pad under the body, up to the knees */
    const ze = Kn.z + 0.7;
    e.pad.scale.set(1, 1, zg + 1.3 - ze);
    e.pad.position.set(0, top - 0.4, (ze + zg + 1.3) / 2);
    bagla(e.post[0], V(0, top - 0.8, ze + 1.0), V(0, z0 + 0.1, ze + 1.0));
    bagla(e.post[1], V(0, top - 0.8, zg), V(0, z0 + 0.1, zg));
    bagla(e.post[2], V(0, z0 + 0.2, zg + 0.8), V(0, z0 + 0.2, ze - 2.5));
    /* the lever: arms from the knee axis along the shin to a roller on the calves */
    const R = Kn.clone().addScaledVector(sd, l2 * 0.84).addScaledVector(nr, 1.02);
    R.x = 0;
    const P = V(3.05, Kn.y - 0.8, Kn.z + 0.2);
    const Pm = V(-3.05, P.y, P.z);
    const Rp = R.clone().setX(3.05);
    const Rm = R.clone().setX(-3.05);
    bagla(e.kol[0], P, Rp);
    bagla(e.kol[1], Pm, Rm);
    bagla(e.bar, Rp, Rm);
    e.roll[0].position.set(1.65, R.y, R.z);
    e.roll[1].position.set(-1.65, R.y, R.z);
    bagla(e.lpost[0], V(3.45, z0 + 0.1, P.z), V(3.45, P.y, P.z));
    bagla(e.lpost[1], V(-3.45, z0 + 0.1, P.z), V(-3.45, P.y, P.z));
    halat2(e.k, e.cab, P.clone().lerp(Rp, 0.75));
    kuyruk(m, t, 40);
    sac(m, -60, t);
  },
};

/* kneeling with the ankles held down: the whole body falls forward from the knees, the hamstrings holding it, then pulls it back */
const nordic = {
  tempo: [2.2, 0.4, 1.8, 0.4],
  kamera: [1.2, 6.4, 9.6, 3.0, 10.8],
  kapak: [0.7, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = { g, z0 };
    e.pad = dolgu(6.2, 0.9, 10.5);
    e.bar = sil(0.55, 4.8, M.minder, 0, 0, 0, 'x');
    e.post = IKI.map(() => kutu(0.5, 1, 0.5, M.govde, 0, 0, 0));
    e.beam = kutu(7.6, 0.35, 0.6, M.govde, 0, 0, 0);
    g.add(e.pad, e.bar, ...e.post, e.beam);
    return e;
  },
  poz(m, d, t, e) {
    const z0 = e.z0;
    const [l1, l2] = uz(m);
    const dd = Math.pow(yum(d), 1.2);
    const psi = kar(4, 74, dd) * D;
    const K = V(0, z0 + 1.95, 0);
    const Hh = K.clone().add(V(0, Math.cos(psi), Math.sin(psi)).multiplyScalar(l1));
    kalcaP(m, psi / D, Hh);
    m.don('spine01', kar(0, -3, dd));
    m.don('spine03', kar(0, 2, dd));
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.1 * s, K.y, K.z - l2 * 0.999), V(0, -1, 1), 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, Math.PI));
    }
    kurek(m, kar(0, 4, dd), kar(0, -4, dd));
    /* the hands: in front of the chest while upright, flat on the floor to catch the fall */
    const b = yum(Math.max(0, Math.min(1, (dd - 0.55) / 0.4)));
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const P0 = m.tasi('spine01', 0.9 * s, 4.7, 2.6);
      const P1 = V(2.3 * s, z0 + 0.12, S.z + 3.3);
      const p = P0.clone().lerp(P1, b);
      const u = V(s, 0, 0.1 * b);
      const f = V(0, 1 - 0.9 * b, 0.4 + 0.6 * b).normalize();
      m.tut(q, p, u, f, V(0.7 * s, 0.3, -1));
    });
    m.yumruk(0.1 + 0.3 * (1 - b));
    bakis(m, -psi / D * 0.7);
    kuyruk(m, t, -psi / D * 0.3);
    sac(m, -psi / D * 0.5, t);
    /* the pad under the knees and shins, a padded bar over the heels */
    const Az = K.z - l2 * 0.999;
    e.pad.position.set(0, z0 + 0.45, K.z - 3.8);
    e.bar.position.set(0, K.y + 1.0, Az + 0.15);
    e.beam.position.set(0, K.y + 1.0 + 0.9, Az + 0.15);
    e.post[0].scale.y = e.post[1].scale.y = K.y + 2.0 - z0;
    e.post[0].position.set(3.6, (K.y + 2.0 + z0) / 2, Az + 0.15);
    e.post[1].position.set(-3.6, (K.y + 2.0 + z0) / 2, Az + 0.15);
    e.beam.scale.set(0.95, 1, 1);
  },
};

/* standing, the chest on a pad, one foot pressing a plate back and up */
const glute_m = {
  tempo: [1.4, 0.5, 1.6, 0.4],
  kamera: [1.1, 7.8, 9.6, 0.6, 10.4],
  kapak: [1, 1.1],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = { g, z0 };
    e.pad = dolgu(4.6, 5.0, 0.9);
    e.col = boru(0.36, M.govde);
    e.base = boru(0.3, M.govde);
    e.plate = kutu(4.6, 4.4, 0.5, M.govde, 0, 0, 0);
    e.plate.add(kutu(4.0, 3.8, 0.14, M.lastik, 0, 0, 0.3));
    e.arm = [boru(0.3, M.govde), boru(0.3, M.govde)];
    e.gr = IKI.map(() => boru(0.17, M.celik));
    e.fr = boru(0.34, M.koyu);
    g.add(e.pad, e.col, e.base, e.plate, ...e.arm, ...e.gr, e.fr);
    return e;
  },
  poz(m, d, t, e) {
    const z0 = e.z0;
    const on = 30;
    govde(m, on, 0.35, -1.0);
    m.don('spine03', -3);
    m.don('spine01', -3);
    m.bacak('.R', V(-1.1, ayakY(m), 0.1), V(-0.1, 0, 1), -6 * D);
    const [l1, l2] = uz(m);
    const H = m.dp('upperleg01.L');
    const gd = kar(-22, 26, yum(d));
    const kk = kar(0.8, 0.99, yum(d));
    const dir = V(0.03, -Math.cos(gd * D), -Math.sin(gd * D));
    const A = H.clone().addScaledVector(dir, (l1 + l2) * kk);
    const pole = V(0.05, 0.1, 1);
    m.bacak('.L', A, pole, 0);
    m.dunyaKoy('foot.L', new T.Quaternion().setFromAxisAngle(AX, (78 + gd * 0.4) * D));
    kurek(m, 0, -4);
    /* the chest pad and its column, the grips beside it */
    const c0 = m.tasi('spine01', 0, 2.8, 1.9);
    const c1 = m.tasi('spine01', 0, 6.0, 1.9);
    const f = V(0, -Math.sin(on * D), Math.cos(on * D));
    yasla(e.pad, c0, c1, f, 0.9);
    const pc = e.pad.position.clone().addScaledVector(f, 0.45);
    const colz = pc.z + 2.0;
    bagla(e.col, pc.clone().addScaledVector(f, -0.4).add(V(0, -1.2, 0.4)), V(0, z0 + 0.1, colz));
    bagla(e.base, V(0, z0 + 0.15, -7.0), V(0, z0 + 0.15, colz));
    IKI.forEach(([q, s], i) => {
      const hp = pc.clone().add(V(2.7 * s, 0.1, 0.6));
      m.tut(q, hp, V(0, -1, 0), V(0, 0, 1), V(0.5 * s, -0.6, -0.3));
      bagla(e.gr[i], hp.clone().add(V(0, -0.8, 0)), hp.clone().add(V(0, 0.8, 0)));
    });
    m.yumruk(1);
    bakis(m, -on * 0.7);
    /* the plate under the working sole, its arm down to a pivot behind */
    const pcn = A.clone().add(V(0, -0.6, -1.0));
    e.plate.position.copy(pcn);
    e.plate.rotation.x = -gd * 0.012;
    e.fr.position.set(0, 0, 0);
    e.fr.visible = false;
    bagla(e.arm[0], pcn.clone().add(V(-0.4, -0.6, -0.4)), V(1.1, z0 + 1.0, -7.0));
    e.arm[1].visible = false;
    geri(m, t);
    sac(m, -40, t);
  },
};

const A = { ters_curl, spider_curl, kickback, farmer, kb_swing, sl_rdl, good_morning, bw_squat, smith_squat, reverse_lunge, step_up, close_grip, jm_press, cable_ters_curl, cable_preacher, cable_curl_ust, bayes_curl, cable_bilek, rope_push, pushdown_tek, cross_tri, cable_kickback, kick_kablo, dip_m, tri_m, adductor, hack_squat, leg_curl_yat, nordic, glute_m };
export default A;
