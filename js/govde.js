/* The figure: pre-rendered turntable frames of an anatomical model (24 angles), tinted per muscle.
   kas/sNNN.webp = shading with alpha, kas/iNNN.webp = muscle ids (value = id * 8). */
'use strict';

const GOVDE = (() => {
  const W = 660;
  const HH = 1500;
  const TW = W / 2;
  const TH = HH / 2;
  const ADIM = 15;
  const kare = {};
  let yedek = null;
  const kaynak = (t, a) => 'kas/' + t + String(a).padStart(3, '0') + '.webp';
  const resim = (u) =>
    new Promise((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = u;
    });
  function yukle(a) {
    a = ((a % 360) + 360) % 360;
    if (kare[a]) return kare[a].soz;
    const k = (kare[a] = {});
    k.soz = Promise.all([resim(kaynak('s', a)), resim(kaynak('i', a))])
      .then(([s, i]) => {
        yedek = yedek || document.createElement('canvas');
        yedek.width = TW;
        yedek.height = TH;
        const c = yedek.getContext('2d', { willReadFrequently: true });
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, TW, TH);
        c.drawImage(i, 0, 0, TW, TH);
        const d = c.getImageData(0, 0, TW, TH).data;
        const id = new Uint8Array(TW * TH);
        for (let n = 0, m = 0; n < id.length; n++, m += 4) id[n] = (d[m] + 4) >> 3;
        k.s = s;
        k.id = id;
        return k;
      })
      .catch(() => {
        delete kare[a];
        return null;
      });
    return k.soz;
  }
  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const ton = document.createElement('canvas');
  ton.width = TW;
  ton.height = TH;

  /* paint one frame on a canvas; renk: id -> '#rrggbb', secili: a muscle id that stays bright */
  function ciz(cv, k, renk, secili) {
    if (!k || !k.id) return;
    const p = new Uint32Array(256);
    for (let i = 0; i < 64; i++) {
      let c = i === 31 ? [206, 198, 190] : renk[i] ? rgb(renk[i]) : [150, 145, 150];
      if (secili && i !== secili) {
        const g = c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15;
        c = c.map((x) => (x * 0.35 + g * 0.65) * 0.5);
      }
      p[i] = (255 << 24) | ((c[2] & 255) << 16) | ((c[1] & 255) << 8) | (c[0] & 255);
    }
    const tc = ton.getContext('2d');
    const im = tc.createImageData(TW, TH);
    const u = new Uint32Array(im.data.buffer);
    const id = k.id;
    for (let n = 0; n < u.length; n++) u[n] = p[id[n] || 30];
    tc.putImageData(im, 0, 0);
    if (cv.width !== W) {
      cv.width = W;
      cv.height = HH;
    }
    const c = cv.getContext('2d');
    c.globalCompositeOperation = 'copy';
    c.drawImage(k.s, 0, 0, W, HH);
    c.globalCompositeOperation = 'multiply';
    c.drawImage(ton, 0, 0, W, HH);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(k.s, 0, 0, W, HH);
    c.globalCompositeOperation = 'source-over';
  }

  /* two figures side by side, opposite views, turned together by dragging */
  function kur(kutu, secim) {
    const cvs = [...kutu.querySelectorAll('canvas')];
    const ofs = [0, 180];
    const st = { aci: 0, renk: {}, secili: 0 };
    let sira = 0;
    async function boya() {
      const n = ++sira;
      const ks = await Promise.all(ofs.map((o) => yukle(st.aci + o)));
      if (n !== sira) return;
      cvs.forEach((cv, i) => ciz(cv, ks[i], st.renk, st.secili));
      kutu.classList.add('hazir');
      if (ks.some((k) => !k)) kutu.classList.add('yok');
    }
    let tut = null;
    kutu.addEventListener('pointerdown', (e) => {
      const cv = e.target.closest('canvas');
      if (!cv) return;
      tut = { x: e.clientX, y: e.clientY, aci: st.aci, cv, oyna: false };
    });
    kutu.addEventListener('pointermove', (e) => {
      if (!tut) return;
      const dx = e.clientX - tut.x;
      if (!tut.oyna && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - tut.y)) {
        tut.oyna = true;
        try {
          kutu.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
      if (!tut.oyna) return;
      const a = (((Math.round((tut.aci - dx * 0.9) / ADIM) * ADIM) % 360) + 360) % 360;
      if (a !== st.aci) {
        st.aci = a;
        boya();
      }
    });
    const birak = (e) => {
      if (tut && !tut.oyna && e.type === 'pointerup') {
        const id = vur(tut.cv, e);
        secim(id);
      }
      tut = null;
    };
    kutu.addEventListener('pointerup', birak);
    kutu.addEventListener('pointercancel', birak);
    function vur(cv, e) {
      const k = kare[(st.aci + ofs[cvs.indexOf(cv)]) % 360];
      if (!k || !k.id) return 0;
      const r = cv.getBoundingClientRect();
      const x = Math.round(((e.clientX - r.left) / r.width) * TW);
      const y = Math.round(((e.clientY - r.top) / r.height) * TH);
      /* the nearest tracked muscle within a fingertip */
      for (let q = 0; q <= 16; q++)
        for (let dy = -q; dy <= q; dy++)
          for (let dx = -q; dx <= q; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== q) continue;
            const X = x + dx;
            const Y = y + dy;
            if (X < 0 || Y < 0 || X >= TW || Y >= TH) continue;
            const id = k.id[Y * TW + X];
            if (KAS[id]) return id;
          }
      return 0;
    }
    boya().then(async () => {
      for (let a = ADIM; a < 360; a += ADIM) if (a !== 180) await yukle(a);
    });
    return {
      renk(r, s) {
        st.renk = r;
        st.secili = s || 0;
        boya();
      },
      don(a) {
        st.aci = ((a % 360) + 360) % 360;
        boya();
      },
      get aci() {
        return st.aci;
      },
    };
  }
  return { kur, yukle, ciz };
})();
