/* moves, file set 7: see hareket.js and hareket-a1.js for the kit and the conventions */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, dambil, ayakY, ayakta, govde, bakis, kuyruk, sac, kurek, omuz, boy, rdlGovde, bacakOnu } from './gerec.js';

const AX = V(1, 0, 0);
const ZEM = (m) => m.j.zemin;
const ORTA = (m) => V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);

/* ---------------------------------------------------------------- shared kit */
const dolgu = (w, h, d, x = 0, y = 0, z = 0, mat = M.minder) => parca(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.4), mat, x, y, z);
/* a unit tube along y: bagla() stretches it between two points */
const boru = (r, mat = M.celik) => sil(r, 1, mat, 0, 0, 0, 'y');
const tel = () => boru(0.05, M.kablo);
function bagla(c, a, b) {
  const u = b.clone().sub(a);
  const l = Math.max(u.length(), 0.001);
  c.scale.y = l;
  c.position.copy(a).add(b).multiplyScalar(0.5);
  c.quaternion.setFromUnitVectors(V(0, 1, 0), u.multiplyScalar(1 / l));
}
/* lay a pad (thickness th) on a line a→b of the body, its face along n, half its thickness outside */
function yasla(o, a, b, n, th) {
  const y = b.clone().sub(a).normalize();
  const z = n.clone().addScaledVector(y, -n.dot(y)).normalize();
  const x = y.clone().cross(z);
  o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  o.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(z, th / 2);
}
const uz = (m) => [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
/* the trunk turned `on` degrees about x, its hip joints' middle brought to P */
function kalca(m, on, P) {
  m.don('root', on);
  const r = m.h('root').clone().sub(ORTA(m)).applyAxisAngle(AX, on * D);
  m.k.root.position.copy(P.clone().add(r));
}
/* the back's two touching points: buttocks and shoulder blades (carried by the trunk) */
const sirtNok = (m) => [m.tasi('root', 0, 1.3, -1.85), m.tasi('spine01', 0, 5.4, -1.0)];
/* tail out of the way of a pad behind */
function geri(m, t) {
  m.don('kuyruk0', 0, 75, 0);
  for (let i = 1; i < 5; i++) m.don('kuyruk' + i, 0, 8, 6 * Math.sin(t * 1.1 - i * 0.6));
}
/* hands on a grip at a seat's side */
const yanTut = (m, gp, sg) => m.tut(sg > 0 ? '.L' : '.R', gp, V(0, -1, 0), V(0, 0, 1), V(0.5 * sg, -0.3, -1));
/* an upright post on a flat foot */
const dikme = (g, x, z, y0, y1, w = 0.5) => g.add(kutu(w, y1 - y0, w, M.govde, x, (y0 + y1) / 2, z), kutu(2.6, 0.3, 0.5, M.govde, x, y0 + 0.15, z));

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
/* a foot turned about x (degrees from standing flat) */
const ayakDon = (m, q, a, yaw = 0) => m.dunyaKoy('foot' + q, new T.Quaternion().setFromEuler(new T.Euler(a * D, yaw * D, 0, 'YXZ')));

/* a weight stack tower: uprights, guide rods, plates, a pulley. the top `nk` plates rise */
function kule(g, z0, x, z, { nk = 4, n = 13, h = 12.5, alt = false } = {}) {
  const ust = z0 + h;
  for (const s of [1, -1]) g.add(kutu(0.4, h, 0.5, M.govde, x + s * 1.5, z0 + h / 2, z), sil(0.07, h - 1.2, M.celik, x + s * 0.6, z0 + h / 2, z, 'y'));
  g.add(kutu(3.4, 0.5, 0.7, M.govde, x, ust, z), kutu(4.0, 0.4, 2.8, M.govde, x, z0 + 0.2, z + 0.5), kutu(2.4, 0.5, 1.4, M.govde, x, ust + 0.5, z));
  if (alt) g.add(sil(0.5, 0.3, M.koyu, x, z0 + 0.75, z + 1.45), kutu(0.4, 0.4, 1.3, M.govde, x, z0 + 0.6, z + 0.8));
  else g.add(sil(0.55, 0.3, M.koyu, x, ust - 0.55, z + 0.55));
  const sk = new T.Group();
  for (let i = 0; i < n; i++) (i < nk ? sk : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, x, z0 + 0.9 + (n - 1 - i) * 0.4, z));
  const kb = tel();
  g.add(sk, kb);
  const ust0 = z0 + 0.9 + (n - 1) * 0.4 + 0.2;
  return { sk, kb, x, z, alt, p: alt ? V(x, z0 + 0.75, z + 1.45) : V(x, ust - 0.55, z + 0.55), py: ust - 0.55, base: z0 + 0.75, top: ust0, bot: z0 + 0.9 + (n - nk) * 0.4 - 0.2, L0: null };
}
/* a tower whose cable leaves at height hp from its face turned toward fz (+1 faces +z) */
function ct(g, z0, x, z, hp, fz, h = 15.5) {
  const k = kule(g, z0, x, z, { h });
  k.p = V(x, hp, z + fz * 0.9);
  g.add(kutu(1.2, 0.8, 0.5, M.koyu, x, hp, z + fz * 0.9), sil(0.45, 0.3, M.celik, x, hp, z + fz * 0.9, 'x'));
  return k;
}
/* cable to the tower's pulley; the stack rises with what the cable gains */
function halat2(k, c, a) {
  bagla(c, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.abs(L - k.L0);
  k.sk.position.y = lift;
  bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}
/* a rope with a knot at each end */
const rope = () => ({ c: [0, 1].map(() => boru(0.1, M.lastik)), j: sil(0.22, 0.5, M.koyu, 0, 0, 0, 'y'), kn: [0, 1].map(() => sil(0.3, 0.3, M.koyu, 0, 0, 0, 'y')) });
const addRope = (g, r) => g.add(r.j, ...r.c, ...r.kn);
function ropePoz(r, J, Gs) {
  r.j.position.copy(J);
  Gs.forEach((G, i) => {
    bagla(r.c[i], J, G);
    r.kn[i].position.copy(G);
  });
}
/* a smith frame: two posts with rails at x = ±9.2, a bar's carriage blocks ride on them */
function smithRam(g, z0, z, h = 19, sx = 9.2) {
  /* z: where the posts stand (the bar's blocks reach them through arms, see smithBar) */
  for (const s of [1, -1]) g.add(kutu(0.5, h, 0.7, M.govde, sx * s, z0 + h / 2, z), sil(0.1, h - 0.6, M.celik, (sx - 0.5) * s, z0 + h / 2, z, 'y'), kutu(0.5, 0.35, 5, M.govde, sx * s, z0 + 0.18, z + 0.5));
  g.add(kutu(2 * sx, 0.5, 0.7, M.govde, 0, z0 + h, z), kutu(0.5, 0.5, 5, M.govde, 0, z0 + 0.2, z + 0.5));
}
function smithBar(sx = 9.2, dz = 0) {
  const bar = new T.Group();
  bar.add(sil(0.13, 2 * sx, M.celik, 0, 0, 0));
  if (dz) for (const s of [1, -1]) bar.add(kutu(0.5, 0.5, -dz, M.govde, (sx - 0.7) * s, 0, dz / 2));
  for (const s of [1, -1]) bar.add(kutu(1.1, 2.0, 1.4, M.koyu, (sx - 0.7) * s, 0, 0), sil(0.2, 1.2, M.celik, (sx - 1.8) * s, 0, 0));
  return bar;
}

/* ---------------------------------------------------------------- hip thrust, with a machine and in a smith frame */
/* the back on the bench's edge, the hips rising; returns where the hip joint is, and the line of the body */
function thrustGovde(m, d, e) {
  const phi = kar(21, -3, yum(d));
  const ho = m.kiz ? 0.85 : 0.8;
  const C = V(0, e.top, -5.8);
  const r = sirt(m, C, phi, ho);
  m.don('spine03', 3);
  const az = -5.8 + SIRT_L + 4.3;
  for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.5 : 1.8) * s, ayakY(m), az), V(0.15 * s, 1, 0.1), 8 * s * D);
  kurek(m, -4, -10);
  bakis(m, kar(10, 18, d));
  kuyruk(m, 0, 20);
  if (m.kiz) m.don('sac0', -70, 0, 25);
  return r;
}
function thrustBank(g, z0, top) {
  g.add(kutu(2.1, 0.55, 4.4, M.minder, 0, top - 0.28, -7.5), kutu(0.5, 0.3, 3.6, M.govde, 0, top - 0.7, -7.5));
  for (const z of [-5.9, -9.1]) dikme(g, 0, z, z0, top - 0.7);
}
const hip_thrust_m = {
  tempo: [1.3, 0.5, 1.5, 0.3],
  kamera: [1.0, 4.6, 6.4, -2.4, 9.8],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const top = z0 + 3.9;
    thrustBank(g, z0, top);
    /* a hip pad on a bar with a lever on each side that swings about posts behind the bench */
    const pad = new T.Group();
    pad.add(sil(0.62, 3.0, M.minder, 0, 0, 0), sil(0.15, 8.2, M.celik, 0, 0, 0));
    g.add(pad);
    const piv = V(0, z0 + 2.4, -12);
    const kol = IKI.map(() => boru(0.28, M.govde));
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(2.1, 0.55, M.mavi, 0.3 * s), plaka(1.6, 0.4, M.lastik, 0.8 * s));
      return p;
    });
    g.add(...kol, ...pl);
    for (const s of [1, -1]) {
      dikme(g, 4.1 * s, piv.z, z0, piv.y);
      g.add(sil(0.5, 0.5, M.koyu, 4.1 * s, piv.y, piv.z));
    }
    return { g, pad, top, z0, piv, kol, pl };
  },
  poz(m, d, t, e) {
    const { H, dir, n } = thrustGovde(m, d, e);
    const P = H.clone().addScaledVector(n, 1.55).addScaledVector(dir, 0.1);
    e.pad.position.copy(P);
    for (const [q, s] of IKI) m.tut(q, P.clone().add(V((m.kiz ? 2.6 : 3.0) * s, 0.0, 0)), V(s, 0, 0), V(0.0, 1, 0.1), V(0.5 * s, -0.5, 1));
    m.yumruk(1);
    IKI.forEach(([q, s], i) => {
      const A = V(4.1 * s, P.y, P.z);
      const B = V(4.1 * s, e.piv.y, e.piv.z);
      bagla(e.kol[i], B, A);
      /* the plates on a horn that sticks out of the lever's middle */
      e.pl[i].position.copy(A).lerp(B, 0.82);
    });
  },
};
const smith_hip = {
  tempo: [1.3, 0.5, 1.5, 0.3],
  kamera: [0.45, 4.6, 6.4, -1.8, 10.4],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const top = z0 + 3.9;
    thrustBank(g, z0, top);
    /* the rails stand over the hips, where the bar rests */
    smithRam(g, z0, -1.4, 14, 10.4);
    const bar = smithBar(10.4);
    bar.add(sil(0.62, 3.2, M.koyu, 0, 0, 0));
    g.add(bar);
    return { g, bar, top, z0 };
  },
  poz(m, d, t, e) {
    const { H, dir, n } = thrustGovde(m, d, e);
    const P = H.clone().addScaledVector(n, 1.55).addScaledVector(dir, 0.1);
    /* the bar travels straight up its rails, over the hips */
    P.z = -1.4;
    e.bar.position.copy(P);
    for (const [q, s] of IKI) m.tut(q, P.clone().add(V((m.kiz ? 2.6 : 3.0) * s, 0.0, 0)), V(s, 0, 0), V(0.0, 1, 0.1), V(0.5 * s, -0.5, 1));
    m.yumruk(1);
  },
};

/* ---------------------------------------------------------------- calf raises */
/* the hip joint's middle placed at (y, z), the trunk leaned by `on` degrees */
const kalcaYZ = (m, on, y, z) => govde(m, on, m.h('upperleg01.L').y - y, z - m.h('upperleg01.L').z);
/* the foot's turn about x by th, a little toed out: its ankle for the ball of the foot B */
function topAyak(m, q, s, th, B) {
  const v = m.h('foot' + q).clone().sub(m.h('toe1-1' + q));
  const Q = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 8 * D * s).multiply(new T.Quaternion().setFromAxisAngle(AX, th));
  return [B.clone().add(v.applyQuaternion(Q)), Q];
}
/* standing on the balls of the feet on a step (top), `tek`: the left foot only. Places the trunk over the feet, returns the ankle's lift */
function baldirDur(m, d, top, gen, tek) {
  const z0 = ZEM(m);
  const th = kar(-14, 32, yum(d)) * D;
  const A = IKI.map(([q, s]) => {
    const tj = m.h('toe1-1' + q);
    const [a, Q] = topAyak(m, q, s, th, V(gen * s, top + (tj.y - z0), tj.z));
    return [q, s, a, Q];
  });
  govde(m, 1, 0.3 - (A[0][2].y - ayakY(m)), A[0][2].z - m.h('foot.L').z);
  if (tek) m.k.root.position.x += gen - 1.1;
  m.don('spine02', -1);
  for (const [q, s, a, Q] of A) {
    if (tek && s < 0) continue;
    m.bacak(q, a, V(0.1 * s, 0, 1), 0);
    m.dunyaKoy('foot' + q, Q);
    m.don('toe1-1' + q, -th / D);
  }
  kurek(m, -4, -2);
  return th;
}
const calf_tek = {
  tempo: [1.0, 0.5, 1.5, 0.4],
  kamera: [0.9, 8.2, 9.8],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const top = z0 + 1.0;
    const zb = m.h('toe1-1.L').z;
    g.add(kutu(4.6, 1.0, 4.2, M.minder, 2.1, top - 0.5, zb + 1.1), kutu(4.8, 0.12, 4.4, M.koyu, 2.1, top + 0.01, zb + 1.1));
    /* a post to steady the hand */
    g.add(kutu(0.5, 15, 0.5, M.govde, -4.2, z0 + 7.5, 1.6), kutu(3, 0.35, 3, M.govde, -4.2, z0 + 0.18, 1.6));
    return { g, top, z0 };
  },
  poz(m, d, t, e) {
    const gen = 2.1;
    baldirDur(m, d, e.top, gen, true);
    /* the free foot tucked up behind */
    const H = m.dp('upperleg01.R');
    m.bacak('.R', H.clone().add(V(0, -5.9, -4.4)), V(0, 0, 1), 0);
    ayakDon(m, '.R', 55);
    const S = omuz(m, '.R');
    m.tut('.R', V(-4.2, S.y - 3.3, 1.6), V(0, 1, 0), V(-0.3, 0, 1), V(-0.5, -0.4, -1));
    const L = boy(m) * 0.985 + 0.5;
    const S2 = omuz(m, '.L');
    m.tut('.L', S2.clone().add(V(0.5, -L, 0.15)), V(0, 0, -1), V(0, -1, 0), V(0.6, 0, -1));
    m.yumruk(1);
    bakis(m, 0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};
const smith_calf = {
  tempo: [1.0, 0.5, 1.5, 0.4],
  kamera: [0.55, 8.4, 9.8, 0.4, 10.4],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const top = z0 + 0.95;
    const zb = m.h('toe1-1.L').z;
    g.add(kutu(8, 0.95, 4.2, M.minder, 0, top - 0.475, zb + 1.1), kutu(8.2, 0.12, 4.4, M.koyu, 0, top + 0.01, zb + 1.1));
    smithRam(g, z0, -4.2, 19.5, 10.4);
    const bar = smithBar(10.4, -3.3);
    g.add(bar);
    return { g, bar, top, z0 };
  },
  poz(m, d, t, e) {
    baldirDur(m, d, e.top, m.kiz ? 1.6 : 1.9, false);
    m.don('spine02', -1);
    const b = m.tasi('spine01', 0, m.kiz ? 6.35 : 6.3, m.kiz ? -0.92 : -0.98);
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 2.75 : 3.5) * s, 0, 0)), V(s, 0, 0), V(0.12 * s, 0.9, -0.42), V(0.35 * s, -1, -0.75));
    m.yumruk(1);
    e.bar.position.set(0, b.y, -0.9);
    bakis(m, 0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};
const calf_otur = {
  tempo: [1.2, 0.5, 1.5, 0.4],
  kamera: [1.0, 7.4, 8.6, 1.2, 9.4],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const hy = z0 + 5.9;
    const Yp = z0 + 1.3;
    g.add(kutu(0.8, 0.4, 14, M.govde, 0, z0 + 0.2, 0.5), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6), kutu(8, Yp - z0, 3.2, M.minder, 0, (Yp + z0) / 2, 4.1), kutu(8.2, 0.12, 3.3, M.lastik, 0, Yp + 0.06, 4.1));
    const sirt = dolgu(6.2, 10.4, 0.8);
    const koltuk = dolgu(5.6, 0.7, 4.4);
    const pad = dolgu(5.2, 1.1, 2.6);
    const kol = IKI.map(() => boru(0.28, M.govde));
    const kis = IKI.map(() => boru(0.26, M.govde));
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(1.9, 0.5, M.mavi, 0.3 * s), plaka(1.45, 0.38, M.lastik, 0.75 * s));
      return p;
    });
    const st = [0, 1, 2].map(() => boru(0.3, M.govde));
    g.add(sirt, koltuk, pad, ...kol, ...kis, ...pl, ...st);
    const piv = V(3.6, hy + 2.4, -4.8);
    for (const s of [1, -1]) {
      g.add(kutu(0.5, piv.y - z0, 0.5, M.govde, 3.6 * s, (piv.y + z0) / 2, piv.z), kutu(0.5, 0.35, 4, M.govde, 3.6 * s, z0 + 0.18, piv.z + 1), sil(0.45, 0.5, M.koyu, 3.6 * s, piv.y, piv.z));
    }
    return { g, sirt, koltuk, pad, kol, kis, pl, st, hy, Yp, z0, piv };
  },
  poz(m, d, t, e) {
    const [l1, l2] = uz(m);
    const th = kar(-20, 38, yum(d)) * D;
    const toe = m.h('toe1-1.L').clone().sub(m.h('foot.L'));
    const r = toe.clone().applyAxisAngle(AX, th);
    const Bz = 4.4;
    const Ay = e.Yp + (m.kiz ? 0.5 : 0.56) - r.y;
    const Az = Bz - r.z;
    const Ky = Ay + Math.sqrt(l2 * l2 - 0.65 * 0.65);
    const hz = Az - Math.sqrt(l1 * l1 - (Ky - e.hy) ** 2);
    kalcaYZ(m, 0, e.hy, hz);
    m.don('spine03', 2);
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.75 * s, Ay, Az), V(0.05 * s, 1, 0.3), 0);
      m.dunyaKoy(`foot${q}`, new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 6 * D * s).premultiply(new T.Quaternion().setFromAxisAngle(AX, th)));
      m.don('toe1-1' + q, -th / D * 0.9);
    }
    kurek(m, 0, -4);
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    yasla(e.sirt, pb.clone().addScaledVector(u, -0.6), ps.clone().addScaledVector(u, 2.6), V(0, -1, -1.3), 0.8);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
    const sTop = e.hy - (m.kiz ? 1.15 : 0.9);
    e.koltuk.position.set(0, sTop - 0.35, hz + 0.8);
    bagla(e.st[0], V(0, sTop - 0.8, hz + 0.8), V(0, e.z0 + 0.1, hz + 0.8));
    bagla(e.st[1], pb.clone().add(V(0, -0.5, 0)), V(0, e.z0 + 0.1, pb.z - 1.0));
    /* the pad on the thighs, the levers back to their posts */
    const pz = Az - 1.4;
    const py = Ky + 0.35 + 0.6;
    e.pad.position.set(0, py, pz);
    /* the hands hold the pad's top, palms down, just outside the thighs */
    IKI.forEach(([q, sg]) => m.tut(q, V(2.25 * sg, py + 0.85, pz + 0.1), V(sg, 0, 0), V(0, -0.45, 1).normalize(), V(0.8 * sg, -0.3, -1)));
    m.yumruk(0.8);
    IKI.forEach(([q, sg], i) => {
      const A = V(3.6 * sg, py, pz);
      bagla(e.kis[i], V(2.5 * sg, py, pz), A);
      bagla(e.kol[i], e.piv.clone().setX(3.6 * sg), A);
      e.pl[i].position.copy(A).lerp(e.piv.clone().setX(3.6 * sg), 0.55);
    });
    bakis(m, 0);
    geri(m, t);
    sac(m, 40, t);
    e.st[2].visible = false;
  },
};

/* ---------------------------------------------------------------- calf raise on the leg press */
const r45 = V(0, Math.SQRT1_2, Math.SQRT1_2);
const w45 = V(0, Math.SQRT1_2, -Math.SQRT1_2); // up the plate, toward the face
const calf_press = {
  tempo: [1.2, 0.5, 1.6, 0.4],
  kamera: [1.0, 8.0, 11.4, 1.4, 11.5],
  kapak: [1, 1.15],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const [l1, l2] = uz(m);
    const hy = z0 + 3.4;
    const bx = m.kiz ? 2.1 : 2.3;
    const dx = bx - 1.1;
    const s1 = Math.sqrt((0.985 * (l1 + l2)) ** 2 - dx * dx);
    /* the rails under the sled, along the slope */
    const C0 = V(0, hy, 0).addScaledVector(r45, s1 + 0.6).addScaledVector(w45, -2.8);
    for (const s of [1, -1]) {
      const bo = boru(0.34, M.govde);
      bagla(bo, C0.clone().addScaledVector(r45, -9).add(V(3.45 * s, 0, 0)), C0.clone().addScaledVector(r45, 7).add(V(3.45 * s, 0, 0)));
      g.add(bo);
      for (const t of [-6, 0, 6]) {
        const P = C0.clone().addScaledVector(r45, t).add(V(3.45 * s, 0, 0));
        const l = boru(0.2, M.koyu);
        bagla(l, P, V(P.x, z0 + 0.1, P.z));
        g.add(l);
      }
    }
    for (const t of [-6, 0, 6]) g.add(kutu(8, 0.3, 0.5, M.koyu, 0, z0 + 0.15, C0.z + t * Math.SQRT1_2));
    /* the sled in its own frame: x across, y up the plate, z behind the plate */
    const sl = new T.Group();
    sl.add(dolgu(7.0, 7.0, 0.5, 0, 0, 0.25, M.govde), dolgu(5.6, 5.6, 0.14, 0, 0, -0.04, M.lastik));
    for (const s of [1, -1]) {
      sl.add(kutu(0.9, 0.9, 3.4, M.koyu, 3.45 * s, -3.3, 1.6), sil(0.22, 2.4, M.celik, 4.4 * s, -1.4, 3.3, 'x'));
      sl.add(plaka(2.25, 0.62, M.mavi, 4.7 * s).translateY(-1.4).translateZ(3.3), plaka(1.75, 0.42, M.lastik, 5.35 * s).translateY(-1.4).translateZ(3.3));
    }
    g.add(sl);
    const sirt = dolgu(6.2, 10.4, 0.8);
    const koltuk = dolgu(5.6, 0.7, 4.8);
    const st = [0, 1, 2, 3].map(() => boru(0.28, M.govde));
    g.add(sirt, koltuk, ...st);
    return { g, sl, sirt, koltuk, st, hy, bx, s1, z0 };
  },
  poz(m, d, t, e) {
    const on = -40;
    const hy = e.hy;
    kalca(m, on, V(0, hy, 0));
    m.don('spine03', 4);
    m.don('spine01', 3);
    const eps = kar(4, 48, yum(d)) * D;
    let B = null;
    for (const [q, sg] of IKI) {
      const A = V(e.bx * sg, hy + r45.y * e.s1, r45.z * e.s1);
      m.bacak(q, A, V(0.28 * sg, 0.7, -0.7), 0);
      const Q = new T.Quaternion().setFromAxisAngle(r45, 9 * sg * D).multiply(new T.Quaternion().setFromAxisAngle(AX, -135 * D + eps));
      m.dunyaKoy('foot' + q, Q);
      const v = m.h('toe1-1' + q).clone().sub(m.h('foot' + q));
      B = A.clone().add(v.applyQuaternion(Q));
    }
    kurek(m, 0, -6);
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    const a = pb.clone().addScaledVector(u, -0.6);
    const b = ps.clone().addScaledVector(u, 2.6);
    yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
    e.koltuk.position.set(0, hy - 0.72, 0.9);
    /* the plate meets the balls of the feet near its lower edge */
    const pc = V(0, B.y, B.z).addScaledVector(r45, 0.12).addScaledVector(w45, 2.3);
    e.sl.position.copy(pc);
    e.sl.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(AX, w45, r45));
    IKI.forEach(([q, sg], i) => {
      const gp = V(3.0 * sg, hy + 0.8, 0.4);
      yanTut(m, gp, sg);
      bagla(e.st[i], V(gp.x, hy - 1.2, gp.z), V(gp.x, hy + 1.5, gp.z));
    });
    m.yumruk(1);
    bakis(m, -on * 0.9);
    geri(m, t);
    sac(m, 40, t);
    bagla(e.st[2], a.clone().addScaledVector(V(0, -1, 0), 0.4), V(0, e.z0 + 0.1, a.z - 1.2));
    bagla(e.st[3], b.clone().addScaledVector(V(0, -1, 0), 1.0), V(0, e.z0 + 0.1, b.z - 3.4));
  },
};

/* ---------------------------------------------------------------- core: floor, bench and bar */
/* lying on the back on the floor (head toward -z), `ust` degrees of the chest curled up; returns the hip joint's place */
function yerSirt(m, ust = 0, phi = 0, C = V(0, ZEM(m), -4.6)) {
  const { H } = sirt(m, C, phi, m.kiz ? 0.85 : 0.8);
  m.don('spine03', 3);
  m.don('spine01', m.kiz ? 12 : 4);
  if (ust) {
    m.don('spine04', ust * 0.12);
    m.don('spine03', ust * 0.2);
    m.don('spine02', ust * 0.4);
    m.don('spine01', ust * 0.28);
  }
  m.don('kuyruk0', -60, -70, 0);
  if (m.kiz) m.don('sac0', -70, 0, 25);
  kurek(m, -4, -8);
  return H;
}
const hollow = {
  tempo: [1.2, 2.2, 1.2, 0.5],
  kamera: [0.9, 4.2, 6.0, -0.4, 9.6],
  kapak: [0.7, 0.9],
  kur: () => ({ g: new T.Group() }),
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const dd = yum(d);
    const titre = d > 0.95 ? Math.sin(t * 9) * 0.35 : 0;
    const H = yerSirt(m, kar(18, 36, dd) + titre);
    const L = (m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) + m.h('lowerleg01.L').distanceTo(m.h('foot.L'))) * 0.985;
    /* the legs straight and together, low over the floor */
    const g = kar(38, 20, dd) * D;
    for (const [q, s] of IKI) {
      const Hp = V(1.1 * s, H.y, H.z);
      m.bacak(q, Hp.clone().add(V(-0.7 * s, Math.sin(g) * L, Math.cos(g) * L)), V(0, Math.cos(g), -Math.sin(g) - 0.01), 0);
      ayakDon(m, q, -(90 + g / D) + 40, 0);
    }
    /* the arms straight overhead, by the ears */
    const Lb = boy(m) * 0.985 + 0.85;
    for (const [q, s] of IKI) {
      const S = omuz(m, q);
      const a = kar(24, 14, dd) * D;
      const dir = V(-0.05 * s, Math.sin(a), -Math.cos(a)).normalize();
      m.tut(q, S.clone().addScaledVector(dir, Lb), V(0, 0, 1), dir, V(0.5 * s, 0.1, 0.3));
    }
    m.yumruk(0.5);
    bakis(m, kar(20, 30, dd));
  },
};
const russian = {
  tempo: [0.9, 0.2, 0.9, 0.2],
  kamera: [0.9, 4.6, 6.4, 1.6, 9.2],
  kapak: [0.5, 1.1],
  kur: () => ({ g: new T.Group() }),
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const tw = kar(-1, 1, yum(d));
    const [l1, l2] = uz(m);
    const H0 = V(0, z0 + (m.kiz ? 1.45 : 1.35), 0);
    kalca(m, -36, H0);
    m.don('spine03', 4);
    m.don('spine01', 6);
    for (const [i, a] of [['spine04', 10], ['spine03', 16], ['spine02', 16], ['spine01', 14]]) m.don(i, 0, tw * a);
    kurek(m, -3, -2);
    /* knees up and the feet off the floor */
    for (const [q, s] of IKI) {
      const K = m.dp('upperleg01' + q).add(V(0.15 * s, Math.sin(48 * D) * l1, Math.cos(48 * D) * l1));
      const A = K.clone().add(V(0, -Math.sin(28 * D) * l2, Math.cos(28 * D) * l2 * 0.999));
      m.bacak(q, A, V(0.1 * s, 1, 0.2), 0);
      ayakDon(m, q, 30);
    }
    /* the hands together in front of the chest, turning with it */
    const q1 = m.dq('spine01');
    const P = m.tasi('spine01', 0, 4.6, m.kiz ? 3.3 : 3.5);
    const ux = V(1, 0, 0).applyQuaternion(q1);
    const fw = V(0, 0, 1).applyQuaternion(q1);
    for (const [q, s] of IKI) m.tut(q, P.clone().addScaledVector(ux, 0.45 * s), V(0, 1, 0).applyQuaternion(q1), fw.clone().addScaledVector(ux, -0.7 * s), V(0.5 * s, -0.7, 0.2).applyQuaternion(q1));
    m.yumruk(0.7);
    bakis(m, 28);
    m.don('kuyruk0', -50, 0, 0);
    if (m.kiz) m.don('sac0', -50, 0, 20);
  },
};
const ab_wheel = {
  tempo: [1.8, 0.5, 1.6, 0.4],
  kamera: [1.2, 4.6, 6.2, 1.6, 11.4],
  kapak: [0.5, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    g.add(dolgu(5.4, 0.3, 4.4, 0, z0 + 0.15, -4.6, M.minder));
    const w = new T.Group();
    w.add(sil(1.0, 0.9, M.koyu, 0, 0, 0), sil(0.55, 1.0, M.celik, 0, 0, 0), sil(0.13, 4.2, M.celik, 0, 0, 0), sil(0.2, 1.1, M.lastik, 1.75, 0, 0), sil(0.2, 1.1, M.lastik, -1.75, 0, 0));
    g.add(w);
    return { g, w, z0 };
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const [l1, l2] = uz(m);
    const dd = yum(d);
    const Kp = V(0, z0 + 0.85, -4.6);
    const al = kar(20, 62, dd) * D;
    const H = Kp.clone().add(V(0, Math.cos(al) * l1, Math.sin(al) * l1));
    const be = al / D + kar(50, 14, dd);
    kalca(m, be, H);
    m.don('spine03', kar(-2, -4, d));
    m.don('spine02', kar(-1, 0, d));
    /* shins flat on the floor, insteps down */
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.0 * s, Kp.y, Kp.z - l2 * 0.999), V(0, -1, 0.5), 0);
      ayakDon(m, q, 180);
    }
    kurek(m, kar(0, 4, d), kar(4, 10, d));
    const L = boy(m) * 0.985 + 0.75;
    const S = omuz(m, '.L');
    const dy = Math.min(S.y - (z0 + 1.0), L * 0.97);
    const Wp = V(0, z0 + 1.0, S.z + Math.sqrt(Math.max(0.5, L * L - dy * dy - 1.2)));
    for (const [q, s] of IKI) m.tut(q, V(1.75 * s, Wp.y, Wp.z), V(s, 0, 0), V(0, -0.5, 1), V(0.5 * s, 1, -0.5));
    m.yumruk(1);
    e.w.position.copy(Wp);
    e.w.rotation.x = -Wp.z / 1.0;
    bakis(m, -be * 0.5);
    kuyruk(m, t, -be * 0.3);
    sac(m, -be * 0.3, t);
  },
};
const decline_situp = {
  tempo: [1.5, 0.3, 1.6, 0.4],
  kamera: [1.0, 7.0, 7.8, 1.0, 9.6],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const dl = 25 * D;
    const ub = V(0, Math.sin(dl), Math.cos(dl));
    const nb = V(0, Math.cos(dl), -Math.sin(dl));
    const Cb = V(0, z0 + 5.4, 0);
    const pad = dolgu(2.3, 0.7, 12.8);
    pad.position.copy(Cb).addScaledVector(ub, -2.9).addScaledVector(nb, -0.35);
    pad.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(AX, nb, ub));
    g.add(pad);
    const c = V(0, 0, 0);
    const bo = [0, 1, 2].map(() => boru(0.3, M.govde));
    g.add(...bo);
    bagla(bo[0], Cb.clone().addScaledVector(ub, 2.4).addScaledVector(nb, -0.9), V(0, z0 + 0.1, 3.6));
    bagla(bo[1], Cb.clone().addScaledVector(ub, -6.2).addScaledVector(nb, -0.9), V(0, z0 + 0.1, -5.6));
    g.add(kutu(4.4, 0.3, 0.5, M.govde, 0, z0 + 0.15, 3.6), kutu(4.4, 0.3, 0.5, M.govde, 0, z0 + 0.15, -5.6), kutu(5.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, 9.4));
    /* the foot plate and its two rollers at the upper end */
    const fz = 9.2;
    const fy = Cb.y + fz * Math.tan(dl) + 0.4;
    g.add(kutu(0.5, fy - z0 - 0.1, 0.5, M.govde, 3.0, (fy + z0) / 2, fz), kutu(0.5, fy - z0 - 0.1, 0.5, M.govde, -3.0, (fy + z0) / 2, fz));
    const r1 = sil(0.55, 5.4, M.minder, 0, 0, 0);
    const r2 = sil(0.55, 5.4, M.minder, 0, 0, 0);
    g.add(r1, r2);
    return { g, Cb, ub, nb, dl, z0, r1, r2, fz };
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    const ho = m.kiz ? 0.6 : 0.55;
    const H = e.Cb.clone().addScaledVector(e.nb, ho).addScaledVector(e.ub, 0.2);
    const on = kar(-(90 + e.dl / D), 8, dd);
    const curl = kar(0, 26, yum(Math.min(1, d * 1.5)));
    kalca(m, on, H);
    m.don('spine04', curl * 0.12);
    m.don('spine03', curl * 0.2 + 3);
    m.don('spine02', curl * 0.4);
    m.don('spine01', curl * 0.28);
    kurek(m, -2, -6);
    /* knees bent, ankles hooked under the rollers */
    const dir = V(0, Math.sin(e.dl + 0.2), Math.cos(e.dl + 0.2));
    let A = null;
    for (const [q, s] of IKI) {
      A = H.clone().addScaledVector(dir, 7.0);
      A.x = 1.3 * s;
      m.bacak(q, A, V(0.1 * s, 1, 0.1), 0);
      ayakDon(m, q, -e.dl / D - 10);
    }
    e.r1.position.set(0, A.y + 1.15, A.z - 0.1);
    e.r2.position.set(0, A.y + 0.6, A.z + 1.7);
    /* the hands behind the head */
    const hq = m.dq('head');
    for (const [q, s] of IKI) {
      const E = m.tasi('head', 1.45 * s, 8.0, 0.0);
      m.tut(q, E, V(0, 1, 0).applyQuaternion(hq), V(-0.35 * s, 0.25, -1).applyQuaternion(hq), V(s * 1, 0.1, 0.2));
    }
    m.yumruk(0.15);
    bakis(m, curl * 0.5);
    m.don('kuyruk0', -50, -70, 0);
  },
};

/* a bar on posts behind it (so nothing stands in the way of the side view); y is the bar's height */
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
/* the legs hung from the hips: thigh forward by fi, the shin by psi (degrees from straight down) */
function bacakAsil(m, fi, psi) {
  const [l1, l2] = uz(m);
  for (const [q, s] of IKI) {
    const H = m.dp('upperleg01' + q);
    const K = H.clone().add(V(0, -Math.cos(fi * D), Math.sin(fi * D)).multiplyScalar(l1));
    const A = K.clone().add(V(0, -Math.cos(psi * D), Math.sin(psi * D)).multiplyScalar(l2 * 0.999));
    A.x = H.x;
    const mid = H.clone().add(A).multiplyScalar(0.5);
    m.bacak(q, A, K.clone().sub(mid).add(V(0, 0, 0.05)), 6 * s * D);
    m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, 40 * D));
  }
}
const hanging_knee = {
  tempo: [1.3, 0.4, 1.5, 0.4],
  kamera: [0.6, 11.2, 11.8],
  kapak: [1, 0.6],
  kur(m) {
    const bar_y = ZEM(m) + 21;
    return { g: rig(m, bar_y, m.kiz ? 2.2 : 2.8), bar_y };
  },
  poz(m, d, t, e) {
    const gx = m.kiz ? 2.2 : 2.8;
    const L = boy(m) * 0.99 + 0.95;
    const dd = yum(d);
    govde(m, kar(-2, 14, dd), 0, 0);
    m.don('spine02', kar(0, 10, dd));
    m.don('spine01', kar(0, 6, dd));
    kurek(m, 6, 0);
    const S = omuz(m, '.L');
    m.k.root.position.add(V(0, e.bar_y - L - S.y, kar(0, -0.5, dd) - S.z));
    bacakAsil(m, kar(-5, 108, dd), kar(-9, -24, dd));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, e.bar_y, 0), V(s, 0, 0), V(0, 1, -0.2), V(0.3 * s, -1, 0.1));
    m.yumruk(1);
    bakis(m, kar(0, -10, dd));
    kuyruk(m, t, 20);
    sac(m, kar(0, 8, dd), t);
  },
};

/* ---------------------------------------------------------------- cable moves */
/* a tower on the figure's side (x = +x0 or -x0), its face toward the figure: the cable leaves at height hp, z shifted by oz */
function yanKule(g, z0, x0, hp, oz = 0, h = 15.5) {
  const tw = new T.Group();
  tw.position.set(x0, 0, oz);
  tw.rotation.y = x0 > 0 ? -Math.PI / 2 : Math.PI / 2;
  tw.updateMatrix();
  g.add(tw);
  const k = ct(tw, z0, 0, 0, hp, 1, h);
  const cab = tel();
  tw.add(cab);
  k.tw = tw;
  k.cab = cab;
  k.inv = tw.matrix.clone().invert();
  return k;
}
/* the cable from a world point a to a side tower's pulley */
const yanHalat = (k, a) => halat2(k, k.cab, a.clone().applyMatrix4(k.inv));
/* the cable to a front/back tower */
const onHalat = (k, cab, a) => halat2(k, cab, a);
/* a short grip bar along u, at P */
function tutBar(m, G, u) {
  /* both hands on a bar: along u, the fingers along the arm */
  const S = omuz(m, '.L');
  const a = G.clone().sub(S).normalize();
  const f = a.clone();
  for (const [q, s] of IKI) m.tut(q, G.clone().addScaledVector(u, 0.55 * s), u.clone().multiplyScalar(s), f, V(0.6 * s, -0.4, -0.6));
}
const kisaTutacak = (uzun = 2.6) => {
  const h = new T.Group();
  h.add(sil(0.13, uzun, M.celik, 0, 0, 0), sil(0.18, uzun * 0.55, M.lastik, 0, 0, 0), kutu(0.3, 0.3, 0.3, M.celik, uzun / 2 + 0.2, 0, 0));
  return h;
};
/* the hand near the head, elbow out */
function basEl(m, q, s) {
  const hq = m.dq('head');
  m.tut(q, m.tasi('head', 1.45 * s, 8.0, 0.0), V(0, 1, 0).applyQuaternion(hq), V(-0.35 * s, 0.25, -1).applyQuaternion(hq), V(s * 1, 0.1, 0.2));
}
/* a post for a steadying hand */
const destekDirek = (g, z0, x, z) => g.add(kutu(0.5, 15, 0.5, M.govde, x, z0 + 7.5, z), kutu(3, 0.35, 3, M.govde, x, z0 + 0.18, z));

const pull_through = {
  tempo: [1.9, 0.25, 1.2, 0.5],
  kamera: [1.15, 8.8, 9.4, -1.6, 11.4],
  kapak: [1, 1.15],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, -9.6, z0 + 1.3, 1);
    const r = rope();
    addRope(g, r);
    const cab = tel();
    g.add(cab);
    return { g, k, r, cab, z0 };
  },
  poz(m, d, t, e) {
    const on = kar(2, m.kiz ? 66 : 62, d);
    rdlGovde(m, on, d);
    const S = omuz(m, '.L');
    const Hp = m.dp('upperleg01.L');
    const L = boy(m) * 0.985 + 0.9;
    const Gs = [];
    for (const [q, s] of IKI) {
      const G = V(0.6 * s, Hp.y - kar(0.9, 2.2, d), Hp.z + kar(1.7, -0.6, d));
      const v = G.clone().sub(S.clone().setX(S.x * s));
      if (v.length() > L) G.copy(S.clone().setX(S.x * s)).addScaledVector(v.normalize(), L);
      m.tut(q, G, V(s, 0, 0), V(0, -1, 0.1), V(0.6 * s, 0.1, -1));
      Gs.push(G);
    }
    m.yumruk(1);
    bakis(m, -on * 0.4);
    const J = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5).add(V(0, -0.2, -1.1));
    ropePoz(e.r, J, Gs);
    onHalat(e.k, e.cab, J);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};
const cable_rdl = {
  tempo: [1.9, 0.25, 1.2, 0.5],
  kamera: [1.15, 8.8, 9.4, 2.2, 11.8],
  kapak: [1, 1.15],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 10.4, z0 + 1.3, -1);
    const bar = new T.Group();
    bar.add(sil(0.13, 5.4, M.celik, 0, 0, 0), sil(0.19, 1.3, M.lastik, 1.5, 0, 0), sil(0.19, 1.3, M.lastik, -1.5, 0, 0));
    g.add(bar);
    const cab = tel();
    g.add(cab);
    return { g, k, bar, cab, z0 };
  },
  poz(m, d, t, e) {
    const on = kar(2, m.kiz ? 72 : 68, d);
    rdlGovde(m, on, d);
    const S = omuz(m, '.L');
    const gx = m.kiz ? 1.7 : 2.1;
    const L = boy(m) * 0.985 + 0.95;
    const z = bacakOnu(m, S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2)), S, 0.95);
    const y = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z - S.z) ** 2));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, y, z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0.1, -1));
    m.yumruk(1);
    e.bar.position.set(0, y, z);
    bakis(m, -on * 0.4);
    onHalat(e.k, e.cab, V(0, y, z + 0.2));
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};
const cable_squat = {
  tempo: [1.9, 0.25, 1.2, 0.55],
  kamera: [0.75, 8.6, 8.8, 1.8, 10.8],
  kapak: [1, 0.75],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = ct(g, z0, 0, 10.6, z0 + 1.3, -1);
    const x = dambil(1.15);
    x.rotation.z = Math.PI / 2;
    const ds = new T.Group();
    ds.add(x);
    g.add(ds);
    const cab = tel();
    g.add(cab);
    return { g, k, ds, cab, z0 };
  },
  poz(m, d, t, e) {
    const on = kar(2, 27, yum(d));
    const H = m.h('upperleg01.L').y - ayakY(m);
    govde(m, on, kar(0.22, H - 3.4, d), 0);
    m.don('spine02', kar(-1, -3, d));
    const c = m.tasi('spine01', 0, 4.6, 0);
    m.k.root.position.z += 0.55 - c.z + kar(0, -0.5, d);
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.15) * s, ayakY(m), -0.1), V(kar(0.25, 0.5, d) * s, 0, 1), 17 * s * D);
    kurek(m, 0, 3);
    const p = m.tasi('spine01', 0, 4.75, m.kiz ? 2.35 : 2.5);
    for (const [q, s] of IKI) m.tut(q, p.clone().add(V(0.62 * s, 0.5, 0)), V(0.25 * s, 0.1, 1), V(0.12 * s, 1, 0.15), V(0.25 * s, -1, 0.1));
    m.yumruk(0.55);
    bakis(m, -on * 0.7);
    e.ds.position.copy(p);
    e.ds.rotation.x = on * 0.4 * D;
    onHalat(e.k, e.cab, p.clone().add(V(0, -0.4, 0.8)));
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

/* a leg out to the side (abduction) or in across (adduction) on an ankle cuff, the cable from a tower at the side */
function bacakKablo(ic) {
  return {
    tempo: [1.3, 0.4, 1.5, 0.4],
    kamera: [0.5, 7.4, 9.0, 0, 13.4],
    kapak: [1, 0.5],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const k = yanKule(g, z0, ic ? 12 : -12, z0 + 1.3, 5);
      destekDirek(g, z0, -4.4, 1.0);
      const cuff = sil(0.7, 0.9, M.minder, 0, 0, 0, 'y');
      g.add(cuff);
      return { g, k, cuff, z0 };
    },
    poz(m, d, t, e) {
      /* the working leg is the left one (x+); the support is the right */
      const dd = yum(d);
      const ph = (ic ? kar(32, -14, dd) : kar(3, 34, dd)) * D;
      const L = (m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) + m.h('lowerleg01.L').distanceTo(m.h('foot.L'))) * 0.985;
      govde(m, 0, 0.1, 0);
      m.k.root.position.x -= (ic ? 0.25 : 0.55) * (ic ? 1 - d : d);
      m.don('spine02', 0, 0, ic ? 0 : -1.5 * d);
      const H = m.dp('upperleg01.L');
      const A = H.clone().add(V(Math.sin(ph) * L, -Math.cos(ph) * L, ic ? kar(0.3, 1.0, Math.min(1, d * 1.6)) : 0));
      m.bacak('.L', A, V(0.1, 0, 1), 0);
      m.dunyaKoy('foot.L', new T.Quaternion().setFromAxisAngle(V(0, 0, 1), -ph).premultiply(new T.Quaternion()));
      m.bacak('.R', V(-1.5, ayakY(m), 0), V(-0.1, 0, 1), -6 * D);
      kurek(m, -3, -2);
      /* the right hand on the post, the left out for balance */
      const S = omuz(m, '.R');
      m.tut('.R', V(-4.4, S.y - 3.2, 1.0), V(0, 1, 0), V(-0.3, 0, 1), V(-0.5, -0.4, -1));
      const S2 = omuz(m, '.L');
      m.tut('.L', S2.clone().add(V(1.5, -boy(m) * 0.8, 0.5)), V(0, 0, -1), V(0.5, -1, 0), V(0.6, 0, -1));
      m.yumruk(0.5);
      bakis(m, 0);
      kuyruk(m, t);
      sac(m, 0, t);
      const an = m.dp('foot.L');
      const dir = an.clone().sub(m.dp('lowerleg01.L')).normalize();
      e.cuff.position.copy(an).addScaledVector(dir, -0.35);
      e.cuff.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
      yanHalat(e.k, an.clone().addScaledVector(dir, -0.35));
    },
  };
}
const cable_abduct = bacakKablo(false);
const cable_adduct = bacakKablo(true);

/* a chop across the body: the hands from the tower's side (g0) to the far side (g1) */
function kesme(hp, yuksek) {
  return {
    tempo: [1.3, 0.3, 1.5, 0.4],
    kamera: [0.4, 7.0, 8.6, 0, 12.6],
    kapak: [1, 0.4],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const k = yanKule(g, z0, -11, z0 + hp, 0.6);
      const h = kisaTutacak();
      g.add(h);
      return { g, k, h, z0 };
    },
    poz(m, d, t, e) {
      const dd = yum(d);
      const yaw = kar(-36, 36, dd);
      const flex = yuksek ? kar(4, 26, dd) : kar(26, 2, dd);
      govde(m, flex * 0.5, kar(yuksek ? 0.25 : 0.9, yuksek ? 0.9 : 0.25, dd), 0);
      m.k.root.position.x += kar(-0.3, 0.3, dd);
      ayakta(m, 2.1, 14, 0);
      m.don('spine04', flex * 0.12, yaw * 0.1);
      m.don('spine03', flex * 0.2, yaw * 0.25);
      m.don('spine02', flex * 0.3, yaw * 0.35);
      m.don('spine01', flex * 0.2, yaw * 0.3);
      kurek(m, 0, 2);
      const S = omuz(m, '.L');
      const S2 = omuz(m, '.R');
      const C = S.clone().add(S2).multiplyScalar(0.5);
      const L = boy(m) * 0.95 + 0.6;
      /* the hands' path: high on the tower's side to low outside the far knee, or the other way */
      /* high, the arms stay long and in front, outside the shoulder (never across the face) */
      const p0 = V(yuksek ? -4.0 : -3.6, C.y + (yuksek ? 2.0 : -4.4), C.z + (yuksek ? 3.4 : 1.6));
      const p1 = V(yuksek ? 3.6 : 4.0, C.y + (yuksek ? -4.6 : 2.0), C.z + (yuksek ? 1.4 : 3.4));
      const G = p0.clone().lerp(p1, dd);
      const v = G.clone().sub(C);
      if (v.length() > L) G.copy(C).addScaledVector(v.normalize(), L);
      const a = G.clone().sub(C).normalize();
      const u = a.clone().cross(V(0, 0, 1)).normalize();
      if (u.x < 0) u.negate();
      tutBar(m, G, u);
      m.yumruk(1);
      e.h.position.copy(G);
      e.h.quaternion.setFromUnitVectors(V(1, 0, 0), u);
      bakis(m, -4);
      kuyruk(m, t, 10);
      sac(m, 0, t);
      yanHalat(e.k, G.clone().addScaledVector(u, -1.5));
    },
  };
}
const wood = kesme(15, true);
const wood_alt = kesme(1.3, false);

const pallof = {
  tempo: [1.3, 0.8, 1.3, 0.4],
  kamera: [1.0, 6.6, 8.2, 1.4, 12.6],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const k = yanKule(g, z0, -11, 4.4, 0.4);
    const h = new T.Group();
    h.add(sil(0.13, 2.2, M.celik, 0, 0, 0), sil(0.18, 1.2, M.lastik, 0, 0, 0));
    g.add(h);
    return { g, k, h, z0 };
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    govde(m, 3, 0.45, 0);
    ayakta(m, 1.9, 14, 0);
    m.don('spine02', -1);
    kurek(m, 0, kar(-2, 6, dd));
    const S = omuz(m, '.L');
    const L = boy(m) * 0.985 + 0.7;
    const el = V(0, 4.5, 0);
    const C = m.tasi('spine01', 0, 4.5, 2.4);
    const G = V(0, C.y, C.z + (L - 2.4) * dd * 0.98 + 0.0);
    /* from the chest the hands go straight out */
    G.z = kar(C.z, S.z + L * 0.96, dd);
    G.y = kar(C.y, S.y - 0.9, dd);
    for (const [q, s] of IKI) m.tut(q, G.clone().add(V(0.5 * s, 0, 0)), V(s, 0, 0), V(0, 0.15, 1), V(0.4 * s, -1, -0.2));
    m.yumruk(1);
    e.h.position.copy(G);
    e.h.rotation.set(0, 0, Math.PI / 2);
    bakis(m, 0);
    kuyruk(m, t, 5);
    sac(m, 0, t);
    yanHalat(e.k, G.clone().add(V(-0.6, 0, 0)));
  },
};

/* a side bend with a weight in one hand: a cable from a low tower on that side, or a dumbbell */
function yanEgil(kablo) {
  /* the cable version works the right side, with the tower at -x, so that a side view stands clear of the tower */
  const sg = kablo ? -1 : 1;
  const q = sg > 0 ? '.L' : '.R';
  return {
    tempo: [1.5, 0.3, 1.6, 0.4],
    kamera: [0.2, 8.4, 9.2, 0, kablo ? 13.6 : 9.2],
    kapak: [1, 0.2],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const e = { g, z0 };
      if (kablo) {
        e.k = yanKule(g, z0, 12 * sg, z0 + 1.3, 0);
        e.h = new T.Group();
        e.h.add(sil(0.13, 1.7, M.celik, 0, 0, 0, 'z'), sil(0.18, 1.0, M.lastik, 0, 0, 0, 'z'));
        g.add(e.h);
      } else {
        e.db = dambil(0.9);
        g.add(e.db);
      }
      return e;
    },
    poz(m, d, t, e) {
      const dd = yum(d);
      govde(m, 0, 0.1, 0);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      /* the trunk bends toward the weight */
      const b = -sg * kar(2, 36, dd);
      m.don('spine04', 0, 0, b * 0.15);
      m.don('spine03', 0, 0, b * 0.25);
      m.don('spine02', 0, 0, b * 0.3);
      m.don('spine01', 0, 0, b * 0.3);
      m.k.root.position.x -= sg * kar(0, 0.5, dd);
      kurek(m, -3, -2);
      const L = boy(m) * 0.985 + 0.7;
      const S = omuz(m, q);
      m.tut(q, S.clone().add(V(0.35 * sg, -L, 0.1)), V(0, 0, -1), V(0, -1, 0), V(0.6 * sg, 0, -1));
      basEl(m, sg > 0 ? '.R' : '.L', -sg);
      m.yumruk(1);
      m.yumruk(0.15, sg > 0 ? '.R' : '.L');
      const w = m.dp('wrist' + q, m.el(q).g.clone());
      if (e.db) {
        e.db.position.copy(w);
        e.db.quaternion.setFromUnitVectors(V(1, 0, 0), V(0, 0, -1));
      } else {
        e.h.position.copy(w);
        yanHalat(e.k, w.clone().add(V(0.9 * sg, -0.1, 0)));
      }
      bakis(m, 0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  };
}
const cable_yan = yanEgil(true);
const yan_egilme = yanEgil(false);

/* ---------------------------------------------------------------- squats on machines and in the smith frame */
/* the squat's trunk, as the goblet squat has it */
function cokGovde(m, d, on, alcal) {
  govde(m, on, alcal, 0);
  m.don('spine02', kar(-1, -3, d));
  const c = m.tasi('spine01', 0, 4.6, 0);
  m.k.root.position.z += 0.55 - c.z + kar(0, -0.5, d);
}
const smith_split = {
  tempo: [1.9, 0.35, 1.5, 0.45],
  kamera: [0.55, 8.4, 9.8, -0.8, 10.8],
  kapak: [1, 0.55],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    smithRam(g, z0, -4.8, 19.5, 10.4);
    const bar = smithBar(10.4, -3.3);
    g.add(bar);
    return { g, bar, z0 };
  },
  poz(m, d, t, e) {
    const z0 = ZEM(m);
    const Hz = -0.5;
    const on = kar(4, 10, d);
    const hy = z0 + kar(8.0, 5.3, yum(d)) + (m.kiz ? -0.1 : 0);
    kalca(m, on, V(0, hy, Hz));
    m.don('spine03', kar(0, -3, d));
    m.don('spine01', kar(0, -3, d));
    m.bacak('.L', V(1.1, ayakY(m), Hz + 3.8), V(0.1, 0, 1), 6 * D);
    m.bacak('.R', V(-1.0, z0 + 1.25, -5.0), V(0, -1, 0.1), 0);
    ayakDon(m, '.R', 62);
    m.don('toe1-1.R', -48);
    kurek(m, 1, -8);
    const b = m.tasi('spine01', 0, m.kiz ? 6.35 : 6.3, m.kiz ? -0.92 : -0.98);
    for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 2.75 : 3.5) * s, 0, 0)), V(s, 0, 0), V(0.12 * s, 0.9, -0.42), V(0.35 * s, -1, -0.75));
    m.yumruk(1);
    e.bar.position.copy(b);
    bakis(m, -on * 0.7);
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};
const belt_squat = {
  tempo: [1.9, 0.25, 1.3, 0.5],
  kamera: [0.85, 10.2, 11.6, -1.2, 11.2],
  kapak: [1, 0.85],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const pH = 3.0;
    for (const s of [1, -1]) g.add(kutu(3.6, pH, 6.4, M.govde, 2.6 * s, z0 + pH / 2, 0.4), kutu(3.4, 0.14, 6.2, M.lastik, 2.6 * s, z0 + pH + 0.07, 0.4));
    /* a frame with two upright grips, held out in front by arms from posts behind */
    g.add(kutu(0.5, 0.4, 14, M.govde, 0, z0 + 0.2, -3));
    const gy = z0 + pH + 10.4;
    const gr = IKI.map(([, s]) => {
      const p = boru(0.17, M.celik);
      g.add(p, kutu(0.5, gy - z0, 0.5, M.govde, 3.6 * s, (gy + z0) / 2, -4.2), kutu(0.5, 0.5, 8.0, M.govde, 3.6 * s, gy, -0.2), kutu(0.5, 0.4, 5, M.govde, 3.6 * s, z0 + 0.2, -4.2), kutu(0.9, 0.4, 0.5, M.govde, 3.35 * s, gy, 3.6));
      return p;
    });
    const belt = sil(2.1, 1.0, M.minder, 0, 0, 0, 'y');
    belt.scale.z = 0.8;
    const zincir = boru(0.12, M.koyu);
    const kol = boru(0.3, M.govde);
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(1.9, 0.5, M.mavi, 0.3 * s), plaka(1.45, 0.38, M.lastik, 0.75 * s));
      return p;
    });
    g.add(belt, zincir, kol, ...pl);
    return { g, gr, belt, zincir, kol, pl, pH, z0 };
  },
  poz(m, d, t, e) {
    const on = kar(3, 20, yum(d));
    const H = m.h('upperleg01.L').y - ayakY(m);
    cokGovde(m, d, on, kar(0.22, H - 3.4, d));
    m.k.root.position.y += e.pH;
    for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.15) * s, ayakY(m) + e.pH, -0.1), V(kar(0.25, 0.5, d) * s, 0, 1), 17 * s * D);
    kurek(m, 0, 3);
    /* hands on the two grips in front */
    IKI.forEach(([q, s], i) => {
      const gp = V(3.1 * s, e.z0 + e.pH + 9.0, 3.4);
      yanTut(m, gp, s);
      bagla(e.gr[i], gp.clone().add(V(0, -1.6, 0)), gp.clone().add(V(0, 1.6, 0)));
    });
    m.yumruk(1);
    bakis(m, -on * 0.6);
    /* the belt on the hips, a chain down between the platforms to a lever with plates */
    const hj = m.dp('upperleg01.L');
    const hp = V(0, hj.y + 0.5, hj.z + 0.15);
    e.belt.position.copy(hp);
    e.belt.rotation.x = on * 0.3 * D;
    const A = V(0, e.z0 + 1.0 + (hp.y - (e.z0 + e.pH + 4.8)) * 0.35, hp.z);
    bagla(e.zincir, hp.clone().add(V(0, -0.5, 0)), A);
    const P = V(0, e.z0 + 1.2, -4.0);
    const u = A.clone().sub(P).normalize();
    const T0 = P.clone().addScaledVector(u, -4.2);
    bagla(e.kol, T0, A);
    IKI.forEach(([, s], i) => e.pl[i].position.copy(T0));
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};
const pendulum = {
  tempo: [1.9, 0.3, 1.4, 0.5],
  kamera: [0.9, 9.0, 10.4, -1.6, 11.6],
  kapak: [1, 0.9],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const P = V(0, z0 + 2.2, -18.2);
    const pad = IKI.map(() => dolgu(2.2, 1.2, 3.0));
    const kol = IKI.map(() => boru(0.28, M.govde));
    const sap = IKI.map(() => boru(0.17, M.celik));
    const plat = dolgu(7.2, 0.9, 6.6, 0, 0, 0, M.govde);
    const lastik = kutu(6.6, 0.1, 6.0, M.lastik, 0, 0, 0);
    const boom = boru(0.4, M.govde);
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(2.1, 0.55, M.mavi, 0.3 * s), plaka(1.6, 0.4, M.lastik, 0.8 * s));
      return p;
    });
    g.add(...pad, ...kol, ...sap, plat, lastik, boom, ...pl, kutu(0.5, 0.4, 10, M.govde, 2.9, z0 + 0.2, -10), kutu(0.5, 0.4, 10, M.govde, -2.9, z0 + 0.2, -10));
    g.add(kutu(0.5, 4.6, 0.7, M.govde, 3.1, z0 + 2.3, -11.5), kutu(0.5, 4.6, 0.7, M.govde, -3.1, z0 + 2.3, -11.5));
    return { g, pad, kol, sap, plat, lastik, boom, pl, P, z0 };
  },
  poz(m, d, t, e) {
    const R = 21;
    const pose = (dz) => {
      m.sifirla();
      const on = kar(3, 22, yum(d));
      const H = m.h('upperleg01.L').y - ayakY(m);
      govde(m, on, kar(0.22, H - 3.4, d), 0);
      m.don('spine02', kar(-1, -3, d));
      m.k.root.position.z += dz;
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.15) * s, ayakY(m), -0.1 + dz), V(kar(0.25, 0.5, d) * s, 0, 1), 17 * s * D);
      kurek(m, 1, 2);
      return on;
    };
    let on = pose(0);
    const sh = (sg) => m.tasi('spine01', 1.9 * sg, 5.6, 0.2);
    const dy = sh(1).y + 1.0 - e.P.y;
    const dz = e.P.z + Math.sqrt(R * R - dy * dy) - sh(1).z;
    on = pose(dz);
    const ps = [];
    IKI.forEach(([q, s], i) => {
      const p = sh(s);
      p.y += 0.55;
      e.pad[i].position.copy(p);
      ps.push(p);
      const hold = V(3.1 * s, p.y - 1.2, p.z - 0.4);
      bagla(e.kol[i], V(3.1 * s, e.P.y, e.P.z), hold);
      /* a grip on the arm in front of the chest */
      const gp = V(3.1 * s, p.y - 2.4, p.z + 1.2);
      bagla(e.sap[i], gp.clone().add(V(0, -1.4, 0)), gp.clone().add(V(0, 1.4, 0)));
      bagla(e.kol[i], V(3.1 * s, e.P.y, e.P.z), V(3.1 * s, p.y - 0.5, p.z - 0.3));
      yanTut(m, gp, s);
    });
    m.yumruk(1);
    bakis(m, -on * 0.6);
    const pc = V(0, e.P.y - 0.5, dz - 0.1);
    e.plat.position.set(0, e.z0 + 0.45, dz - 0.1);
    e.lastik.position.set(0, e.z0 + 0.95, dz - 0.1);
    const tail = V(0, e.P.y, e.P.z);
    bagla(e.boom, V(0, e.z0 + 0.45, e.plat.position.z - 3), V(0, e.P.y, e.P.z));
    e.pl.forEach((p, i) => p.position.set(0, e.P.y, e.P.z - 1.2 + (i ? -0.9 : 0)));
    kuyruk(m, t, -on * 0.35);
    sac(m, -on * 0.4, t);
  },
};

/* ---------------------------------------------------------------- seated and lying machines */
/* a seat with its back pad and frame */
function koltukKur(g, z0) {
  g.add(kutu(0.8, 0.4, 14, M.govde, 0, z0 + 0.2, 1.0), kutu(6.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 7.6), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6));
  const sirt = dolgu(6.2, 10.4, 0.8);
  const koltuk = dolgu(5.6, 0.7, 4.4);
  const st = [0, 1, 2].map(() => boru(0.3, M.govde));
  g.add(sirt, koltuk, ...st);
  return { g, sirt, koltuk, st, z0 };
}
/* the seat under the hips (at y hy, z hz); the back pad follows the back (arka === true), or stands where a back would lean (a point pair) */
function koltukPoz(m, e, hy, hz, arka) {
  const sTop = hy - (m.kiz ? 1.15 : 0.9);
  e.koltuk.position.set(0, sTop - 0.35, hz + 0.8);
  bagla(e.st[0], V(0, sTop - 0.8, hz + 0.8), V(0, e.z0 + 0.1, hz + 0.8));
  let a;
  let b;
  if (arka === true) {
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    a = pb.clone().addScaledVector(u, -0.6);
    b = ps.clone().addScaledVector(u, 2.6);
  } else {
    a = V(0, hy - 0.8, hz - 1.6);
    b = V(0, hy + 6, hz - 2.3);
  }
  yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
  e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
  bagla(e.st[1], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
  bagla(e.st[2], b.clone().addScaledVector(V(0, -1, 0), 1.5), V(0, e.z0 + 0.1, b.z - 3.0));
}
const ayakOtur2 = (m, e, hz) => {
  for (const [q, s] of IKI) m.bacak(q, V(1.75 * s, e.z0 + m.h('foot.L').y - ZEM(m), hz + 4.0), V(0.2 * s, 1, 0.3), 9 * s * D);
};
/* the arms crossed over the chest, in the frame of spine01 */
function kolKavus(m) {
  const q = m.dq('spine01');
  for (const [h, s] of IKI) {
    const p = m.tasi('spine01', -1.45 * s, 5.1, 2.35 + (s < 0 ? 0.55 : 0));
    m.tut(h, p, V(-0.35 * s, -0.9, 0).applyQuaternion(q), V(-0.9 * s, 0.35, 0).applyQuaternion(q), V(0.2 * s, -0.5, 1).applyQuaternion(q));
  }
  m.yumruk(0.15);
}
/* the figure's spine curled `a` degrees (forward) over its parts */
function sirtEgri(m, a) {
  m.don('spine04', a * 0.12);
  m.don('spine03', a * 0.2);
  m.don('spine02', a * 0.4);
  m.don('spine01', a * 0.28);
}

const back_ext_m = {
  tempo: [1.6, 0.4, 1.7, 0.4],
  kamera: [1.0, 7.4, 8.8, 1.2, 9.8],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = koltukKur(g, z0);
    e.hy = z0 + 5.9;
    e.th = dolgu(5.0, 1.0, 3.0);
    e.kol = IKI.map(() => boru(0.28, M.govde));
    g.add(e.th, ...e.kol);
    for (const s of [1, -1]) dikme(g, 3.4 * s, 3.4, z0, e.hy + 2.0);
    e.g = g;
    return e;
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    const on = kar(40, -4, dd);
    kalcaYZ(m, on, e.hy, 0);
    sirtEgri(m, kar(14, -6, dd));
    kurek(m, 0, kar(6, 0, dd));
    ayakOtur2(m, e, 0);
    /* the lever pad behind the shoulder blades, on a pivot at the hips */
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    yasla(e.sirt, pb.clone().addScaledVector(u, 1.2), ps.clone().addScaledVector(u, 2.6), V(0, -1, -1.3), 0.8);
    e.sirt.scale.set(0.9, 0.5, 1);
    const hj = m.dp('upperleg01.L');
    const pv = V(3.4, e.hy + 0.6, hj.z - 0.6);
    IKI.forEach(([q, s], i) => bagla(e.kol[i], V(3.4 * s, pv.y, pv.z), V(3.1 * s, e.sirt.position.y - 0.2, e.sirt.position.z - 0.5)));
    koltukPoz(m, e, e.hy, 0, 'sabit');
    e.sirt.visible = true;
    e.sirt.position.copy(ps).addScaledVector(V(0, 0, -1), 1.0);
    yasla(e.sirt, pb.clone().addScaledVector(u, 1.2), ps.clone().addScaledVector(u, 2.6), V(0, -1, -1.3), 0.8);
    e.st[1].visible = e.st[2].visible = false;
    e.th.position.set(0, e.hy + 1.2, 3.0);
    kolKavus(m);
    bakis(m, -(on) * 0.5);
    geri(m, t);
    sac(m, 40, t);
  },
};
const ab_m = {
  tempo: [1.5, 0.4, 1.7, 0.4],
  kamera: [1.0, 7.2, 8.6, 1.6, 9.8],
  kapak: [1, 1.0],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = koltukKur(g, z0);
    e.hy = z0 + 5.6;
    e.pad = dolgu(5.0, 2.6, 1.0);
    e.kol = IKI.map(() => boru(0.28, M.govde));
    e.sap = IKI.map(() => boru(0.17, M.celik));
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(1.9, 0.5, M.mavi, 0.3 * s), plaka(1.45, 0.38, M.lastik, 0.75 * s));
      return p;
    });
    e.pl = pl;
    g.add(e.pad, ...e.kol, ...e.sap, ...pl);
    for (const s of [1, -1]) dikme(g, 3.8 * s, 4.2, z0, e.hy + 0.4);
    return e;
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    kalcaYZ(m, kar(-2, 20, dd), e.hy, 0);
    sirtEgri(m, kar(2, 38, dd));
    m.don('neck01', kar(0, 6, dd));
    kurek(m, 0, kar(0, 8, dd));
    ayakOtur2(m, e, 0);
    koltukPoz(m, e, e.hy, 0, 'sabit');
    /* a chest pad on two levers that pivot in front of the knees; the hands on grips at the pad's sides */
    const pc = m.tasi('spine01', 0, 5.6, 2.55);
    e.pad.position.copy(pc);
    e.pad.quaternion.copy(m.dq('spine01'));
    IKI.forEach(([q, s], i) => {
      const gp = V(3.1 * s, pc.y + 0.2, pc.z + 0.4);
      yanTut(m, gp, s);
      bagla(e.sap[i], gp.clone().add(V(0, -1.4, 0)), gp.clone().add(V(0, 1.4, 0)));
      const pv = V(3.8 * s, e.hy + 0.4, 4.2);
      bagla(e.kol[i], pv, V(3.1 * s, pc.y - 0.6, pc.z + 0.2));
      e.pl[i].position.copy(pv).lerp(V(3.1 * s, pc.y - 0.6, pc.z + 0.2), 0.45);
    });
    m.yumruk(1);
    bakis(m, kar(0, -14, dd));
    geri(m, t);
    sac(m, 40, t);
  },
};
const rotary_m = {
  tempo: [1.5, 0.4, 1.5, 0.4],
  kamera: [0.6, 7.6, 8.6, 0.4, 10.2],
  kapak: [1, 0.6],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const e = koltukKur(g, z0);
    e.hy = z0 + 5.9;
    e.pad = IKI.map(() => dolgu(1.1, 4.4, 1.7));
    e.kol = IKI.map(() => boru(0.26, M.govde));
    e.diz = IKI.map(() => dolgu(1.0, 2.4, 3.0));
    g.add(...e.pad, ...e.kol, ...e.diz);
    /* the turning column behind the back */
    g.add(kutu(1.2, e.hy - z0 + 8.4, 1.0, M.govde, 0, (e.hy + 8.4 + z0) / 2, -4.2), sil(0.7, 0.5, M.koyu, 0, e.hy + 8.4, -4.2, 'y'));
    return e;
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    const tw = kar(-40, 40, dd);
    kalcaYZ(m, 1, e.hy, 0);
    for (const [i, a] of [['spine04', 0.15], ['spine03', 0.25], ['spine02', 0.3], ['spine01', 0.3]]) m.don(i, 0, tw * a);
    kurek(m, 0, -2);
    ayakOtur2(m, e, 0);
    koltukPoz(m, e, e.hy, 0, 'sabit');
    kolKavus(m);
    /* the arm pads turn with the chest; knee pads hold the legs still */
    const q1 = m.dq('spine01');
    IKI.forEach(([q, s], i) => {
      const p = m.tasi('spine01', 3.55 * s, 4.7, 0.6);
      e.pad[i].position.copy(p);
      e.pad[i].quaternion.copy(q1);
      bagla(e.kol[i], V(0, e.hy + 5.6, -4.2), p.clone().add(V(0, 0.5, -0.6)));
      e.diz[i].position.set(2.75 * s, e.hy + 0.2, 2.6);
    });
    bakis(m, -tw * 0.2);
    geri(m, t);
    sac(m, 40, t);
  },
};

/* ---------------------------------------------------------------- standing leg curl, glute-ham raise, reverse hyper */
const leg_curl_ayak = {
  tempo: [1.3, 0.4, 1.6, 0.4],
  kamera: [1.2, 8.6, 9.6, 1.4, 11],
  kapak: [0.1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    /* a column in front with a thigh pad and two upright grips on arms */
    g.add(kutu(8, 0.4, 5, M.govde, 0, z0 + 0.2, 6.6), kutu(1.6, 15, 1.0, M.govde, 0, z0 + 7.5, 7.6));
    const tp = dolgu(4.8, 5.4, 1.2);
    const gr = IKI.map(() => boru(0.17, M.celik));
    const ga = IKI.map(([, s]) => kutu(0.5, 0.5, 4.8, M.govde, 2.6 * s, z0 + 12.6, 5.2));
    const kol = [boru(0.26, M.govde), boru(0.26, M.govde), boru(0.26, M.govde)];
    const rol = sil(0.62, 2.2, M.minder, 0, 0, 0);
    const pl = new T.Group();
    pl.add(sil(0.2, 1.6, M.celik, 0.6, 0, 0), plaka(1.9, 0.5, M.mavi, 0.3), plaka(1.45, 0.38, M.lastik, 0.75));
    const post = kutu(0.5, 1, 0.5, M.govde, 0, 0, 0);
    g.add(tp, ...gr, ...ga, ...kol, rol, pl, post, kutu(0.5, 0.4, 5, M.govde, 3.2, z0 + 0.2, -1.4));
    return { g, tp, gr, kol, rol, pl, post, z0 };
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    const f = kar(6, 108, dd) * D;
    const [l1, l2] = uz(m);
    govde(m, 8, 0.1, -0.5);
    m.don('spine02', -2);
    kurek(m, 0, -2);
    const H = m.dp('upperleg01.L');
    const K = H.clone().add(V(0.15, -Math.cos(6 * D) * l1, -Math.sin(6 * D) * l1));
    const sd = V(0, -Math.cos(f), -Math.sin(f));
    const A = K.clone().addScaledVector(sd, l2 * 0.999);
    m.bacak('.L', A, K.clone().sub(H.clone().add(A).multiplyScalar(0.5)).add(V(0, 0, 0.05)), 0);
    m.dunyaKoy('foot.L', new T.Quaternion().setFromAxisAngle(AX, f + 12 * D));
    m.bacak('.R', V(-1.5, ayakY(m), -0.5), V(-0.1, 0, 1), -6 * D);
    /* the thigh pad against the front of the thighs, hands on the grips */
    e.tp.position.set(0, H.y - 0.3, H.z + 1.65);
    IKI.forEach(([q, s], i) => {
      const gp = V(2.6 * s, H.y + 4.2, 3.0);
      yanTut(m, gp, s);
      bagla(e.gr[i], gp.clone().add(V(0, -1.4, 0)), gp.clone().add(V(0, 1.4, 0)));
    });
    m.yumruk(1);
    /* the roller on the back of the shin, its lever pivoting at the knee's height at the side */
    const back = V(0, Math.sin(f), -Math.cos(f));
    const R = A.clone().addScaledVector(sd, -0.6).addScaledVector(back, 0.95);
    R.x = 1.1;
    e.rol.position.copy(R);
    const Pv = V(3.2, K.y, K.z);
    bagla(e.kol[0], V(1.9, R.y, R.z), V(3.2, R.y, R.z));
    bagla(e.kol[1], V(3.2, R.y, R.z), Pv);
    const T0 = Pv.clone().add(Pv.clone().sub(V(3.2, R.y, R.z)).multiplyScalar(0.9));
    bagla(e.kol[2], Pv, T0);
    e.pl.position.copy(T0).lerp(Pv, 0.2);
    bagla(e.post, V(3.2, e.z0 + 0.1, Pv.z), Pv);
    bakis(m, -4);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};
const ghd = {
  tempo: [1.6, 0.5, 1.8, 0.4],
  kamera: [1.3, 6.8, 7.8, -0.8, 12.4],
  kapak: [1, 1.3],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const [l1, l2] = uz(m);
    const L = (l1 + l2) * 0.995;
    const hy = z0 + 10.6;
    const az = -L - 0.2;
    /* the thigh pad under the thighs, just behind the hips, a column, and the foot plate with its ankle roller behind */
    g.add(dolgu(5.4, 1.1, 3.6, 0, hy - 1.6, -3.0), kutu(1.0, hy - 2.3 - z0, 1.0, M.govde, 0, (hy - 2.3 + z0) / 2, -3.0), kutu(5.4, 0.4, 5, M.govde, 0, z0 + 0.2, -3.0));
    g.add(kutu(5.4, 3.4, 0.5, M.lastik, 0, hy - 0.2, az - 1.0), kutu(0.7, hy + 1.5 - z0, 0.7, M.govde, 2.9, (hy + 1.5 + z0) / 2, az - 1.4), kutu(0.7, hy + 1.5 - z0, 0.7, M.govde, -2.9, (hy + 1.5 + z0) / 2, az - 1.4));
    g.add(kutu(0.5, 0.4, 5, M.govde, 2.9, z0 + 0.2, az - 1.0), kutu(0.5, 0.4, 5, M.govde, -2.9, z0 + 0.2, az - 1.0), kutu(0.5, 0.4, 14, M.govde, 0, z0 + 0.2, -6.5));
    g.add(sil(0.55, 5.0, M.minder, 0, hy + 1.35, az + 0.6));
    return { g, hy, az, L, z0 };
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    /* the torso from hanging down (180) up to level with the legs (90) */
    const on = kar(176, 92, dd);
    kalca(m, on, V(0, e.hy, 0));
    sirtEgri(m, kar(-4, 0, dd));
    m.don('spine03', kar(0, -5, dd));
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.1 * s, e.hy - 0.05, e.az), V(0.05 * s, 1, 0), 0);
      ayakDon(m, q, 90);
    }
    kurek(m, 2, 2);
    kolKavus(m);
    bakis(m, kar(40, 10, dd));
    m.don('kuyruk0', 20, 0, 0);
  },
};
const reverse_hyper = {
  tempo: [1.5, 0.5, 1.7, 0.4],
  kamera: [1.25, 6.8, 7.8, 0.4, 11.8],
  kapak: [1, 1.25],
  kur(m) {
    const g = new T.Group();
    const z0 = ZEM(m);
    const hy = z0 + 10.4;
    const top = hy - 1.3;
    const pad = dolgu(5.2, 1.2, 8.2, 0, top - 0.6, 3.3);
    const kol = boru(0.3, M.govde);
    const cuff = [sil(0.8, 1.0, M.minder, 0, 0, 0, 'y')];
    const pl = IKI.map(([, s]) => {
      const p = new T.Group();
      p.add(sil(0.2, 1.6, M.celik, 0.6 * s, 0, 0), plaka(1.9, 0.5, M.mavi, 0.3 * s), plaka(1.45, 0.38, M.lastik, 0.75 * s));
      return p;
    });
    const gr = IKI.map(() => boru(0.17, M.celik));
    g.add(pad, kol, ...cuff, ...pl, ...gr);
    g.add(kutu(1.0, top - 1.2 - z0, 1.0, M.govde, 0, (top - 1.2 + z0) / 2, 1.4), kutu(1.0, top - 1.2 - z0, 1.0, M.govde, 0, (top - 1.2 + z0) / 2, 6.0), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 1.4), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 6.0), kutu(0.5, 0.4, 9, M.govde, 0, z0 + 0.2, 3.7));
    return { g, hy, top, kol, cuff, pl, gr, z0 };
  },
  poz(m, d, t, e) {
    const dd = yum(d);
    const [l1, l2] = uz(m);
    const L = (l1 + l2) * 0.985;
    kalca(m, 90, V(0, e.hy, 0));
    sirtEgri(m, kar(-2, -6, dd));
    kurek(m, 0, 4);
    /* the legs swing from hanging (-14: a little forward) to level, a little above */
    const g = kar(-4, 92, dd) * D;
    let A = null;
    for (const [q, s] of IKI) {
      A = V(1.0 * s, e.hy - Math.cos(g) * L, -Math.sin(g) * L);
      m.bacak(q, A, V(0, 0.2, 1).add(V(0, Math.sin(g), Math.cos(g) * 0.2)), 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, (90 - 20) * D - g * 0.6));
    }
    /* the hands on two upright grips at the front end */
    IKI.forEach(([q, s], i) => {
      const gp = V(2.8 * s, e.hy - 2.6, 8.5);
      yanTut(m, gp, s);
      bagla(e.gr[i], gp.clone().add(V(0, -1.4, 0)), gp.clone().add(V(0, 1.4, 0)));
    });
    m.yumruk(1);
    bakis(m, 28);
    /* a strap cuff on the ankles, an arm with plates hanging from a pivot under the pad */
    const an = m.dp('foot.L');
    const cu = V(0, an.y, an.z);
    const lg = cu.clone().sub(V(0, e.hy, 0)).normalize();
    e.cuff[0].position.copy(cu).addScaledVector(lg, -0.7);
    e.cuff[0].quaternion.setFromUnitVectors(V(0, 1, 0), lg.clone().negate());
    e.cuff[0].scale.set(1.9, 1, 1);
    const Pv = V(0, e.top - 2.2, 1.2);
    bagla(e.kol, Pv, cu.clone().addScaledVector(lg, 1.2));
    e.pl.forEach((p) => p.position.copy(cu).addScaledVector(lg, 1.0));
    m.don('kuyruk0', 10, 0, 0);
  },
};

/*END*/
const A = { hip_thrust_m, smith_hip, calf_tek, smith_calf, calf_otur, calf_press, hollow, russian, ab_wheel, decline_situp, hanging_knee, pull_through, cable_rdl, cable_squat, cable_abduct, cable_adduct, wood, wood_alt, pallof, cable_yan, yan_egilme, smith_split, belt_squat, pendulum, back_ext_m, ab_m, rotary_m, leg_curl_ayak, ghd, reverse_hyper };
export default A;
