/* Gear and posing helpers of the moves.
   Lengths are the model's own (one unit is about a decimetre), angles in degrees; x is the figure's left. */
import * as T from 'three';

export const V = (x, y, z) => new T.Vector3(x, y, z);
export const D = Math.PI / 180;
export const kar = (a, b, t) => a + (b - a) * t;
export const yum = (t) => t * t * (3 - 2 * t);
export const IKI = [['.L', 1], ['.R', -1]];

/* ---------------------------------------------------------------- gear */
export const M = {
  celik: new T.MeshStandardMaterial({ color: 0xb9c1c4, roughness: 0.32, metalness: 0.75 }),
  koyu: new T.MeshStandardMaterial({ color: 0x23282b, roughness: 0.55, metalness: 0.3 }),
  lastik: new T.MeshStandardMaterial({ color: 0x2c3336, roughness: 0.9 }),
  govde: new T.MeshStandardMaterial({ color: 0x3d474a, roughness: 0.5, metalness: 0.35 }),
  minder: new T.MeshStandardMaterial({ color: 0x1f2933, roughness: 0.7 }),
  kablo: new T.MeshStandardMaterial({ color: 0x15181a, roughness: 0.6 }),
  mavi: new T.MeshStandardMaterial({ color: 0x2349c9, roughness: 0.75 }),
  kirmizi: new T.MeshStandardMaterial({ color: 0xc4292b, roughness: 0.75 }),
};
export function parca(geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export const sil = (r, l, mat, x, y, z, ek = 'x') => {
  const m = parca(new T.CylinderGeometry(r, r, l, 28), mat, x, y, z);
  if (ek === 'x') m.rotation.z = Math.PI / 2;
  if (ek === 'z') m.rotation.x = Math.PI / 2;
  return m;
};
export const kutu = (w, h, d, mat, x, y, z) => parca(new T.BoxGeometry(w, h, d), mat, x, y, z);
/* a bumper plate with its steel eye and raised rim */
export function plaka(r, k, mat, x) {
  const g = new T.Group();
  const s = [[0.28, -k / 2], [r * 0.52, -k / 2], [r * 0.56, -k * 0.32], [r * 0.8, -k * 0.32], [r * 0.84, -k / 2], [r * 0.97, -k / 2], [r, -k * 0.36], [r, k * 0.36], [r * 0.97, k / 2], [r * 0.84, k / 2], [r * 0.8, k * 0.32], [r * 0.56, k * 0.32], [r * 0.52, k / 2], [0.28, k / 2]].map(([a, b]) => new T.Vector2(a, b));
  const p = parca(new T.LatheGeometry(s, 56), mat);
  p.rotation.z = Math.PI / 2;
  g.add(p, sil(0.34, k * 1.04, M.celik, 0, 0, 0));
  g.position.x = x;
  return g;
}
export function halter() {
  const g = new T.Group();
  g.add(sil(0.13, 13.2, M.celik, 0, 0, 0));
  for (const s of [1, -1]) {
    g.add(sil(0.24, 4.0, M.celik, s * 8.5, 0, 0), sil(0.4, 0.2, M.celik, s * 6.6, 0, 0));
    g.add(plaka(2.25, 0.62, M.mavi, s * 7.1), plaka(1.75, 0.42, M.lastik, s * 7.66), sil(0.36, 0.3, M.koyu, s * 8.05, 0, 0));
  }
  return g;
}
export function dambil(b = 1) {
  const g = new T.Group();
  g.add(sil(0.15, 1.5, M.celik, 0, 0, 0));
  for (const s of [1, -1]) {
    g.add(parca(new T.CylinderGeometry(0.62 * b, 0.62 * b, 0.75 * b, 6).rotateZ(Math.PI / 2), M.lastik, s * (0.68 + 0.375 * b), 0, 0));
    g.add(parca(new T.CylinderGeometry(0.4 * b, 0.4 * b, 0.02, 24).rotateZ(Math.PI / 2), M.celik, s * (0.69 + 0.75 * b), 0, 0));
  }
  return g;
}

/* ---------------------------------------------------------------- shared posing */
export const ayakY = (m) => m.h('foot.L').y;
export function ayakta(m, gen, aci = 10, z = 0, kutupx = 0.18) {
  for (const [t, s] of IKI) m.bacak(t, V(gen * s, ayakY(m), z), V(kutupx * s, 0, 1), aci * s * D);
}
/* the whole trunk leaned by `on` degrees about the hips, the pelvis put so that the hips come `alcal` lower and `geri` back */
export function govde(m, on, alcal, z) {
  m.don('root', on);
  /* the hip joints' middle stays the pivot */
  const k = V(0, m.h('upperleg01.L').y, m.h('upperleg01.L').z);
  const r = m.h('root').clone().sub(k).applyAxisAngle(V(1, 0, 0), on * D);
  m.k.root.position.copy(k.add(V(0, -alcal, z)).add(r));
}
export const bakis = (m, x) => {
  m.don('neck01', x * 0.3);
  m.don('neck02', x * 0.3);
  m.don('head', x * 0.4);
};
export function kuyruk(m, t, acik = 0) {
  for (let i = 0; i < 5; i++) m.don('kuyruk' + i, acik * (i ? 0.4 : 1) + (i ? 3 * Math.sin(t * 1.1 - i * 0.6) : 0), 0, (i ? 6 : 2) * Math.sin(t * 1.7 - i * 0.7));
}
export const sac = (m, x, t) => m.kiz && [0, 1, 2].forEach((i) => m.don('sac' + i, x * [0.5, 0.3, 0.2][i] + 2 * Math.sin(t * 1.9 - i * 0.7), 0, 3 * Math.sin(t * 1.3 - i * 0.8)));
/* shoulder blades: up (+) or down, forward (+) or back */
export const kurek = (m, yuk, on = 0) => IKI.forEach(([t, s]) => m.don('clavicle' + t, 0, -on * s, yuk * s));
export const omuz = (m, t) => m.dp('upperarm01' + t);
export const boy = (m) => m.h('lowerarm01.L').distanceTo(m.h('upperarm01.L')) + m.h('wrist.L').distanceTo(m.h('lowerarm01.L'));

export function rdlGovde(m, on, d) {
  govde(m, on, kar(0.1, 0.55, d), kar(0.1, -2.0, yum(d)));
  m.don('spine03', kar(0, -3, d));
  m.don('spine01', kar(0, -4, d));
  for (const [q, s] of IKI) m.bacak(q, V(1.6 * s, ayakY(m), 0), V(0.12 * s, 0, 1), 8 * s * D);
  kurek(m, kar(-5, -2, d), -5);
}
/* what hangs under the shoulders stays against the legs: how far forward it is at the height y */
export function bacakOnu(m, y, S, pay) {
  const diz = m.dp('lowerleg01.L');
  const kalca = m.dp('upperleg01.L');
  const bz = y > diz.y ? kar(diz.z, kalca.z, (y - diz.y) / (kalca.y - diz.y)) + pay : kar(0, diz.z, (y - ayakY(m)) / (diz.y - ayakY(m))) + pay - 0.1;
  return Math.max(bz, S.z - 0.2);
}

