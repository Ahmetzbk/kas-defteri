// The seams between muscles, baked into the skin's texture space: node tools/dikis.mjs [boga] -> veri/<k>-dikis.png
// Each texel of the skin takes the muscle that weighs most there (from the per-point muscle weights of the binary,
// left and right apart, so the body's midline is a seam too); a texel next to one of another muscle is a seam.
// The picture is grey: white = a seam, black = none. tools/kirp-style webp conversion is done by python (PIL).
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const K = process.argv[2] || 'boga';
const N = 2048; // the skin texture's size
const b = readFileSync(`veri/${K}.bin`);
const n = b.readUInt32LE(0);
const j = JSON.parse(b.subarray(4, 4 + n).toString());
let o = 4 + n;
const al = (K, k) => {
  const a = new K(b.buffer.slice(b.byteOffset + o, b.byteOffset + o + k * K.BYTES_PER_ELEMENT));
  o += a.byteLength + (((-a.byteLength % 4) + 4) % 4);
  return a;
};
const idx = al(Uint32Array, j.nt);
const pos = al(Int16Array, j.nv * 3);
al(Int8Array, j.nv * 4); // normals
al(Uint8Array, j.nv * 4); // colours
al(Uint8Array, j.nv * 4); // skin index
al(Uint8Array, j.nv * 4); // skin weight
const uv = al(Uint16Array, j.nv * 2);
const kas = al(Uint8Array, j.nv * 4);

/* owner of each texel: -1 none drawn, 0 skin with no muscle, else (muscle id) * 2 + side */
const sahip = new Int16Array(N * N).fill(-1);
const fark = new Float32Array(N * N).fill(1); // the gap between the two heaviest owners: small on a seam
const ESIK = 0.3; // under this weight the skin belongs to no muscle
for (const [, m, s, c] of j.groups) {
  if (m !== 'ten') continue;
  for (let t = s; t < s + c; t += 3) {
    const v = [idx[t], idx[t + 1], idx[t + 2]];
    const P = v.map((i) => [(uv[i * 2] / 65535) * N, (1 - uv[i * 2 + 1] / 65535) * N]);
    /* every muscle any corner has, with its weight at each corner */
    const w = new Map();
    v.forEach((i, c) => {
      for (const q of [0, 2]) {
        const id = kas[i * 4 + q];
        const a = kas[i * 4 + q + 1] / 255;
        if (!id || !a) continue;
        if (!w.has(id)) w.set(id, [0, 0, 0]);
        w.get(id)[c] = a;
      }
    });
    const yan = v.map((i) => (pos[i * 3] >= 0 ? 0 : 1));
    const [A, B, C] = P;
    const d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]);
    if (Math.abs(d) < 1e-9) continue;
    const x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0])));
    const x1 = Math.min(N - 1, Math.ceil(Math.max(A[0], B[0], C[0])));
    const y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1])));
    const y1 = Math.min(N - 1, Math.ceil(Math.max(A[1], B[1], C[1])));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        const l0 = ((B[1] - C[1]) * (px - C[0]) + (C[0] - B[0]) * (py - C[1])) / d;
        const l1 = ((C[1] - A[1]) * (px - C[0]) + (A[0] - C[0]) * (py - C[1])) / d;
        const l2 = 1 - l0 - l1;
        if (l0 < -1e-4 || l1 < -1e-4 || l2 < -1e-4) continue;
        let id = 0;
        let ew = ESIK;
        let ikinci = 0;
        for (const [k, a] of w) {
          const z = a[0] * l0 + a[1] * l1 + a[2] * l2;
          if (z > ew) [id, ew, ikinci] = [k, z, ew];
          else if (z > ikinci) ikinci = z;
        }
        if (!id) ikinci = Math.max(ikinci, 0); // no muscle: the 'none' owner weighs ESIK
        const yx = (l0 * pos[v[0] * 3] + l1 * pos[v[1] * 3] + l2 * pos[v[2] * 3]) * j.olcek; // across the midline
        const i = y * N + x;
        sahip[i] = id ? id * 2 + (yx >= 0 ? 0 : 1) : 0;
        fark[i] = Math.min(ew - Math.max(ikinci, id ? ESIK : 0), id ? Math.abs(yx) * 1.4 : 1);
      }
  }
}

/* a seam: where the two heaviest owners weigh nearly the same (a soft line, smooth along its length); only where
   the owner really changes nearby, so a weak spot inside one muscle draws nothing */
const R = 4;
const cizgi = new Uint8Array(N * N);
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) {
    const i = y * N + x;
    const a = sahip[i];
    if (a < 0 || fark[i] > 0.055) continue;
    let deg = false;
    for (let dy = -R; dy <= R && !deg; dy++)
      for (let dx = -R; dx <= R; dx++) {
        const yy = y + dy;
        const xx = x + dx;
        if (yy < 0 || yy >= N || xx < 0 || xx >= N) continue;
        const c = sahip[yy * N + xx];
        if (c >= 0 && c !== a) {
          deg = true;
          break;
        }
      }
    if (!deg) continue;
    const t = Math.max(0, Math.min(1, (0.055 - fark[i]) / 0.04));
    cizgi[i] = Math.round(t * t * (3 - 2 * t) * 255);
  }
/* spread past the islands' edges, so mipmaps do not pull black into a seam that meets an edge */
for (let k = 0; k < 4; k++) {
  const yeni = cizgi.slice();
  for (let y = 1; y < N - 1; y++)
    for (let x = 1; x < N - 1; x++) {
      const i = y * N + x;
      if (sahip[i] >= 0 || cizgi[i]) continue;
      const m = Math.max(cizgi[i - 1], cizgi[i + 1], cizgi[i - N], cizgi[i + N]);
      if (m) yeni[i] = m;
    }
  cizgi.set(yeni);
}
const ham = `veri/${K}-dikis.raw`;
writeFileSync(ham, cizgi);
execFileSync('python', ['-I', '-c', `from PIL import Image; import os; Image.frombytes('L', (${N}, ${N}), open('${ham}', 'rb').read()).save('veri/${K}-dikis.webp', quality=88); os.remove('${ham}')`]);
console.log(`veri/${K}-dikis.webp`);
