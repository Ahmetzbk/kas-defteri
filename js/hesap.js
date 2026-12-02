/* Pure calculations: no DOM, no storage. Tested by test/hesap.test.js. */
'use strict';
if (typeof module !== 'undefined') Object.assign(globalThis, require('./veri.js'));

const H = (() => {
  const GUN = 864e5;
  const iso = (d) => {
    const x = d instanceof Date ? d : new Date(d);
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  };
  /* a date string's day number, safe against daylight saving */
  const gunNo = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return Math.round(Date.UTC(y, m - 1, d) / GUN);
  };
  const gunEkle = (s, n) => {
    const x = new Date((gunNo(s) + n) * GUN);
    return x.toISOString().slice(0, 10);
  };
  const fark = (a, b) => gunNo(b) - gunNo(a);
  const yuv = (x, n = 1) => Math.round(x * 10 ** n) / 10 ** n;

  let ozel = {};
  const har = (id) => ozel[id] || HAREKETLER[id] || { ad: id, not: '', tip: 'i', adim: 2.5, k: {} };
  const ozelKoy = (o) => (ozel = o || {});

  /* ---- volume: list = [{h, n, rep}] -> {muscleId: {t, d, rep, dag, parca}} */
  function hacim(list) {
    const o = {};
    for (const { h, n, rep, tekrar } of list) {
      if (!n) continue;
      const k = har(h).k || {};
      for (const id in k) {
        const w = k[id];
        const m = (o[id] = o[id] || { t: 0, d: 0, rep: 0, dag: [0, 0, 0, 0], parca: {} });
        m.t += n * w;
        if (w >= 1) m.d += n;
        m.parca[h] = m.parca[h] || { n: 0, w };
        m.parca[h].n += n;
        if (w >= 0.5) {
          const rs = tekrar || Array(n).fill(rep || 0);
          for (const r of rs) {
            if (!r) continue;
            m.rep += r;
            m.dag[r <= 5 ? 0 : r <= 8 ? 1 : r <= 12 ? 2 : 3]++;
          }
        }
      }
    }
    return o;
  }
  const carp = (v, c) => {
    const o = {};
    for (const id in v) {
      const m = v[id];
      o[id] = { t: m.t * c, d: m.d * c, rep: m.rep * c, dag: m.dag.map((x) => x * c), parca: {} };
      for (const h in m.parca) o[id].parca[h] = { n: m.parca[h].n * c, w: m.parca[h].w };
    }
    return o;
  };

  /* ---- the plan */
  const gunListe = (gun, ops = false) =>
    gun.har.filter((x) => ops || !x.o).map((x) => ({ h: x.h, n: x.s, rep: (x.a + x.b) / 2 }));
  const gunSet = (gun, ops) => gun.har.filter((x) => (ops ? x.o : !x.o) && !x.ss).reduce((t, x) => t + x.s, 0);
  const planHafta = (p, ops) => {
    const L = p.gunler.length || 1;
    return carp(hacim(p.gunler.flatMap((g) => gunListe(g, ops))), 7 / L);
  };

  /* ---- the log: a working set is one with reps, not warm-up, RIR under 5 */
  const gecerli = (s) => s && s.ok && s.rep > 0 && !(s.rir >= 5);
  const tekRep = (h, rep) => (har(h).cift ? rep / 2 : rep);
  const seansListe = (s) =>
    (s.har || [])
      .map((x) => {
        const v = x.set.filter(gecerli);
        return { h: x.h, n: v.length, tekrar: v.map((y) => Math.round(tekRep(x.h, y.rep))) };
      })
      .filter((x) => x.n);
  const aralik = (seanslar, bas, son) => seanslar.filter((s) => s.tarih >= bas && s.tarih <= son);
  const hacimSeans = (list) => hacim(list.flatMap(seansListe));
  const setSay = (s) => (s.har || []).reduce((t, x) => t + (x.ss ? 0 : x.set.filter(gecerli).length), 0);
  const tonaj = (s) => (s.har || []).reduce((t, x) => t + x.set.filter(gecerli).reduce((u, y) => u + y.kg * y.rep, 0), 0);

  function kademe(v, esik) {
    let k = 0;
    for (let i = 0; i < esik.length; i++) if (v >= esik[i]) k = i + 1;
    return k;
  }

  /* ---- strength */
  const e1rm = (kg, rep, rir = 0) => kg * (1 + (rep + (rir > 0 && rir < 5 ? rir : 0)) / 30);
  function seri(seanslar, h) {
    const o = [];
    for (const s of seanslar) {
      const set = (s.har || []).filter((x) => x.h === h).flatMap((x) => x.set.filter(gecerli));
      if (!set.length) continue;
      let en = 0;
      let kg = 0;
      for (const y of set) {
        en = Math.max(en, e1rm(y.kg, tekRep(h, y.rep), y.rir));
        kg = Math.max(kg, y.kg);
      }
      o.push({ tarih: s.tarih, id: s.id, e: en, kg, set, mod: s.mod || '', ton: set.reduce((t, y) => t + y.kg * y.rep, 0) });
    }
    return o;
  }
  const normal = (x) => x.mod !== 'deload' && x.mod !== 'donus';
  const ort = (a) => a.reduce((t, x) => t + x, 0) / (a.length || 1);
  function degisim(sr) {
    const a = sr.filter(normal).map((x) => x.e);
    if (a.length < 2) return null;
    const n = a.length >= 6 ? 2 : 1;
    const i = ort(a.slice(0, n));
    return i > 0 ? (ort(a.slice(-n)) / i - 1) * 100 : null;
  }
  /* a muscle's progress: the mean change of the exercises that train it directly, weighted by sets */
  function kasGelisim(seanslar, bas) {
    const list = bas ? seanslar.filter((s) => s.tarih >= bas) : seanslar;
    const hs = new Set(list.flatMap((s) => (s.har || []).map((x) => x.h)));
    const o = {};
    for (const h of hs) {
      const sr = seri(list, h);
      const d = degisim(sr);
      if (d === null) continue;
      const n = sr.reduce((t, x) => t + x.set.length, 0);
      const k = har(h).k;
      for (const id in k)
        if (k[id] >= 1) {
          const m = (o[id] = o[id] || { p: 0, n: 0, har: [] });
          m.p += d * n;
          m.n += n;
          m.har.push({ h, d });
        }
    }
    for (const id in o) o[id].y = o[id].p / o[id].n;
    return o;
  }

  /* ---- double progression: what to do next with this exercise */
  function oneri(seanslar, h, p) {
    const sr = seri(seanslar, h).filter(normal);
    if (!sr.length) return { tip: 'ilk', metin: 'İlk kayıt: ' + p.a + '-' + p.b + ' tekrarda kalacağın kiloyu bul.' };
    const son = sr[sr.length - 1];
    const kg = son.kg;
    const r = son.set.filter((y) => y.kg === kg).map((y) => tekRep(h, y.rep));
    const toplam = r.reduce((t, x) => t + x, 0);
    const adim = har(h).adim || 2.5;
    const bilgi = { kg, son, toplam, hedef: p.b * Math.max(p.s, r.length), n: p.s };
    const once = [...sr].reverse().find((x) => x.kg < kg);
    if (r.length >= p.s && r.every((x) => x >= p.b)) {
      const buyuk = kg > 0 && adim / kg > 0.1;
      if (buyuk && r.some((x) => x < p.b + 2))
        return { ...bilgi, tip: 'tekrar', yeniKg: kg, metin: 'Üst sınır tamam ama ' + fmt(adim) + ' kg büyük atlama. Önce ' + (p.b + 2) + ' tekrara çık.' };
      return { ...bilgi, tip: 'artir', yeniKg: kg + adim, metin: 'Tüm setler ' + p.b + ' tekrar. ' + fmt(kg + adim) + ' kg’a çık.' };
    }
    if (r.some((x) => x < p.a)) {
      const onceki = sr[sr.length - 2];
      if (once && onceki && onceki.kg < kg)
        return { ...bilgi, tip: 'geri', yeniKg: once.kg, metin: p.a + ' tekrarın altına düştün. ' + fmt(once.kg) + ' kg’a dön.' };
      return { ...bilgi, tip: 'koru', yeniKg: kg, metin: fmt(kg) + ' kg’da kal, önce her sette ' + p.a + ' tekrar.' };
    }
    const k3 = sr.slice(-4);
    if (k3.length === 4 && Math.max(...k3.slice(1).map((x) => x.e)) <= k3[0].e * 1.002)
      return { ...bilgi, tip: 'plato', yeniKg: kg, metin: 'Son 3 seansta ilerleme yok. Uyku, dinlenme ve RIR’a bak; sürerse bir set azalt ya da hareketi değiştir.' };
    return { ...bilgi, tip: 'tekrar', yeniKg: kg, metin: fmt(kg, 2) + ' kg ile ' + r.map((x) => fmt(x)).join(' · ') + ' yaptın. Aynı kiloda en az bir sette +1 tekrar.' };
  }

  /* ---- what the set should feel like */
  function setHedef(p, i, n, mod) {
    if (mod === 'deload') return 'RIR3';
    if (mod === 'donus') return p.r === '' ? '' : 'RIR2';
    if (p.r === 'F') return i === n - 1 ? 'F' : 'RIR1-2';
    if (p.r === '12') return 'RIR1-2';
    return p.r ? 'RIR' + p.r : '';
  }
  const setSayi = (p, mod) => (mod === 'deload' ? Math.max(1, Math.ceil(p.s / 2)) : p.s);

  /* ---- the calendar */
  const haftaNo = (p, t) => Math.floor(fark(p.baslangic, t) / 7) + 1;
  const deloadMi = (p, t) => haftaNo(p, t) > 0 && haftaNo(p, t) % 8 === 0;
  const deloadKalan = (p, t) => (8 - (((haftaNo(p, t) % 8) + 8) % 8)) % 8;
  function mod(p, seanslar, t) {
    if (deloadMi(p, t)) return 'deload';
    const a = seanslar.filter((s) => s.tarih < t && (s.har || []).length).slice(-3);
    if (a.length && fark(a[a.length - 1].tarih, t) >= 6) return 'donus';
    for (let i = a.length - 1; i > 0; i--) if (a.length - i < 2 && fark(a[i - 1].tarih, a[i].tarih) >= 6) return 'donus';
    return '';
  }
  /* the next day of the cycle; an OFF day is passed once a day has gone by without training */
  function siradaki(p, seanslar, t) {
    const a = seanslar.filter((s) => s.bitti && Number.isInteger(s.gun) && s.gun < p.gunler.length);
    if (!a.length) return { gun: p.gunler.findIndex((g) => !g.off), ilk: true };
    const son = a[a.length - 1];
    const d = fark(son.tarih, t);
    if (d <= 0) return { gun: son.gun, bitti: true };
    const L = p.gunler.length;
    let i = (son.gun + 1) % L;
    let gecen = d - 1;
    for (let c = 0; c < L && p.gunler[i].off && gecen > 0; c++) {
      i = (i + 1) % L;
      gecen--;
    }
    return { gun: i };
  }

  /* ---- recovery: an estimate from the last 8 days */
  function toparlanma(seanslar, simdi) {
    const o = {};
    for (const s of seanslar) {
      const t = s.son || s.bas;
      if (!t) continue;
      const saat = (simdi - t) / 36e5;
      if (saat < 0 || saat > 200) continue;
      const v = hacim(seansListe(s));
      for (const id in v) {
        const yari = [20, 23, 24, 14, 25].includes(+id) ? 30 : 24;
        o[id] = (o[id] || 0) + Math.min(1, v[id].t / 7) * Math.pow(0.5, saat / yari);
      }
    }
    for (const id in o) o[id] = Math.max(0, Math.round(100 * (1 - Math.min(1, o[id]))));
    return o;
  }

  /* ---- balance between opposite groups */
  const top = (v, ids) => ids.reduce((t, i) => t + (v[i] ? v[i].t : 0), 0);
  function denge(v) {
    const c = [
      ['İtme', [1, 2, 3], 'Çekme', [14, 13, 5], 0.65, 1.15, 'Çekme itmeden az olmasın; omuz sağlığı için çekme biraz fazla olabilir.'],
      ['Ön omuz', [3], 'Arka omuz', [5], 0.5, 1.2, 'Ön omuz preslerden zaten çalışır; arka omuz geride kalmasın.'],
      ['Ön bacak', [23], 'Arka bacak', [24], 0.8, 1.6, 'Arka bacak ön bacağın en az %60’ı kadar olsun.'],
      ['Üst göğüs', [1], 'Orta-alt göğüs', [2], 0.6, 1.4, 'İki bölge birbirine yakın olsun.'],
      ['Biceps', [6], 'Triceps', [9], 0.6, 1.3, 'Triceps kolun daha büyük kısmıdır, biraz fazla olması normaldir.'],
    ];
    return c.map(([a, ai, b, bi, lo, hi, not]) => {
      const x = top(v, ai);
      const y = top(v, bi);
      const r = y ? x / y : x ? 9 : 0;
      return { a, b, x, y, r, lo, hi, not, iyi: x + y === 0 ? null : r >= lo && r <= hi, fazla: r > hi ? a : b, az: r > hi ? b : a };
    });
  }

  /* ---- body weight: weekly mean and rate */
  function kiloHiz(olcu, t) {
    const a = olcu.filter((o) => o.kilo > 0 && o.tarih <= t);
    const w = (b, s) => a.filter((o) => fark(o.tarih, t) >= b && fark(o.tarih, t) < s).map((o) => o.kilo);
    const s0 = w(0, 7);
    const s1 = w(7, 14);
    const s2 = w(14, 21);
    const r = { ort: s0.length ? ort(s0) : null, onceki: s1.length ? ort(s1) : null, n: s0.length };
    if (s0.length && s1.length) r.hiz = yuv(r.ort - r.onceki, 2);
    if (s0.length && s2.length) r.hiz2 = (r.ort - ort(s2)) / 2;
    return r;
  }

  function fmt(x, n = 1) {
    return String(yuv(x, n)).replace('.', ',');
  }

  return { iso, gunNo, gunEkle, fark, yuv, fmt, har, ozelKoy, hacim, carp, gunListe, gunSet, planHafta, gecerli, tekRep, seansListe,
    aralik, hacimSeans, setSay, tonaj, kademe, e1rm, seri, degisim, kasGelisim, oneri, setHedef, setSayi, haftaNo, deloadMi,
    deloadKalan, mod, siradaki, toparlanma, denge, kiloHiz, ort, top };
})();
if (typeof module !== 'undefined') module.exports = H;
