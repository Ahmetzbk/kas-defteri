/* The moves. Each one poses the figure for a place d in the rep (0 start, 1 the far end) and places its gear (see gerec.js). */
import * as T from 'three';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, halter, dambil, ayakY, ayakta, govde, bakis, kuyruk, sac, kurek, omuz, boy, rdlGovde, bacakOnu } from './gerec.js';
import A1 from './hareket-a1.js';
import A2 from './hareket-a2.js';
import A3 from './hareket-a3.js';
import A4 from './hareket-a4.js';
import A5 from './hareket-a5.js';
import A6 from './hareket-a6.js';
import A7 from './hareket-a7.js';

/* ---------------------------------------------------------------- the moves */
export const HAREKET = {
  squat: {
    tempo: [1.9, 0.25, 1.2, 0.55],
    kamera: [0.75, 8.8, 8.9],
    kur(m) {
      const g = new T.Group();
      const bar = halter();
      g.add(bar);
      return { g, bar };
    },
    poz(m, d, t, e) {
      const on = kar(3, m.kiz ? 35 : 38, yum(Math.min(d * 1.02, 1)));
      const H = m.h('upperleg01.L').y - ayakY(m);
      const alcal = kar(0.22, H - (m.kiz ? 3.35 : 3.45), d);
      const orta = 0.95; // the bar stays over the middle of the foot
      const ayz = -0.1;
      const B = V(0, m.kiz ? 6.35 : 6.3, m.kiz ? -0.92 : -0.98);
      govde(m, on, alcal, 0);
      m.don('spine04', kar(-1, -3, d));
      m.don('spine02', kar(-1, -4, d));
      let b = m.tasi('spine01', B.x, B.y, B.z);
      m.k.root.position.z += ayz + orta - b.z;
      b = m.tasi('spine01', B.x, B.y, B.z);
      for (const [q, s] of IKI) m.bacak(q, V((m.kiz ? 1.95 : 2.2) * s, ayakY(m), ayz), V(kar(0.25, 0.52, d) * s, 0, 1), 17 * s * D);
      kurek(m, 1, -8);
      for (const [q, s] of IKI) m.tut(q, b.clone().add(V((m.kiz ? 2.75 : 3.5) * s, 0, 0)), V(s, 0, 0), V(0.12 * s, 0.9, -0.42), V(0.35 * s, -1, -0.75));
      m.yumruk(1);
      bakis(m, -on * 0.72);
      e.bar.position.copy(b);
      kuyruk(m, t, -on * 0.35);
      sac(m, -on * 0.4, t);
    },
  },
  pulldown: {
    tempo: [1.1, 0.3, 1.9, 0.35],
    kamera: [2.2, 9.6, 8.6],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const oy = ayakY(m) + m.h('lowerleg01.L').y - ayakY(m); // the knee's height: the seat's level
      const bar = new T.Group();
      bar.add(sil(0.13, 6.2, M.celik, 0, 0, 0));
      for (const s of [1, -1]) {
        const uc = sil(0.15, 1.9, M.lastik, s * 3.95, -0.28, 0);
        uc.rotation.z = Math.PI / 2 - 0.32 * s;
        bar.add(uc);
      }
      bar.add(kutu(0.34, 0.5, 0.2, M.celik, 0, 0.28, 0));
      const kablo = sil(0.05, 1, M.kablo, 0, 0, 0, 'y');
      const ust = 12.6;
      const kule = 7.6;
      g.add(bar, kablo);
      g.add(kutu(2.3, 0.5, 2.3, M.minder, 0, oy - 1.22, -0.25), kutu(0.5, oy - 1.4 - z0, 0.5, M.govde, 0, (oy - 1.4 + z0) / 2, -0.25));
      g.add(kutu(0.5, 0.4, kule + 1.2, M.govde, 0, z0 + 0.2, kule / 2 - 0.4), kutu(3.4, 0.4, 0.6, M.govde, 0, z0 + 0.2, kule), kutu(3, 0.4, 0.6, M.govde, 0, z0 + 0.2, -0.6));
      for (const s of [1, -1]) g.add(kutu(0.4, ust - z0, 0.5, M.govde, s * 1.45, (ust + z0) / 2, kule), sil(0.07, ust - z0 - 1, M.celik, s * 0.6, (ust + z0) / 2, kule, 'y'));
      g.add(kutu(3.3, 0.5, 0.6, M.govde, 0, ust, kule), kutu(0.5, 0.5, kule - 1.4, M.govde, 0, ust, kule / 2 + 0.5));
      g.add(sil(0.5, 0.24, M.koyu, 0, ust - 0.45, 1.55), sil(0.5, 0.24, M.koyu, 0, ust - 0.45, kule));
      g.add(sil(0.42, 2.9, M.minder, 0, oy + 1.15, 3.15), kutu(0.34, oy + 1.2 - z0, 0.34, M.govde, 0, (oy + 1.2 + z0) / 2, 3.95), kutu(0.3, 0.3, 0.9, M.govde, 0, oy + 1.15, 3.6));
      const agirlik = new T.Group();
      for (let i = 0; i < 14; i++) (i < 6 ? agirlik : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, 0, z0 + 0.9 + (13 - i) * 0.4, kule));
      const kablo2 = sil(0.05, 1, M.kablo, 0, 0, kule, 'y');
      g.add(agirlik, kablo2);
      return { g, bar, kablo, kablo2, agirlik, ust: ust - 0.45, oy, kule, z0 };
    },
    poz(m, d, t, e) {
      const on = kar(-5, -16, yum(d));
      const H = m.h('upperleg01.L').y;
      govde(m, on, H - e.oy - 0.05, -0.3 - m.h('upperleg01.L').z);
      m.don('spine03', kar(0, -4, d));
      m.don('spine01', kar(1, -4, d));
      const dz = m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) - 0.35;
      for (const [q, s] of IKI) m.bacak(q, V(1.65 * s, ayakY(m), dz - 0.2), V(0.1 * s, 1, 1.2), 10 * s * D);
      kurek(m, kar(13, -7, yum(Math.min(1, d * 1.6))), kar(2, -9, d));
      const s0 = omuz(m, '.L');
      const L = boy(m);
      const gx = m.kiz ? 2.95 : 3.75;
      /* the bar: from straight arms to the top of the chest, its line a little in front of the face */
      const yU = s0.y + Math.sqrt(Math.max(1, (L * 0.985) ** 2 - (gx - s0.x) ** 2 - 1.6)) + 0.55;
      const gog = m.tasi('spine01', 0, m.kiz ? 5.75 : 5.55, 1.75);
      const b = V(0, kar(yU, gog.y + 0.1, d), kar(1.55, gog.z + 0.32, yum(d)));
      const yuzde = 1 - Math.abs(kar(yU, gog.y, d) - m.dp('head').y - 0.6) / 2.2;
      if (yuzde > 0) b.z += (m.kiz ? 0.55 : 0.9) * yum(Math.min(1, yuzde));
      for (const [q, s] of IKI) m.tut(q, b.clone().add(V(gx * s, -0.22, 0)), V(s, -0.3, 0), V(0.0, 1, 0.12), V(0.6 * s, -1, kar(-0.1, -0.9, d)));
      m.yumruk(1);
      bakis(m, kar(-10, -13, d));
      e.bar.position.copy(b);
      const uz = e.ust - b.y - 0.5;
      e.kablo.scale.y = uz;
      e.kablo.position.set(0, b.y + 0.5 + uz / 2, kar(b.z, 1.55, 0.5));
      e.kablo.rotation.x = Math.atan2(1.55 - b.z, uz);
      const kalk = (yU - b.y) * 0.75;
      e.agirlik.position.y = kalk;
      const u2 = e.ust - (e.z0 + 0.9 + 13 * 0.4 + 0.2 + kalk);
      e.kablo2.scale.y = Math.max(0.01, u2);
      e.kablo2.position.y = e.ust - u2 / 2;
      kuyruk(m, t, 34);
      sac(m, 10, t);
    },
  },
  lateral: {
    tempo: [1.0, 0.25, 1.8, 0.35],
    kamera: [0.35, 9.2, 9],
    kur(m) {
      const g = new T.Group();
      const ds = [dambil(0.85), dambil(0.85)];
      g.add(...ds);
      return { g, ds };
    },
    poz(m, d, t, e) {
      const a = kar(9, 84, d) * D;
      const n = Math.sin(t * 1.9) * 0.5;
      govde(m, 4, 0.12, 0.15);
      m.don('spine02', -1.5 + n);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(-5, 9, Math.max(0, (d - 0.3) / 0.7)));
      const L = boy(m) * 0.975 + 0.9;
      IKI.forEach(([q, s], i) => {
        const b = 24 * D;
        const yon = V(Math.sin(a) * Math.cos(b) * s, -Math.cos(a), Math.sin(a) * Math.sin(b));
        const u = V(-0.28 * s * Math.sin(a), 0.1 * Math.sin(a), -1).normalize();
        const p = omuz(m, q).addScaledVector(yon, L);
        m.tut(q, p, u, yon, V(0.3 * s * Math.cos(a), 0.35 * Math.sin(a), -1));
        const x = e.ds[i];
        x.position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        x.quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, -2);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  curl: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [0.6, 9.2, 8.6],
    kur: (m) => HAREKET.lateral.kur(m),
    poz(m, d, t, e) {
      const a = kar(8, 138, d) * D;
      govde(m, 2, 0.12, 0.1);
      m.don('spine02', -1 + 0.5 * Math.sin(t * 1.9));
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, -4, -4);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const l1 = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
        const l2 = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
        const dir = V(0.3 * s, -1, kar(-0.06, 0.14, d)).normalize();
        const E = S.clone().addScaledVector(dir, l1);
        const yon = V((0.16 - 0.06 * d) * s, -Math.cos(a), Math.sin(a)).normalize();
        const p = E.clone().addScaledVector(yon, l2 + 0.85);
        const don = yum(Math.min(1, d * 1.7));
        const u = V(-kar(0.2, 1, don) * s, 0, kar(-1, 0, don)).normalize();
        m.tut(q, p, u.clone().multiplyScalar(1), yon, V(0.25 * s, -0.4, -1));
        const x = e.ds[i];
        x.position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        x.quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, 0);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  press: {
    tempo: [1.1, 0.2, 1.8, 0.35],
    kamera: [0.5, 10.4, 9.4],
    kur: (m) => HAREKET.lateral.kur(m),
    poz(m, d, t, e) {
      govde(m, -1, 0.15, 0.1);
      ayakta(m, m.kiz ? 1.5 : 1.85, 10, 0);
      kurek(m, kar(0, 15, d));
      const L = boy(m);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const p = V(S.x + kar(1.75, 0.55, yum(d)) * s, S.y + kar(1.55, L + 0.6, d), S.z + kar(0.55, 0.1, d));
        const u = V(s, 0, 0.12).normalize();
        m.tut(q, p, u, V(0.02 * s, 1, 0), V(0.9 * s, -1, 0.25));
        const x = e.ds[i];
        x.position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        x.quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, -3);
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
  rdl: {
    tempo: [1.9, 0.25, 1.2, 0.5],
    kamera: [1.15, 8.8, 8.9],
    kur: (m) => HAREKET.squat.kur(m),
    poz(m, d, t, e) {
      const on = kar(2, m.kiz ? 72 : 68, d);
      rdlGovde(m, on, d);
      const S = omuz(m, '.L');
      const gx = m.kiz ? 2.05 : 2.6;
      const L = boy(m) * 0.985 + 0.95;
      const z = bacakOnu(m, S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2)), S, 0.95);
      const y = S.y - Math.sqrt(Math.max(1, L * L - (gx - S.x) ** 2 - (z - S.z) ** 2));
      for (const [q, s] of IKI) m.tut(q, V(gx * s, y, z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0.1, -1));
      m.yumruk(1);
      bakis(m, -on * 0.4);
      e.bar.position.set(0, y, z);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.75, t);
    },
  },
};

/* ---------------------------------------------------------------- the second set of moves */
Object.assign(HAREKET, {
  goblet: {
    tempo: [1.9, 0.25, 1.2, 0.55],
    kamera: [0.75, 8.6, 8.8],
    kur() {
      const g = new T.Group();
      const x = dambil(1.15);
      x.rotation.z = Math.PI / 2;
      const ds = new T.Group();
      ds.add(x);
      g.add(ds);
      return { g, ds };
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
      kuyruk(m, t, -on * 0.35);
      sac(m, -on * 0.4, t);
    },
  },
  rdl_db: {
    tempo: [1.9, 0.25, 1.2, 0.5],
    kamera: [1.15, 8.8, 8.9],
    kur: (m) => HAREKET.lateral.kur(m),
    poz(m, d, t, e) {
      const on = kar(2, m.kiz ? 72 : 68, d);
      rdlGovde(m, on, d);
      const L = boy(m) * 0.985 + 0.8;
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const gx = m.kiz ? 1.75 : 2.15;
        const y0 = S.y - Math.sqrt(Math.max(1, L * L - (gx - Math.abs(S.x)) ** 2));
        const z = bacakOnu(m, y0, S, 1.15);
        const y = S.y - Math.sqrt(Math.max(1, L * L - (gx - Math.abs(S.x)) ** 2 - (z - S.z) ** 2));
        const u = V(s, 0, 0.15 * s);
        m.tut(q, V(gx * s, y, z), V(s, 0, 0), V(0, -1, 0), V(0.6 * s, 0.1, -1));
        e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u.normalize());
      });
      m.yumruk(1);
      bakis(m, -on * 0.4);
      kuyruk(m, t, -on * 0.5);
      sac(m, -on * 0.75, t);
    },
  },
  bench_db: {
    tempo: [1.1, 0.25, 1.9, 0.35],
    kamera: [1.0, 5.2, 6.2, -2.6, 8.8],
    ust: 0.16,
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const ds = [dambil(1), dambil(1)];
      g.add(...ds);
      const top = z0 + 3.35;
      g.add(kutu(2.1, 0.55, 11.2, M.minder, 0, top - 0.28, -4.6), kutu(0.5, 0.3, 9.6, M.govde, 0, top - 0.7, -4.6));
      for (const z of [-0.6, -8.8]) g.add(kutu(0.45, top - z0 - 0.7, 0.45, M.govde, 0, (top - 0.7 + z0) / 2, z), kutu(2.6, 0.3, 0.5, M.govde, 0, z0 + 0.15, z));
      return { g, ds, top };
    },
    poz(m, d, t, e) {
      m.don('root', -90);
      m.k.root.position.set(0, e.top + (m.kiz ? 0.22 : 0.34), -0.5);
      m.don('spine03', 4);
      for (const [q, s] of IKI) m.bacak(q, V(2.1 * s, ayakY(m), 3.1), V(0.35 * s, 1, 0.6), 16 * s * D);
      kurek(m, -4, -12);
      const L = boy(m);
      IKI.forEach(([q, s], i) => {
        const S = omuz(m, q);
        const p = V(S.x + kar(1.35, -0.25, yum(d)) * s, S.y + kar(0.95, L + 0.5, d), S.z + kar(1.5, 0.55, d));
        const u = V(s, 0, -0.22).normalize();
        m.tut(q, p, u, V(0.03 * s, 1, 0), V(0.95 * s, -0.9, 0.55));
        e.ds[i].position.copy(m.dp('wrist' + q, m.el(q).g.clone()));
        e.ds[i].quaternion.setFromUnitVectors(V(1, 0, 0), u);
      });
      m.yumruk(1);
      bakis(m, 20);
      kuyruk(m, 0, -20);
      if (m.kiz) m.don('sac0', -70, 0, 25);
    },
  },
  sinav: {
    tempo: [1.6, 0.2, 1.0, 0.4],
    kamera: [1.15, 3.8, 5.6, -0.6, 9.4],
    ust: 0.16,
    kur: () => ({ g: new T.Group() }),
    poz(m, d, t) {
      const z0 = m.j.zemin;
      const aci = kar(m.kiz ? 19.5 : 18.5, 7, d) * D;
      const boyBacak = m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')) + m.h('lowerleg01.L').distanceTo(m.h('foot.L'));
      const A = V(0, z0 + 1.25, -8.2);
      const kal = A.clone().add(V(0, Math.sin(aci), Math.cos(aci)).multiplyScalar(boyBacak * 0.998));
      const on = 90 - aci / D;
      m.don('root', on);
      const k = V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
      const rr = m.h('root').clone().sub(k).applyAxisAngle(V(1, 0, 0), on * D);
      m.k.root.position.copy(kal.add(rr));
      for (const [q, s] of IKI) {
        m.bacak(q, V(0.75 * s, A.y, A.z), V(0.1 * s, -1, 0.1), 0);
        m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), 62 * D));
        m.don('toe1-1' + q, -48);
      }
      kurek(m, kar(0, -4, d), kar(10, -8, d));
      const gx = m.kiz ? 2.5 : 3.25;
      const el = V(0, z0 + 0.02, A.z + Math.cos(0.33) * (boyBacak + 4.55) - 0.35);
      for (const [q, s] of IKI) m.tut(q, V(gx * s, el.y + 0.1, el.z), V(s, 0, 0.12), V(-0.12 * s, 0, 1), V(0.75 * s, 0.35, -1));
      m.yumruk(0.08);
      bakis(m, -40);
      kuyruk(m, t, -38);
      sac(m, -20, t);
    },
  },
  cable_row: {
    tempo: [1.1, 0.3, 1.8, 0.35],
    kamera: [1.25, 6.4, 6.8, 2.6, 10.4],
    ust: 0.1,
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const otur = z0 + 2.4;
      const kol = new T.Group();
      for (const s of [1, -1]) kol.add(sil(0.14, 1.5, M.lastik, 0.5 * s, 0, 0, 'y'), kutu(0.12, 0.12, 1.1, M.celik, 0.28 * s, 0, 0.6));
      kol.add(kutu(1.1, 0.16, 0.16, M.celik, 0, 0.0, 1.1));
      const kablo = sil(0.05, 1, M.kablo, 0, 0, 0, 'z');
      const kz = 9.6;
      const ky = otur + 2.6;
      g.add(kol, kablo);
      g.add(kutu(2.2, 0.5, 6.2, M.minder, 0, otur - 0.25, 0.4), kutu(0.5, 0.35, 12, M.govde, 0, z0 + 0.6, 4));
      for (const z of [-1.6, 2.6]) g.add(kutu(0.45, otur - z0 - 0.5, 0.45, M.govde, 0, (otur - 0.5 + z0) / 2, z));
      for (const s of [1, -1]) {
        const p = kutu(1.6, 2.6, 0.25, M.lastik, 1.55 * s, z0 + 2.5, 7.62);
        p.rotation.x = 0.35;
        g.add(p, kutu(0.3, 2.2, 0.3, M.govde, 1.5 * s, z0 + 1.4, 7.9), kutu(0.35, 8.6, 0.5, M.govde, 1.5 * s, z0 + 4.3, kz + 1.4), sil(0.07, 8, M.celik, 0.55 * s, z0 + 4.3, kz + 1.4, 'y'));
      }
      g.add(kutu(3.4, 0.5, 0.6, M.govde, 0, z0 + 8.5, kz + 1.4), kutu(3.4, 0.4, 0.6, M.govde, 0, z0 + 0.2, kz + 1.4), kutu(0.4, 0.4, 1.6, M.govde, 0, ky, kz + 0.7), sil(0.5, 0.24, M.koyu, 0, ky, kz));
      const agirlik = new T.Group();
      for (let i = 0; i < 12; i++) (i < 5 ? agirlik : g).add(kutu(2.0, 0.36, 1.0, i % 2 ? M.koyu : M.lastik, 0, z0 + 0.8 + (11 - i) * 0.4, kz + 1.4));
      g.add(agirlik);
      return { g, kol, kablo, agirlik, otur, kz, ky, z0 };
    },
    poz(m, d, t, e) {
      const on = kar(14, -4, yum(Math.min(1, d * 1.3)));
      const H = m.h('upperleg01.L').y;
      govde(m, on, H - e.otur - 0.82, -0.6);
      m.don('spine03', kar(3, -2, d));
      for (const [q, s] of IKI) {
        m.bacak(q, V(1.45 * s, e.z0 + 2.5, 6.6), V(0.25 * s, 1, 0.1), 0);
        m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -52 * D));
      }
      kurek(m, kar(0, -4, d), kar(12, -14, d));
      const S = omuz(m, '.L');
      const L = boy(m);
      const uz = V(0, kar(e.ky + 0.4, e.otur + 2.6, 0.5), S.z + Math.sqrt((L * 0.985) ** 2 - (S.x - 0.5) ** 2 - (S.y - e.ky) ** 2) + 0.4);
      const kar_ = m.tasi('spine04', 0, 2.75, m.kiz ? 1.55 : 1.75);
      const p = V(0, kar(uz.y, kar_.y + 0.35, d), kar(uz.z, kar_.z + 0.55, d));
      for (const [q, s] of IKI) m.tut(q, p.clone().add(V(0.5 * s, 0, 0)), V(0, -1, 0.08), V(0, 0.02, 1), V(0.28 * s, -1, -0.5));
      m.yumruk(1);
      bakis(m, kar(-8, 2, d));
      e.kol.position.copy(p);
      const a = p.clone().add(V(0, 0, 1.15));
      const b = V(0, e.ky, e.kz);
      const u = b.clone().sub(a);
      e.kablo.scale.y = u.length();
      e.kablo.position.copy(a).addScaledVector(u, 0.5);
      e.kablo.quaternion.setFromUnitVectors(V(0, 1, 0), u.normalize());
      e.agirlik.position.y = Math.max(0, uz.z - p.z) * 0.55;
      kuyruk(m, t, 30);
      sac(m, 0, t);
    },
  },
  pushdown: {
    tempo: [1.0, 0.3, 1.7, 0.35],
    kamera: [1.0, 9.0, 9.2],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const ust = z0 + 19.2;
      const kule = 4.6;
      const bar = new T.Group();
      bar.add(sil(0.13, 2.9, M.celik, 0, 0, 0), kutu(0.2, 0.6, 0.2, M.celik, 0, 0.3, 0));
      const kablo = sil(0.05, 1, M.kablo, 0, 0, 0, 'y');
      g.add(bar, kablo);
      for (const s of [1, -1]) g.add(kutu(0.4, ust - z0, 0.5, M.govde, s * 1.6, (ust + z0) / 2, kule), sil(0.07, ust - z0 - 1, M.celik, s * 0.6, (ust + z0) / 2, kule, 'y'));
      g.add(kutu(3.6, 0.5, 0.6, M.govde, 0, ust, kule), kutu(4.4, 0.4, 2.2, M.govde, 0, z0 + 0.2, kule), kutu(0.4, 0.4, 2, M.govde, 0, ust - 0.3, kule - 1), sil(0.5, 0.24, M.koyu, 0, ust - 0.75, kule - 1.8));
      const agirlik = new T.Group();
      for (let i = 0; i < 14; i++) (i < 4 ? agirlik : g).add(kutu(2.1, 0.36, 1.0, i % 2 ? M.koyu : M.lastik, 0, z0 + 0.9 + (13 - i) * 0.4, kule));
      g.add(agirlik);
      return { g, bar, kablo, agirlik, ust: ust - 0.75, kz: kule - 1.8 };
    },
    poz(m, d, t, e) {
      govde(m, 11, 0.2, -0.7);
      m.don('spine02', -2);
      ayakta(m, m.kiz ? 1.3 : 1.6, 8, -0.4);
      kurek(m, -6, -2);
      const l1 = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
      const l2 = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
      const a = kar(102, 14, d) * D;
      let p = null;
      const gx = m.kiz ? 0.85 : 1.0;
      for (const [q, s] of IKI) {
        const S = omuz(m, q);
        const E = S.clone().addScaledVector(V(0.1 * s, -1, 0.12).normalize(), l1);
        const yon = V(0, -Math.cos(a), Math.sin(a));
        p = E.clone().addScaledVector(yon, l2 + 0.72);
        p.x = gx * s;
        m.tut(q, p, V(s, 0, 0), yon, V(0.5 * s, -0.5, -1));
      }
      m.yumruk(1);
      bakis(m, -4);
      p.x = 0;
      e.bar.position.copy(p);
      const b = V(0, e.ust, e.kz);
      const c = p.clone().add(V(0, 0.5, 0));
      const u = b.clone().sub(c);
      e.kablo.scale.y = u.length();
      e.kablo.position.copy(c).addScaledVector(u, 0.5);
      e.kablo.quaternion.setFromUnitVectors(V(0, 1, 0), u.normalize());
      e.agirlik.position.y = d * 2.6;
      kuyruk(m, t);
      sac(m, 0, t);
    },
  },
});

Object.assign(HAREKET, A1, A2, A3, A4, A5, A6, A7);
/* these were posed the other way round: their first part is the work */
for (const id of ['oh_db', 'back_ext', 'leg_press']) {
  const { poz, kapak } = HAREKET[id];
  Object.assign(HAREKET[id], { poz: (m, d, t, e) => poz(m, 1 - d, t, e), kapak: kapak && [1 - kapak[0], kapak[1]] });
}

/* where the rep is at time t: 0 → 1 over tempo[0], held, back over tempo[2], held */
export function tekrar(tempo, t) {
  const [a, b, c, d] = tempo;
  const T0 = a + b + c + d;
  t = ((t % T0) + T0) % T0;
  if (t < a) return yum(t / a);
  if (t < a + b) return 1;
  if (t < a + b + c) return 1 - yum((t - a - b) / c);
  return 0;
}
export const sure = (tempo) => tempo.reduce((x, y) => x + y, 0);
