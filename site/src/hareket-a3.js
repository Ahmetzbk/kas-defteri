/* moves, third file set: machines (see hareket.js) */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V, D, kar, yum, IKI, M, parca, sil, kutu, plaka, ayakY, govde, bakis, kuyruk, sac, kurek, omuz, boy } from './gerec.js';

/* ---------------------------------------------------------------- shared kit */
const dolgu = (w, h, d, x = 0, y = 0, z = 0, mat = M.minder) => parca(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.4), mat, x, y, z);
/* a unit tube along y: bagla() stretches it between two points */
const boru = (r, mat = M.celik) => sil(r, 1, mat, 0, 0, 0, 'y');
const tel = () => boru(0.05, M.kablo);
const AX = V(1, 0, 0);
function bagla(c, a, b) {
  const u = b.clone().sub(a);
  const l = Math.max(u.length(), 0.001);
  c.scale.y = l;
  c.position.copy(a).addScaledVector(u, 0.5);
  c.quaternion.setFromUnitVectors(V(0, 1, 0), u.multiplyScalar(1 / l));
}
/* lay a pad (width x, length y, thickness z) on a line a→b of the body, its face along n, half its thickness outside */
function yasla(o, a, b, n, th) {
  const y = b.clone().sub(a).normalize();
  const z = n.clone().addScaledVector(y, -n.dot(y)).normalize();
  const x = y.clone().cross(z);
  o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
  o.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(z, th / 2);
}
/* the hip joint's middle placed at (y, z), the trunk leaned by `on` degrees (negative back) */
function kalca(m, on, y, z) {
  govde(m, on, m.h('upperleg01.L').y - y, z - m.h('upperleg01.L').z);
}
const uz = (m) => [m.h('upperleg01.L').distanceTo(m.h('lowerleg01.L')), m.h('lowerleg01.L').distanceTo(m.h('foot.L'))];
/* the back's two touching points: buttocks and shoulder blades (carried by the trunk) */
const sirtNok = (m) => [m.tasi('root', 0, 1.3, -1.85), m.tasi('spine01', 0, 5.4, -1.0)];
/* tail out of the way of a pad behind */
function geri(m, t) {
  m.don('kuyruk0', 0, 75, 0);
  for (let i = 1; i < 5; i++) m.don('kuyruk' + i, 0, 8, 6 * Math.sin(t * 1.1 - i * 0.6));
}
/* a weight stack tower: uprights, guide rods, plates, a pulley (at the top, or at the base with alt). the top `nk` plates rise */
function kule(g, z0, x, z, { nk = 4, n = 13, h = 12.5, alt = false } = {}) {
  const ust = z0 + h;
  for (const s of [1, -1]) g.add(kutu(0.4, h, 0.5, M.govde, x + s * 1.5, z0 + h / 2, z), sil(0.07, h - 1.2, M.celik, x + s * 0.6, z0 + h / 2, z, 'y'));
  g.add(kutu(3.4, 0.5, 0.7, M.govde, x, ust, z), kutu(4.0, 0.4, 2.8, M.govde, x, z0 + 0.2, z + 0.5), kutu(2.4, 0.5, 1.4, M.govde, x, ust + 0.5, z));
  if (alt) g.add(sil(0.5, 0.3, M.koyu, x, z0 + 0.75, z + 1.45), kutu(0.4, 0.4, 1.3, M.govde, x, z0 + 0.6, z + 0.8));
  else g.add(sil(0.55, 0.3, M.koyu, x, ust - 0.55, z + 0.55));
  const sk = new T.Group();
  for (let i = 0; i < n; i++) (i < nk ? sk : g).add(kutu(2.1, 0.36, 1.1, i % 2 ? M.koyu : M.lastik, x, z0 + 0.9 + (n - 1 - i) * 0.4, z));
  const kb = tel();
  const hal = tel();
  g.add(sk, kb, hal);
  const ust0 = z0 + 0.9 + (n - 1) * 0.4 + 0.2;
  return { sk, kb, hal, x, z, alt, p: alt ? V(x, z0 + 0.75, z + 1.45) : V(x, ust - 0.55, z + 0.55), py: ust - 0.55, base: z0 + 0.75, top: ust0, bot: z0 + 0.9 + (n - nk) * 0.4 - 0.2, L0: null };
}
/* the cable from a point on the machine to the tower's pulley and on to the stack: it rises by what the path gains (top pulley) or loses (base pulley) */
function halat(k, a) {
  bagla(k.hal, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.max(0, k.alt ? k.L0 - L : L - k.L0);
  k.sk.position.y = lift;
  if (k.alt) bagla(k.kb, V(k.x, k.base, k.z), V(k.x, k.bot + lift, k.z));
  else bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}
/* hands on a grip: neutral (palms in) grips at the seat sides */
function yanTut(m, gp, sg) {
  m.tut(sg > 0 ? '.L' : '.R', gp, V(0, -1, 0), V(0, 0, 1), V(0.5 * sg, -0.3, -1));
}

/* ---------------------------------------------------------------- the 45 degree leg press */
const r45 = V(0, Math.SQRT1_2, Math.SQRT1_2);
const w45 = V(0, Math.SQRT1_2, -Math.SQRT1_2); // up the plate, toward the face
const leg_press = {
  tempo: [1.9, 0.3, 1.5, 0.4],
  kamera: [1.0, 6.6, 9.6, 1.4, 11],
  kapak: [0.2, 1.15],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const [l1, l2] = uz(m);
    const hy = z0 + 3.4;
    const bx = m.kiz ? 2.1 : 2.3;
    const dx = bx - 1.1;
    const s0 = Math.sqrt(Math.max(1, l1 * l1 + l2 * l2 - 2 * l1 * l2 * Math.cos(84 * D) - dx * dx));
    const s1 = Math.sqrt((0.972 * (l1 + l2)) ** 2 - dx * dx);
    const pc0 = V(0, hy, 0).addScaledVector(r45, s0 + 1).addScaledVector(w45, 0.6);
    const C0 = pc0.clone().addScaledVector(w45, -3.3);
    const rail = new T.Group();
    for (const s of [1, -1]) {
      const a = C0.clone().addScaledVector(r45, -4.2).add(V(3.45 * s, 0, 0));
      const b = C0.clone().addScaledVector(r45, 10).add(V(3.45 * s, 0, 0));
      const bo = boru(0.34, M.govde);
      bagla(bo, a, b);
      rail.add(bo);
      for (const t of [-3.5, 3, 9]) {
        const P = C0.clone().addScaledVector(r45, t).add(V(3.45 * s, 0, 0));
        const l = boru(0.2, M.koyu);
        bagla(l, P, V(P.x, z0 + 0.1, P.z));
        rail.add(l);
      }
    }
    for (const t of [-3.5, 3, 9]) rail.add(kutu(8, 0.3, 0.5, M.koyu, 0, z0 + 0.15, C0.z + t * Math.SQRT1_2));
    g.add(rail);
    /* the sled in its own frame: x across, y up the plate, z behind the plate; the soles meet z = 0 */
    const sl = new T.Group();
    sl.add(dolgu(7.0, 7.0, 0.5, 0, 0, 0.25, M.govde), dolgu(5.6, 5.6, 0.14, 0, 0, -0.04, M.lastik));
    for (const s of [1, -1]) {
      sl.add(kutu(0.9, 0.9, 3.4, M.koyu, 3.45 * s, -3.3, 1.6), kutu(0.5, 1.2, 0.6, M.govde, 3.3 * s, -3.0, 0.4));
      sl.add(sil(0.22, 2.4, M.celik, 4.4 * s, -1.4, 3.3, 'x'));
      sl.add(plaka(2.25, 0.62, M.mavi, 4.7 * s).translateY(-1.4).translateZ(3.3), plaka(1.75, 0.42, M.lastik, 5.35 * s).translateY(-1.4).translateZ(3.3));
    }
    g.add(sl);
    const sirt = dolgu(6.2, 10.4, 0.8);
    const koltuk = dolgu(5.6, 0.7, 4.8);
    g.add(sirt, koltuk);
    const dir = [];
    for (let i = 0; i < 7; i++) {
      const b = boru(i < 2 ? 0.17 : 0.28, i < 2 ? M.celik : M.govde);
      g.add(b);
      dir.push(b);
    }
    return { g, sl, sirt, koltuk, dir, hy, bx, s0, s1, z0, k: null };
  },
  poz(m, d, t, e) {
    const on = -40;
    const hy = e.hy;
    kalca(m, on, hy, 0);
    m.don('spine03', 4);
    m.don('spine01', 3);
    const s = kar(e.s0, e.s1, d);
    for (const [q, sg] of IKI) {
      m.bacak(q, V(e.bx * sg, hy + r45.y * s, r45.z * s), V(0.28 * sg, 0.7, -0.7), 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(r45, 9 * sg * D).multiply(new T.Quaternion().setFromAxisAngle(AX, -135 * D)));
    }
    kurek(m, 0, -6);
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    const a = pb.clone().addScaledVector(u, -0.6);
    const b = ps.clone().addScaledVector(u, 2.6);
    yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
    e.koltuk.position.set(0, hy - 0.72, 0.9);
    /* the sled: the plate's face meets the soles */
    const pc = V(0, hy + r45.y * s, r45.z * s).addScaledVector(r45, 1.0).addScaledVector(w45, 0.6);
    e.sl.position.copy(pc);
    e.sl.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(AX, w45, r45));
    /* hands on the grips at the seat sides */
    IKI.forEach(([q, sg], i) => {
      const gp = V(3.0 * sg, hy + 0.8, 0.4);
      yanTut(m, gp, sg);
      bagla(e.dir[i], V(gp.x, hy - 1.2, gp.z), V(gp.x, hy + 1.5, gp.z));
    });
    m.yumruk(1);
    bakis(m, -on * 0.9);
    geri(m, t);
    sac(m, 40, t);
    /* frame under the seat and the back */
    bagla(e.dir[2], V(0, hy - 1.0, 3.0), V(0, e.z0 + 0.1, 3.0));
    bagla(e.dir[3], a.clone().addScaledVector(V(0, -1, 0), 0.4), V(0, e.z0 + 0.1, a.z - 1.2));
    bagla(e.dir[4], b.clone().addScaledVector(V(0, -1, 0), 1.0), V(0, e.z0 + 0.1, b.z - 3.4));
    bagla(e.dir[5], V(3.0, hy - 1.2, 0.4), V(3.0, e.z0 + 0.1, 0.4));
    bagla(e.dir[6], V(-3.0, hy - 1.2, 0.4), V(-3.0, e.z0 + 0.1, 0.4));
  },
};

/* ---------------------------------------------------------------- seated leg extension and curl */
function legMach(curl) {
  const on = curl ? -16 : -10;
  const rail = [0, 0];
  return {
    tempo: [1.6, 0.4, 1.7, 0.4],
    kamera: [0.8, 7.4, 9.0, 0.6, 9.2],
    kapak: [curl ? 0.1 : 0.95, 0.8],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const hy = z0 + 5.9;
      const [l1, l2] = uz(m);
      g.add(kutu(0.8, 0.4, 17, M.govde, 0, z0 + 0.2, 0.5), kutu(6.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 7.6), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6));
      const sirt = dolgu(6.2, 10.4, 0.8);
      const koltuk = dolgu(5.6, 0.7, 4.8);
      g.add(sirt, koltuk);
      const st = [];
      for (let i = 0; i < 11; i++) {
        const b = boru(i < 2 ? 0.17 : 0.3, i < 2 ? M.celik : M.govde);
        g.add(b);
        st.push(b);
      }
      const kol = [0, 1].map(() => boru(0.28, M.govde));
      const pad = [0, 1].map(() => sil(0.52, 2.2, M.minder, 0, 0, 0, 'x'));
      const kuyr = [0, 1].map(() => boru(0.24, M.govde));
      const bar = boru(0.2, M.celik);
      g.add(...kol, ...pad, ...kuyr, bar);
      /* the pivots' posts and the hold-down pad */
      const post = [0, 1].map(() => boru(0.38, M.koyu));
      g.add(...post);
      const tut = dolgu(5.2, 0.9, 2.0);
      if (curl) g.add(tut);
      const k = kule(g, z0, 7.6, curl ? -3.4 : -3.6, { alt: curl, h: 12.5 });
      return { g, sirt, koltuk, st, kol, pad, kuyr, bar, post, tut, hy, z0, l1, l2, k };
    },
    poz(m, d, t, e) {
      const hy = e.hy;
      kalca(m, on, hy, 0);
      m.don('spine03', 3);
      m.don('spine01', 2);
      const f = (curl ? kar(84, -6, d) : kar(4, 86, d)) * D;
      const dir = V(0, -Math.cos(f), Math.sin(f));
      const ks = [];
      for (const [q, sg] of IKI) {
        const H0 = m.dp('upperleg01' + q);
        const K0 = H0.clone().addScaledVector(V(0.2 * sg, -0.06, 1).normalize(), e.l1);
        const A0 = K0.clone().addScaledVector(dir, e.l2);
        const ax = A0.clone().sub(H0).normalize();
        const pl = K0.clone().sub(H0);
        pl.addScaledVector(ax, -pl.dot(ax));
        m.bacak(q, A0, pl, 0);
        m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(AX, -f * 0.95 + 0.2));
        ks.push(m.dp('lowerleg01' + q));
      }
      kurek(m, 0, -4);
      /* back and seat */
      const [pb, ps] = sirtNok(m);
      const u = ps.clone().sub(pb).normalize();
      const a = pb.clone().addScaledVector(u, -0.6);
      const b = ps.clone().addScaledVector(u, 2.6);
      yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
      e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
      const sTop = hy - (m.kiz ? 1.15 : 0.9);
      e.koltuk.position.set(0, sTop - 0.35, 0.8);
      /* the lever: pivots about the knee's line, arms to a roller on the shin */
      const K = ks[0];
      const P = V(3.05, K.y, K.z);
      const Pm = V(-3.05, K.y, K.z);
      const A = m.dp('foot.L');
      const sd = A.clone().sub(K).normalize();
      const nr = V(0, sd.z, -sd.y).multiplyScalar(curl ? -1 : 1);
      const R = K.clone().addScaledVector(sd, e.l2 * (curl ? 0.8 : 0.78)).addScaledVector(nr, 1.02);
      R.x = 0;
      const Rp = R.clone();
      Rp.x = 3.05;
      const Rm = R.clone();
      Rm.x = -3.05;
      bagla(e.kol[0], P, Rp);
      bagla(e.kol[1], Pm, Rm);
      bagla(e.bar, Rp, Rm);
      for (let i = 0; i < 2; i++) {
        e.pad[i].position.set(1.65 * (i ? -1 : 1), R.y, R.z);
      }
      for (let i = 0; i < 2; i++) {
        const pv = i ? Pm : P;
        bagla(e.post[i], V(pv.x + (i ? -0.4 : 0.4), e.z0 + 0.1, pv.z), V(pv.x + (i ? -0.4 : 0.4), pv.y, pv.z));
      }
      /* the arm's tail (extension) and the cable to the tower */
      const aa = f + (curl ? 0 : -56 * D);
      let q;
      if (curl) {
        q = K.clone().addScaledVector(sd, e.l2 * 1.2);
        q.x = 3.05;
        bagla(e.kuyr[0], P, q);
        bagla(e.kuyr[1], Pm, V(-3.05, q.y, q.z));
        halat(e.k, q);
      } else {
        q = P.clone().add(V(0, -Math.cos(aa), Math.sin(aa)).multiplyScalar(3.0));
        bagla(e.kuyr[0], P, q);
        bagla(e.kuyr[1], Pm, V(-3.05, q.y, q.z));
        halat(e.k, q);
      }
      /* hands on the grips at the seat sides */
      IKI.forEach(([qq, sg], i) => {
        const gp = V(3.2 * sg, hy + 0.9, 0.3);
        yanTut(m, gp, sg);
        bagla(e.st[i], V(gp.x, hy - 1.2, gp.z), V(gp.x, hy + 1.6, gp.z));
      });
      m.yumruk(1);
      bakis(m, -on * 0.8);
      geri(m, t);
      sac(m, 40, t);
      bagla(e.st[2], V(0, sTop - 0.8, 0.8), V(0, e.z0 + 0.1, 0.8));
      bagla(e.st[3], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
      bagla(e.st[4], b.clone().addScaledVector(V(0, -1, 0), 1.5), V(0, e.z0 + 0.1, b.z - 3.0));
      bagla(e.st[5], V(3.2, hy - 1.2, 0.3), V(3.2, e.z0 + 0.1, 0.3));
      bagla(e.st[6], V(-3.2, hy - 1.2, 0.3), V(-3.2, e.z0 + 0.1, 0.3));
      if (curl) {
        /* hold-down pad on the thighs, its arm back over the lap */
        const th = V(0, hy + 0.55 + 0.45, K.z - 1.6);
        e.tut.position.copy(th);
        for (const [i, sg] of [[7, 1], [8, -1]]) {
          bagla(e.st[i], V(3.6 * sg, e.z0 + 0.1, th.z), V(3.6 * sg, th.y, th.z));
          bagla(e.st[i + 2], V(3.6 * sg, th.y, th.z), V(2.5 * sg, th.y, th.z));
        }
      } else for (const i of [7, 8, 9, 10]) e.st[i].visible = false;
    },
  };
}
const leg_ext = legMach(false);
const leg_curl = legMach(true);

/* ---------------------------------------------------------------- standing calf machine */
const calf_m = {
  tempo: [1.3, 0.5, 1.5, 0.5],
  kamera: [0.8, 8.4, 10.2, -0.2, 9.4],
  kapak: [1, 0.8],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const Yp = z0 + 1.7;
    g.add(kutu(11, 0.4, 10.4, M.govde, 0, z0 + 0.2, -0.6), kutu(8, Yp - z0 - 0.4, 3.0, M.minder, 0, (Yp + z0 + 0.4) / 2, 2.4), kutu(8.2, 0.12, 3.1, M.lastik, 0, Yp + 0.06, 2.4));
    for (const s of [1, -1]) {
      g.add(kutu(0.8, 15.6, 0.8, M.govde, 4.6 * s, z0 + 7.8, -3.6), kutu(0.5, 0.5, 6, M.govde, 4.6 * s, z0 + 0.5, -1));
      g.add(sil(0.12, 14, M.celik, 4.0 * s, z0 + 7.8, -3.6, 'y'));
    }
    const yoke = new T.Group();
    const parts = { arm: [0, 1].map(() => boru(0.3, M.govde)), blk: [0, 1].map(() => kutu(1.0, 1.4, 1.2, M.koyu, 0, 0, 0)), pad: [0, 1].map(() => dolgu(2.2, 0.9, 2.6)), rod: [0, 1, 2, 3].map(() => boru(0.2, M.govde)), bar: boru(0.17, M.celik), cross: boru(0.3, M.govde), cab: tel(), fl: tel() };
    for (const k of Object.values(parts)) yoke.add(...[].concat(k));
    g.add(yoke);
    g.add(sil(0.4, 0.3, M.koyu, 0, z0 + 0.6, -3.6), sil(0.4, 0.3, M.koyu, 0, z0 + 0.6, -3.6));
    const k = kule(g, z0, 8.6, -3.6, { h: 12.5, nk: 5 });
    return { g, ...parts, k, z0, Yp };
  },
  poz(m, d, t, e) {
    const zb = 0.9;
    const th = kar(-24, 38, yum(d)) * D;
    const [l1, l2] = uz(m);
    const toe = m.h('toe1-1.L').clone().sub(m.h('foot.L'));
    const Lm = 0.9985 * (l1 + l2);
    let hy = 0;
    const Ax = 1.9;
    for (const [q, sg] of IKI) {
      const B = V(Ax * sg, e.Yp + 0.12 + (m.kiz ? 0.5 : 0.56), zb);
      const r = toe.clone().applyAxisAngle(AX, th);
      const A = B.clone().sub(r);
      if (!hy) {
        const hz = A.z - 0.25;
        hy = A.y + Math.sqrt(Lm * Lm - (Ax - 1.1) ** 2 - (hz - A.z) ** 2);
        kalca(m, 0, hy, hz);
        m.don('spine03', -1);
      }
      m.bacak(q, A, V(0, 0.2, 1), 6 * sg * D);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(0, 1, 0), 6 * sg * D).premultiply(new T.Quaternion().setFromAxisAngle(AX, th)));
      m.don('toe1-1' + q, -th / D * 0.9);
    }
    kurek(m, 3, -2);
    /* the yoke rides on the shoulders */
    const sh = (sg) => m.tasi('spine01', 1.8 * sg, 6.7, 0.2);
    const yc = sh(1).y + 1.15;
    IKI.forEach(([q, sg], i) => {
      const p = sh(sg);
      e.pad[i].position.set(p.x, p.y + 0.45, p.z);
      const col = V(4.6 * sg, yc, -3.6);
      const top = V(p.x * 1.0 + 0.4 * sg, yc, p.z - 0.2);
      bagla(e.arm[i], col, V(top.x, top.y, top.z));
      bagla(e.rod[i], V(p.x, p.y + 0.8, p.z), V(p.x, yc, p.z));
      e.blk[i].position.copy(col);
    });
    bagla(e.cross, V(4.6, yc, -3.6), V(-4.6, yc, -3.6));
    /* hands on the bar in front of the chest, held by two rods from the pads */
    const bp = V(0, sh(1).y - 2.1, 3.3);
    bagla(e.bar, V(1.9, bp.y, bp.z), V(-1.9, bp.y, bp.z));
    IKI.forEach(([q, sg], i) => {
      const p = sh(sg);
      bagla(e.rod[i + 2], V(p.x, p.y + 0.85, p.z + 1.2), V(1.9 * sg, bp.y, bp.z));
      m.tut(q, V(1.2 * sg, bp.y, bp.z), V(sg, 0, 0), V(0, 0, 1).add(V(0, -0.3, 0)), V(0.6 * sg, -0.6, -0.5));
    });
    m.yumruk(1);
    bakis(m, 0);
    kuyruk(m, t, 6);
    sac(m, 0, t);
    /* the cable: from the yoke down to the floor, along it to the tower, up inside, down onto the stack */
    const ay = (a) => e.Yp - toe.clone().applyAxisAngle(AX, a).y;
    const rise = (ay(th) - ay(-24 * D)) * 2.2;
    e.k.sk.position.y = Math.max(0, rise);
    bagla(e.k.kb, V(e.k.x, e.k.py, e.k.z), V(e.k.x, e.k.top + Math.max(0, rise), e.k.z));
    bagla(e.cab, V(0, yc, -3.6), V(0, e.z0 + 0.6, -3.6));
    bagla(e.fl, V(0, e.z0 + 0.6, -3.6), V(e.k.x, e.z0 + 0.6, -3.6));
  },
};

/* ---------------------------------------------------------------- seated machines with levers (chest, incline, shoulder, row) */
/* the pivot of a lever of length L whose handle runs from a to b (points in the y-z plane): on the side of dirHint */
function pivotOf(a, b, L, hint) {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const c = b.clone().sub(a);
  const h = c.length() / 2;
  c.normalize();
  const n = V(0, -c.z, c.y);
  if (n.dot(hint) < 0) n.negate();
  return mid.addScaledVector(n, Math.sqrt(Math.max(0, L * L - h * h)));
}
const yz = (p, P) => Math.atan2(p.y - P.y, p.z - P.z);
const ayakOtur = (m, hy, z0) => {
  for (const [q, sg] of IKI) {
    m.bacak(q, V(1.75 * sg, z0 + m.h('foot.L').y - m.j.zemin + 0.0, m.h('upperleg01.L').z + 4.0), V(0.2 * sg, 1, 0.3), 9 * sg * D);
  }
};
/* cfg: on (trunk lean), chord(S,u,n) → [H0,H1] for the left hand relative to the shoulder S, L, hint (where the pivot lies), grip 'v' or 'h',
   xo(d) hand x relative to the shoulder, f(d) finger direction, elb elbow hint, chest (row: a chest pad instead of a back pad) */
function seatMach(cfg) {
  const { on, L, hint, grip, chest, alt, gain = 1 } = cfg;
  return {
    tempo: cfg.tempo || [1.5, 0.35, 1.8, 0.4],
    kamera: cfg.kamera || [0.8, 6.8, 9.2, 0.8, 10.2],
    kapak: cfg.kapak || [1, 0.8],
    kur(m) {
      const g = new T.Group();
      const z0 = m.j.zemin;
      const hy = z0 + 5.9;
      g.add(kutu(0.8, 0.4, 14, M.govde, 0, z0 + 0.2, 1.0), kutu(6.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 7.6), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6));
      const sirt = dolgu(6.2, 10.4, 0.8);
      const koltuk = dolgu(5.6, 0.7, 4.4);
      g.add(sirt, koltuk);
      const st = [];
      for (let i = 0; i < 6; i++) {
        const b = boru(0.3, M.govde);
        g.add(b);
        st.push(b);
      }
      const lv = IKI.map(() => ({ arm: boru(0.3, M.govde), post: boru(0.4, M.koyu), cap: sil(0.55, 1.0, M.koyu, 0, 0, 0, 'x'), cross: boru(0.17, M.celik), grip: boru(0.17, M.celik), tail: boru(0.22, M.govde) }));
      for (const l of lv) g.add(...Object.values(l));
      const hal = tel();
      g.add(hal);
      const k = kule(g, z0, 7.8, -3.6, { alt, h: 12.5 });
      return { g, sirt, koltuk, st, lv, k, hy, z0 };
    },
    poz(m, d, t, e) {
      const hy = e.hy;
      kalca(m, on, hy, 0);
      m.don('spine03', on < -20 ? 4 : 1);
      m.don('spine01', on < -20 ? 3 : 2);
      ayakOtur(m, hy, e.z0);
      kurek(m, 0, cfg.kur ?? -4);
      /* back, or chest pad, and seat */
      const lean = Math.abs(on) / 40;
      const sTop = hy - (m.kiz ? kar(1.15, 0.35, lean) : kar(0.9, 0.35, lean));
      e.koltuk.position.set(0, sTop - 0.35, 0.8);
      const [pb, ps] = sirtNok(m);
      const u = ps.clone().sub(pb).normalize();
      const a = pb.clone().addScaledVector(u, -0.6);
      const b = ps.clone().addScaledVector(u, 2.6);
      if (chest) {
        const c0 = m.tasi('spine01', 0, 3.4, 1.75);
        const c1 = m.tasi('spine01', 0, 6.2, 1.75);
        yasla(e.sirt, c0, c1, V(0, 0.3, 1), 1.0);
        e.sirt.scale.set(0.55, 0.28, 1);
        e.sirt.position.addScaledVector(V(0, 0.3, 1).normalize(), 0.0);
        bagla(e.st[3], e.sirt.position.clone().add(V(0, -1.4, 0.3)), V(0, e.z0 + 0.1, e.sirt.position.z + 0.3));
        e.st[4].visible = false;
      } else {
        yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
        e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
        bagla(e.st[3], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
        bagla(e.st[4], b.clone().addScaledVector(V(0, -1, 0), 1.5), V(0, e.z0 + 0.1, b.z - 3.0));
      }
      bagla(e.st[0], V(0, sTop - 0.8, 0.8), V(0, e.z0 + 0.1, 0.8));
      const rr = on * D;
      const uu = V(0, Math.cos(rr), Math.sin(rr));
      const nf = V(0, -Math.sin(rr), Math.cos(rr));
      const S0 = omuz(m, '.L');
      /* the lever: its pivot from the handle's two ends; the angle runs between them */
      const [h0, h1] = cfg.chord(S0, uu, nf, m);
      const P = pivotOf(V(0, h0.y, h0.z), V(0, h1.y, h1.z), L, hint);
      const ang = kar(yz(h0, P), yz(h1, P), d);
      const H = V(0, P.y + L * Math.sin(ang), P.z + L * Math.cos(ang));
      const xl = 3.7;
      IKI.forEach(([q, sg], i) => {
        const G = V((S0.x + cfg.xo(d)) * sg, H.y, H.z);
        const f = cfg.f(d, nf, uu);
        m.tut(q, G, grip === 'v' ? V(0, -1, 0) : V(0, 0, 1), f, V(cfg.elb[0] * sg, cfg.elb[1], cfg.elb[2]));
        const l = e.lv[i];
        const Pp = V(xl * sg, P.y, P.z);
        const Hp = V(xl * sg, H.y, H.z);
        bagla(l.arm, Pp, Hp);
        l.cap.position.copy(Pp);
        bagla(l.post, V(Pp.x, e.z0 + 0.1, Pp.z), Pp);
        bagla(l.cross, Hp, V(G.x, H.y, H.z));
        if (grip === 'v') bagla(l.grip, V(G.x, H.y - 0.75, H.z), V(G.x, H.y + 0.75, H.z));
        else bagla(l.grip, V(G.x, H.y, H.z - 0.75), V(G.x, H.y, H.z + 0.75));
        const Q = Pp.clone().lerp(Hp, 0.4);
        bagla(l.tail, Pp, Q);
        if (i === 0) halat(e.k, Q);
      });
      m.yumruk(1);
      bakis(m, -on * 0.8 + (cfg.neck || 0));
      geri(m, t);
      sac(m, on < -20 ? 40 : 10, t);
      for (const i of [1, 2, 5]) e.st[i].visible = false;
    },
  };
}
const chest_press = seatMach({
  on: -6,
  L: 8,
  hint: V(0, -1, 0),
  grip: 'v',
  chord: (S, u, n) => [S.clone().addScaledVector(n, 2.2).addScaledVector(u, -1.0), S.clone().addScaledVector(n, 4.75).addScaledVector(u, -0.7)],
  xo: (d) => kar(-0.1, -0.35, d),
  f: () => V(0, 0.15, 1),
  elb: [0.7, -0.2, -1],
  alt: false,
});
const incline_m = seatMach({
  on: -36,
  L: 6.5,
  hint: V(0, 0.5, -1),
  grip: 'v',
  chord: (S) => [S.clone().add(V(0, 0.4, 2.6)), S.clone().add(V(0, 2.9, 3.9))],
  xo: (d) => kar(-0.1, -0.35, d),
  f: (d, n, u) => n.clone().multiplyScalar(0.9).addScaledVector(u, 0.4),
  elb: [0.7, -0.4, -0.8],
  alt: false,
});
const omuz_m = seatMach({
  on: -4,
  L: 5,
  hint: V(0, 0, -1),
  grip: 'h',
  chord: (S, u, n) => [S.clone().addScaledVector(n, 0.7).addScaledVector(u, 1.3), S.clone().addScaledVector(n, 0.5).addScaledVector(u, 4.65)],
  xo: (d) => kar(0.9, -0.2, d),
  f: () => V(0, 1, 0),
  elb: [0.6, -1, -0.3],
  alt: false,
  kapak: [0.9, 0.8],
});
const row_m = seatMach({
  on: 12,
  L: 8,
  hint: V(0, 0, 1),
  grip: 'v',
  chest: true,
  kamera: [2.3, 6.8, 9.2, 0.8, 10.2],
  kapak: [1, 2.3],
  chord: (S, u, n) => [S.clone().addScaledVector(n, 4.4).addScaledVector(u, -1.4), S.clone().addScaledVector(n, 0.3).addScaledVector(u, -1.7)],
  xo: (d) => kar(-0.3, 0.1, d),
  f: (d) => V(0, 0.1, kar(1, 0.6, d)),
  elb: [0.8, 0.3, -1],
  alt: false,
});

/* ---------------------------------------------------------------- pec deck: arms hang from bearings over the shoulders' axes */
const pec_deck = {
  tempo: [1.5, 0.4, 1.8, 0.4],
  kamera: [0.8, 7.6, 10.4, 0.8, 10.2],
  kapak: [1, 0.8],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const hy = z0 + 5.9;
    g.add(kutu(0.8, 0.4, 14, M.govde, 0, z0 + 0.2, 1.0), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6));
    const sirt = dolgu(6.2, 10.4, 0.8);
    const koltuk = dolgu(5.6, 0.7, 4.4);
    g.add(sirt, koltuk);
    const st = [0, 1, 2, 3].map(() => boru(0.3, M.govde));
    g.add(...st);
    const lv = IKI.map(() => ({ rod: boru(0.26, M.govde), grip: boru(0.17, M.celik), drop: boru(0.2, M.govde), cap: sil(0.55, 0.8, M.koyu, 0, 0, 0, 'y'), col: boru(0.4, M.koyu), fw: boru(0.26, M.govde) }));
    for (const l of lv) g.add(...Object.values(l));
    const top = boru(0.3, M.govde);
    const hal = tel();
    g.add(top, hal);
    const k = kule(g, z0, 7.8, -3.6, { h: 16.2 });
    return { g, sirt, koltuk, st, lv, top, hal, k, hy, z0 };
  },
  poz(m, d, t, e) {
    const hy = e.hy;
    const on = -5;
    kalca(m, on, hy, 0);
    m.don('spine03', 1);
    m.don('spine01', 2);
    ayakOtur(m, hy, e.z0);
    kurek(m, 0, -2);
    const sTop = hy - (m.kiz ? 1.15 : 0.9) + 0.05;
    e.koltuk.position.set(0, sTop - 0.35, 0.8);
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    const a = pb.clone().addScaledVector(u, -0.6);
    const b = ps.clone().addScaledVector(u, 2.6);
    yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
    bagla(e.st[0], V(0, sTop - 0.8, 0.8), V(0, e.z0 + 0.1, 0.8));
    bagla(e.st[1], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
    const S0 = omuz(m, '.L');
    const yb = S0.y + 5.2;
    const th = kar(-16, 104, d) * D;
    /* the arms nearly straight (elbows soft, ~25 degrees) at shoulder height, swung round the shoulder as one piece */
    const l1 = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
    const l2 = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
    const R = Math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos(25 * D)) + 0.75;
    IKI.forEach(([q, sg], i) => {
      const A = V(S0.x * sg, yb, S0.z);
      const dir = V(sg * Math.cos(th), 0, Math.sin(th));
      const G = V(S0.x * sg, S0.y - 0.1, S0.z).addScaledVector(dir, R);
      /* the elbow points back (and a little down), across the arm's line in the level plane */
      m.tut(q, G, V(0, -1, 0), dir, V(sg * Math.sin(th), -0.3, -Math.cos(th)));
      const l = e.lv[i];
      l.cap.position.copy(A);
      bagla(l.rod, A, V(G.x, yb, G.z));
      bagla(l.grip, V(G.x, G.y - 0.8, G.z), V(G.x, yb, G.z));
      l.drop.visible = false;
      /* the frame: from the column behind, over the head, to the bearing */
      bagla(l.col, V(A.x * 1.0, e.z0 + 0.1, -3.4), V(A.x, yb, -3.4));
      bagla(l.fw, V(A.x, yb, -3.4), A);
    });
    bagla(e.top, V(S0.x, yb, -3.4), V(-S0.x, yb, -3.4));
    const mid = V(S0.x, yb, S0.z).addScaledVector(V(Math.cos(th), 0, Math.sin(th)), R * 0.5);
    halat(e.k, mid);
    m.yumruk(1);
    bakis(m, 3);
    geri(m, t);
    sac(m, 10, t);
    for (const i of [2, 3]) e.st[i].visible = false;
  },
};

/* ---------------------------------------------------------------- seated hip abduction */
const abductor = {
  tempo: [1.5, 0.4, 1.8, 0.4],
  kamera: [0.8, 6.0, 8.2, 1.4, 9.4],
  kapak: [1, 0.8],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const hy = z0 + 5.5;
    g.add(kutu(0.8, 0.4, 13, M.govde, 0, z0 + 0.2, 1.4), kutu(7.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, 7.0), kutu(5.4, 0.4, 0.8, M.govde, 0, z0 + 0.2, -3.6));
    const sirt = dolgu(6.2, 10.4, 0.8);
    const koltuk = dolgu(5.6, 0.7, 4.0);
    g.add(sirt, koltuk);
    const st = [0, 1, 2, 3, 4, 5].map(() => boru(0.3, M.govde));
    g.add(...st);
    const lv = IKI.map(() => ({ pad: dolgu(1.0, 2.3, 3.0), rod: boru(0.28, M.govde), post: boru(0.42, M.koyu), up: boru(0.26, M.govde), cap: sil(0.6, 0.5, M.koyu, 0, 0, 0, 'y') }));
    for (const l of lv) g.add(...Object.values(l));
    const hal = tel();
    g.add(hal);
    const k = kule(g, z0, 7.8, -3.6, { h: 12.5, alt: true });
    return { g, sirt, koltuk, st, lv, hal, k, hy, z0 };
  },
  poz(m, d, t, e) {
    const hy = e.hy;
    const on = -16;
    kalca(m, on, hy, 0);
    m.don('spine03', 3);
    m.don('spine01', 2);
    kurek(m, 0, -4);
    const [l1, l2] = uz(m);
    const ph = kar(5, 38, d) * D;
    const lo = hy - 1.5;
    IKI.forEach(([q, sg], i) => {
      const H = m.dp('upperleg01' + q);
      const dir = V(sg * Math.sin(ph), -0.1, Math.cos(ph)).normalize();
      const K = H.clone().addScaledVector(dir, l1);
      const dy = K.y - (e.z0 + m.h('foot.L').y - m.j.zemin);
      const dz = Math.sqrt(Math.max(0.01, l2 * l2 - dy * dy - 0.3));
      const A = V(K.x + sg * 0.55, K.y - dy, K.z - dz);
      const ax = A.clone().sub(H).normalize();
      const pl = K.clone().sub(H);
      pl.addScaledVector(ax, -pl.dot(ax));
      m.bacak(q, A, pl, (10 + 28 * d) * sg * D);
      /* the pad on the outer thigh, its arm swinging with the thigh about the vertical axis through the hip */
      const nrm = V(sg * Math.cos(ph), 0, -Math.sin(ph));
      const c = H.clone().addScaledVector(dir, 2.7).addScaledVector(nrm, 1.45);
      const l = e.lv[i];
      l.pad.position.copy(c);
      l.pad.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(nrm.clone().cross(V(0, 1, 0)).negate().multiplyScalar(sg > 0 ? 1 : 1), V(0, 1, 0), nrm));
      const ax0 = V(H.x, lo, H.z);
      l.cap.position.copy(ax0);
      bagla(l.post, V(H.x, e.z0 + 0.1, H.z), ax0);
      const re = c.clone();
      re.y = lo;
      bagla(l.rod, ax0, re);
      bagla(l.up, re, V(c.x, c.y - 1.0, c.z));
    });
    const sTop = hy - (m.kiz ? kar(1.15, 0.7, 0.4) : kar(0.9, 0.6, 0.4));
    e.koltuk.position.set(0, sTop - 0.35, 0.6);
    const [pb, ps] = sirtNok(m);
    const u = ps.clone().sub(pb).normalize();
    const a = pb.clone().addScaledVector(u, -0.6);
    const b = ps.clone().addScaledVector(u, 2.6);
    yasla(e.sirt, a, b, V(0, -1, -1.3), 0.8);
    e.sirt.position.addScaledVector(V(0, -0.5, -0.86).normalize(), 0.25);
    bagla(e.st[0], V(0, sTop - 0.8, 0.6), V(0, e.z0 + 0.1, 0.6));
    bagla(e.st[1], a.clone().addScaledVector(V(0, -1, 0), 0.5), V(0, e.z0 + 0.1, a.z - 1.0));
    bagla(e.st[2], b.clone().addScaledVector(V(0, -1, 0), 1.5), V(0, e.z0 + 0.1, b.z - 3.0));
    IKI.forEach(([q, sg], i) => {
      const gp = V(3.7 * sg, hy + 0.9, -0.9);
      yanTut(m, gp, sg);
      bagla(e.st[3 + i], V(gp.x, hy - 1.7, gp.z), V(gp.x, hy + 1.6, gp.z));
    });
    m.yumruk(1);
    bakis(m, -on * 0.8);
    geri(m, t);
    sac(m, 40, t);
    e.st[5].visible = false;
    halat(e.k, V(e.lv[0].pad.position.x, hy - 1.5, e.lv[0].pad.position.z));
  },
};

/* ---------------------------------------------------------------- cable moves */
/* a tower whose cable leaves at height hp from its face turned toward fz (+1 faces +z) */
function ct(g, z0, x, z, hp, fz, h = 15.5) {
  const k = kule(g, z0, x, z, { h });
  k.p = V(x, hp, z + fz * 0.9);
  g.add(kutu(1.2, 0.8, 0.5, M.koyu, x, hp, z + fz * 0.9), sil(0.45, 0.3, M.celik, x, hp, z + fz * 0.9, 'x'));
  return k;
}
/* split stance: left foot forward */
function stag(m, on, alcal, hz, zf, zb, gx = 1.4) {
  govde(m, on, alcal, hz);
  m.bacak('.L', V(gx, ayakY(m), zf), V(0.15, 1, 0.5), 8 * D);
  m.bacak('.R', V(-gx, ayakY(m), zb), V(-0.15, 1, 0.5), -8 * D);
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
/* cable to the tower's pulley; the stack rises with what the cable gains */
function halat2(k, c, a) {
  bagla(c, a, k.p);
  const L = a.distanceTo(k.p);
  k.L0 ??= L;
  const lift = Math.abs(L - k.L0);
  k.sk.position.y = lift;
  bagla(k.kb, V(k.x, k.py, k.z), V(k.x, k.top + lift, k.z));
}

const cable_fly = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [0.45, 8.0, 9.4, 0.4, 11.5],
  kapak: [1, 0.45],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const ks = [1, -1].map((sg) => ct(g, z0, 9.2 * sg, 0, z0 + 13.6, 1));
    const hd = IKI.map(() => ({ c: tel(), h: sil(0.2, 1.3, M.celik, 0, 0, 0, 'y') }));
    for (const x of hd) g.add(x.c, x.h);
    return { g, ks, hd, z0 };
  },
  poz(m, d, t, e) {
    stag(m, 16, 0.55, -0.5, 1.8, -1.4);
    m.don('spine02', -3);
    kurek(m, -2, 2);
    const th = kar(-4, 78, d) * D;
    const R = 4.2;
    IKI.forEach(([q, sg], i) => {
      const S = omuz(m, q);
      const dir = V(sg * Math.cos(th), 0, Math.sin(th));
      const G = S.clone().addScaledVector(dir, R);
      G.y += kar(0.5, -2.1, d);
      m.tut(q, G, V(0, -1, 0), dir, V(0.3 * sg, -1, 0.2));
      e.hd[i].h.position.copy(G);
      const k = e.ks[i];
      halat2(k, e.hd[i].c, G.clone().add(V(0, 0.65, 0)));
    });
    m.yumruk(1);
    bakis(m, -14);
    kuyruk(m, t, 8);
    sac(m, -16, t);
  },
};

const face_pull = {
  tempo: [1.5, 0.5, 1.8, 0.4],
  kamera: [1.2, 8.0, 9.4, 3.2, 10.4],
  kapak: [1, 1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, 0, 9.4, z0 + 13.2, -1);
    const r = rope();
    addRope(g, r);
    const cab = tel();
    g.add(cab);
    return { g, k, r, cab, z0 };
  },
  poz(m, d, t, e) {
    govde(m, -5, 0.2, 0.2);
    m.don('spine02', 2);
    for (const [q, sg] of IKI) m.bacak(q, V(1.7 * sg, ayakY(m), -0.2), V(0.1 * sg, 1, 0.5), 9 * sg * D);
    kurek(m, kar(0, 4, d), kar(2, -10, d));
    const Gs = [];
    IKI.forEach(([q, sg]) => {
      const S = omuz(m, q);
      const G = V(S.x + sg * kar(-1.2, 0.0, d), S.y + kar(1.6, 2.3, d), S.z + kar(4.6, 1.9, d));
      const f = V(0, kar(0, 1, d), kar(1, 0.2, d));
      m.tut(q, G, V(0, -1, 0), f, V(0.9 * sg, kar(-0.6, 0.2, d), -0.6));
      Gs.push(G);
    });
    m.yumruk(1);
    bakis(m, kar(-4, -10, d));
    const J = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5);
    J.z += 1.0;
    J.y += 0.3;
    ropePoz(e.r, J, Gs);
    halat2(e.k, e.cab, J);
    kuyruk(m, t, 6);
    sac(m, 6, t);
  },
};

const cable_curl = {
  tempo: [1.4, 0.4, 1.9, 0.4],
  kamera: [1.25, 7.4, 9.0, 3.6, 10.6],
  kapak: [0.85, 1.25],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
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
    const a = kar(6, 140, d) * D;
    const l1 = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
    const l2 = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
    let c = V(0, 0, 0);
    IKI.forEach(([q, sg]) => {
      const S = omuz(m, q);
      const E = S.clone().addScaledVector(V(0.25 * sg, -1, 0.1).normalize(), l1);
      const yon = V(-0.3 * sg, -Math.cos(a), Math.sin(a)).normalize();
      const G = E.clone().addScaledVector(yon, l2 + 1.05);
      G.x = 1.5 * sg;
      m.tut(q, G, V(-sg, 0, 0), yon, V(0.2 * sg, -0.4, -1));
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

const oh_cable = {
  tempo: [1.5, 0.45, 1.8, 0.4],
  kamera: [-1.2, 8.2, 9.4, -2.0, 10.4],
  kapak: [1, -1.2],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, 0, -9.0, z0 + 8.5, 1);
    const r = rope();
    addRope(g, r);
    const cab = tel();
    g.add(cab);
    return { g, k, r, cab, z0 };
  },
  poz(m, d, t, e) {
    const on = 20;
    stag(m, on, 0.5, -0.6, 1.6, -1.5);
    m.don('spine02', -4);
    kurek(m, 6, 0);
    /* the forearm opens from behind the head up over it (228 -> 66 degrees, through 180 = pointing back);
       going the other way (down past the face) bent the elbow backwards */
    const ps = kar(220, 68, yum(d)) * D;
    const Gs = [];
    const onKol = m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));
    const ustKol = m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L'));
    IKI.forEach(([q, sg]) => {
      const S = omuz(m, q);
      const E = S.clone().addScaledVector(V(sg * -0.08, 0.95, 0.3).normalize(), ustKol); // the upper arm up beside the head
      const dir = V(-0.34 * sg * (1 - d * 0.6), Math.sin(ps), Math.cos(ps)).normalize();
      const G = E.clone().addScaledVector(dir, onKol + kar(0.8, 1.12, d)); // the forearm's own length + the grip (a little past it at the top, so the arm straightens)
      m.tut(q, G, V(0, -Math.cos(ps), Math.sin(ps)), V(0, Math.sin(ps), Math.cos(ps)), E.clone().sub(S.clone().add(G).multiplyScalar(0.5))); // palms in, the elbow kept at E
      Gs.push(G);
    });
    m.yumruk(1);
    bakis(m, -18);
    const P = e.k.p;
    const mid = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5);
    const J = mid.clone().add(P.clone().sub(mid).normalize().multiplyScalar(1.4));
    ropePoz(e.r, J, Gs);
    halat2(e.k, e.cab, J);
    kuyruk(m, t, 20);
    sac(m, 30, t);
  },
};

const crunch = {
  tempo: [1.6, 0.4, 1.8, 0.4],
  kamera: [1.3, 8.2, 10.6, 3.2, 11],
  kapak: [1, 1.3],
  kur(m) {
    const g = new T.Group();
    const z0 = m.j.zemin;
    const k = ct(g, z0, 0, 9.6, z0 + 16.2, -1, 17.2);
    const r = rope();
    addRope(g, r);
    const cab = tel();
    g.add(cab);
    const pad = dolgu(4.6, 0.5, 9.6, 0, z0 + 0.25, -1.4, M.minder);
    g.add(pad);
    return { g, k, r, cab, pad, z0 };
  },
  poz(m, d, t, e) {
    const [l1, l2] = uz(m);
    const kp = e.z0 + 0.5 + 0.62;
    const hy = kp + l1 * 0.995;
    kalca(m, 0, hy, 0);
    for (const [q, sg] of IKI) {
      const H = m.dp('upperleg01' + q);
      const K = V(1.45 * sg, kp, 0.15);
      const A = V(1.5 * sg, kp, K.z - l2 * 0.998);
      const ax = A.clone().sub(H).normalize();
      const pl = K.clone().sub(H);
      pl.addScaledVector(ax, -pl.dot(ax));
      m.bacak(q, A, pl, 0);
      m.dunyaKoy('foot' + q, new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI));
    }
    const fl = kar(-4, 62, d);
    m.don('spine04', fl * 0.22);
    m.don('spine03', fl * 0.3);
    m.don('spine02', fl * 0.3);
    m.don('spine01', fl * 0.18);
    kurek(m, 0, kar(0, 6, d));
    m.don('neck01', -fl * 0.18);
    const Gs = [];
    IKI.forEach(([q, sg]) => {
      const G = m.tasi('head', 2.2 * sg, 8.5, 1.0);
      m.tut(q, G, V(0, 0, 1), V(0, 1, 0.1), V(1 * sg, -0.3, 0.4));
      Gs.push(G);
    });
    m.yumruk(1);
    const J = Gs[0].clone().add(Gs[1]).multiplyScalar(0.5);
    J.y += 0.8;
    J.z += 1.2;
    ropePoz(e.r, J, Gs);
    halat2(e.k, e.cab, J);
    e.pad.position.set(0, kp - 0.62 - 0.25, -1.4);
    kuyruk(m, t, -10);
    sac(m, -10 - d * 40, t);
  },
};

export default {
  leg_press,
  leg_ext,
  leg_curl,
  calf_m,
  chest_press,
  incline_m,
  omuz_m,
  row_m,
  pec_deck,
  abductor,
  cable_fly,
  face_pull,
  cable_curl,
  oh_cable,
  crunch,
};
