/* The look-at page: the mascot standing at ease, turned by a finger. */
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { yukle } from './maskot.js';

const cv = document.querySelector('#sahne');
const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2));
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFSoftShadowMap;
r.toneMapping = T.ACESFilmicToneMapping;
r.toneMappingExposure = 1.12;
const s = new T.Scene();
const cam = new T.PerspectiveCamera(26, 1, 1, 200);
const orb = new OrbitControls(cam, cv);
orb.enablePan = false;
orb.enableDamping = true;
orb.minPolarAngle = 0.9;
orb.maxPolarAngle = 1.62;
s.add(new T.HemisphereLight(0xeef2ff, 0xb59a8a, 1.45));
const ana = new T.DirectionalLight(0xfff3ea, 2.3);
ana.position.set(9, 22, 16);
ana.castShadow = true;
ana.shadow.mapSize.set(2048, 2048);
ana.shadow.bias = -0.0006;
ana.shadow.normalBias = 0.04;
ana.shadow.radius = 5;
Object.assign(ana.shadow.camera, { left: -12, right: 12, top: 12, bottom: -14, near: 4, far: 60 });
s.add(ana);
const arka = new T.DirectionalLight(0xbfd4ff, 1.9);
arka.position.set(-12, 12, -14);
s.add(arka);
const yer = new T.Mesh(new T.CircleGeometry(30, 48), new T.ShadowMaterial({ opacity: 0.22 }));
yer.rotation.x = -Math.PI / 2;
yer.receiveShadow = true;
s.add(yer);

const gor = { tam: [0, 9.3, 44, 9.1], yuz: [0, 16.8, 18, 16.7], el: [0, 8, 14, 7.6] };
function bak(ad, ang = 0.45) {
  const [x, y, z, ty] = gor[ad];
  const ge = kim === 'ikisi' && ad === 'tam' ? 1.05 : 0.5;
  const k = cam.aspect < ge ? ge / cam.aspect : 1;
  orb.target.set(ad === 'el' ? 3.2 : 0, ty, 0.3);
  cam.position.set(Math.sin(ang) * z * k, y + (ad === 'tam' ? 2 : 0.4), Math.cos(ang) * z * k);
  orb.minDistance = 10;
  orb.maxDistance = 70;
}
function boyut() {
  const w = cv.clientWidth;
  const h = cv.clientHeight;
  r.setSize(w, h, false);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
}
new ResizeObserver(boyut).observe(cv);
boyut();

/* the two of them: each in its own group, so that one or both can stand on the stage */
const ikisi = {};
const BOY = { boga: 1, kiz: 0.92 };
let kim = new URLSearchParams(location.search).get('kim') || 'kiz';
async function goster(ad) {
  kim = ad;
  const l = ad === 'ikisi' ? ['boga', 'kiz'] : [ad];
  document.body.dataset.yukleniyor = 1;
  await Promise.all(
    l.map(async (n) => {
      if (ikisi[n]) return;
      ikisi[n] = await yukle('veri/' + n + '.txt');
      ikisi[n].kok.scale.setScalar(BOY[n]);
      ikisi[n].kok.position.multiplyScalar(BOY[n]);
      s.add(ikisi[n].kok);
    }),
  );
  delete document.body.dataset.yukleniyor;
  if (kim !== ad) return;
  for (const n in ikisi) {
    ikisi[n].kok.visible = l.includes(n);
    ikisi[n].kok.position.x = ad === 'ikisi' ? (n === 'boga' ? -4.3 : 4.1) : 0;
  }
  for (const q of document.querySelectorAll('[data-kim]')) q.setAttribute('aria-pressed', q.dataset.kim === ad);
  bak('tam');
}
window.bak = bak;
window.goster = goster;
let t0 = performance.now();
let kir = 2;
function poz(m, t, kiz) {
  m.sifirla();
  const n = Math.sin(t * 1.9);
  m.don('spine03', 0.8 * n);
  m.don('spine02', -0.6 + 0.9 * n);
  for (const [q, g] of [['.L', 1], ['.R', -1]]) {
    m.don('clavicle' + q, 0, 0, (-4 + 0.8 * n) * g);
    m.yonelt('upperarm01' + q, 'lowerarm01' + q, (kiz ? 0.24 : 0.4) * g, -0.9, -0.06, -12 * g);
    m.yonelt('lowerarm01' + q, 'wrist' + q, (kiz ? 0.2 : 0.14) * g, -0.95, 0.24, -10 * g);
    m.burk('lowerarm02' + q, 'wrist' + q, 25 * g);
    m.don('upperleg01' + q, 0, 4 * g, kiz ? -1.5 * g : 0);
    m.don('foot' + q, 0, 4 * g, kiz ? 1.5 * g : 0);
  }
  m.yumruk(kiz ? 0.6 : 0.95);
  for (let i = 0; i < 5; i++) m.don('kuyruk' + i, i ? 3 * Math.sin(t * 1.1 - i * 0.6) : 0, 0, (i ? 7 : 2) * Math.sin(t * 1.7 - i * 0.7));
  if (kiz) for (let i = 0; i < 3; i++) m.don('sac' + i, 2 * Math.sin(t * 1.9 - i * 0.7), 0, 3.5 * Math.sin(t * 1.3 - i * 0.8));
  m.don('kas.L', 0, 0, (kiz ? 2 : -3) + 2 * Math.sin(t * 0.6));
  m.don('kas.R', 0, 0, (kiz ? -2 : 3) - 2 * Math.sin(t * 0.6));
  m.don('neck02', 1 - 0.5 * n, 4 * Math.sin(t * 0.5));
  m.don('head', 1 + 1.2 * Math.sin(t * 0.8), 7 * Math.sin(t * 0.5), 2.5 * Math.sin(t * 0.37));
  m.kirp(kir < 0 ? Math.sin((-kir / 0.16) * Math.PI) : 0.06);
}
function kare() {
  const t = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : (performance.now() - t0) / 1000;
  kir -= 1 / 60;
  if (kir < -0.16) kir = 1.6 + Math.random() * 3;
  for (const n in ikisi) if (ikisi[n].kok.visible) poz(ikisi[n], n === 'kiz' ? t + 0.8 : t, n === 'kiz');
  orb.update();
  r.render(s, cam);
  requestAnimationFrame(kare);
}
await goster(kim);
kare();
document.documentElement.dataset.hazir = 1;
for (const b of document.querySelectorAll('[data-bak]'))
  b.onclick = () => {
    const [a, g] = b.dataset.bak.split(' ');
    bak(a, +g);
  };
for (const b of document.querySelectorAll('[data-kim]')) b.onclick = () => goster(b.dataset.kim);
