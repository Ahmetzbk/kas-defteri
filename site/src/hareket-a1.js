/* moves, first extra set: floor and bench work. See hareket.js for how a move is read. */
import * as T from 'three';
import { V, D, kar, yum, IKI, M, sil, kutu, plaka, dambil, ayakY, kurek, boy, omuz, bakis, kuyruk, sac } from './gerec.js';

const X = V(1, 0, 0);
const ZEM = (m) => m.j.zemin;
const ORTA = (m) => V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);

/* a barbell with plates of radius r */
function barra(r = 1.7, k = 0) {
  const g = new T.Group();
  g.add(sil(0.13, 13.2 - 2 * k, M.celik, 0, 0, 0));
  for (const s of [1, -1]) g.add(sil(0.24, 4.0, M.celik, s * (8.5 - k), 0, 0), sil(0.4, 0.2, M.celik, s * (6.6 - k), 0, 0), plaka(r, 0.62, M.mavi, s * (7.1 - k)), plaka(r * 0.78, 0.42, M.lastik, s * (7.66 - k)), sil(0.36, 0.3, M.koyu, s * (8.05 - k), 0, 0));
  return g;
}
/* a flat bench along z, its pad's top at `top`, from z1 to z2 (the head end first) */
function bank(g, z0, top, z1, z2) {
  const zc = (z1 + z2) / 2;
  g.add(kutu(2.1, 0.55, z2 - z1, M.minder, 0, top - 0.28, zc), kutu(0.5, 0.3, z2 - z1 - 1.6, M.govde, 0, top - 0.7, zc));
  for (const z of [z1 + 1.1, z2 - 1.1]) g.add(kutu(0.45, top - z0 - 0.7, 0.45, M.govde, 0, (top - 0.7 + z0) / 2, z), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, z));
}

/* the trunk turned `on` degrees about x, its hip joints' middle brought to P */
function kalca(m, on, P) {
  m.don('root', on);
  const r = m.h('root').clone().sub(ORTA(m)).applyAxisAngle(X, on * D);
  m.k.root.position.copy(P.clone().add(r));
}
/* the whole trunk given an up (head) and a forward (belly) direction, its hip joints' middle brought to P */
function yonlen(m, up, fwd, P) {
  const u = up.clone().normalize();
  const f = fwd.clone().addScaledVector(u, -fwd.dot(u)).normalize();
  const q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(u.clone().cross(f), u, f));
  m.k.root.quaternion.copy(q);
  m.k.root.position.copy(P.clone().add(m.h('root').clone().sub(ORTA(m)).applyQuaternion(q)));
  return q;
}
const bacakBoy = (m) => m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) + m.h('lowerleg01.L').distanceTo(m.h('foot.L'));
/* a hand laid flat on the floor at P, fingers along +z, elbow toward `dirsek` */
const elYer = (m, q, s, P, dirsek) => m.tut(q, P, V(s, 0, 0.1), V(-0.1 * s, 0, 1), dirsek);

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

/* a foot turned about x (degrees from standing flat): -90 is toes toward the ceiling in a lying body */
const ayakDon = (m, q, a, yaw = 0) => m.dunyaKoy('foot' + q, new T.Quaternion().setFromEuler(new T.Euler(a * D, yaw * D, 0, 'YXZ')));
/* lying on the back on the floor (head toward -z), flat; `ust` degrees of the chest lifted off (a crunch). Returns the hip joint's place. */
function yerSirt(m, ust = 0, y0 = ZEM(m), C = V(0, y0, -4.6), phi = 0) {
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

/* the 30 degree bench: the back pad through C, the hip over the seat */
const INC = 30;
function incl(m) {
  const z0 = ZEM(m);
  const ys = z0 + 3.9;
  const a = INC * D;
  const dir = V(0, -Math.sin(a), Math.cos(a));
  const n = V(0, Math.cos(a), Math.sin(a));
  const H0 = V(0, ys + 1.15, -0.2);
  const C = H0.clone().addScaledVector(dir, -SIRT_L).addScaledVector(n, -(m.kiz ? 0.85 : 0.8));
  return { C, H0, dir, n, ys };
}

/* split squat on one set of rules: the rear foot on a bench (ayY the ankle's height over the floor line) or on its toes; ayZ the rear ankle's place */
function bolme(m, d, t, e, ayY, ayZ) {
  const z0 = ZEM(m);
  const bench = ayY !== 0; // 0 = no bench (the lunge); the floor sits below 0, so "> 0" missed the bench
  const Hz = -0.5;
  const on = kar(5, 11, d);
  const hy = z0 + kar(bench ? 8.2 : 8.0, 5.3, yum(d)) + (m.kiz ? -0.1 : 0);
  kalca(m, on, V(0, hy, Hz));
  m.don('spine03', kar(0, -3, d));
  m.don('spine01', kar(0, -3, d));
  const Fz = Hz + 3.8;
  m.bacak('.L', V(1.1, ayakY(m), Fz), V(0.1, 0, 1), 6 * D);
  const ra = V(-1.0, bench ? ayY : z0 + 1.25, ayZ);
  m.bacak('.R', ra, V(0, -1, 0.1), 0);
  if (bench) ayakDon(m, '.R', 160); // laces down on the pad, toes back
  else {
    ayakDon(m, '.R', 62);
    m.don('toe1-1.R', -48);
  }
  kurek(m, -3, -2);
  const L = boy(m);
  IKI.forEach(([q, s], i) => {
    const S = omuz(m, q);
    const p = V(S.x + 0.6 * s, S.y - L - 0.45, S.z + 0.15);
    m.tut(q, p, V(0, 0, -1), V(0, -1, 0), V(0.4 * s, 0.1, -1));
    e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
    e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), V(0, 0, 1));
  });
  m.yumruk(1);
  bakis(m, -on * 0.7);
  kuyruk(m, t, -on * 0.35);
  sac(m, -on * 0.4, t);
}

const A = {
  hip_thrust: {
    tempo: [1.3, 0.5, 1.5, 0.3],
    kamera: [1.0, 4.6, 6.0, -1.8, 9.2],
    kapak: [1, 1.0],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const top = z0 + 3.9;
      const bar = barra(1.3);
      bar.add(sil(0.62, 3.2, M.koyu, 0, 0, 0));
      g.add(bar);
      g.add(kutu(2.1, 0.55, 4.4, M.minder, 0, top - 0.28, -7.5), kutu(0.5, 0.3, 3.6, M.govde, 0, top - 0.7, -7.5));
      g.add(kutu(0.5, top - z0 - 0.7, 0.5, M.govde, 0, (top - 0.7 + z0) / 2, -5.9), kutu(0.5, top - z0 - 0.7, 0.5, M.govde, 0, (top - 0.7 + z0) / 2, -9.1));
      g.add(kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, -5.9), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, -9.1));
      return { g, bar, top, z0 };
    },
    poz(m, d, t, e) {
      const phi = kar(21, -3, yum(d));
      const ho = m.kiz ? 0.85 : 0.8;
      const C = V(0, e.top, -5.8);
      const { H, dir, n } = sirt(m, C, phi, ho);
      m.don('spine03', 3);
      const az = -5.8 + SIRT_L + 4.3;
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.5 : 1.8) * s, ayakY(m), az), V(0.15 * s, 1, 0.1), 8 * s * D);
      kurek(m, -4, -10);
      const bar = H.clone().addScaledVector(n, 1.55).addScaledVector(dir, 0.1);
      e.bar.position.copy(bar);
      for (const [q, s] of IKI) m.tut(q, bar.clone().add(V((m.kiz ? 2.6 : 3.0) * s, 0.0, 0)), V(s, 0, 0), V(0.0, 1, 0.1), V(0.5 * s, -0.5, 1));
      m.yumruk(1);
      bakis(m, kar(10, 18, d));
      kuyruk(m, 0, 20);
      if (m.kiz) m.don('sac0', -70, 0, 25);
    },
  },
  kopru: {
    tempo: [1.2, 0.6, 1.4, 0.4],
    kamera: [0.9, 2.5, 4.0, -2.0, 7.8],
    kapak: [1, 1.0],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const phi = kar(0, -30, yum(d));
      const ho = m.kiz ? 0.85 : 0.8;
      const C = V(0, z0, -4.6);
      C.y += -0.25 * Math.abs(phi) / 30;
      const { H } = sirt(m, C, phi, ho);
      m.don('spine03', 3);
      m.don('spine01', -phi * 0.7);
      m.don('spine02', -phi * 0.2);
      const az = -4.6 + SIRT_L + 4.1;
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.5 : 1.8) * s, ayakY(m), az), V(0.2 * s, 1, 0.3), 6 * s * D);
      kurek(m, -4, -8);
      for (const [q, s] of IKI) elYer(m, q, s, V(s * (m.kiz ? 2.9 : 3.3), z0 + 0.1, -4.6 + SIRT_L + 0.9), V(0.5 * s, -1, -0.2));
      m.yumruk(0.08);
      bakis(m, -phi * 0.2);
      m.don('kuyruk0', -60, -70, 0);
      if (m.kiz) m.don('sac0', -70, 0, 25);
    },
  },
  plank: {
    tempo: [1.8, 0.4, 1.8, 0.4],
    kamera: [1.15, 3.0, 5.4, -0.4, 10.8],
    kapak: [0.5, 1.15],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const bl = bacakBoy(m) * 0.998;
      const A = V(0, z0 + 1.25, -8.2);
      const nef = Math.sin(t * 1.5) * 0.5 + 0.5;
      m.don('spine02', -1 * d - nef * 0.5);
      m.don('spine03', -1 * d);
      const hedefY = z0 + 3.25 + 0.06 * d;
      kurek(m, kar(-1, 3, d), kar(8, 12, d));
      let aci = 0.15;
      for (let i = 0; i < 4; i++) {
        yonlen(m, V(0, Math.sin(aci), Math.cos(aci)), V(0, -Math.cos(aci), Math.sin(aci)), A.clone().add(V(0, Math.sin(aci), Math.cos(aci)).multiplyScalar(bl)));
        const S = m.dp('upperarm01.L');
        aci = Math.max(0.02, Math.min(0.4, aci + (hedefY - S.y) / 13));
      }
      for (const [q, s] of IKI) {
        m.bacak(q, V(0.75 * s, A.y, A.z), V(0.1 * s, -1, 0.1), 0);
        m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 62 * D));
        m.don('toe1-1' + q, -48);
      }
      const S = m.dp('upperarm01.L');
      const gx = m.kiz ? 1.9 : 2.2;
      for (const [q, s] of IKI) elYer(m, q, s, V(gx * s, z0 + 0.12, S.z + 3.35), V(0.2 * s, -1, -0.3));
      m.yumruk(0.08);
      bakis(m, -38);
      kuyruk(m, t, -30);
      sac(m, -20, t);
    },
  },
  yan_plank: {
    tempo: [1.6, 0.5, 1.6, 0.4],
    kamera: [1.2, 6.0, 7.2, -1.2, 10.8],
    kapak: [0.5, 1.2],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const bl = bacakBoy(m) * 0.998;
      const nef = Math.sin(t * 1.5) * 0.5 + 0.5;
      m.don('spine02', -nef * 0.5);
      kurek(m, kar(-2, 2, d), 6);
      const fw = V(1, 0, 0);
      let aci = 0.2;
      let q;
      for (let i = 0; i < 4; i++) {
        const u = V(0, Math.sin(aci), Math.cos(aci));
        const xl = u.clone().cross(fw).normalize();
        const alt = V(0.4, z0 + 0.8, -8.0);
        const P = alt.clone().addScaledVector(u, bl).addScaledVector(xl, 1.1 * 1);
        q = yonlen(m, u, fw, P);
        const Sr = m.dp('upperarm01.R');
        aci = Math.max(0.03, Math.min(0.45, aci + (z0 + 3.1 + 0.06 * d - Sr.y) / 13));
      }
      const u = V(0, Math.sin(aci), Math.cos(aci));
      const xl = u.clone().cross(fw).normalize();
      const alt = V(0.4, z0 + 0.8, -8.0);
      const ust = alt.clone().add(V(0.2, 1.35, 0.35));
      m.bacak('.R', alt, V(1, 0, 0), 0);
      m.bacak('.L', ust, V(1, 0.2, 0), 0);
      for (const t2 of ['.L', '.R']) m.dunyaKoy('foot' + t2, q.clone());
      const Sr = m.dp('upperarm01.R');
      const Sl = m.dp('upperarm01.L');
      m.tut('.R', V(Sr.x + 3.45, z0 + 0.12, Sr.z), V(0, 0, 1), V(1, 0, 0), V(-0.3, -1, 0));
      m.yumruk(0.08, '.R');
      const L = boy(m) * 0.985 + 0.9;
      m.tut('.L', V(Sl.x + 0.1, Sl.y + L, Sl.z), V(0, 0, -1), V(0, 1, 0), V(0.4, 0.1, 0.3));
      m.yumruk(0.08, '.L');
      bakis(m, 0);
      kuyruk(m, t, 0);
      if (m.kiz) sac(m, 0, t);
    },
  },
  deadbug: {
    tempo: [1.6, 0.3, 1.6, 0.3],
    kamera: [0.9, 3.2, 4.9, -0.8, 10.6],
    kapak: [0.7, 0.9],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      /* the side that works changes after every rep */
      e.yan ??= 1;
      if (e.sd > 0.3 && d < 0.02) e.yan = -e.yan;
      e.sd = d;
      const H = yerSirt(m);
      const Ls = m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L'));
      const Lb = m.h('lowerleg01.L').distanceTo(m.h('foot.L'));
      const dd = yum(d);
      for (const [q, s] of IKI) {
        const ic = s === e.yan; // this leg stretches out
        const Hp = V(1.1 * s, H.y, H.z);
        const r0 = Math.hypot(Ls, Lb) * 1.0;
        const r = ic ? kar(r0, (Ls + Lb) * 0.985, dd) : r0;
        const g = ic ? kar(Math.atan2(Ls, Lb), 12 * D, dd) : Math.atan2(Ls, Lb);
        const aya = Hp.clone().add(V((m.kiz ? 0.4 : 0.7) * s, Math.sin(g) * r, Math.cos(g) * r));
        m.bacak(q, aya, V(0.15 * s, 0.6, -0.8 * (1 - dd * (ic ? 1 : 0))), 0);
        ayakDon(m, q, -90, 5 * s);
      }
      /* the arm opposite the stretched leg goes overhead, the other stays up */
      const L = boy(m) * 0.985 + 0.85;
      for (const [q, s] of IKI) {
        const ic = s === -e.yan;
        const S = omuz(m, q);
        const a = ic ? kar(0, 82, dd) * D : 0;
        const dir = V(-0.04 * s, Math.cos(a), -Math.sin(a)).normalize();
        m.tut(q, S.clone().addScaledVector(dir, L), V(0, 0, 1), dir, V(0.5 * s, 0.1, 0.3));
      }
      m.yumruk(0.7);
      bakis(m, 0);
    },
  },
  mekik: {
    tempo: [1.3, 0.4, 1.5, 0.3],
    kamera: [0.9, 3.0, 4.4, -1.8, 8.6],
    kapak: [1, 1.0],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const ust = kar(0, 34, yum(d));
      const H = yerSirt(m, ust);
      for (const [q, s] of IKI) {
        m.bacak(q, V((m.kiz ? 1.5 : 1.8) * s, ayakY(m), H.z + 4.2), V(0.15 * s, 1, 0.2), 6 * s * D);
      }
      bakis(m, ust * 0.35);
      const hq = m.dq('head');
      for (const [q, s] of IKI) {
        const E = m.tasi('head', 1.45 * s, 8.0, 0.0);
        const f = V(-0.35 * s, 0.25, -1).applyQuaternion(hq);
        const u = V(0, 1, 0).applyQuaternion(hq);
        m.tut(q, E, u, f, V(s * 1, 0.1, 0.2));
      }
      m.yumruk(0.15);
    },
  },
  bacak_kaldir: {
    tempo: [1.8, 0.3, 1.8, 0.4],
    kamera: [0.9, 5.0, 6.4, 0.4, 10.6],
    kapak: [0.6, 0.9],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const H = yerSirt(m);
      const L = (m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) + m.h('lowerleg01.L').distanceTo(m.h('foot.L'))) * 0.985;
      const g = kar(9, 88, yum(d)) * D;
      for (const [q, s] of IKI) {
        const Hp = V(1.1 * s, H.y, H.z);
        m.bacak(q, Hp.clone().add(V(-0.55 * s, Math.sin(g) * L, Math.cos(g) * L)), V(0, Math.cos(g), -Math.sin(g) - 0.01), 0);
        ayakDon(m, q, -(90 + g / D) + 8, 0);
      }
      for (const [q, s] of IKI) elYer(m, q, s, V(s * (m.kiz ? 2.9 : 3.3), z0 + 0.1, H.z + 0.9), V(0.5 * s, -1, -0.2));
      m.yumruk(0.08);
      bakis(m, 0);
    },
  },
  sinav_diz: {
    tempo: [1.6, 0.2, 1.0, 0.4],
    kamera: [1.15, 3.6, 5.4, -1.2, 10.2],
    kapak: [0.2, 1.15],
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const Ls = m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L'));
      const Lb = m.h('lowerleg01.L').distanceTo(m.h('foot.L'));
      const K = V(0, z0 + 0.85, -5.2);
      const aci = kar(30, 7.5, yum(d)) * D;
      const dir = V(0, Math.sin(aci), Math.cos(aci));
      yonlen(m, dir, V(0, -Math.cos(aci), Math.sin(aci)), K.clone().addScaledVector(dir, Ls));
      kurek(m, kar(0, -4, d), kar(10, -8, d));
      const a2 = 22 * D;
      for (const [q, s] of IKI) {
        m.bacak(q, V(0.45 * s, K.y, K.z).add(V(0, Math.sin(a2), -Math.cos(a2)).multiplyScalar(Lb * 0.999)).add(V(0.65 * s, 0, 0)), V(0, -1, 0.2), 0);
        ayakDon(m, q, 150);
      }
      const gx = m.kiz ? 2.5 : 3.25;
      for (const [q, s] of IKI) m.tut(q, V(gx * s, z0 + 0.12, K.z + 8.6), V(s, 0, 0.12), V(-0.12 * s, 0, 1), V(0.75 * s, 0.35, -1));
      m.yumruk(0.08);
      bakis(m, -40);
      kuyruk(m, t, -38);
      sac(m, -20, t);
    },
  },
  bench_bb: {
    tempo: [1.3, 0.3, 1.7, 0.35],
    kamera: [1.0, 5.4, 6.2, -2.4, 9.6],
    kapak: [1, 1.0],
    ust: 0.16,
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const top = z0 + 3.9;
      bank(g, z0, top, -10.2, 1.0);
      const bar = barra(1.7);
      g.add(bar);
      /* the rack: two uprights at the head end with hooks */
      for (const s of [1, -1]) {
        g.add(kutu(0.5, 9.2, 0.5, M.govde, 5.0 * s, z0 + 4.6, -10.6), kutu(0.5, 0.4, 2.6, M.govde, 5.0 * s, z0 + 0.2, -10.2), kutu(0.5, 0.4, 0.5, M.celik, 5.0 * s, top + 4.1, -9.7));
        g.add(kutu(0.5, 0.4, 1.0, M.govde, 5.0 * s, z0 + 0.2, -11.4));
      }
      g.add(kutu(10.6, 0.5, 0.5, M.govde, 0, z0 + 9.2, -10.6));
      return { g, bar, top };
    },
    poz(m, d, t, e) {
      const H = yerSirt(m, 0, e.top);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.5), V(0.45 * s, 1, 0.2), 14 * s * D);
      kurek(m, -4, -12);
      const L = boy(m);
      const gx = m.kiz ? 2.9 : 3.4;
      const S = omuz(m, '.L');
      const y0 = e.top + 2.62;
      const y1 = S.y + L + 0.7;
      const p = V(0, kar(y0, y1, d), kar(S.z + (m.kiz ? 1.15 : 0.9), S.z + 0.2, d));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, 1, 0.12), V(0.8 * s, -1, 0.5));
      m.yumruk(1);
      e.bar.position.copy(p);
      bakis(m, 0);
    },
  },
  yer_press: {
    tempo: [1.1, 0.25, 1.7, 0.35],
    kamera: [0.9, 3.4, 4.8, -2.0, 8.8],
    kapak: [1, 0.9],
    kur(m) {
      const g = new T.Group();
      const ds = [dambil(1.05), dambil(1.05)];
      g.add(...ds);
      return { g, ds };
    },
    poz(m, d, t, e) {
      const z0 = ZEM(m);
      const H = yerSirt(m);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.5 : 1.8) * s, ayakY(m), H.z + 4.3), V(0.3 * s, 1, 0.2), 8 * s * D);
      kurek(m, -4, -10);
      const L = boy(m);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const p = V(S.x + kar(1.7, -0.25, yum(d)) * s, kar(z0 + (m.kiz ? 3.6 : 4.05), S.y + L + 0.95, d), S.z + kar(1.3, 0.5, d));
        const u = V(s, 0, -0.1).normalize();
        m.tut(q, p, u, V(0.03 * s, 1, 0), V(0.95 * s, -0.9, 0.35));
        e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, 0);
    },
  },
  incline_db: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [1.0, 6.2, 7.6, -2.2, 9.0],
    kapak: [1, 1.0],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const ds = [dambil(1), dambil(1)];
      g.add(...ds);
      const { C, dir, n, ys } = incl(m);
      const sa = -8.2;
      const sb = (C.y - ys) / Math.sin(INC * D) + 0.6;
      const pad = kutu(2.1, 0.55, sb - sa, M.minder, 0, 0, 0);
      pad.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.28);
      pad.rotation.x = INC * D;
      g.add(pad);
      const cb = C.clone().addScaledVector(dir, (sa + sb) / 2 + 0.5);
      const sup = kutu(0.5, 0.3, sb - sa - 2.4, M.govde, 0, 0, 0);
      sup.position.copy(C).addScaledVector(dir, (sa + sb) / 2).addScaledVector(n, -0.7);
      sup.rotation.x = INC * D;
      g.add(sup);
      g.add(kutu(2.1, 0.55, 4.6, M.minder, 0, ys - 0.28, -0.3 + 1.4), kutu(0.5, 0.3, 4.4, M.govde, 0, ys - 0.7, 1.1));
      const zr = C.z + dir.z * (sa + 2.2);
      const yr = C.y + dir.y * (sa + 2.2) - 0.7;
      g.add(kutu(0.45, yr - z0, 0.45, M.govde, 0, (yr + z0) / 2, zr), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, zr));
      g.add(kutu(0.45, ys - 0.7 - z0, 0.45, M.govde, 0, (ys - 0.7 + z0) / 2, 3.0), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, 3.0));
      g.add(kutu(0.5, 0.3, 3.0 - zr + 0.6, M.govde, 0, z0 + 0.15, (3.0 + zr) / 2));
      return { g, ds };
    },
    poz(m, d, t, e) {
      const { C, H0, dir, n } = incl(m);
      const H = yerSirt(m, 0, 0, C, INC);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.3), V(0.45 * s, 1, 0.2), 14 * s * D);
      kurek(m, -4, -12);
      const L = boy(m);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const p0 = S.clone().addScaledVector(n, 0.95).addScaledVector(dir, 1.5).add(V(1.35 * s, 0, 0));
        const p1 = V(S.x - 0.25 * s, S.y + L + 0.7, S.z + 0.55);
        const p = V(kar(p0.x, p1.x, yum(d)), kar(p0.y, p1.y, d), kar(p0.z, p1.z, d));
        const u = V(s, 0, -0.22).normalize();
        m.tut(q, p, u, V(0.03 * s, 1, 0), V(0.95 * s, -0.9, 0.55));
        e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, 0);
    },
  },
  skull: {
    tempo: [1.4, 0.3, 1.7, 0.35],
    kamera: [1.0, 5.4, 6.2, -2.8, 9.6],
    kapak: [0.0, 1.0],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const top = z0 + 3.9;
      bank(g, z0, top, -10.2, 1.0);
      const bar = barra(1.1, 3.0);
      g.add(bar);
      return { g, bar, top };
    },
    poz(m, d, t, e) {
      const H = yerSirt(m, 0, e.top);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.5), V(0.45 * s, 1, 0.2), 14 * s * D);
      kurek(m, -4, -12);
      const S = omuz(m, '.L');
      const a = kar(86, 4, yum(d)) * D;
      const ez = S.z + kar(-0.6, -0.1, d);
      const ey = S.y + (boy(m) * 0.5 - 0.02);
      const R = boy(m) * 0.5 + 0.85;
      const gx = m.kiz ? 1.35 : 1.5;
      const p = V(0, ey + R * Math.cos(a), ez - R * Math.sin(a));
      const F = V(0, Math.cos(a), -Math.sin(a));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), F, V(0.5 * s, 1, -0.2));
      m.yumruk(1);
      e.bar.position.copy(p);
      bakis(m, 0);
    },
  },
  pullover: {
    tempo: [1.7, 0.4, 1.9, 0.3],
    kamera: [1.0, 5.4, 6.4, -3.4, 9.6],
    kapak: [1, 1.0],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const top = z0 + 3.9;
      bank(g, z0, top, -10.2, 1.0);
      const db = new T.Group();
      db.add(dambil(1.3));
      g.add(db);
      return { g, db, top };
    },
    poz(m, d, t, e) {
      const H = yerSirt(m, 0, e.top);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.9 : 2.1) * s, ayakY(m), H.z + 3.5), V(0.45 * s, 1, 0.2), 14 * s * D);
      kurek(m, kar(8, -4, d), kar(-6, -12, d));
      const S = omuz(m, '.L');
      const a = kar(64, 5, yum(d)) * D;
      const F = V(0, Math.cos(a), -Math.sin(a));
      const L = boy(m) * 0.975 + 0.6;
      const c = V(0, S.y, S.z).addScaledVector(F, L);
      const qa = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -a);
      for (const [q, s] of IKI) {
        const u = V(0, 0, -1).applyQuaternion(qa);
        const f = V(-s, 0, 0);
        m.tut(q, c.clone().add(V(0.5 * s, 0, 0)), u, f, V(0.7 * s, -0.3, 0.4));
      }
      m.yumruk(0.7);
      e.db.position.copy(c).addScaledVector(F, -0.8);
      e.db.quaternion.setFromUnitVectors(V(1, 0, 0), F);
      bakis(m, 0);
    },
  },
  bulgar: {
    tempo: [1.9, 0.35, 1.5, 0.45],
    kamera: [1.25, 8.2, 9.8, -2.4, 10.4],
    kapak: [1, 1.25],
    kur(m) {
      const g = new T.Group();
      const z0 = ZEM(m);
      const ds = [dambil(0.9), dambil(0.9)];
      g.add(...ds);
      const top = z0 + 4.3;
      g.add(kutu(3.2, 0.55, 5.4, M.minder, 0, top - 0.28, -6.7), kutu(0.5, 0.3, 4.4, M.govde, 0, top - 0.7, -6.7));
      for (const z of [-8.9, -4.5]) g.add(kutu(0.5, top - z0 - 0.7, 0.5, M.govde, 0, (top - 0.7 + z0) / 2, z), kutu(3.0, 0.3, 0.5, M.govde, 0, z0 + 0.15, z));
      return { g, ds, top };
    },
    poz(m, d, t, e) {
      bolme(m, d, t, e, e.top + 0.6, -5.6);
    },
  },
  lunge: {
    tempo: [1.9, 0.35, 1.5, 0.45],
    kamera: [1.25, 8.2, 9.8, -1.2, 9.4],
    kapak: [1, 1.25],
    kur(m) {
      const g = new T.Group();
      const ds = [dambil(0.9), dambil(0.9)];
      g.add(...ds);
      return { g, ds };
    },
    poz(m, d, t, e) {
      bolme(m, d, t, e, 0, -5.0);
    },
  },
};
export default A;
