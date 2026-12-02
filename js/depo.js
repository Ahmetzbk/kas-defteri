/* Storage. The device's copy (localStorage) is written first, so a set is never lost without a signal;
   the artifact's database then keeps it for every device. Every document carries g, its last change. */
'use strict';

const DEPO = (() => {
  const LS = 'kasdefteri-v1';
  const d = { ayar: {}, seans: {}, olcum: {} };
  let bek = {};
  let db = null;
  let oku = false;
  let dinle = () => {};
  let durum = 'yerel';
  try {
    const x = JSON.parse(localStorage.getItem(LS) || 'null');
    if (x && x.d) {
      Object.assign(d, x.d);
      bek = x.bek || {};
    }
  } catch (e) {}
  function yaz() {
    try {
      localStorage.setItem(LS, JSON.stringify({ d, bek }));
    } catch (e) {}
  }
  const kopya = (x) => JSON.parse(JSON.stringify(x));
  /* one write at a time, the newest state of each document */
  let calis = false;
  let zaman = 0;
  function gonderSonra(ms) {
    clearTimeout(zaman);
    zaman = setTimeout(gonder, ms);
  }
  async function gonder() {
    if (!db || oku || calis) return;
    calis = true;
    let hata = false;
    for (const yol of Object.keys(bek)) {
      const [c, id] = yol.split('/');
      const v = d[c][id];
      const g = v ? v.g : 0;
      try {
        if (v) await db.doc(yol).set(kopya(v));
        else await db.doc(yol).delete();
        if (!d[c][id] || d[c][id].g === g) delete bek[yol];
        durum = 'bulut';
      } catch (e) {
        hata = true;
        if (e && e.code === 'invalid_argument') {
          oku = true;
          break;
        }
        durum = e && e.code === 'quota_exceeded' ? 'dolu' : 'bekliyor';
      }
    }
    yaz();
    calis = false;
    if (!oku && Object.keys(bek).length) gonderSonra(hata ? 8000 : 400);
    dinle('durum');
  }
  function koy(c, id, v) {
    v.g = Date.now();
    d[c][id] = v;
    bek[c + '/' + id] = 1;
    yaz();
    gonderSonra(700);
  }
  function sil(c, id) {
    delete d[c][id];
    bek[c + '/' + id] = 1;
    yaz();
    gonderSonra(100);
  }
  async function bagla(f) {
    dinle = f;
    if (!window.claude || !window.claude.use) return;
    try {
      const user = await window.claude.use('user');
      const sahip = user ? await user.isOwner() : null;
      if (sahip === false) {
        oku = true;
        Object.assign(d, { ayar: {}, seans: {}, olcum: {} });
        bek = {};
        dinle('veri');
      }
      db = await window.claude.use('db');
    } catch (e) {
      db = null;
    }
    if (!db) return;
    for (const c of ['ayar', 'seans', 'olcum']) {
      db.collection(c).onSnapshot(
        (s) => {
          let fark = false;
          const gor = {};
          for (const x of s.docs) {
            gor[x.id] = 1;
            if (bek[c + '/' + x.id]) continue;
            const v = x.data();
            const b = d[c][x.id];
            if (!b || (v.g || 0) > (b.g || 0)) {
              d[c][x.id] = kopya(v);
              fark = true;
            }
          }
          if (!s.metadata.fromCache)
            for (const id of Object.keys(d[c]))
              if (!gor[id] && !bek[c + '/' + id]) {
                delete d[c][id];
                fark = true;
              }
          durum = s.metadata.fromCache ? durum : 'bulut';
          if (fark) {
            if (!oku) yaz();
            dinle('veri');
          } else dinle('durum');
        },
        () => {
          durum = 'bekliyor';
          dinle('durum');
        },
      );
    }
    gonderSonra(200);
  }
  return {
    d,
    koy,
    sil,
    bagla,
    kopya,
    get oku() {
      return oku;
    },
    get durum() {
      return Object.keys(bek).length && db ? 'bekliyor' : durum;
    },
  };
})();
