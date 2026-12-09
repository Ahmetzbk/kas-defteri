/* The stage: one canvas, one figure at a time doing one move (or standing at ease), turned by a finger. */
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { yukle } from './maskot.js';
import { HAREKET, tekrar, sure } from './hareket.js';
import { M as GEREC } from './gerec.js';

const BOY = { boga: 1, kiz: 0.92 };

export function sahne(cv, { golge = true, oran = 2 } = {}) {
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, oran));
  r.shadowMap.enabled = golge;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.12;
  const s = new T.Scene();
  const cam = new T.PerspectiveCamera(26, 1, 1, 200);
  const orb = new OrbitControls(cam, cv);
  orb.enablePan = false;
  orb.enableDamping = true;
  orb.enableZoom = false;
  orb.minPolarAngle = 0.85;
  orb.maxPolarAngle = 1.62;
  s.add(new T.HemisphereLight(0xeef2ff, 0xb59a8a, 1.45));
  const ana = new T.DirectionalLight(0xfff3ea, 2.3);
  ana.position.set(9, 22, 16);
  ana.castShadow = true;
  ana.shadow.mapSize.set(2048, 2048);
  ana.shadow.bias = -0.0006;
  ana.shadow.normalBias = 0.04;
  ana.shadow.radius = 5;
  Object.assign(ana.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 4, far: 60 });
  s.add(ana);
  const arka = new T.DirectionalLight(0xd6e2ff, 1.5); // cool, not red: red is kept for the working muscles
  arka.position.set(-12, 12, -14);
  s.add(arka);
  const yer = new T.Mesh(new T.CircleGeometry(40, 48), new T.ShadowMaterial({ opacity: 0.24 }));
  yer.rotation.x = -Math.PI / 2;
  yer.receiveShadow = true;
  s.add(yer);

  const figur = {};
  const st = { kim: null, hareket: null, hiz: 1, dur: false, t: 0, elle: null, kas: true, acik: true };
  let ekip = null;
  let etkin = null; // the move on stage now (st.hareket may still be loading)
  let m = null;

  function boyut() {
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    bak(null, true);
  }
  let sonAci = 0.5;
  function bak(aci = null, boy = false) {
    const [a0, ty, yar, tz = 0.4, g0] = st.hareket ? HAREKET[st.hareket].kamera : [0.5, 9.3, 9];
    if (boy) {
      aci = Math.atan2(cam.position.x - orb.target.x, cam.position.z - orb.target.z) || sonAci;
    } else aci ??= a0;
    sonAci = aci;
    const k = st.kim ? BOY[st.kim] : 1;
    /* half the height (and some width) to fit */
    const yari = yar * 1.22 * k;
    const gen = (g0 || (st.hareket === 'squat' || st.hareket === 'rdl' ? 9.6 : st.hareket === 'lateral' ? 10 : st.hareket ? 8.8 : 5.4)) * k;
    const tan = Math.tan((cam.fov / 2) * (Math.PI / 180));
    const z = Math.max(yari / tan, gen / tan / cam.aspect);
    orb.target.set(0, ty * k, tz * k);
    cam.position.set(Math.sin(aci) * z, ty * k + z * 0.07, tz * k + Math.cos(aci) * z);
    orb.minDistance = z * 0.45; // pinching (the session's full screen) comes closer than this, never further
    orb.maxDistance = z * 1.25;
    orb.update();
  }
  new ResizeObserver(boyut).observe(cv);

  async function goster(kim, hareket, pay) {
    st.kim = kim;
    st.hareket = hareket;
    st.pay = pay;
    const anahtar = kim + hareket;
    st.anahtar = anahtar;
    cv.dataset.yukleniyor = 1;
    if (!figur[kim]) {
      figur[kim] = yukle('veri/' + kim + '.txt').then((f) => {
        f.kok.scale.setScalar(BOY[kim]);
        f.kok.position.multiplyScalar(BOY[kim]);
        return f;
      });
    }
    const f = await figur[kim];
    if (st.anahtar !== anahtar) return;
    if (m) s.remove(m.kok);
    if (ekip) {
      ekip.g.removeFromParent();
      for (const x of ekip.mat || []) x.dispose(); // its own copies (see saydamKur)
    }
    m = window.M = f;
    s.add(m.kok);
    ekip = null;
    if (hareket) {
      ekip = HAREKET[hareket].kur(m);
      m.kok.add(ekip.g);
      saydamKur(ekip);
    }
    etkin = hareket ? HAREKET[hareket] : null;
    m.kasYak(st.pay || {}, st.ayir);
    st.t = hareket ? sure(HAREKET[hareket].tempo) - 0.3 : 0;
    boyut();
    bak();
    delete cv.dataset.yukleniyor;
    cv.dataset.hazir = anahtar;
  }

  /* which muscle lies under a finger: a tap (not a drag) on the figure */
  let bas = null;
  cv.addEventListener('pointerdown', (e) => (bas = [e.clientX, e.clientY, performance.now()]));
  cv.addEventListener('pointerup', (e) => {
    if (!st.dokun || !bas || !m || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 9 || performance.now() - bas[2] > 600) return;
    const k = cv.getBoundingClientRect();
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(((e.clientX - k.left) / k.width) * 2 - 1, 1 - ((e.clientY - k.top) / k.height) * 2), cam);
    const veri = m.mesh.geometry.userData.kas;
    if (!veri) return;
    /* the skin nearest to the eye along the ray: every second point is enough, and far cheaper than its triangles */
    const isin = ray.ray.clone().applyMatrix4(m.mesh.matrixWorld.clone().invert());
    const n = m.mesh.geometry.attributes.position.count;
    const v = new T.Vector3();
    const yakin = [];
    let on = Infinity;
    for (let i = 0; i < n; i += 2) {
      m.mesh.getVertexPosition(i, v);
      if (isin.distanceSqToPoint(v) > 0.09) continue;
      const u = v.sub(isin.origin).dot(isin.direction);
      on = Math.min(on, u);
      yakin.push([i, u]);
    }
    const w = {};
    let top = 0;
    for (const [i, u] of yakin) {
      if (u > on + 0.6) continue;
      top++;
      for (const j of [0, 2]) if (veri[i * 4 + j]) w[veri[i * 4 + j]] = (w[veri[i * 4 + j]] || 0) + veri[i * 4 + j + 1] / 255;
    }
    const en = Object.entries(w).sort((x, y) => y[1] - x[1])[0];
    st.dokun(en && en[1] / top > 0.15 ? +en[0] : 0);
  });

  /* light other muscles: now, or when the figure has come */
  function yak(p) {
    st.pay = p;
    if (m && !cv.dataset.yukleniyor) m.kasYak(p, st.ayir);
  }

  let kir = 2;
  function bos(t) {
    const n = Math.sin(t * 1.9);
    m.don('spine03', 0.8 * n);
    m.don('spine02', -0.6 + 0.9 * n);
    for (const [q, g] of [['.L', 1], ['.R', -1]]) {
      m.don('clavicle' + q, 0, 0, (-4 + 0.8 * n) * g);
      m.yonelt('upperarm01' + q, 'lowerarm01' + q, (m.kiz ? 0.24 : 0.4) * g, -0.9, -0.06, -12 * g);
      m.yonelt('lowerarm01' + q, 'wrist' + q, (m.kiz ? 0.2 : 0.14) * g, -0.95, 0.24, -10 * g);
      m.burk('lowerarm02' + q, 'wrist' + q, 25 * g);
      m.don('upperleg01' + q, 0, 4 * g, 0);
      m.don('foot' + q, 0, 4 * g, 0);
    }
    m.yumruk(m.kiz ? 0.6 : 0.95);
    for (let i = 0; i < 5; i++) m.don('kuyruk' + i, i ? 3 * Math.sin(t * 1.1 - i * 0.6) : 0, 0, (i ? 7 : 2) * Math.sin(t * 1.7 - i * 0.7));
    if (m.kiz) for (let i = 0; i < 3; i++) m.don('sac' + i, 2 * Math.sin(t * 1.9 - i * 0.7), 0, 3.5 * Math.sin(t * 1.3 - i * 0.8));
    m.don('neck02', 1 - 0.5 * n, 4 * Math.sin(t * 0.5));
    m.don('head', 1 + 1.2 * Math.sin(t * 0.8), 7 * Math.sin(t * 0.5), 2.5 * Math.sin(t * 0.37));
  }
  /* the names of the main muscles, on the skin, moving with it: st.etk(list of {id, x, y, gor}) places them */
  const v = new T.Vector3();
  const b = new T.Vector3();
  function etiketle() {
    if (!m.capa || !st.kas || cv.dataset.yukleniyor) return st.etk([]);
    const ana = Object.keys(st.pay || {}).filter((k) => st.pay[k] >= 0.5 && m.capa[k]?.length).sort((x, y) => st.pay[y] - st.pay[x]).slice(0, st.etkSay || 3);
    const w = cv.clientWidth;
    const hh = cv.clientHeight;
    const g = m.mesh.geometry.attributes.skinIndex;
    st.etk(
      ana.map((id) => {
        /* of the two sides, the one nearer the eye; hidden when it is further than its own bone (behind the body) */
        let en = null;
        for (const n of m.capa[id]) {
          m.mesh.getVertexPosition(n, v);
          v.applyMatrix4(m.mesh.matrixWorld);
          const u = v.distanceTo(cam.position);
          if (!en || u < en.u) en = { u, p: v.clone(), n };
        }
        m.mesh.skeleton.bones[g.getX(en.n)].getWorldPosition(b);
        const gor = en.u < b.distanceTo(cam.position) + 0.15;
        en.p.project(cam);
        return { id, ana: st.pay[id] >= 1, x: ((en.p.x + 1) / 2) * w, y: ((1 - en.p.y) / 2) * hh, gor };
      })
    );
  }
  /* when the gear stands between the eye and a working muscle, it fades to a ghost so the muscle shows */
  const ray = new T.Raycaster();
  const yon = new T.Vector3();
  function saydamKur(e) {
    /* the gear's materials are shared between moves: each move's gear gets its own copies to fade */
    const kopya = new Map();
    /* what the hands hold (steel bars and handles, rubber grips) never fades: faded, the hands looked empty */
    const tutulan = new Set([GEREC.celik, GEREC.lastik]);
    e.g.traverse((o) => {
      if (!o.material) return;
      const tek = (x) => {
        if (tutulan.has(x)) return x;
        if (!kopya.has(x)) kopya.set(x, Object.assign(x.clone(), { userData: { ...x.userData, op: x.opacity, tr: x.transparent } }));
        return kopya.get(x);
      };
      o.material = Array.isArray(o.material) ? o.material.map(tek) : tek(o.material);
    });
    e.mat = [...kopya.values()];
    e.sis = 1;
    e.hedef = 1;
    e.say = 0;
  }
  function ortuyor() {
    if (!m.capa || !st.kas) return false;
    const ids = Object.keys(st.pay || {}).filter((k) => st.pay[k] >= 0.5 && m.capa[k]?.length);
    for (const id of ids)
      for (const n of m.capa[id]) {
        m.mesh.getVertexPosition(n, v);
        v.applyMatrix4(m.mesh.matrixWorld);
        yon.subVectors(v, cam.position);
        const u = yon.length();
        ray.set(cam.position, yon.normalize());
        ray.far = u - 0.2;
        if (ray.intersectObject(ekip.g, true).length) return true;
      }
    return false;
  }
  function saydam(dt) {
    if (!ekip?.mat) return;
    if (--ekip.say <= 0) {
      ekip.say = 4;
      ekip.hedef = ortuyor() ? 0.22 : 1;
    }
    const once = ekip.sis;
    ekip.sis += (ekip.hedef - ekip.sis) * Math.min(1, dt * 7);
    if (Math.abs(ekip.sis - ekip.hedef) < 0.005) ekip.sis = ekip.hedef;
    if (ekip.sis === once) return;
    for (const x of ekip.mat) {
      const acik = ekip.sis < 0.999;
      const tr = acik || x.userData.tr;
      if (x.transparent !== tr) {
        x.transparent = tr;
        x.needsUpdate = true;
      }
      x.depthWrite = !acik;
      x.opacity = x.userData.op * ekip.sis;
    }
  }
  let son = performance.now();
  let top = 0;
  function kare() {
    const simdi = performance.now();
    const dt = Math.min(0.05, (simdi - son) / 1000);
    son = simdi;
    if (st.acik && m && cv.clientWidth && cv.isConnected) {
      top += dt;
      if (!st.dur) st.t += dt * st.hiz;
      m.sifirla();
      const h = etkin;
      let d = 0;
      if (h) {
        d = st.elle ?? tekrar(h.tempo, st.t);
        h.poz(m, d, top, ekip);
      } else bos(top);
      const g = h ? (st.kas ? 0.55 + 0.45 * d : 0) : st.bosKas ? 0.9 : 0;
      m.guc.value += (g - m.guc.value) * Math.min(1, dt * 8);
      kir -= dt;
      if (st.gozAcik) kir = 1;
      if (kir < -0.16) kir = 1.6 + Math.random() * 3;
      m.kirp(kir < 0 ? Math.sin((-kir / 0.16) * Math.PI) : 0.06);
      m.don('kas.L', 0, 0, (m.kiz ? 2 : -3) - (h ? 2 * d : 0));
      m.don('kas.R', 0, 0, (m.kiz ? -2 : 3) + (h ? 2 * d : 0));
      orb.update();
      saydam(dt);
      r.render(s, cam);
      if (st.etk) etiketle();
      st.olay?.(d, h ? ((st.t % sure(h.tempo)) + sure(h.tempo)) % sure(h.tempo) : 0);
    }
    requestAnimationFrame(kare);
  }
  kare();
  /* the stage as a picture, drawn now (the canvas keeps no copy of its last frame) */
  function foto() {
    r.render(s, cam);
    const c = document.createElement('canvas');
    c.width = cv.width;
    c.height = cv.height;
    c.getContext('2d', { willReadFrequently: true }).drawImage(cv, 0, 0);
    return c;
  }
  return { st, goster, bak, boyut, r, orb, yak, foto };
}
