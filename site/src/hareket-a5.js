/* moves, file set 5: see hareket.js and hareket-a1.js for the kit and the conventions */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, halter, dambil, ayakY, ayakta, govde, bakis, kuyruk, sac, kurek, omuz, boy, bacakOnu } from './gerec.js';
import A2 from './hareket-a2.js';
import A3 from './hareket-a3.js';

/* ---------------------------------------------------------------- shared kit */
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
const kol = (m) => [m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L')), m.h('wrist.L').distanceTo(m.h('lowerarm01.L'))];
const kurDb = () => {
  const g = new T.Group();
  const ds = [dambil(0.85), dambil(0.85)];
  g.add(...ds);
  return { g, ds };
};
/* a dumbbell laid in the hand i, its axis along u */
const dbKoy = (m, e, i, q, u) => {
  e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
  e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u.clone().normalize());
};
/* hold with the wrist at W: the grip centre goes where the hand's turn puts it */
function tutBilek(m, q, W, u, f, dirsek) {
  m.tut(q, W, u, f, dirsek);
  const Q = m.dq('wrist' + q);
  const P = W.clone().add(m.el(q).g.clone().applyQuaternion(Q));
  m.tut(q, P, u, f, dirsek);
  return P;
}
/* seated: the hips on a seat of height oy (hip joint at z = zh), the trunk leaned by `on` degrees, the feet on the floor in front */
function otur(m, on, oy, zh = -0.3, gen = 1.65) {
  govde(m, on, m.h('upperleg01.L').y - oy - 0.05, zh - m.h('upperleg01.L').z);
  const dz = m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) - 0.35;
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), zh + dz + 0.1), V(0.1 * s, 1, 1.2), 10 * s * D);
}
/* a plain seat (a pad on a post) under the hips */
function koltuk(g, z0, oy, zc = -0.3, w = 2.6, d = 3.6) {
  g.add(dolgu(w, 0.6, d, 0, oy - 0.3, zc), kutu(0.5, oy - 0.6 - z0, 0.5, M.govde, 0, (oy - 0.6 + z0) / 2, zc - 0.4), kutu(3.2, 0.3, 0.5, M.govde, 0, z0 + 0.15, zc - 0.4), kutu(0.5, 0.3, 3.2, M.govde, 0, z0 + 0.15, zc - 0.4));
}
/* a point above the thigh line H to K, at depth z, x apart from the middle, up above the thigh's top */
function thighPoint(H, K, z, x, up) {
  const t = Math.min(1, Math.max(0, (z - H.z) / (K.z - H.z)));
  return V(x, kar(H.y, K.y, t) + up, z);
}
/* the trunk leaned until the left shoulder lies one upper arm's length from the elbow's rest Ef(shoulder); returns the lean */
function egilKadar(m, Ef, alcal, z, a0 = 10, a1 = 85) {
  const [l1] = kol(m);
  let en = a0;
  let ey = 1e9;
  for (let a = a0; a <= a1; a += 1.5) {
    m.sifirla();
    govde(m, a, alcal, z);
    const S = omuz(m, '.L');
    const h = Math.abs(S.distanceTo(Ef(S)) - l1 * 0.99);
    if (h < ey) [en, ey] = [a, h];
  }
  m.sifirla();
  return en;
}
/* a short bar with a zigzag middle (EZ) and small plates */
function ezBar(m) {
  const g = new T.Group();
  const bar = new T.Group();
  const px = (m.kiz ? 1.6 : 2.0) + 1.25;
  const zz = [[-px, 0], [-1.7, 0], [-0.9, 0.38], [0, -0.38], [0.9, 0.38], [1.7, 0], [px, 0]];
  for (let i = 0; i < zz.length - 1; i++) {
    const c = boru(0.13);
    bagla(c, V(zz[i][0], 0, zz[i][1]), V(zz[i + 1][0], 0, zz[i + 1][1]));
    bar.add(c);
  }
  for (const s of [1, -1]) bar.add(sil(0.2, 1.6, M.celik, s * (px + 0.4), 0, 0), plaka(1.45, 0.36, M.kirmizi, s * px), plaka(1.15, 0.3, M.lastik, s * (px + 0.33)), sil(0.3, 0.2, M.koyu, s * (px + 0.55), 0, 0));
  g.add(bar);
  return { g, bar };
}
/* lay a pad (width x, length y, thickness z) on the line a to b, its face along n, half its thickness outside */
function yasla(o, a, b, n, th) {
  const y = b.clone().sub(a).normalize();
  const z = n.clone().addScaledVector(y, -n.dot(y)).normalize();
  const x = y.clone().cross(z);
  o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  o.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(z, th / 2);
}
/* a forearm hinged at an elbow that hangs from the shoulder along dir: the elbow and the grip point */
function elGrip(m, S, dir, yon, ek = 0.85) {
  const [l1, l2] = kol(m);
  const E = S.clone().addScaledVector(dir.clone().normalize(), l1);
  return { E, p: E.clone().addScaledVector(yon.clone().normalize(), l2 + ek) };
}
/* hold G with the elbow where E is (the hint is the side of the line shoulder-grip the elbow lies on) */
function tutDirsek(m, q, S, E, G, u, f) {
  m.tut(q, G, u, f, E.clone().sub(S.clone().add(G).multiplyScalar(0.5)));
}
/* the inclined bench: a back at inc degrees over the horizontal, the seat in front of it */
const SIRT_L = 4.3;
function egimBank(m, inc) {
  const z0 = m.j.zemin;
  const ys = z0 + 3.9;
  const a = inc * D;
  const dir = V(0, -Math.sin(a), Math.cos(a));
  const n = V(0, Math.cos(a), Math.sin(a));
  const H0 = V(0, ys + 1.15, -0.2);
  const C = H0.clone().addScaledVector(dir, -SIRT_L).addScaledVector(n, -(m.kiz ? 0.85 : 0.8));
  return { C, H0, dir, n, ys, z0, a };
}
function egimKur(g, m, inc) {
  const { C, dir, n, ys, z0 } = egimBank(m, inc);
  const sa = -6.6;
  const sb = (C.y - ys) / Math.sin(inc * D) + 0.6;
  const pad = kutu(2.1, 0.55, sb - sa, M.minder, 0, 0, 0);
  pad.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.28);
  pad.rotation.x = inc * D;
  const sup = kutu(0.5, 0.3, sb - sa - 2.4, M.govde, 0, 0, 0);
  sup.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.7);
  sup.rotation.x = inc * D;
  g.add(pad, sup);
  g.add(kutu(2.1, 0.55, 4.6, M.minder, 0, ys - 0.28, 1.1), kutu(0.5, 0.3, 4.4, M.govde, 0, ys - 0.7, 1.1));
  const zr = C.z + dir.z * (sa + 2.2);
  const yr = C.y + dir.y * (sa + 2.2) - 0.7;
  g.add(kutu(0.45, yr - z0, 0.45, M.govde, 0, (yr + z0) / 2, zr), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, zr));
  g.add(kutu(0.45, ys - 0.7 - z0, 0.45, M.govde, 0, (ys - 0.7 + z0) / 2, 3.0), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, 3.0));
  g.add(kutu(0.5, 0.3, 3.0 - zr + 0.6, M.govde, 0, z0 + 0.15, (3.0 + zr) / 2));
}
/* the body on that back: hips on the seat, the trunk along it, the legs bent with the feet on the floor */
function egimYat(m, inc, ayZ = 3.3) {
  const { C, dir, n, z0 } = egimBank(m, inc);
  const H = C.clone().addScaledVector(dir, SIRT_L).addScaledVector(n, m.kiz ? 0.85 : 0.8);
  const on = -90 + inc;
  m.don('root', on);
  const ORTA = V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
  const r = m.h('root').clone().sub(ORTA).applyAxisAngle(V(1, 0, 0), on * D);
  m.k.root.position.copy(H.clone().add(r));
  m.don('spine03', 3);
  m.don('spine01', m.kiz ? 12 : 4);
  m.don('kuyruk0', -60, -70, 0);
  if (m.kiz) m.don('sac0', -70, 0, 25);
  kurek(m, -4, -8);
  for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + ayZ), V(0.45 * s, 1, 0.2), 14 * s * D);
  return { H, dir, n, z0 };
}
/* the palm turns from a neutral grip (u along z) to a palm-up one (u along x) with don 0..1 */
const curlU = (s, don) => V(-kar(0.2, 1, don) * s, 0, kar(-1, 0, don)).normalize();

/* ---------------------------------------------------------------- curls */
const ez_curl = { ...A2.bb_curl, kur: ezBar };

const incline_curl = {
  tempo: [1.3, 0.3, 2.0, 0.4],
  kamera: [1.0, 6.4, 7.4, -1.2, 9.4],
  kapak: [0.9, 1.2],
  kur(m) {
    const e = kurDb();
    egimKur(e.g, m, 58);
    return e;
  },
  poz(m, d, t, e) {
    egimYat(m, 58);
    m.don('neck01', 14);
    const a = kar(6, 138, d) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const { E, p } = elGrip(m, S, V(0.1 * s, -1, -0.2), V(0.02 * s, -Math.cos(a), Math.sin(a)));
      const u = curlU(s, yum(Math.min(1, d * 1.6)));
      tutDirsek(m, q, S, E.clone().add(V(0, 0, -0.5)), p, u, V(0.02 * s, -Math.cos(a), Math.sin(a)));
      dbKoy(m, e, i, q, u);
    });
    m.yumruk(1);
    bakis(m, 10);
  },
};

/* a seated curl over a sloping arm pad (a preacher bench; with a lever and two handles, a machine) */
function padCurl(lever) {
  const PAD = 52 * D;
  const ua = V(0, -Math.sin(PAD), Math.cos(PAD));
  const up = V(0, Math.cos(PAD), Math.sin(PAD));
  return {
    tempo: [1.3, 0.3, 2.0, 0.4],
    kamera: [0.9, 6.6, 7.0, 1.4, 8.6],
    kapak: [0.9, 1.0],
    kur(m) {
      const e = lever ? { g: new T.Group() } : ezBar(m);
      const z0 = m.j.zemin;
      e.oy = m.h('lowerleg01.L').y + 0.1;
      e.z0 = z0;
      koltuk(e.g, z0, e.oy, -0.3);
      e.pad = dolgu(lever ? 3.8 : 4.2, 1, 0.8);
      e.post = boru(0.3, M.govde);
      e.g.add(e.pad, e.post);
      if (lever) {
        e.lv = IKI.map(() => ({ arm: boru(0.3, M.govde), cap: sil(0.55, 0.9, M.koyu, 0, 0, 0, 'x'), cross: boru(0.17, M.celik), post: boru(0.4, M.koyu) }));
        for (const l of e.lv) e.g.add(...Object.values(l));
      }
      return e;
    },
    poz(m, d, t, e) {
      otur(m, 26, e.oy, -0.9);
      kurek(m, 0, -2);
      const [l1, l2] = kol(m);
      const a = kar(0.1, 118, d) * D;
      const gx = lever ? 1.5 : m.kiz ? 1.45 : 1.8;
      const Gs = [];
      let a0, a1;
      IKI.forEach(([q, s]) => {
        const S = omuz(m, q);
        const E = S.clone().addScaledVector(V(0.05 * s, ua.y, ua.z).normalize(), l1);
        const fd = V(0, Math.sin(-PAD + a), Math.cos(-PAD + a));
        const G = E.clone().addScaledVector(fd, l2 + 0.85);
        G.x = gx * s;
        tutDirsek(m, q, S, E.clone().add(V(0, -1.2, 0)), G, V(-s, 0, 0), fd);
        Gs.push(G);
        if (s > 0) [a0, a1] = [S.clone().addScaledVector(ua, -1.0), E.clone().addScaledVector(ua, 0.9)];
      });
      m.yumruk(1);
      bakis(m, -8);
      kuyruk(m, t, 20);
      sac(m, 4, t);
      /* the pad under the upper arms */
      const w = e.pad;
      yasla(w, a0, a1, up.clone().negate(), 0.8);
      w.scale.set(1, a0.distanceTo(a1), 1);
      w.position.addScaledVector(up, -0.35);
      bagla(e.post, a1.clone().addScaledVector(up, -1.2), V(0, e.z0 + 0.1, a1.z + 0.4));
      if (lever) {
        IKI.forEach(([q, s], i) => {
          const l = e.lv[i];
          const Pv = V(3.9 * s, a1.y + 0.2, a1.z - 0.3);
          const Hd = V(3.9 * s, Gs[i].y, Gs[i].z);
          l.cap.position.copy(Pv);
          bagla(l.arm, Pv, Hd);
          bagla(l.cross, Hd, Gs[i]);
          bagla(l.post, V(Pv.x, e.z0 + 0.1, Pv.z), Pv);
        });
      } else e.bar.position.copy(Gs[0]).setX(0);
    },
  };
}
const preacher = padCurl(false);
const curl_m = padCurl(true);


/* ---------------------------------------------------------------- cable kit */
/* a weight stack tower (uprights, rods, plates, a pulley at height hp whose cable leaves toward fz); the top nk plates rise */
function ct(g, z0, x, z, hp, fz, h = 15.5, nk = 4, n = 13) {
  const ust = z0 + h;
  for (const s of [1, -1]) g.add(kutu(0.4, h, 0.5, M.govde, x + s * 1.5, z0 + h / 2, z), sil(0.07, h - 1.2, M.celik, x + s * 0.6, z0 + h / 2, z, 'y'));
  g.add(kutu(3.4, 0.5, 0.7, M.govde, x, ust, z), kutu(4.0, 0.4, 2.8, M.govde, x, z0 + 0.2, z + 0.5), kutu(2.4, 0.5, 1.4, M.govde, x, ust + 0.5, z));
  g.add(sil(0.55, 0.3, M.koyu, x, ust - 0.55, z + 0.55));
  const sk = new T.Group();
  for (let i = 0; i < n; i++) (i < nk ? sk : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, x, z0 + 0.9 + (n - 1 - i) * 0.4, z));
  const kb = tel();
  g.add(sk, kb, kutu(1.2, 0.8, 0.5, M.koyu, x, hp, z + fz * 0.9), sil(0.45, 0.3, M.celik, x, hp, z + fz * 0.9, 'x'));
  return { sk, kb, x, z, py: ust - 0.55, top: z0 + 0.9 + (n - 1) * 0.4 + 0.2, p: V(x, hp, z + fz * 0.9), L0: null };
}
/* the cable from a to the tower's pulley; the stack rises with what the cable gains */
function halat(k, c, a) {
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
const addRope = (g, r) => g.add(r.j, ...r.c, ...r.kn);
/* a cable tower with a rope on it */
function kurIp(z, hp, fz, h) {
  return (m) => {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, 0, z, z0 + hp, fz, h);
    const r = rope();
    addRope(g, r);
    const cab = tel();
    g.add(cab);
    return { g, k, r, cab, z0 };
  };
}
/* a tower on each side, a handle on each cable */
function kurYan(x, z, hp, fz) {
  return (m) => {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const ks = [1, -1].map((s) => ct(g, z0, x * s, z, z0 + hp, fz));
    const hd = IKI.map(() => ({ c: tel(), h: sil(0.2, 1.3, M.celik, 0, 0, 0, 'y') }));
    for (const x of hd) g.add(x.c, x.h);
    return { g, ks, hd, z0 };
  };
}
/* standing, feet apart, the trunk leaned by on */
function dur(m, on = 2, gen = 1.7, z = 0.1) {
  govde(m, on, 0.12, z);
  ayakta(m, m.kiz ? gen * 0.85 : gen, 10, 0);
}

const cable_hammer = {
  tempo: [1.4, 0.4, 1.9, 0.4],
  kamera: [1.25, 9.4, 9.2, 3.6, 10.6],
  kapak: [0.85, 1.25],
  kur: kurIp(9.6, 1.3, -1),
  poz(m, d, t, e) {
    dur(m, -2);
    m.don('spine02', -1);
    kurek(m, -4, -4);
    const a = kar(6, 140, d) * D;
    const Gs = [];
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const yon = V(-0.1 * s, -Math.cos(a), Math.sin(a));
      const { E, p } = elGrip(m, S, V(0.15 * s, -1, 0.1), yon, 0.9);
      p.x = (m.kiz ? 1.1 : 1.3) * s;
      p.z = Math.max(p.z, bacakOnu(m, p.y, S, 0.9));
      tutDirsek(m, q, S, E, p, V(0.1 * s, 0, -1), yon);
      Gs.push(p);
    });
    m.yumruk(1);
    bakis(m, 3);
    const J = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5).add(V(0, -0.15, 1.2));
    ropePoz(e.r, J, Gs);
    halat(e.k, e.cab, J);
    kuyruk(m, t, 3);
    sac(m, 0, t);
  },
};

/* ---------------------------------------------------------------- seated with a dumbbell on the thigh */
/* the legs at the bench and the left elbow's rest on the thigh: returns the points of the thighs */
function oturBacak(m, oy, zh, gen) {
  const [l1] = [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L'))];
  const dz = l1 - 0.35;
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), zh + dz + 0.1), V(0.3 * s, 1, 1.2), 14 * s * D);
}
const conc_curl = {
  tempo: [1.3, 0.3, 2.0, 0.4],
  kamera: [0.95, 6.2, 7.4, 1.6, 8.6],
  kapak: [0.9, 1.0],
  kur(m) {
    const e = kurDb();
    e.ds[1].visible = false;
    e.oy = m.h('lowerleg01.L').y + 0.1;
    e.z0 = m.j.zemin;
    koltuk(e.g, e.z0, e.oy, -0.3, 3.4, 4.4);
    return e;
  },
  poz(m, d, t, e) {
    const zh = -0.5;
    const alcal = m.h('upperleg01.L').y - e.oy - 0.05;
    const gen = m.kiz ? 3.0 : 3.4;
    m.sifirla();
    govde(m, 40, alcal, zh - m.h('upperleg01.L').z);
    oturBacak(m, e.oy, zh, gen);
    const H = m.dp('upperleg01.L');
    const K = m.dp('lowerleg01.L');
    /* the elbow against the thigh's inner face (not on top of it), so the forearm hangs between the knees */
    const Ef = (S) => {
      const z = S.z - 0.2;
      const f = Math.min(1, Math.max(0, (z - H.z) / (K.z - H.z)));
      return thighPoint(H, K, z, kar(H.x, K.x, f) - (m.kiz ? 0.8 : 0.9), 0.9);
    };
    const key = 'conc' + (m.kiz ? 1 : 0);
    m.a5 ??= {};
    m.a5[key] ??= egilKadar(m, Ef, alcal, zh - m.h('upperleg01.L').z, 20, 85);
    m.sifirla();
    govde(m, m.a5[key], alcal, zh - m.h('upperleg01.L').z);
    m.don('spine03', -3);
    oturBacak(m, e.oy, zh, gen);
    kurek(m, 0, -2);
    const E = Ef(omuz(m, '.L'));
    /* the free hand on the other thigh */
    const HR = m.dp('upperleg01.R');
    const KR = m.dp('lowerleg01.R');
    const P = HR.clone().lerp(KR, 0.7).add(V(0, 1.35, 0));
    m.tut('.R', P, V(-1, 0, 0.1), V(0, 0, 1), V(-0.6, 0.2, -1));
    const S = omuz(m, '.L');
    const a = kar(5, 128, d) * D;
    const yon = V(-0.05, -Math.cos(a), Math.sin(a));
    const [, l2] = kol(m);
    const G = E.clone().addScaledVector(yon.clone().normalize(), l2 + 0.85);
    const u = curlU(1, yum(Math.min(1, d * 1.6)));
    tutDirsek(m, '.L', S, E, G, u, yon);
    dbKoy(m, e, 0, '.L', u);
    m.yumruk(1, '.L');
    m.yumruk(0.2, '.R');
    bakis(m, -m.a5[key] * 0.45);
    kuyruk(m, t, 30);
    sac(m, -m.a5[key] * 0.5, t);
  },
};

/* a wrist curl with the forearms on the thighs, the hands hanging over the knees (rev: palms down, extension) */
function bilekCurl(rev) {
  return {
    tempo: [1.0, 0.3, 1.5, 0.4],
    kamera: [1.0, 6.0, 7.2, 1.8, 8.6],
    kapak: [0.5, 1.0],
    kur(m) {
      const e = kurDb();
      e.oy = m.h('lowerleg01.L').y + 0.1;
      e.z0 = m.j.zemin;
      koltuk(e.g, e.z0, e.oy, -0.3, 3.4, 4.4);
      return e;
    },
    poz(m, d, t, e) {
      const zh = -0.5;
      const alcal = m.h('upperleg01.L').y - e.oy - 0.05;
      const [, l2] = kol(m);
      m.sifirla();
      govde(m, 30, alcal, zh - m.h('upperleg01.L').z);
      oturBacak(m, e.oy, zh, m.kiz ? 1.45 : 1.65);
      const H = m.dp('upperleg01.L');
      const K = m.dp('lowerleg01.L');
      const gx = m.kiz ? 1.35 : 1.6;
      const Ef = (S) => thighPoint(H, K, S.z - 0.2, gx, 1.15);
      const key = 'wrist' + (m.kiz ? 1 : 0);
      m.a5 ??= {};
      m.a5[key] ??= egilKadar(m, Ef, alcal, zh - m.h('upperleg01.L').z, 15, 80);
      m.sifirla();
    govde(m, m.a5[key], alcal, zh - m.h('upperleg01.L').z);
      oturBacak(m, e.oy, zh, m.kiz ? 1.45 : 1.65);
      m.don('spine03', -4);
      kurek(m, 0, -2);
      const E = Ef(omuz(m, '.L'));
      const W = V(gx, E.y - 0.1, E.z + l2);
      const th = (rev ? kar(-40, 48, d) : kar(-58, 40, d)) * D;
      const f = V(0, Math.sin(th), Math.cos(th));
      IKI.forEach(([q, s], i) => {
        const u = V((rev ? 1 : -1) * s, 0, 0);
        const Wq = V(gx * s, W.y, W.z);
        tutBilek(m, q, Wq, u, f, V(0.5 * s, 0.7, -1));
        dbKoy(m, e, i, q, u);
      });
      m.yumruk(1);
      bakis(m, -m.a5[key] * 0.5);
      kuyruk(m, t, 30);
      sac(m, -m.a5[key] * 0.5, t);
    },
  };
}
const wrist_curl = bilekCurl(false);
const rev_wrist = bilekCurl(true);


/* ---------------------------------------------------------------- bent rows with a bar */
/* the trunk bent with soft knees, feet planted */
function egil(m, on, alcal, z, gen = 1.7) {
  govde(m, on, alcal, z);
  m.don('spine03', -3);
  m.don('spine01', -3);
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), 0), V(0.2 * s, 0, 1), 8 * s * D);
}
/* how far a grip hangs from the shoulder with the arm straight (overhand) */
function erim(m) {
  if (!m.a5erim) {
    m.sifirla();
    const S = omuz(m, '.L');
    m.tut('.L', S.clone().add(V(0, -50, 0)), V(1, 0, 0), V(0, -1, 0), V(0.6, 0.1, -1));
    m.a5erim = m.dp('wrist.L', m.el('.L').g.clone()).distanceTo(S);
    m.sifirla();
  }
  return m.a5erim;
}
/* a Smith machine's two posts and carriages around a bar that moves along the line p0 to p1 (the track runs on past both) */
function smithKur(e, m) {
  const g = e.g;
  e.rl = IKI.map(() => boru(0.28, M.celik));
  e.po = IKI.map(() => kutu(0.8, 0.5, 1.6, M.govde, 0, 0, 0));
  e.ca = IKI.map(() => kutu(0.9, 1.5, 1.3, M.govde, 0, 0, 0));
  e.ust = IKI.map(() => kutu(0.8, 0.5, 1.6, M.govde, 0, 0, 0));
  g.add(...e.rl, ...e.po, ...e.ca, ...e.ust);
  e.z0 = m.j.zemin;
}
function smithPoz(e, p0, p1, bar, ymax = 19) {
  const u = p1.clone().sub(p0);
  const k = (y) => p0.clone().addScaledVector(u, (y - p0.y) / (Math.abs(u.y) < 1e-3 ? 1e-3 : u.y));
  const lo = Math.abs(u.y) < 1e-3 ? V(p0.x, e.z0 + 0.3, p0.z) : k(e.z0 + 0.3);
  const hi = Math.abs(u.y) < 1e-3 ? V(p0.x, ymax, p0.z) : k(ymax);
  IKI.forEach(([q, s], i) => {
    const x = 11.7 * s;
    const a = lo.clone().setX(x);
    const b = hi.clone().setX(x);
    bagla(e.rl[i], a, b);
    e.po[i].position.copy(a);
    e.ust[i].position.copy(b);
    e.ca[i].position.set(x - 0.3 * s, bar.y, bar.z);
  });
}
/* a move run through its own track: the Smith version of a bar move */
function smithOl(base, ek = {}) {
  return {
    ...base,
    ...ek,
    kur(m) {
      const e = base.kur(m);
      smithKur(e, m);
      return e;
    },
    poz(m, d, t, e) {
      if (!e.yol) {
        e.yol = [0, 1].map((x) => {
          m.sifirla();
          base.poz(m, x, t, e);
          return e.bar.position.clone();
        });
        m.sifirla();
      }
      base.poz(m, d, t, e);
      smithPoz(e, e.yol[0], e.yol[1], e.bar.position);
    },
  };
}
const halter2 = (m) => {
  erim(m);
  const g = new T.Group();
  const bar = halter();
  g.add(bar);
  return { g, bar };
};
const pendlay = {
  tempo: [0.8, 0.3, 1.2, 0.8],
  kamera: [1.15, 6.6, 7.6, 0.4, 9.6],
  kapak: [1, 1.15],
  kur: halter2,
  poz(m, d, t, e) {
    const on = 82;
    const L = erim(m) * 0.998;
    const y0 = m.j.zemin + 2.3;
    m.sifirla();
    egil(m, on, 1.5, -1.6);
    const da = omuz(m, '.L').y - (y0 + L);
    m.sifirla();
    egil(m, on, 1.5 + da, -1.6);
    kurek(m, kar(0, -3, d), kar(6, -12, d));
    const S = omuz(m, '.L');
    const gx = m.kiz ? 2.05 : 2.6;
    const hedef = m.tasi('spine04', 0, 3.6, m.kiz ? 2.1 : 2.2);
    const dd = yum(d);
    const z = Math.max(S.z + 0.1, bacakOnu(m, y0, S, 1.0));
    const p = V(0, kar(Math.min(y0, S.y - L), hedef.y, dd), kar(z, hedef.z + 0.1, dd));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, -1, 0), V(0.55 * s, kar(0.1, 0.6, d), -1));
    m.yumruk(1);
    bakis(m, -on * 0.45);
    e.bar.position.copy(p);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.75, t);
  },
};
const smith_row = smithOl(A2.bb_row, { kamera: [1.05, 7.4, 9.2, 0.4, 12.4] });
const row_otur_m = { ...A3.row_m };

/* ---------------------------------------------------------------- prone on a high bench: the seal row */
const seal_row = {
  tempo: [1.1, 0.4, 1.6, 0.4],
  kamera: [1.35, 7.2, 8.6, 0.8, 11.0],
  kapak: [1, 1.35],
  kur(m) {
    erim(m);
    const g = new T.Group();
    const z0 = m.j.zemin;
    const top = z0 + 8.6;
    /* long enough to carry the legs down to the ankles */
    g.add(dolgu(2.8, 0.7, 17.4, 0, top - 0.35, -3.0));
    for (const z of [-10.2, 4.4]) g.add(kutu(0.5, top - 0.7 - z0, 0.5, M.govde, 0, (top - 0.7 + z0) / 2, z), kutu(3.2, 0.3, 0.6, M.govde, 0, z0 + 0.15, z));
    g.add(kutu(0.5, 0.3, 14.6, M.govde, 0, top - 0.85, -2.9));
    const bar = halter();
    g.add(bar);
    return { g, bar, top };
  },
  poz(m, d, t, e) {
    m.don('root', 90);
    m.k.root.position.set(0, e.top + (m.kiz ? 1.05 : 1.2), -3.8);
    m.don('spine03', -4);
    m.don('spine01', -4);
    kurek(m, kar(0, -3, d), kar(8, -14, d));
    const S = omuz(m, '.L');
    const L = erim(m) * 0.998;
    const gx = m.kiz ? 2.45 : 3.0;
    const y0 = S.y - L;
    const y1 = e.top - 1.0;
    const p = V(0, kar(y0, y1, d), S.z + 0.15);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, -1, 0), V(0.5 * s, kar(-0.2, 1, d), -0.7));
    m.yumruk(1);
    bakis(m, -32);
    e.bar.position.copy(p);
    kuyruk(m, t, -20);
    sac(m, -40, t);
  },
};

/* ---------------------------------------------------------------- chest supported T-bar */
const tbar_m = {
  tempo: [1.1, 0.4, 1.6, 0.4],
  kamera: [1.2, 6.6, 8.0, 3.4, 10.4],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const pad = dolgu(3.6, 1, 0.9);
    const post = boru(0.4, M.govde);
    const bar = boru(0.16);
    const plates = new T.Group();
    plates.add(plaka(1.7, 0.5, M.lastik, 0), plaka(1.7, 0.5, M.mavi, 0.62));
    const cross = kutu(2.3, 0.2, 0.2, M.celik, 0, 0, 0);
    const pivot = sil(0.5, 3.2, M.koyu, 0, z0 + 0.9, 13.2, 'x');
    g.add(pad, post, bar, plates, cross, pivot, kutu(5, 0.35, 5.5, M.govde, 0, z0 + 0.18, -0.2), kutu(1.0, 1.0, 3.0, M.govde, 0, z0 + 0.5, 12.6));
    return { g, pad, post, bar, plates, cross, z0 };
  },
  poz(m, d, t, e) {
    const on = 50;
    govde(m, on, 0.9, -1.0);
    m.don('spine03', -3);
    for (const [q, s] of IKI) m.bacak(q, V(1.7 * s, ayakY(m), -1.2), V(0.2 * s, 0, 1), 10 * s * D);
    kurek(m, kar(0, -3, d), kar(8, -14, d));
    const S = omuz(m, '.L');
    const L = erim(m);
    /* the chest pad against the front of the chest */
    const c0 = m.tasi('spine01', 0, 3.0, 1.9);
    const c1 = m.tasi('spine01', 0, 6.2, 1.9);
    const nf = c1.clone().sub(c0).normalize();
    const nrm = V(0, nf.z, -nf.y).multiplyScalar(-1);
    yasla(e.pad, c0, c1, nrm, 0.9);
    e.pad.scale.set(1, c0.distanceTo(c1) * 1.0, 1);
    const pc = e.pad.position.clone();
    bagla(e.post, pc.clone().add(V(0, -0.8, 0.2)), V(0, e.z0 + 0.3, pc.z + 1.6));
    const gx = m.kiz ? 0.95 : 1.1;
    const y0 = S.y - Math.sqrt(Math.max(1, (L * 0.99) ** 2 - gx * gx - 0.3));
    /* the pull ends just under the pad's lower edge (the handle never goes into the pad or the chest) */
    const top = c0.clone().add(V(0, -1.3, -0.5));
    const p = V(0, kar(y0, top.y, yum(d)), kar(S.z + 0.35, top.z, yum(d)));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(0.05 * s, 0, -1), V(0, -1, 0), V(0.9 * s, kar(0, 0.4, d), -1));
    m.yumruk(1);
    bakis(m, -on * 0.5);
    /* the lever from the pivot at the front to the handle, the plates just past it */
    const Pv = V(0, e.z0 + 0.9, 13.2);
    const dir = p.clone().sub(Pv).normalize();
    bagla(e.bar, Pv, p.clone().addScaledVector(dir, 0.7));
    e.plates.position.copy(Pv).addScaledVector(dir, 3.2);
    e.plates.quaternion.setFromUnitVectors(V(1, 0, 0), dir);
    e.cross.position.copy(p);
    kuyruk(m, t, 20);
    sac(m, -20, t);
  },
};

/* ---------------------------------------------------------------- shrugs */
/* a straight bar hanging in front of the thighs, the shoulders up and down */
function barBoy(m, S, gx, ek = 0.95) {
  const L = erim(m) * 0.998;
  const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
  const z = bacakOnu(m, y0, S, ek);
  const y = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z - S.z) ** 2));
  return V(0, y, z);
}
const smith_shrug = smithOl(
  {
    tempo: [0.9, 0.5, 1.5, 0.35],
    kamera: [1.0, 9.2, 9.0, 0.4, 12.4],
    kapak: [1, 1.0],
    kur: halter2,
    poz(m, d, t, e) {
      govde(m, 1, 0.12, 0.05);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(-4, 22, d), 0);
      const S = omuz(m, '.L');
      const gx = m.kiz ? 2.05 : 2.6;
      const p = barBoy(m, S, gx, 0.95);
      for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0, -1));
      m.yumruk(1);
      bakis(m, 0);
      e.bar.position.copy(p);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  { kamera: [1.0, 9.2, 9.0, 0.4, 12.4] }
);
const cable_shrug = {
  tempo: [0.9, 0.5, 1.5, 0.35],
  kamera: [0.5, 9.2, 9.2, 0.4, 11.4],
  kapak: [1, 0.5],
  kur: kurYan(9.2, 0, 1.3, 1),
  poz(m, d, t, e) {
    govde(m, 1, 0.12, 0.05);
    ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
    kurek(m, kar(-4, 22, d), 0);
    const L = boy(m) * 0.985 + 0.85;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const G = S.clone().add(V(0.45 * s, -L, 0.15));
      m.tut(q, G, V(0, 0, -1), V(0, -1, 0), V(0.6 * s, 0, -1));
      e.hd[i].h.position.copy(G);
      e.hd[i].h.rotation.x = Math.PI / 2;
      halat(e.ks[i], e.hd[i].c, G.clone().add(V(0, 0.2, 0.7)));
    });
    m.yumruk(1);
    bakis(m, 0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};


/* ---------------------------------------------------------------- standing and seated presses */
/* the overhead press with a bar (and the same on the Smith machine's rails): bar from the collarbones up past the face to over the mid-foot */
const ohp_bb = {
  tempo: [1.5, 0.35, 1.5, 0.45],
  kamera: [0.9, 10.2, 10.6, 0.6, 11.6],
  kapak: [0.6, 1.0],
  kur: halter2,
  poz(m, d, t, e) {
    govde(m, -2 - 3 * Math.sin(Math.PI * Math.min(1, d * 1.3)), 0.1, 0.05);
    ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
    kurek(m, kar(0, 15, yum(d)), 0);
    const S = omuz(m, '.L');
    const L = erim(m) * 0.998;
    const gx = m.kiz ? 2.2 : 2.75;
    const yT = S.y + Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
    const dz = yum(Math.max(0, (d - 0.4) / 0.6));
    const p = V(0, kar(S.y + 0.55, yT, d), kar(S.z + 1.25, 0.15, dz));
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.1), V(0.5 * s, kar(-1, -0.4, d), kar(0.4, -1, dz)));
    m.yumruk(1);
    bakis(m, -20 * Math.sin(Math.PI * Math.min(1, d * 1.5)));
    e.bar.position.copy(p);
    kuyruk(m, t, 6);
    sac(m, 3, t);
  },
};

/* a seat with an upright back pad and a Smith machine's vertical track in front of the face */
const smith_ohp = {
  tempo: [1.5, 0.35, 1.5, 0.45],
  kamera: [0.9, 6.6, 9.4, 0.8, 12.4],
  kapak: [0.6, 1.0],
  kur(m) {
    const e = halter2(m);
    smithKur(e, m);
    e.oy = m.h('lowerleg01.L').y + 0.1;
    e.z0 = m.j.zemin;
    koltuk(e.g, e.z0, e.oy, -0.3, 3.2, 3.8);
    e.sirt = dolgu(3.4, 1, 0.8);
    e.dik = boru(0.3, M.govde);
    e.g.add(e.sirt, e.dik);
    return e;
  },
  poz(m, d, t, e) {
    otur(m, -8, e.oy, -0.3);
    kurek(m, kar(0, 14, yum(d)), 0);
    const S = omuz(m, '.L');
    const L = erim(m) * 0.998;
    const gx = m.kiz ? 2.45 : 3.0;
    const yT = S.y + Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - 4));
    const z = S.z + 2.0;
    const p = V(0, kar(S.y + 0.6, yT, d), z);
    for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.1), V(0.5 * s, -1, kar(0.4, -0.6, d)));
    m.yumruk(1);
    bakis(m, -14 * Math.sin(Math.PI * Math.min(1, d * 1.4)));
    e.bar.position.copy(p);
    kuyruk(m, t, 30);
    sac(m, 4, t);
    /* the back pad behind the trunk */
    const a = m.tasi('root', 0, 0.2, -1.9);
    const b = m.tasi('spine01', 0, 6.6, -1.5);
    yasla(e.sirt, a, b, V(0, 0, -1), 0.8);
    e.sirt.scale.set(1, a.distanceTo(b), 1);
    bagla(e.dik, a.clone().add(V(0, -0.6, -1.1)), V(0, e.z0 + 0.1, a.z - 1.5));
    smithPoz(e, V(0, 0, z), V(0, 1, z), p, 18);
  },
};

const arnold = {
  tempo: [1.6, 0.35, 1.6, 0.45],
  kamera: [0.7, 10.2, 10.0, 0.6, 10.6],
  kapak: [0.5, 0.8],
  kur: kurDb,
  poz(m, d, t, e) {
    govde(m, -2, 0.1, 0.05);
    ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
    kurek(m, kar(0, 15, d), 0);
    const L = boy(m);
    const th = yum(Math.min(1, d * 1.5)) * Math.PI;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const p = V(S.x + kar(0.6, 0.55, yum(d)) * s, S.y + kar(1.1, L + 0.6, d), S.z + kar(1.7, 0.1, d));
      /* palms toward the face at the bottom, forward at the top */
      const u = V(-s * Math.cos(th), 0, -Math.sin(th) + 0.1 * Math.sin(th) * 0).normalize();
      m.tut(q, p, u, V(0.03 * s, 1, 0), V(kar(0.3, 0.9, d) * s, -1, kar(1, 0.25, d)));
      dbKoy(m, e, i, q, u);
    });
    m.yumruk(1);
    bakis(m, -3);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

/* ---------------------------------------------------------------- landmine: a bar's end held at the shoulder, its other end turning on a floor pivot ahead */
function mineKur(zp, x = 0, r = 1.6) {
  return (m) => {
    erim(m);
    const g = new T.Group();
    const z0 = m.j.zemin;
    const bar = boru(0.16);
    const plates = new T.Group();
    plates.add(plaka(r, 0.5, M.lastik, 0), plaka(r, 0.5, M.mavi, 0.62));
    g.add(bar, plates, sil(0.45, 1.6, M.koyu, x, z0 + 0.6, zp, 'x'), kutu(1.2, 0.8, 1.6, M.govde, x, z0 + 0.4, zp + 0.3));
    return { g, bar, plates, z0, Pv: V(x, z0 + 0.6, zp) };
  };
}
function minePoz(e, p, beyond = 0.6, plat = 1.6) {
  const dir = p.clone().sub(e.Pv).normalize();
  bagla(e.bar, e.Pv, p.clone().addScaledVector(dir, beyond));
  e.plates.position.copy(p).addScaledVector(dir, -plat);
  e.plates.quaternion.setFromUnitVectors(V(1, 0, 0), dir);
  return dir;
}
/* the other hand on the hip */
function kalcaEl(m, q, s) {
  const H = m.dp('upperleg01' + q);
  m.tut(q, H.clone().add(V(1.3 * s, 1.3, 0.1)), V(0, 0, 1), V(0, -1, 0.3), V(1 * s, 0.3, -1));
}
/* a split stance, left foot forward */
function ayrik(m, on, alcal, hz, zf = 1.6, zb = -1.5, gx = 1.4) {
  govde(m, on, alcal, hz);
  m.bacak('.L', V(gx, ayakY(m), zf), V(0.15, 1, 0.5), 8 * D);
  m.bacak('.R', V(-gx, ayakY(m), zb), V(-0.15, 1, 0.5), -8 * D);
}
const landmine_press = {
  tempo: [1.3, 0.3, 1.7, 0.4],
  kamera: [0.95, 10.0, 10.2, 3.6, 11.2],
  kapak: [0.7, 1.0],
  kur: mineKur(15.5, 0, 1.05), // small plates, so they stay clear of the face at the top
  poz(m, d, t, e) {
    ayrik(m, 6, 0.3, 0, 1.8, -1.6);
    m.don('spine02', -3);
    kurek(m, kar(0, 12, d), 0);
    const S = omuz(m, '.L');
    const L = erim(m) * 0.99;
    const up = 52 * D;
    const top = S.clone().add(V(0.3, 0, 0)).addScaledVector(V(0, Math.sin(up), Math.cos(up)), L);
    const bot = S.clone().add(V(0.5, 0.2, 1.3));
    const p = bot.clone().lerp(top, yum(d));
    const dir = minePoz(e, p, 0.5, 3.3);
    m.tut('.L', p, dir.clone().multiplyScalar(-1), V(0, 1, 0.2), V(0.9, kar(-1, -0.2, d), -0.6));
    kalcaEl(m, '.R', -1);
    m.yumruk(1);
    bakis(m, -8);
    kuyruk(m, t, 6);
    sac(m, 3, t);
  },
};

/* the Meadows row: the bar's end beside the knee, its pivot far out at the left */
const meadows_row = {
  tempo: [1.0, 0.3, 1.7, 0.4],
  kamera: [0.85, 7.0, 9.2, 2.6, 13.4],
  kapak: [1, 0.9],
  kur: mineKur(0, 16.5),
  poz(m, d, t, e) {
    const on = 52;
    egil(m, on, 0.7, -1.2, 1.9);
    kurek(m, kar(0, -3, d), kar(6, -12, d));
    const S = omuz(m, '.L');
    const L = erim(m) * 0.99;
    const gx = S.x + 0.4;
    const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
    const hip = m.tasi('root', 0, 0.6, 0);
    const p = V(gx + 0.5, kar(y0 + 0.2, hip.y + 2.0, yum(d)), kar(S.z + 0.4, S.z - 0.7, yum(d)));
    e.Pv.z = p.z;
    const dir = minePoz(e, p, 0.4, 1.5);
    m.tut('.L', p, V(1, 0, 0), V(0, -1, 0), V(0.5, kar(0, 0.8, d), -1));
    const HR = m.dp('upperleg01.R');
    m.tut('.R', HR.clone().add(V(-0.9, 1.9, 1.7)), V(0, 0, 1), V(0, -1, 0.3), V(-0.8, 0.3, -1));
    m.yumruk(1);
    bakis(m, -on * 0.4);
    kuyruk(m, t, -on * 0.5);
    sac(m, -on * 0.7, t);
  },
};

/* ---------------------------------------------------------------- upright rows */
function uprightRow(kablo) {
  return {
    tempo: [1.1, 0.35, 1.7, 0.4],
    kamera: [kablo ? 1.0 : 0.6, 9.6, 9.0, 1.6, 10.4],
    kapak: [1, 0.6],
    kur(m) {
      if (!kablo) return ezBar(m);
      const g = new T.Group();
      const z0 = m.j.zemin;
      const k = ct(g, z0, 0, 9.6, z0 + 1.3, -1);
      const bar = new T.Group();
      bar.add(sil(0.13, 3.2, M.celik, 0, 0, 0), sil(0.19, 1.0, M.lastik, 0.9, 0, 0), sil(0.19, 1.0, M.lastik, -0.9, 0, 0));
      const cab = tel();
      g.add(bar, cab);
      return { g, k, bar, cab, z0 };
    },
    poz(m, d, t, e) {
      govde(m, 1, 0.12, 0.05);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(-3, 10, d), 0);
      const S = omuz(m, '.L');
      const gx = m.kiz ? 1.05 : 1.25;
      const p0 = barBoy(m, S, gx, 0.9);
      const hedef = m.tasi('spine01', 0, 4.5, 2.35);
      const dd = yum(d);
      const p = V(0, kar(p0.y, hedef.y, dd), kar(p0.z, hedef.z, dd));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, -1, 0.1), V(kar(0.7, 1.3, d) * s, kar(0, 2.2, d), -0.2));
      m.yumruk(1);
      bakis(m, 0);
      e.bar.position.copy(p);
      if (kablo) halat(e.k, e.cab, p.clone().add(V(0, 0, 0.25)));
      kuyruk(m, t);
      sac(m, 0, t);
    },
  };
}
const upright_row = uprightRow(false);
const cable_upright = uprightRow(true);


/* ---------------------------------------------------------------- raises and pulls on cables, the machine, the Y */
/* one tower with a handle */
function kurTek(x, z, hp, fz) {
  return (m) => {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, x, z, z0 + hp, fz);
    const h = sil(0.2, 1.3, M.celik, 0, 0, 0, 'y');
    const c = tel();
    g.add(h, c);
    return { g, k, h, c, z0 };
  };
}
const yDir = (s, a) => V(s * 0.5 * Math.sin(a), -Math.cos(a), 0.9 * Math.sin(a)).normalize();

const cable_lateral = {
  tempo: [1.1, 0.3, 1.8, 0.4],
  kamera: [0.45, 9.4, 9.2, 0.4, 11.4],
  kapak: [0.9, 0.45],
  kur: kurTek(-9.2, 0, 1.3, 1),
  poz(m, d, t, e) {
    dur(m, 3, 1.6, 0.15);
    kurek(m, kar(-5, 9, Math.max(0, (d - 0.3) / 0.7)));
    const S = omuz(m, '.L');
    const L = boy(m) * 0.975 + 0.9;
    const a = kar(5, 84, d) * D;
    const b = 22 * D;
    const yon = V(Math.sin(a) * Math.cos(b) - 0.25 * (1 - d), -Math.cos(a), Math.sin(a) * Math.sin(b)).normalize();
    const G = S.clone().addScaledVector(yon, L);
    G.z = Math.max(G.z, bacakOnu(m, G.y, S, 0.9));
    m.tut('.L', G, V(0, -1, 0), yon, V(0.3, -1, 0.2));
    kalcaEl(m, '.R', -1);
    m.yumruk(1);
    e.h.position.copy(G);
    halat(e.k, e.c, G.clone().add(V(0, 0.4, 0)));
    bakis(m, -2);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

const cable_front = {
  tempo: [1.1, 0.25, 1.9, 0.35],
  kamera: [0.55, 9.2, 9.2, 0.4, 9.4],
  kapak: [0.9, 0.7],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, 0, -6.4, z0 + 1.6, 1);
    const bar = new T.Group();
    bar.add(sil(0.13, 3.4, M.celik, 0, 0, 0), sil(0.19, 1.0, M.lastik, 1.0, 0, 0), sil(0.19, 1.0, M.lastik, -1.0, 0, 0));
    const cab = tel();
    g.add(bar, cab);
    return { g, k, bar, cab, z0 };
  },
  poz(m, d, t, e) {
    dur(m, 3, 1.7, 0.15);
    kurek(m, kar(-4, 2, d));
    const a = kar(8, 94, d) * D;
    const L = boy(m) * 0.975 + 0.9;
    const gx = m.kiz ? 1.2 : 1.35;
    let G = null;
    IKI.forEach(([q, s]) => {
      const S = omuz(m, q);
      const yon = V((gx - S.x * s) * s * 0.06, -Math.cos(a), Math.sin(a)).normalize();
      const P = S.clone().addScaledVector(yon, L);
      P.x = gx * s;
      P.z = Math.max(P.z, bacakOnu(m, P.y, S, 0.95));
      m.tut(q, P, V(s, 0, 0), yon, V(0.3 * s, -Math.sin(a), -Math.cos(a)));
      G = P;
    });
    m.yumruk(1);
    bakis(m, -2);
    e.bar.position.set(0, G.y, G.z);
    halat(e.k, e.cab, V(0, G.y - 0.1, G.z - 0.15));
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

const cable_ters_fly = {
  tempo: [1.3, 0.4, 1.8, 0.4],
  kamera: [2.5, 9.4, 9.2, 0.4, 12.6],
  kapak: [1, 2.5],
  kur: kurYan(4.8, 9.4, 13.4, -1),
  poz(m, d, t, e) {
    dur(m, 8, 1.7, -0.1);
    kurek(m, 0, kar(6, -10, d));
    const L = boy(m) * 0.95 + 0.9;
    const ph = kar(-14, 86, d) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const dir = V(s * Math.sin(ph), 0, Math.cos(ph));
      const G = S.clone().addScaledVector(dir, L);
      G.y -= 0.3;
      m.tut(q, G, V(0, -1, 0), dir, V(0.4 * s, -0.5, -1));
      e.hd[i].h.position.copy(G);
      halat(e.ks[1 - i], e.hd[i].c, G.clone().add(V(0, 0.65, 0)));
    });
    m.yumruk(1);
    bakis(m, -8);
    kuyruk(m, t, 6);
    sac(m, -8, t);
  },
};

const cable_y = {
  tempo: [1.3, 0.35, 1.9, 0.4],
  kamera: [0.5, 10.0, 10.4, 0.8, 11.6],
  kapak: [0.9, 0.5],
  kur: kurYan(9.2, 0, 1.3, 1),
  poz(m, d, t, e) {
    dur(m, 2, 1.6, 0.1);
    kurek(m, kar(-4, 14, d), 0);
    const a = kar(8, 148, d) * D;
    const L = boy(m) * 0.97 + 0.9;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const yon = yDir(s, a);
      const G = S.clone().addScaledVector(yon, L);
      G.z = Math.max(G.z, bacakOnu(m, G.y, S, 0.9));
      const u = V(0, -Math.sin(a), -Math.cos(a));
      m.tut(q, G, u, yon, V(0.4 * s, -Math.sin(a) * 0.4, -1));
      e.hd[i].h.position.copy(G);
      e.hd[i].h.quaternion.setFromUnitVectors(V(0, 1, 0), V(s * 0.0, 0.0, 1).add(V(0, 0.2, 0)).normalize());
      halat(e.ks[i], e.hd[i].c, G.clone().add(V(0, 0.2, 0.2)));
    });
    m.yumruk(1);
    bakis(m, -4 - 10 * d);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

/* external rotation: the elbow at the side, the forearm turns out from across the belly; the cable comes from the right */
const ext_rot = {
  tempo: [1.2, 0.4, 1.8, 0.4],
  kamera: [0.2, 9.4, 9.0, 0.4, 11.4],
  kapak: [1, 0.2],
  kur: kurTek(-9.2, 0, 11.3, 1),
  poz(m, d, t, e) {
    dur(m, 1, 1.6, 0.1);
    kurek(m, -3, -3);
    const S = omuz(m, '.L');
    const [l1, l2] = kol(m);
    const E = S.clone().add(V(0.35, -l1 * 0.985, 0.25));
    const psi = kar(76, -28, d) * D;
    const fd = V(-Math.sin(psi), 0, Math.cos(psi));
    const G = E.clone().addScaledVector(fd, l2 + 0.8);
    tutDirsek(m, '.L', S, E, G, V(0, -1, 0), fd);
    kalcaEl(m, '.R', -1);
    m.yumruk(1);
    e.h.position.copy(G);
    e.h.rotation.set(0, 0, 0);
    halat(e.k, e.c, G.clone().add(V(0, 0, 0)));
    bakis(m, 0);
    kuyruk(m, t);
    sac(m, 0, t);
  },
};

/* the lateral raise machine: elbows bent, the forearm pads turn the arms out */
const lat_m = {
  tempo: [1.3, 0.4, 1.8, 0.4],
  kamera: [0.45, 6.4, 7.6, 0.4, 10.8],
  kapak: [1, 0.45],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const oy = m.h('lowerleg01.L').y + 0.1;
    koltuk(g, z0, oy, -0.3, 3.0, 3.6);
    const sirt = dolgu(3.6, 8.4, 0.8, 0, oy + 4.6, -2.6);
    g.add(sirt, kutu(0.5, 8.8, 0.5, M.govde, 0, oy + 4.4, -3.4), kutu(3.2, 0.3, 0.6, M.govde, 0, z0 + 0.15, -3.4));
    const lv = IKI.map(() => ({ arm: boru(0.3, M.govde), cap: sil(0.55, 0.9, M.koyu, 0, 0, 0, 'z'), pad: boru(0.45, M.koyu), gr: boru(0.17, M.celik), post: boru(0.4, M.koyu) }));
    for (const l of lv) g.add(...Object.values(l));
    return { g, lv, oy, z0 };
  },
  poz(m, d, t, e) {
    otur(m, 0, e.oy, -0.3);
    kurek(m, kar(-3, 8, d), 0);
    const S = omuz(m, '.L');
    const [l1, l2] = kol(m);
    const a = kar(12, 84, d) * D;
    IKI.forEach(([q, s], i) => {
      const Sq = omuz(m, q);
      const E = Sq.clone().add(V(Math.sin(a) * l1 * s, -Math.cos(a) * l1, 0.1));
      const G = V(E.x - 0.3 * s * 0 + 0.5 * s * 0, E.y + 0.1, E.z + l2 + 0.55);
      G.x = E.x * 0.7 + Sq.x * 0.3;
      tutDirsek(m, q, Sq, E, G, V(0, -1, 0), V(0, 0, 1));
      const l = e.lv[i];
      const P = V((S.x + 3.6) * s, S.y + 0.2, S.z - 0.2);
      const Eo = V(E.x + 1.0 * s, E.y, E.z + 0.2);
      l.cap.position.copy(P);
      bagla(l.arm, P, Eo);
      bagla(l.pad, Eo, V(Eo.x, Eo.y, G.z));
      bagla(l.gr, G.clone().add(V(0, -0.7, 0)), G.clone().add(V(0, 0.7, 0)));
      bagla(l.post, V(P.x, e.z0 + 0.1, P.z), P);
    });
    m.yumruk(1);
    bakis(m, 0);
    kuyruk(m, t, 30);
    sac(m, 3, t);
  },
};

/* a Y raise lying face down on an inclined bench */
const y_raise = {
  tempo: [1.4, 0.4, 1.9, 0.4],
  kamera: [1.2, 5.6, 8.4, -1.4, 11.0],
  kapak: [0.9, 1.2],
  kur(m) {
    const e = kurDb();
    e.z0 = m.j.zemin;
    e.pad = dolgu(3.0, 1, 0.9);
    e.ped = boru(0.4, M.govde);
    e.ayak = boru(0.3, M.govde);
    e.g.add(e.pad, e.ped, e.ayak);
    return e;
  },
  poz(m, d, t, e) {
    const on = 38;
    const z0 = e.z0;
    const hy = z0 + 6.4;
    govde(m, on, m.h('upperleg01.L').y - hy, -3.2 - m.h('upperleg01.L').z);
    m.don('spine03', -2);
    const [l1, l2] = [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
    const az = -3.2 - Math.sqrt(Math.max(0.5, ((l1 + l2) * 0.985) ** 2 - (hy - z0 - 1.2) ** 2));
    for (const [q, s] of IKI) {
      m.bacak(q, V(1.4 * s, z0 + 1.2, az), V(0.1 * s, 0, 1), 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 62 * D));
      m.don('toe1-1' + q, -48);
    }
    kurek(m, kar(-4, 8, d), kar(6, -8, d));
    const f = V(0, -Math.sin(on * D), Math.cos(on * D));
    const c0 = m.tasi('spine04', 0, 2.0, -0.3).addScaledVector(f, 1.7);
    const c1 = m.tasi('spine01', 0, 5.9, -0.3).addScaledVector(f, 1.5);
    yasla(e.pad, c0, c1, f, 0.9);
    e.pad.scale.set(1, c0.distanceTo(c1), 1);
    bagla(e.ped, e.pad.position.clone().add(V(0, -0.5, 0.3)), V(0, z0 + 0.1, e.pad.position.z + 0.4));
    e.ayak.visible = false;
    const L = boy(m) * 0.97 + 0.85;
    const a = kar(6, 140, d) * D;
    IKI.forEach(([q, s], i) => {
      const S = omuz(m, q);
      const yon = yDir(s, a);
      const G = S.clone().addScaledVector(yon, L);
      const u = V(0, -Math.sin(a), -Math.cos(a));
      m.tut(q, G, u, yon, V(0.4 * s, -0.3, -1));
      dbKoy(m, e, i, q, u);
    });
    m.yumruk(1);
    bakis(m, -on * 0.5);
    kuyruk(m, t, -20);
    sac(m, -40, t);
  },
};

/* the pullover machine: seated, the arms straight, a lever arcs from over the head down to the waist */
const pullover_m = {
  tempo: [1.6, 0.4, 1.9, 0.3],
  kamera: [0.9, 7.0, 8.4, 0.6, 10.2],
  kapak: [1, 0.9],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const oy = m.h('lowerleg01.L').y + 0.1;
    koltuk(g, z0, oy, -0.3, 3.0, 3.6);
    const sirt = dolgu(3.4, 1, 0.8);
    const dik = boru(0.3, M.govde);
    const lv = IKI.map(() => ({ arm: boru(0.3, M.govde), cap: sil(0.55, 0.9, M.koyu, 0, 0, 0, 'x'), cross: boru(0.17, M.celik), post: boru(0.4, M.koyu) }));
    g.add(sirt, dik);
    for (const l of lv) g.add(...Object.values(l));
    return { g, sirt, dik, lv, oy, z0 };
  },
  poz(m, d, t, e) {
    otur(m, -14, e.oy, -0.3);
    kurek(m, kar(8, -4, d), kar(-4, 4, d));
    const S = omuz(m, '.L');
    const L = boy(m) * 0.975 + 0.9;
    const w = kar(128, -38, yum(d)) * D;
    const dir = V(0, Math.sin(w), Math.cos(w));
    const Gs = [];
    IKI.forEach(([q, s], i) => {
      const Sq = omuz(m, q);
      const G = Sq.clone().addScaledVector(dir, L);
      G.x = 1.5 * s;
      const u = V(0, -Math.cos(w), Math.sin(w));
      m.tut(q, G, u, dir, V(0.6 * s, -0.4, -0.3));
      Gs.push(G);
    });
    m.yumruk(1);
    bakis(m, 6);
    kuyruk(m, t, 30);
    sac(m, 4, t);
    const a = m.tasi('root', 0, 0.2, -1.9);
    const b = m.tasi('spine01', 0, 6.4, -1.6);
    yasla(e.sirt, a, b, V(0, 0, -1), 0.8);
    e.sirt.scale.set(1, a.distanceTo(b), 1);
    bagla(e.dik, a.clone().add(V(0, -0.6, -1.1)), V(0, e.z0 + 0.1, a.z - 1.6));
    IKI.forEach(([q, s], i) => {
      const l = e.lv[i];
      const P = V(4.1 * s, S.y + 0.4, S.z - 0.9);
      const Hd = V(4.1 * s, Gs[i].y, Gs[i].z);
      l.cap.position.copy(P);
      bagla(l.arm, P, Hd);
      bagla(l.cross, Hd, Gs[i]);
      bagla(l.post, V(P.x, e.z0 + 0.1, P.z), P);
    });
  },
};

const A = { ez_curl, incline_curl, preacher, curl_m, cable_hammer, conc_curl, wrist_curl, rev_wrist, pendlay, smith_row, row_otur_m, seal_row, tbar_m, smith_shrug, cable_shrug, ohp_bb, smith_ohp, arnold, landmine_press, meadows_row, upright_row, cable_upright, cable_lateral, cable_front, cable_ters_fly, cable_y, ext_rot, lat_m, y_raise, pullover_m };
export default A;
