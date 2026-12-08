/* moves, second set: see hareket.js */
import * as T from 'three';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, halter, dambil, ayakY, ayakta, govde, bakis, kuyruk, sac, kurek, omuz, boy, rdlGovde, bacakOnu } from './gerec.js';

/* a pair of dumbbells, set at the grip */
const kurDb = () => {
  const g = new T.Group();
  const ds = [dambil(0.85), dambil(0.85)];
  g.add(...ds);
  return { g, ds };
};
const dbKoy = (m, e, i, q, u) => {
  e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
  e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u.clone().normalize());
};
const kol = (m) => [m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L')), m.h('wrist.L').distanceTo(m.h('lowerarm01.L'))];
/* the grip point of a forearm hinged at a fixed elbow: the elbow hangs from the shoulder along dir, the forearm points along yon */
function elGrip(m, S, dir, yon, ek = 0.85) {
  const [l1, l2] = kol(m);
  const E = S.clone().addScaledVector(dir.clone().normalize(), l1);
  return { E, p: E.clone().addScaledVector(yon.clone().normalize(), l2 + ek) };
}
/* dumbbells hanging at the sides, arms straight, neutral grip */
function yanKol(m, e, S0, ek = 0.5) {
  const L = boy(m) * 0.985 + 0.85;
  IKI.forEach(([q, s], i) => {
    const S = omuz(m, q);
    m.tut(q, S.clone().add(V(ek * s, -L, 0.15)), V(0, 0, -1), V(0, -1, 0), V(0.6 * s, 0, -1));
    dbKoy(m, e, i, q, V(0, 0, -1));
  });
  m.yumruk(1);
}
/* the trunk bent over with soft knees, feet planted; the legs come from the pelvis */
function egil(m, on, alcal, z, gen = 1.7) {
  govde(m, on, alcal, z);
  m.don('spine03', -3);
  m.don('spine01', -3);
  for (const [q, s] of IKI) m.bacak(q, V(gen * s, ayakY(m), 0), V(0.2 * s, 0, 1), 8 * s * D);
}
/* an overhead bar on two posts behind it (so that nothing stands in the way of the side view); y is the bar's height */
function rig(m, y, gx) {
  const g = new T.Group();
  const z0 = m.j.zemin;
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
/* the legs hung from the hips: thigh forward by fi, the shin by psi (degrees from straight down), a little apart or crossed by xa */
function bacakAsil(m, fi, psi, xa = 0) {
  const [l1, l2] = [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
  for (const [q, s] of IKI) {
    const H = m.dp('upperleg01' + q);
    const K = H.clone().add(V(0, -Math.cos(fi * D), Math.sin(fi * D)).multiplyScalar(l1));
    const A = K.clone().add(V(0, -Math.cos(psi * D), Math.sin(psi * D)).multiplyScalar(l2 * 0.999));
    A.x = xa * s + (1 - Math.abs(xa) / 2 * 0) * 0 + A.x * (xa ? 0 : 1);
    if (!xa) A.x = H.x;
    const mid = H.clone().add(A).multiplyScalar(0.5);
    const kut = K.clone().sub(mid).add(V(0, 0, 0.05));
    m.bacak(q, A, kut, 6 * s * D);
    m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 40 * D));
  }
}
/* how far the grip lies from the shoulder with the arm straight (an overhand grip), per figure */
function erim(m) {
  if (!m.a2erim) {
    m.sifirla();
    const S = omuz(m, '.L');
    m.tut('.L', S.clone().add(V(0, -50, 0)), V(1, 0, 0), V(0, -1, 0), V(0.6, 0.1, -1));
    m.a2erim = m.dp('wrist.L', m.el('.L').g.clone()).distanceTo(S);
    m.sifirla();
  }
  return m.a2erim;
}
/* a box laid between two points */
function cubuk(a, b, k, mat) {
  const m = kutu(k, k, a.distanceTo(b), mat, 0, 0, 0);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.lookAt(b);
  return m;
}
/* a short barbell with small plates */
function kisaBar(m) {
  const g = new T.Group();
  const bar = new T.Group();
  const px = (m.kiz ? 1.6 : 2.0) + 1.25;
  bar.add(sil(0.13, 2 * px + 1.8, M.celik, 0, 0, 0));
  for (const s of [1, -1]) {
    bar.add(sil(0.2, 1.6, M.celik, s * (px + 0.4), 0, 0), plaka(1.45, 0.36, M.kirmizi, s * px), plaka(1.15, 0.3, M.lastik, s * (px + 0.33)), sil(0.3, 0.2, M.koyu, s * (px + 0.55), 0, 0));
  }
  g.add(bar);
  return { g, bar };
}

export default {
  hammer: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [0.6, 9.2, 8.6],
    kapak: [0.9, 0.7],
    kur: kurDb,
    poz(m, d, t, e) {
      const a = kar(8, 136, d) * D;
      govde(m, 2, 0.12, 0.1);
      m.don('spine02', -1 + 0.5 * Math.sin(t * 1.9));
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, -4, -4);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const { p } = elGrip(m, S, V(0.3 * s, -1, kar(-0.06, 0.14, d)), V((0.12 - 0.1 * d) * s, -Math.cos(a), Math.sin(a)));
        /* neutral grip: thumbs up, the dumbbell points forward */
        const u = V(-0.1 * s * (1 - d), 0, -1);
        m.tut(q, p, u, V((0.12 - 0.1 * d) * s, -Math.cos(a), Math.sin(a)), V(0.25 * s, -0.4, -1));
        dbKoy(m, e, i, q, u);
      });
      m.yumruk(1);
      bakis(m, 0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  bb_curl: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [0.6, 9.2, 8.6],
    kapak: [0.9, 0.7],
    kur: kisaBar,
    poz(m, d, t, e) {
      const a = kar(10, 132, d) * D;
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
        /* in front of the thighs at the bottom */
        p.z = Math.max(p.z, bacakOnu(m, p.y, S, 0.9));
        m.tut(q, p, V(-s, 0, 0), yon, V(0.25 * s, -0.4, -1));
        b = p;
      });
      m.yumruk(1);
      bakis(m, 0);
      e.bar.position.copy(b).setX(0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  front_raise: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [0.55, 9.2, 9],
    kapak: [0.9, 0.7],
    kur: kurDb,
    poz(m, d, t, e) {
      const a = kar(10, 97, d) * D;
      govde(m, 3, 0.12, 0.15);
      m.don('spine02', -1.5 + 0.5 * Math.sin(t * 1.9));
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(-4, 2, d));
      const L = boy(m) * 0.975 + 0.85;
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const yon = V(-0.06 * s, -Math.cos(a), Math.sin(a)).normalize();
        const p = S.clone().addScaledVector(yon, L);
        p.x = S.x - 0.55 * s * 0 + 0;
        p.z = Math.max(p.z, bacakOnu(m, p.y, S, 0.95));
        /* neutral grip: thumbs up at the top, the dumbbell upright */
        const u = V(0, -Math.sin(a), -Math.cos(a));
        m.tut(q, p, u, yon, V(0.2 * s, -Math.sin(a), -Math.cos(a)));
        dbKoy(m, e, i, q, u);
      });
      m.yumruk(1);
      bakis(m, -2);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  shrug: {
    tempo: [0.9, 0.5, 1.5, 0.35],
    kamera: [2.6, 9.4, 9.2],
    kapak: [1, 2.6],
    kur: kurDb,
    poz(m, d, t, e) {
      govde(m, 1, 0.12, 0.05);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(-4, 22, d), 0);
      const L = boy(m) * 0.985 + 0.85;
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const p = S.clone().add(V(0.5 * s, -L, 0.15));
        m.tut(q, p, V(0, 0, -1), V(0, -1, 0), V(0.6 * s, 0, -1));
        dbKoy(m, e, i, q, V(0, 0, -1));
      });
      m.yumruk(1);
      bakis(m, 0);
      m.don('neck01', kar(0, 4, d) * 0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  calf_db: {
    tempo: [1.0, 0.5, 1.5, 0.4],
    kamera: [1.2, 8.6, 9.8],
    kapak: [1, 1.2],
    kur(m) {
      const e = kurDb();
      const z0 = m.j.zemin;
      const ay = m.h('foot.L');
      const top = z0 + 0.95;
      const zb = m.h('toe1-1.L').z;
      /* a wide step under the balls of the feet */
      e.g.add(kutu(8, 0.95, 4.2, M.minder, 0, top - 0.475, zb + 1.1), kutu(8.2, 0.12, 4.4, M.koyu, 0, top + 0.01, zb + 1.1));
      e.top = top;
      return e;
    },
    poz(m, d, t, e) {
      const z0 = m.j.zemin;
      const th = kar(-14, 32, d) * D;
      const gen = m.kiz ? 1.6 : 1.9;
      const yaw = 8 * D;
      let sy = 0;
      const A = [];
      for (const [q, s] of IKI) {
        const v = m.h('foot' + q).clone().sub(m.h('toe1-1' + q));
        const Q = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), yaw * s).multiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), th));
        const B = V(gen * s, e.top + (m.h('toe1-1' + q).y - z0), m.h('toe1-1' + q).z);
        A.push([q, s, B.clone().add(v.applyQuaternion(Q)), Q]);
      }
      sy = A[0][2].y - ayakY(m);
      govde(m, 1, 0.3 - sy, A[0][2].z - m.h('foot.L').z);
      m.don('spine02', -1);
      for (const [q, s, a, Q] of A) {
        m.bacak(q, a, V(0.1 * s, 0, 1), 0);
        m.dunyaKoy('foot' + q, Q);
        m.don('toe1-1' + q, -th / D);
      }
      kurek(m, -4, -2);
      yanKol(m, e);
      bakis(m, 0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  bb_row: {
    tempo: [1.0, 0.3, 1.7, 0.4],
    kamera: [1.15, 7.4, 9.2],
    kapak: [1, 1.15],
    kur: (m) => {
      erim(m);
      const g = new T.Group();
      const bar = halter();
      g.add(bar);
      return { g, bar };
    },
    poz(m, d, t, e) {
      const on = 60;
      egil(m, on, 1.1, -1.6);
      kurek(m, kar(0, -3, d), kar(6, -12, d));
      const S = omuz(m, '.L');
      const gx = m.kiz ? 2.05 : 2.6;
      const L = erim(m) * 0.998;
      const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
      const z0 = bacakOnu(m, y0, S, 0.95);
      const y1 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z0 - S.z) ** 2));
      const hedef = m.tasi('spine04', 0, 4.0, m.kiz ? 2.1 : 2.2);
      const dd = yum(d);
      const p = V(0, kar(y1, hedef.y, dd), kar(z0, hedef.z + 0.1, dd));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, p.y, p.z), V(s, 0, 0), V(0, -1, 0), V(0.55 * s, kar(0.1, 0.5, d), -1));
      m.yumruk(1);
      bakis(m, -on * 0.5);
      e.bar.position.copy(p);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.75, t);
    },
  },
  ters_fly: {
    tempo: [1.2, 0.4, 1.8, 0.4],
    kamera: [1.1, 7.8, 9.0, 0.4, 9.8],
    kapak: [1, 1.1],
    kur: kurDb,
    poz(m, d, t, e) {
      const on = 66;
      egil(m, on, 1.2, -1.7);
      kurek(m, kar(0, -2, d), kar(5, -12, d));
      const L = (boy(m) * 0.96 + 0.85);
      const a = kar(14, 84, d) * D;
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const yon = V(Math.sin(a) * s, -Math.cos(a), kar(0.05, -0.06, d)).normalize();
        const p = S.clone().addScaledVector(yon, L);
        const u = V(0, 0, -1);
        m.tut(q, p, u, yon, V(0.25 * s, -Math.sin(a) * 0.3 + 0.3, -1).add(V(0.3 * s * Math.sin(a), 0.5 * Math.sin(a), 0)));
        dbKoy(m, e, i, q, u);
      });
      m.yumruk(1);
      bakis(m, -on * 0.5);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.75, t);
    },
  },
  row_db: {
    tempo: [1.0, 0.4, 1.6, 0.4],
    kamera: [1.25, 5.6, 7.4, 1.8, 9.6],
    kapak: [1, 1.2],
    kur(m) {
      const e = kurDb();
      const z0 = m.j.zemin;
      const top = z0 + 4.0;
      e.top = top;
      const bx = -1.9;
      e.g.add(kutu(2.6, 0.55, 11.4, M.minder, bx, top - 0.28, -0.4), kutu(0.5, 0.3, 9.8, M.govde, bx, top - 0.7, -0.4));
      for (const z of [-4.6, 3.8]) e.g.add(kutu(0.45, top - z0 - 0.7, 0.45, M.govde, bx, (top - 0.7 + z0) / 2, z), kutu(3.2, 0.3, 0.5, M.govde, bx, z0 + 0.15, z));
      return e;
    },
    poz(m, d, t, e) {
      const on = 80;
      const ph = 8 * D;
      const H = V(0, e.top + 0.85 + 4.3 * Math.cos(ph), 0);
      govde(m, on, m.h('upperleg01.L').y - H.y, -m.h('upperleg01.L').z);
      m.don('spine03', -2);
      m.don('spine01', -2);
      /* the standing leg wide at the side, the other knee and shin on the bench */
      m.bacak('.L', V(3.0, ayakY(m), H.z + 1.0), V(0.2, 0, 1), 10 * D);
      const hR = m.dp('upperleg01.R');
      m.yonelt('upperleg01.R', 'lowerleg01.R', -0.12, -Math.cos(ph), -Math.sin(ph));
      m.yonelt('lowerleg01.R', 'foot.R', 0, -0.02, -1);
      m.yonelt('foot.R', 'toe1-1.R', 0, -0.2, -1);
      kurek(m, 0, kar(2, -12, d));
      const S = omuz(m, '.R');
      const L = boy(m) * 0.985 + 0.55;
      const hand = V(-2.35, e.top + 0.5, m.kiz ? 4.5 : 4.77);
      m.tut('.R', hand, V(-1, 0, 0), V(0, 0, 1), V(-0.6, 0.2, -1));
      const S2 = omuz(m, '.L');
      const [l1, l2] = kol(m);
      const al = kar(4, 72, d) * D;
      const { p } = elGrip(m, S2, V(0.18, -Math.cos(al), -Math.sin(al)), V(0, -1, 0.12 * (1 - d)));
      m.tut('.L', p, V(0, 0, -1), V(0, -1, 0), V(0.6, 0.3, -1));
      dbKoy(m, e, 0, '.L', V(0, 0, -1));
      e.ds[1].visible = false;
      m.yumruk(1, '.L');
      m.yumruk(0.1, '.R');
      bakis(m, -on * 0.45);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.7, t);
    },
  },
  deadlift: {
    tempo: [1.7, 0.3, 1.5, 0.5],
    kamera: [1.0, 8.6, 9.2],
    kapak: [0.6, 1.0],
    kur: (m) => {
      erim(m);
      const g = new T.Group();
      const bar = halter();
      g.add(bar);
      return { g, bar };
    },
    poz(m, d, t, e) {
      const z0 = m.j.zemin;
      const gx = m.kiz ? 2.3 : 2.9;
      const on0 = 66;
      const L = erim(m) * 0.998;
      const on = kar(on0, 2, Math.pow(yum(d), 1.25));
      const ayak = () => {
        for (const [q, s] of IKI) m.bacak(q, V(1.7 * s, ayakY(m), 0), V(0.22 * s, 0, 1), 8 * s * D);
      };
      /* trial: how low must the pelvis be that straight arms reach the bar on the floor */
      const hz = kar(-2.9, -0.1, yum(d));
      const poz0 = (alcal, dd, on_) => {
        m.sifirla();
        govde(m, on_, alcal, kar(-2.9, -0.1, yum(dd)));
        m.don('spine03', kar(-2, -3, dd));
        m.don('spine01', kar(-3, -4, dd));
        ayak();
        kurek(m, kar(-4, -2, dd), -6);
        const S = omuz(m, '.L');
        const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
        const z = bacakOnu(m, Math.max(y0, z0 + 2.25), S, 0.95);
        return [S, z, S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z - S.z) ** 2))];
      };
      let al0 = 3;
      for (let i = 0; i < 4; i++) al0 += poz0(al0, 0, on0)[2] - (z0 + 2.25 + 0.03);
      m.sifirla();
      govde(m, on, kar(al0, 0.12, yum(Math.min(1, d * 1.1))), hz);
      m.don('spine03', kar(-2, -3, d));
      m.don('spine01', kar(-3, -4, d));
      ayak();
      kurek(m, kar(-4, -2, d), -6);
      const S = omuz(m, '.L');
      const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2));
      const z = bacakOnu(m, Math.max(y0, z0 + 2.25), S, 0.95);
      const y = Math.max(z0 + 2.25, S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z - S.z) ** 2)));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, y, z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0.1, -1));
      m.yumruk(1);
      bakis(m, -on * 0.45);
      /* the bar rides in the hands */
      const gm = m.dp('wrist.L', m.el('.L').g.clone()).add(m.dp('wrist.R', m.el('.R').g.clone())).multiplyScalar(0.5);
      e.bar.position.set(0, Math.max(gm.y, z0 + 2.25), gm.z);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.75, t);
    },
  },
  front_squat: {
    tempo: [1.9, 0.25, 1.2, 0.55],
    kamera: [0.75, 9.2, 9.2],
    kapak: [1, 0.75],
    kur: () => {
      const g = new T.Group();
      const bar = halter();
      g.add(bar);
      return { g, bar };
    },
    poz(m, d, t, e) {
      const on = kar(3, m.kiz ? 22 : 25, yum(Math.min(d * 1.02, 1)));
      const H = m.h('upperleg01.L').y - ayakY(m);
      const alcal = kar(0.22, H - (m.kiz ? 3.3 : 3.4), d);
      const ayz = -0.1;
      govde(m, on, alcal, 0);
      m.don('spine04', kar(0, -2, d));
      m.don('spine02', kar(0, -2, d));
      let b = m.tasi('spine01', 0, 5.8, m.kiz ? 1.95 : 2.2);
      m.k.root.position.z += ayz + 0.95 - b.z;
      b = m.tasi('spine01', 0, 5.8, m.kiz ? 1.95 : 2.2);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.2) * s, ayakY(m), ayz), V(kar(0.25, 0.52, d) * s, 0, 1), 17 * s * D);
      kurek(m, 6, 4);
      for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 1.8 : 2.3) * s, -0.35, 0.45)), V(s, 0, 0), V(0, 0.45, -1), V(0.35 * s, -0.55, 1)); // front rack: palms up under the bar, the elbows forward below it
      m.yumruk(0.55);
      bakis(m, -on * 0.3);
      e.bar.position.copy(b);
      kuyruk(m, t, -on * 0.35);
      sac(m, -on * 0.4, t);
    },
  },
  oh_db: {
    tempo: [1.5, 0.35, 1.5, 0.45],
    kamera: [2.2, 11.0, 10.4],
    kapak: [0.6, 2.2],
    kur(m) {
      const g = new T.Group();
      const x = dambil(1.15);
      x.rotation.z = Math.PI / 2;
      const ds = new T.Group();
      ds.add(x);
      g.add(ds);
      return { g, ds };
    },
    poz(m, d, t, e) {
      govde(m, -2, 0.1, 0.05);
      m.don('spine02', kar(-1, -3, d));
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(14, 6, d), 0);
      /* hands cupped under the top head. The upper arms stay up beside the head (the elbows at E); only the forearms
         move, opening from behind the head up over it (220 -> 82 degrees in the side plane) */
      const [l1, l2] = kol(m);
      const ps = kar(82, 220, yum(d)) * D; // d = 0 is the top here (this move is posed reversed)
      const hx = 0.62;
      const Lr = l2 + kar(0.75, 0.55, d);
      const p0 = V(0, 0, 0);
      for (const [q, s] of IKI) {
        const S = omuz(m, q);
        const E = S.clone().addScaledVector(V(-0.32 * s, 0.94, 0.12).normalize(), l1);
        const dx = hx * s - E.x;
        const Ls = Math.sqrt(Math.max(0.1, Lr * Lr - dx * dx));
        const G = V(hx * s, E.y + Math.sin(ps) * Ls, E.z + Math.cos(ps) * Ls);
        m.tut(q, G, V(s, 0, 0), V(0, 0.35, -1), E.clone().sub(S.clone().add(G).multiplyScalar(0.5))); // palms up under the plate, fingers back
        p0.add(G.clone().multiplyScalar(0.5));
      }
      p0.x = 0;
      m.yumruk(0.55);
      bakis(m, kar(0, 2, d));
      e.ds.position.set(0, p0.y - 0.45, p0.z);
      kuyruk(m, t, 6);
      sac(m, 3, t);
    },
  },
  barfiks: {
    tempo: [1.5, 0.35, 1.6, 0.5],
    kamera: [0.6, 11.2, 11.8],
    kapak: [1, 0.6],
    kur(m) {
      const bar_y = m.j.zemin + 21;
      const g = rig(m, bar_y, m.kiz ? 2.8 : 3.4);
      return { g, bar_y };
    },
    poz(m, d, t, e) {
      const gx = m.kiz ? 2.8 : 3.4;
      const L = boy(m) * 0.99 + 0.95;
      const on = -kar(0, 14, d);
      govde(m, on, 0, 0);
      m.don('spine02', kar(0, 2, d));
      kurek(m, kar(6, -2, d), kar(0, -4, d));
      const S = omuz(m, '.L');
      const yS = kar(e.bar_y - L, e.bar_y - 1.25, d);
      const zS = kar(0.0, -1.6, d);
      m.k.root.position.add(V(0, yS - S.y, zS - S.z));
      bacakAsil(m, kar(-4, -12, d), kar(-8, -35, d), 0.35);
      for (const [q, s] of IKI) m.tut(q, V(gx * s, e.bar_y, 0.0), V(s, 0, 0), V(0, 1, -0.2), V(0.3 * s, -1, kar(0, 0.3, d)));
      m.yumruk(1);
      bakis(m, kar(0, 14, d));
      kuyruk(m, t, 20);
      sac(m, kar(0, -6, d), t);
    },
  },
  hanging_raise: {
    tempo: [1.4, 0.4, 1.6, 0.4],
    kamera: [0.6, 11.2, 11.8],
    kapak: [1, 0.6],
    kur(m) {
      const bar_y = m.j.zemin + 21;
      return { g: rig(m, bar_y, m.kiz ? 2.2 : 2.8), bar_y };
    },
    poz(m, d, t, e) {
      const gx = m.kiz ? 2.2 : 2.8;
      const L = boy(m) * 0.99 + 0.95;
      const dd = yum(d);
      govde(m, kar(-2, 10, dd), 0, 0);
      m.don('spine02', kar(0, 6, dd));
      kurek(m, 6, 0);
      const S = omuz(m, '.L');
      m.k.root.position.add(V(0, e.bar_y - L - S.y, kar(0, -0.5, dd) - S.z));
      bacakAsil(m, kar(-5, 118, dd), kar(-9, 12, dd), 0);
      for (const [q, s] of IKI) m.tut(q, V(gx * s, e.bar_y, 0), V(s, 0, 0), V(0, 1, -0.2), V(0.3 * s, -1, 0.1));
      m.yumruk(1);
      bakis(m, kar(0, -8, dd));
      kuyruk(m, t, 20);
      sac(m, kar(0, 8, dd), t);
    },
  },
  dips: {
    tempo: [1.4, 0.3, 1.6, 0.4],
    kamera: [0.85, 13.6, 9.4, 0.2, 9.6],
    kapak: [1, 0.85],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const gx = m.kiz ? 2.5 : 3.1;
      const y = z0 + 12.6;
      for (const s of [1, -1]) {
        g.add(sil(0.2, 7.4, M.celik, gx * s, y, 0.2, 'z'), sil(0.22, 0.6, M.lastik, gx * s, y, 3.2, 'z'), sil(0.22, 0.6, M.lastik, gx * s, y, -2.8, 'z'));
        for (const z of [3.7, -3.3]) g.add(kutu(0.5, y - z0, 0.5, M.govde, gx * s, (y + z0) / 2, z), kutu(0.5, 0.35, 4, M.govde, gx * s, z0 + 0.18, z));
      }
      g.add(kutu(2 * gx, 0.4, 0.5, M.govde, 0, z0 + 0.5, 3.7), kutu(2 * gx, 0.4, 0.5, M.govde, 0, z0 + 0.5, -3.3));
      return { g, y, gx };
    },
    poz(m, d, t, e) {
      const L = boy(m) * 0.985 + 0.6;
      const on = kar(12, 22, d);
      govde(m, on, 0, 0);
      m.don('spine02', kar(0, -2, d));
      kurek(m, kar(-6, -4, d), 0);
      const S = omuz(m, '.L');
      m.k.root.position.add(V(0, e.y + kar(L, 3.3, d) - S.y, kar(0.2, 0.0, d) - S.z));
      bacakAsil(m, kar(8, 14, d), -82, 0.4);
      for (const [q, s] of IKI) m.tut(q, V(e.gx * s, e.y, 0.2), V(0, 0, -1), V(0.5 * s, -1, 0), V(0.4 * s, 0, -1));
      m.yumruk(1);
      bakis(m, -on * 0.5);
      kuyruk(m, t, -10);
      sac(m, -on * 0.4, t);
    },
  },
  back_ext: {
    tempo: [1.6, 0.4, 1.6, 0.4],
    kamera: [1.35, 7.0, 8.4, 1.0, 10.4],
    kapak: [1, 1.2],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const [l1, l2] = [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
      const c = Math.SQRT1_2;
      const H = V(0, z0 + 8.6, 0);
      const u = V(0, c, c);
      const bel = V(0, -c, c);
      const A = H.clone().addScaledVector(u, -(l1 + l2) * 0.995);
      /* hip pad under the pelvis, ankle roller over the heels, a foot plate under the soles */
      const pad = kutu(5.4, 0.8, 4.2, M.minder, 0, 0, 0);
      pad.position.copy(H).addScaledVector(bel, 2.0).addScaledVector(u, -1.5);
      pad.rotation.x = -Math.PI / 4;
      g.add(pad);
      const plate = kutu(5.4, 0.5, 4.2, M.govde, 0, 0, 0);
      plate.position.copy(A).addScaledVector(bel, 0.0).addScaledVector(u, -0.95).add(V(0, -0.0, 0));
      plate.rotation.x = Math.PI / 4;
      g.add(plate);
      const rol = sil(0.5, 4.6, M.minder, 0, 0, 0);
      rol.position.copy(A).add(V(0, 0.95 * c + 0.25, -0.95 * c - 0.2));
      g.add(rol);
      for (const s of [1, -1]) {
        const r0 = A.clone().addScaledVector(bel, 2.7).addScaledVector(u, -0.4).setX(3.2 * s);
        const r1 = H.clone().addScaledVector(bel, 2.7).addScaledVector(u, 1.2).setX(3.2 * s);
        g.add(cubuk(r0, r1, 0.5, M.govde));
        const f = r1.clone().addScaledVector(u, -1.8);
        g.add(kutu(0.5, f.y - z0, 0.5, M.govde, 3.2 * s, (f.y + z0) / 2, f.z), kutu(0.5, 0.35, 5, M.govde, 3.2 * s, z0 + 0.18, f.z));
        const q0 = r0.clone().addScaledVector(u, 0.3);
        g.add(cubuk(q0.clone().setY(r0.y + 0.2), rol.position.clone().setX(2.35 * s), 0.35, M.govde));
        g.add(cubuk(r0.clone().add(V(0, 0, 0.2)), plate.position.clone().setX(2.6 * s), 0.4, M.govde));
        g.add(kutu(0.5, 0.35, 4.4, M.govde, 3.2 * s, z0 + 0.18, A.z + 1.0));
      }
      return { g, H, A, l: l1 + l2 };
    },
    poz(m, d, t, e) {
      const c = Math.SQRT1_2;
      const on = kar(44, 118, yum(d));
      govde(m, on, m.h('upperleg01.L').y - e.H.y, e.H.z - m.h('upperleg01.L').z);
      m.don('spine03', kar(0, 4, d));
      m.don('spine01', kar(0, 6, d));
      kurek(m, 0, kar(6, 0, d));
      for (const [q, s] of IKI) {
        m.bacak(q, e.A.clone().setX(1.15 * s), V(0.1 * s, -c, c), 6 * s * D);
        m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 0.05 * s).premultiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 45 * D)));
      }
      /* the arms crossed over the chest */
      const q = m.dq('spine01');
      for (const [h, s] of IKI) {
        const p = m.tasi('spine01', -1.45 * s, 5.1, 2.35 + (s < 0 ? 0.55 : 0));
        const u = V(-0.35 * s, -0.9, 0).applyQuaternion(q);
        const f = V(-0.9 * s, 0.35, 0).applyQuaternion(q);
        const pole = V(0.2 * s, -0.5, 1).applyQuaternion(q);
        m.tut(h, p, u, f, pole);
      }
      m.yumruk(0.15);
      bakis(m, -(on - 44) * 0.2 - 16);
      kuyruk(m, t, -on * 0.4);
      sac(m, -on * 0.5, t);
    },
  },
};
