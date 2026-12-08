/* The mascot: loads the binary, builds the skinned figure, poses it. Bones rest at world-identity, so a
   bone's rotation is given in the world's axes: x to its left, y up, z forward. */
import * as T from 'three';

export async function yukle(url) {
  let f = await fetch(url);
  /* an artifact serves no binaries: there the file is gzip in base64 text */
  if (url.endsWith('.txt')) {
    const x = Uint8Array.from(atob(await f.text()), (c) => c.charCodeAt(0));
    f = new Response(new Blob([x]).stream().pipeThrough(new DecompressionStream('gzip')));
  }
  const b = await f.arrayBuffer();
  const n = new Uint32Array(b, 0, 1)[0];
  const j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
  let o = 4 + n;
  const al = (K, k) => {
    const a = new K(b, o, k);
    o += a.byteLength + ((-a.byteLength % 4) + 4) % 4;
    return a;
  };
  const g = new T.BufferGeometry();
  g.setIndex(new T.BufferAttribute(al(Uint32Array, j.nt), 1));
  const q = al(Int16Array, j.nv * 3);
  const p = new Float32Array(j.nv * 3);
  for (let i = 0; i < p.length; i++) p[i] = q[i] * j.olcek;
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  g.setAttribute('normal', new T.BufferAttribute(al(Int8Array, j.nv * 4), 4, true));
  const c = al(Uint8Array, j.nv * 4);
  const cf = new Float32Array(j.nv * 3);
  const lin = (x) => (x < 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  for (let i = 0; i < j.nv; i++) for (let k = 0; k < 3; k++) cf[i * 3 + k] = lin(c[i * 4 + k] / 255);
  g.setAttribute('color', new T.BufferAttribute(cf, 3));
  g.setAttribute('skinIndex', new T.BufferAttribute(al(Uint8Array, j.nv * 4), 4));
  g.setAttribute('skinWeight', new T.BufferAttribute(al(Uint8Array, j.nv * 4), 4, true));
  g.setAttribute('uv', new T.BufferAttribute(al(Uint16Array, j.nv * 2), 2, true));
  g.userData.kas = j.kas ? al(Uint8Array, j.nv * 4) : null;
  g.setAttribute('isik', new T.BufferAttribute(new Float32Array(j.nv * 2), 2));
  const yol = url.replace(/\.\w+$/, '');
  const [ten, kab] = await Promise.all(['-ten.webp', '-kabart.webp'].map((x) => new T.TextureLoader().loadAsync(yol + x)));
  /* the seams between muscles (tools/dikis.mjs); a figure that has them wears the clay look */
  const dikis = await new T.TextureLoader().loadAsync(yol + '-dikis.webp').catch(() => null);
  ten.colorSpace = T.SRGBColorSpace;
  ten.anisotropy = 8;
  if (dikis) dikis.anisotropy = 8;
  return new Maskot(j, g, { map: ten, bumpMap: kab }, dikis);
}

/* skin tones to pick from: a tint over the drawn skin (linear colour), so its shading stays; '' = as drawn */
export const TENLER = { acik: [1.3, 1.5, 1.85], '': [1, 1, 1], esmer: [0.58, 0.45, 0.38], koyu: [0.21, 0.15, 0.13] };
const TEN = { value: new T.Vector3(1, 1, 1) };
export function tenKoy(k) {
  TEN.value.set(...(TENLER[k] || TENLER['']));
}
const MALZ = {
  kurk: { roughness: 0.85 },
  boynuz: { roughness: 0.4 },
  ten: { roughness: 0.55, bumpScale: 2.2 },
  kumas: { roughness: 0.8 },
};

export class Maskot {
  constructor(j, g, doku, dikis = null) {
    this.j = j;
    this.kil = !!dikis; // the plain look: the muscles' seams on the skin, black shorts, no wristbands or logos
    this.kiz = !!j.goz.kirpik;
    this.guc = { value: 0 };
    this.kok = new T.Group();
    const H = j.head.map((v) => new T.Vector3(...v));
    this.H = H;
    this.k = {};
    const bones = j.bones.map((ad, i) => {
      const b = new T.Bone();
      b.name = ad;
      this.k[ad] = b;
      b.position.copy(H[i]);
      if (j.parent[i] >= 0) b.position.sub(H[j.parent[i]]);
      return b;
    });
    bones.forEach((b, i) => j.parent[i] >= 0 && bones[j.parent[i]].add(b));
    const mats = [];
    j.groups.forEach(([ad, m, s, n], i) => {
      g.addGroup(s, n, i);
      const kil = this.kil && m === 'ten';
      const mt =
        this.kil && /^(sort|sortic|ust|kemer|biye)$/.test(ad)
          ? new T.MeshStandardMaterial({ color: ad === 'biye' ? 0x44474d : 0x1b1d20, roughness: 0.82 }) // plain black wear, a grey piping: red is kept for the muscles
          : new T.MeshStandardMaterial({ vertexColors: true, ...MALZ[m], ...(m === 'ten' && doku) });
      if (this.kil && /^(logo|bileklik)/.test(ad)) mt.visible = false;
      /* a working muscle lights up: two numbers per vertex (main muscle, helper muscle), one strength for the whole figure.
         The edges are made crisp and get a dark line, so the shape of each muscle reads; helpers are orange. */
      mt.onBeforeCompile = (sh) => {
        sh.uniforms.guc = this.guc;
        if (m === 'ten') sh.uniforms.ten = TEN;
        if (kil) sh.uniforms.dikis = { value: dikis };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 isik;\nvarying vec2 vIsik;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIsik = isik;');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float guc;\nvarying vec2 vIsik;' + (kil ? '\nuniform sampler2D dikis;' : '') + (m === 'ten' ? '\nuniform vec3 ten;' : ''))
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
${
  kil
    ? `/* the muscles' seams on the skin; the dark fur at the neck gets none */
float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
float kurk = smoothstep(0.2, 0.11, lum);
float dk = texture2D(dikis, vMapUv).r * (1.0 - kurk);`
    : 'float dk = 0.0;'
}
${
  m === 'ten'
    ? `/* the picked skin tone (the fur stays as drawn) */
float lumT = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
float satT = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
diffuseColor.rgb *= mix(vec3(1.0), ten, (1.0 - smoothstep(0.2, 0.11, lumT)) * smoothstep(0.05, 0.14, satT)); // not the fur, not the white socks`
    : ''
}
float ana = smoothstep(0.1, 0.34, vIsik.x) * guc;
float yar = smoothstep(0.1, 0.34, vIsik.y) * guc * (1.0 - ana);
float cizgi = (1.0 - smoothstep(0.0, 0.075, abs(max(vIsik.x, vIsik.y) - 0.19))) * step(0.02, guc);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.045, 0.03), ana * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.46, 0.05), yar * 0.8);
diffuseColor.rgb *= 1.0 - 0.45 * cizgi;
diffuseColor.rgb *= 1.0 - 0.55 * dk;
float yak = ana;`
          )
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.46, 0.02, 0.01) * yak * yak + vec3(0.3, 0.1, 0.0) * yar * yar * 0.6;');
      };
      mats.push(mt);
    });
    const mesh = (this.mesh = new T.SkinnedMesh(g, mats));
    mesh.add(bones[0]);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.updateMatrixWorld(true);
    mesh.bind(new T.Skeleton(bones));
    this.kok.add(mesh);
    this.kok.position.y = -j.zemin;
    this.gozler(j.goz, H[j.bones.indexOf('head')]);
    if (this.kil) this.k.head.scale.setScalar(0.8); // a smaller head that hides less of the chest and shoulders
  }
  gozler({ p, r, kirpik, kapak }, h) {
    this.goz = [];
    this.acik = kirpik ? -1.12 : -0.95;
    this.kapak = [];
    this.isik = [];
    for (const s of [1, -1]) {
      const e = new T.Group();
      e.position.set(p[0] * s - h.x, p[1] - h.y, p[2] - h.z);
      const ak = new T.Mesh(new T.SphereGeometry(r, 28, 20), new T.MeshStandardMaterial({ color: 0xfbf7ef, roughness: 0.25 }));
      const t = new T.Group();
      const iris = new T.Mesh(new T.SphereGeometry(r * 1.012, 28, 14, 0, 7, 0, 0.98), new T.MeshStandardMaterial({ color: 0x3a1d10, roughness: 0.15 }));
      iris.rotation.x = Math.PI / 2;
      const bebek = new T.Mesh(new T.SphereGeometry(r * 1.02, 24, 10, 0, 7, 0, 0.62), new T.MeshStandardMaterial({ color: 0x0d0705, roughness: 0.1 }));
      bebek.rotation.x = Math.PI / 2;
      t.add(iris, bebek);
      t.rotation.y = -0.1 * s;
      const isik = new T.Mesh(new T.SphereGeometry(r * 0.17, 12, 8), new T.MeshBasicMaterial({ color: 0xffffff }));
      isik.position.set(r * 0.3, r * 0.36, r * 0.86);
      const isik2 = new T.Mesh(new T.SphereGeometry(r * 0.08, 10, 6), new T.MeshBasicMaterial({ color: 0xffffff }));
      isik2.position.set(-r * 0.28, -r * 0.26, r * 0.95);
      const kap = new T.Mesh(new T.SphereGeometry(r * 1.07, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: kapak || 0x74432a, roughness: 0.85, side: 2 }));
      kap.rotation.x = this.acik;
      kap.rotation.z = -0.12 * s;
      if (kirpik) {
        const kara = new T.MeshStandardMaterial({ color: 0x24110a, roughness: 0.7 });
        const cizgi = new T.Mesh(new T.TorusGeometry(r * 1.07, r * 0.075, 8, 40, Math.PI * 0.86), kara);
        cizgi.rotation.set(Math.PI / 2, 0, Math.PI * 0.07);
        kap.add(cizgi);
        for (const [a, b] of [[0.45, 0.34], [0.78, 0.44], [1.1, 0.5]]) {
          const yon = new T.Vector3(Math.sin(a) * s, 0, Math.cos(a));
          const uc = yon.clone().add(new T.Vector3(0.35 * s, 0.35, 0)).normalize();
          const k = new T.Mesh(new T.ConeGeometry(r * 0.1, r * b * 1.2, 8), kara);
          k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), uc);
          k.position.copy(yon).multiplyScalar(r * 1.07).addScaledVector(uc, r * b * 0.5);
          kap.add(k);
        }
      }
      e.add(ak, t, isik, isik2, kap);
      this.k.head.add(e);
      this.goz.push(t);
      this.kapak.push(kap);
      this.isik.push(isik, isik2);
    }
  }
  /* the share of each muscle id, 0 … 1: the skin over them is lit. With `ayir` a move's shares are read as roles:
     1 a main muscle (red), less a helper (orange; 0.25 support is fainter). Without it every share is one red heat. */
  kasYak(pay, ayir = false) {
    const k = this.mesh.geometry.userData.kas;
    const a = this.mesh.geometry.attributes.isik;
    if (k)
      for (let i = 0, n = 0; n < a.count; n++, i += 4) {
        let x = 0;
        let y = 0;
        for (const j of [i, i + 2]) {
          const p = pay[k[j]] || 0;
          const w = k[j + 1] / 255;
          if (!ayir || p >= 1) x += p * w;
          else y += Math.min(1, p * 2) * w;
        }
        a.array[n * 2] = x;
        a.array[n * 2 + 1] = y;
      }
    a.needsUpdate = true;
    this.capaKur();
  }
  /* for each muscle, a few skin points to hang its name on (both sides, the best covered ones) */
  capaKur() {
    if (this.capa) return;
    const k = this.mesh.geometry.userData.kas;
    const p = this.mesh.geometry.attributes.position;
    this.capa = {};
    if (!k) return;
    const en = {};
    for (let i = 0, n = 0; n < p.count; n++, i += 4)
      for (const j of [i, i + 2]) {
        if (k[j + 1] < 200) continue;
        const s = p.getX(n) >= 0 ? 0 : 1;
        const l = (en[k[j]] ||= [[], []])[s];
        l.push([n, k[j + 1]]);
      }
    for (const id in en)
      this.capa[id] = en[id]
        .filter((l) => l.length)
        .map((l) => {
          /* the heart of the muscle: of its most strongly painted points, the one nearest their middle */
          const ust = Math.max(...l.map((x) => x[1])) - 12;
          l = l.filter((x) => x[1] >= ust).map((x) => x[0]);
          const o = [0, 0, 0];
          for (const n of l) for (let c = 0; c < 3; c++) o[c] += p.getComponent(n, c) / l.length;
          let b = l[0];
          let bd = Infinity;
          for (const n of l) {
            const d = (p.getX(n) - o[0]) ** 2 + (p.getY(n) - o[1]) ** 2 + (p.getZ(n) - o[2]) ** 2;
            if (d < bd) [b, bd] = [n, d];
          }
          return b;
        });
  }
  /* 0 open … 1 shut */
  kirp(v) {
    for (const k of this.kapak) k.rotation.x = this.acik + v * 2.1;
    for (const k of this.isik) k.visible = v < 0.4;
  }
  sifirla() {
    for (const b of this.mesh.skeleton.bones) b.quaternion.identity();
    this.k.root.position.copy(this.H[0]);
  }
  /* rotate a bone about a world axis at rest (degrees) */
  don(ad, x, y = 0, z = 0) {
    const d = Math.PI / 180;
    this.k[ad].quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(x * d, y * d, z * d, 'YXZ')));
  }
  /* turn a bone so that the line from it to `cocuk` points along d (world) */
  yonelt(ad, cocuk, x, y, z, burgu = 0) {
    const i = this.j.bones.indexOf.bind(this.j.bones);
    const u = this.H[i(cocuk)].clone().sub(this.H[i(ad)]).normalize();
    const d = new T.Vector3(x, y, z).normalize();
    const q = new T.Quaternion().setFromAxisAngle(d, (burgu * Math.PI) / 180).multiply(new T.Quaternion().setFromUnitVectors(u, d));
    const p = new T.Quaternion();
    for (let b = this.k[ad].parent; b && b.isBone; b = b.parent) p.premultiply(b.quaternion);
    this.k[ad].quaternion.copy(p.invert().multiply(q));
  }
  /* turn a bone about its own length (degrees) */
  burk(ad, cocuk, aci) {
    const i = this.j.bones.indexOf.bind(this.j.bones);
    const u = this.H[i(cocuk)].clone().sub(this.H[i(ad)]).normalize();
    this.k[ad].quaternion.multiply(new T.Quaternion().setFromAxisAngle(u, (aci * Math.PI) / 180));
  }
  /* close the hand: 0 open … 1 a fist (around a bar) */
  yumruk(v, s) {
    for (const t of s ? [s] : ['.L', '.R']) {
      const { u, f, avuc } = this.el(t);
      const yon = (x, y, z) => new T.Vector3().addScaledVector(f, x).addScaledVector(avuc, y).addScaledVector(u, z).normalize();
      /* the thumb goes over the bar from the other side and lies across the fingers */
      const Q = [yon(0.75, 0.55, -0.35), yon(0.75, 0.75, 0.05), yon(0.45, 0.45, 0.75)].map((d, i) => {
        const a = this.h('finger1-' + (i + 1) + t);
        const c = i < 2 ? this.h('finger1-' + (i + 2) + t) : a.clone().multiplyScalar(2).sub(this.h('finger1-2' + t));
        return new T.Quaternion().setFromUnitVectors(c.clone().sub(a).normalize(), d);
      });
      const once = new T.Quaternion();
      Q.forEach((q, i) => {
        const y = new T.Quaternion().slerpQuaternions(new T.Quaternion(), q, v);
        this.k['finger1-' + (i + 1) + t].quaternion.copy(once.clone().invert().multiply(y));
        once.copy(y);
      });
      for (let g = 2; g < 6; g++) for (let k = 1; k < 4; k++) this.k['finger' + g + '-' + k + t].quaternion.setFromAxisAngle(u, (t === '.L' ? 1 : -1) * v * [1.3, 1.6, 0.9][k - 1]);
    }
  }
  h(ad) {
    return this.H[this.j.bones.indexOf(ad)];
  }
  /* a bone's turn and place in the figure's own space, as posed so far */
  dq(ad) {
    const q = new T.Quaternion();
    for (let b = this.k[ad]; b && b.isBone; b = b.parent) q.premultiply(b.quaternion);
    return q;
  }
  dp(ad, p = new T.Vector3()) {
    for (let b = this.k[ad]; b && b.isBone; b = b.parent) p.applyQuaternion(b.quaternion).add(b.position);
    return p;
  }
  /* a point given at rest, carried by a bone */
  tasi(ad, x, y, z) {
    return this.dp(ad, new T.Vector3(x, y, z).sub(this.h(ad)));
  }
  dunyaKoy(ad, q) {
    const p = this.k[ad].parent;
    const pq = p && p.isBone ? this.dq(p.name) : new T.Quaternion();
    this.k[ad].quaternion.copy(pq.invert().multiply(q));
  }
  /* two-bone reach: a → b → c, so that c comes to `hedef` with the joint toward `kutup`; k0 = the joint's side at rest */
  uzan(a, b, c, hedef, kutup, k0) {
    const [A, B, C] = [a, b, c].map((x) => this.h(x));
    const u1 = B.clone().sub(A);
    const u2 = C.clone().sub(B);
    const P = this.dp(a);
    const v = hedef.clone().sub(P);
    const [l1, l2] = [u1.length(), u2.length()];
    const L = Math.min(v.length(), (l1 + l2) * 0.9985);
    const d = v.normalize();
    const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L);
    const y = Math.sqrt(Math.max(l1 * l1 - x * x, 0));
    const n = kutup.clone().addScaledVector(d, -kutup.dot(d)).normalize();
    const orta = P.clone().addScaledVector(d, x).addScaledVector(n, y);
    const son = P.clone().addScaledVector(d, L);
    this.dunyaKoy(a, cevir(u1, k0, orta.clone().sub(P), n));
    this.dunyaKoy(b, cevir(u2, k0, son.clone().sub(orta), n));
  }
  bacak(t, bilek, kutup, yaw = 0) {
    this.uzan('upperleg01' + t, 'lowerleg01' + t, 'foot' + t, bilek, kutup, new T.Vector3(0, 0, 1));
    this.dunyaKoy('foot' + t, new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw));
  }
  /* the hand at rest: u along the knuckles (index to little finger), f from the wrist to them, g the middle of a closed grip */
  el(t) {
    this.eller ??= {};
    if (this.eller[t]) return this.eller[t];
    const b = (n) => this.h(n + t);
    const w = b('wrist');
    const u = b('finger5-1').clone().sub(b('finger2-1')).normalize();
    const f = b('finger3-1').clone().sub(w);
    f.addScaledVector(u, -f.dot(u)).normalize();
    const avuc = u.clone().cross(f).multiplyScalar(t === '.L' ? 1 : -1);
    const g = new T.Vector3();
    for (const i of [2, 3, 4, 5]) g.add(b('finger' + i + '-1'));
    g.multiplyScalar(0.25).sub(w).addScaledVector(avuc, 0.31).addScaledVector(f, -0.2);
    const A = b('upperarm01'), B = b('lowerarm01');
    const ac = w.clone().sub(A).normalize();
    const e = B.clone().sub(A);
    e.addScaledVector(ac, -e.dot(ac)).normalize();
    return (this.eller[t] = { u, f, avuc, g, e, uz: w.clone().sub(b('lowerarm01')).normalize() });
  }
  /* hold something at `nokta`: the hand's knuckle line along u, the fingers' side toward f, the elbow toward `dirsek` */
  tut(t, nokta, u, f, dirsek) {
    const E = this.el(t);
    const Q = cevir(E.f, E.u, f, u);
    const bilek = nokta.clone().sub(E.g.clone().applyQuaternion(Q));
    this.uzan('upperarm01' + t, 'lowerarm01' + t, 'wrist' + t, bilek, dirsek, E.e);
    /* the forearm takes half of the hand's turn about its length */
    const r = this.dq('lowerarm01' + t).invert().multiply(Q);
    const v = new T.Vector3(r.x, r.y, r.z);
    const ek = E.uz.clone().multiplyScalar(v.dot(E.uz));
    const bur = new T.Quaternion(ek.x, ek.y, ek.z, r.w).normalize();
    this.k['lowerarm02' + t].quaternion.slerpQuaternions(new T.Quaternion(), bur, 0.6);
    this.dunyaKoy('wrist' + t, Q);
  }
}

/* the turn that brings direction a (with b beside it) onto c (with d beside it) */
function cevir(a, b, c, d) {
  const taban = (u, k) => {
    const x = u.clone().normalize();
    const z = x.clone().cross(k).normalize();
    return new T.Matrix4().makeBasis(x, z.clone().cross(x), z);
  };
  return new T.Quaternion().setFromRotationMatrix(taban(c, d).multiply(taban(a, b).transpose()));
}
