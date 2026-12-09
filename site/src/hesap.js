/* The account: sign up / log in, and the log kept on the server so it follows the person to any device.
   Without an account nothing changes: the app keeps working in this browser only.
   - The session lives in its own key ('kd-hesap'), never inside D (D goes to the server and into backup files), and is
     only ever sent to /api/.
   - Synced: all of D but YEREL, this device's things. The workout in progress (D.oturum) stays on the device too: it
     changes on every set, and a half-done workout on two phones at once could not be merged sensibly.
   - Every save schedules a push (2 s); hiding or leaving the page sends it at once (fetch keepalive); with no
     connection it stays marked and goes on 'online'.
   - On start, on coming back to the page and on login: pull. When both sides changed they are merged (birlestir):
     workouts by their time t, minus the deleted ones (D.silindi); body weight and measures by day; move notes,
     first weights and own moves by key; the meal log by day and its entries by t, minus the deleted ones (D.yemekSil),
     own foods by key, saved meals (D.ogunlerim) by key and the newer t, a deleted one kept as { sil: 1, t }, the body's
     data (D.beden) the newer (see beslenmeBirlestir in yemek.js); the rest from the side
     changed last (D.degisti). A 409 is merged the same way and pushed again. */
import { $, $$, D, ek, kac, sakla, saklaSar, tabaka, bolumHtml, bolumKur, OK } from './ortak.js';
import { ozelYukle } from './ozel.js';
import { t, tarih } from './dil.js';
import { adres } from './sunucu.js';
import { beslenmeBirlestir } from './yemek.js';

const ANAHTAR = 'kd-hesap';
export const YEREL = ['oturum', 'taslak', 'kisa', 'ritim', 'tanis', 'yedekT'];
/* the program and what it was made from go together: a side without a program never wipes one */
const PROGRAM = ['prog', 'sira', 'dongu', 'secGun', 'cevap'];
/* { token, eposta, surum (the server's, last seen), imza (fingerprint of that copy), kirli, sonT, dustu, sorun } */
const M = (() => {
  try {
    return JSON.parse(localStorage.getItem(ANAHTAR) || '{}') || {};
  } catch {
    return {};
  }
})();
const metaSakla = () => {
  try {
    if (M.token || M.dustu) localStorage.setItem(ANAHTAR, JSON.stringify(M));
    else localStorage.removeItem(ANAHTAR);
  } catch {}
};
const metaSil = () => {
  for (const k of Object.keys(M)) delete M[k];
  metaSakla();
};
export const girdi = () => !!M.token;

/* ---------------------------------------------------------------- the data's two sides */
export const ortakKisim = (v) => Object.fromEntries(Object.entries(v).filter(([k]) => !YEREL.includes(k)));
/* a short fingerprint of the synced part (the change stamp aside), to know whether there is anything to send */
export function imza(v) {
  const s = JSON.stringify(
    Object.keys(v || {})
      .filter((k) => !YEREL.includes(k) && k !== 'degisti')
      .sort()
      .map((k) => [k, v[k]]),
  );
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36) + '.' + s.length;
}
const dolu = (v) => !!(v.prog || v.gecmis?.length || v.kilo?.length || Object.values(v.olcu || {}).some((l) => l?.length) || Object.keys(v.yemek || {}).length);
const gunu = (t) => new Date(t).setHours(0, 0, 0, 0);
const sirala = (l) => l.sort((x, y) => x.t - y.t);
/* both lists, one entry per key; the second list wins on the same key */
const birles = (x, y, k) => {
  const m = new Map();
  for (const e of [...(Array.isArray(x) ? x : []), ...(Array.isArray(y) ? y : [])]) if (e) m.set(k(e), e);
  return [...m.values()];
};
export function birlestir(a, b) {
  const [eski, yeni] = (b.degisti || 0) > (a.degisti || 0) ? [a, b] : [b, a];
  const o = { ...ortakKisim(eski), ...ortakKisim(yeni) };
  const pr = !yeni.prog && eski.prog ? eski : yeni;
  for (const k of PROGRAM) {
    if (k in pr) o[k] = pr[k];
    else delete o[k];
  }
  const sil = [...new Set([...(a.silindi || []), ...(b.silindi || [])])].slice(-500);
  const silS = new Set(sil);
  if (sil.length) o.silindi = sil;
  o.gecmis = sirala(birles(eski.gecmis, yeni.gecmis, (x) => x.t).filter((x) => !silS.has(x.t)));
  o.kilo = sirala(birles(eski.kilo, yeni.kilo, (x) => gunu(x.t)));
  if (a.olcu || b.olcu) {
    o.olcu = {};
    for (const k of new Set([...Object.keys(eski.olcu || {}), ...Object.keys(yeni.olcu || {})])) o.olcu[k] = sirala(birles(eski.olcu?.[k], yeni.olcu?.[k], (x) => gunu(x.t)));
  }
  o.hnot = { ...eski.hnot, ...yeni.hnot };
  if (a.ilkKg || b.ilkKg) o.ilkKg = { ...eski.ilkKg, ...yeni.ilkKg };
  if (a.ozel || b.ozel) o.ozel = birles(eski.ozel, yeni.ozel, (x) => x.id);
  Object.assign(o, beslenmeBirlestir(a, b, eski, yeni));
  o.degisti = Math.max(a.degisti || 0, b.degisti || 0);
  return o;
}

/* ---------------------------------------------------------------- the save, watched */
let gorulen = new Set((D.gecmis || []).map((o) => o.t));
let sonImza = imza(D);
let kapandi = false; // the device's data was just removed: nothing is written back
saklaSar((f0) => () => {
  if (kapandi) return;
  const simdi = new Set((D.gecmis || []).map((o) => o.t));
  const giden = [...gorulen].filter((t) => !simdi.has(t));
  if (giden.length) D.silindi = [...(D.silindi || []), ...giden].slice(-500); // so a merge does not bring them back
  gorulen = simdi;
  const i = imza(D);
  if (i !== sonImza) {
    D.degisti = Date.now();
    sonImza = i;
  }
  if (M.token) {
    const k = i !== M.imza;
    if (k !== !!M.kirli) {
      M.kirli = k;
      metaSakla();
    }
    if (k) planla();
  }
  return f0();
});

/* the server's copy (or a merge) into D; this device's own things stay */
const KALSIN = ['kim', 'cevap'];
function uygula(v, surum, sunucuImza) {
  for (const k of Object.keys(D)) if (!YEREL.includes(k) && !KALSIN.includes(k) && !(k in v)) delete D[k];
  Object.assign(D, { prog: null, sira: 0, gecmis: [], kilo: [], hnot: {} }, ortakKisim(v));
  M.surum = surum;
  M.imza = sunucuImza;
  gorulen = new Set(D.gecmis.map((o) => o.t));
  sonImza = imza(D);
  if (dolu(D)) D.tanis = true;
  sakla(); // marks it dirty when it is a merge that the server has not seen
  ozelYukle();
  yenile();
}
/* draw the screen again, unless the person is in the middle of something */
const yenile = () => !['#antrenman', '#kur', '#taslak', '#yukle'].includes(location.hash) && dispatchEvent(new Event('kd-yenile'));

/* ---------------------------------------------------------------- talking to /api/ */
async function istek(yol, yontem = 'GET', govde, token = M.token) {
  const h = {};
  if (token) h.authorization = 'Bearer ' + token;
  if (govde !== undefined) h['content-type'] = 'application/json';
  const r = await fetch(adres('/api/' + yol), { method: yontem, headers: h, body: govde === undefined ? undefined : JSON.stringify(govde), cache: 'no-store' });
  let j = null;
  try {
    j = await r.json();
  } catch {}
  return { kod: r.status, j: j || {} };
}

let saat = 0;
let gidiyor = false;
let yine = false;
let catisma = 0;
function planla(ms = 2000) {
  clearTimeout(saat);
  saat = setTimeout(it, ms);
}
/* push D to the server */
async function it() {
  clearTimeout(saat);
  if (!M.token || !M.kirli) return;
  if (gidiyor) return void (yine = true);
  gidiyor = true;
  let sonra = 0;
  try {
    const i = imza(D);
    const r = await istek('veri', 'PUT', { veri: ortakKisim(D), surum: M.surum || 0 });
    if (r.kod === 200) {
      Object.assign(M, { surum: r.j.surum, imza: i, kirli: imza(D) !== i, sonT: Date.now(), sorun: null });
      metaSakla();
      catisma = 0;
      if (M.kirli) sonra = 2000;
    } else if (r.kod === 409 && catisma++ < 5) {
      uygula(birlestir(ortakKisim(D), r.j.veri || {}), r.j.surum || 0, r.j.veri ? imza(r.j.veri) : null);
      sonra = 1;
    } else if (r.kod === 401) dusur();
    else if (r.kod === 413) {
      M.sorun = 'buyuk';
      metaSakla();
    } else sonra = 60000;
  } catch {
    /* no connection: it stays dirty and goes on 'online' */
  }
  gidiyor = false;
  if (yine || sonra) planla(yine ? 0 : sonra);
  yine = false;
  durumYaz();
}
/* the page is going away or out of sight: send now, in a request that outlives the page */
function cikarken() {
  if (!M.token || !M.kirli || gidiyor) return;
  clearTimeout(saat);
  const i = imza(D);
  const govde = JSON.stringify({ veri: ortakKisim(D), surum: M.surum || 0 });
  if (govde.length > 60000) return void it(); // keepalive carries at most 64 KB
  gidiyor = true;
  fetch(adres('/api/veri'), { method: 'PUT', keepalive: true, headers: { authorization: 'Bearer ' + M.token, 'content-type': 'application/json' }, body: govde })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j) return;
      Object.assign(M, { surum: j.surum, imza: i, kirli: imza(D) !== i, sonT: Date.now() });
      metaSakla();
    })
    .catch(() => {})
    .finally(() => (gidiyor = false));
}

let cekiyor = null;
let sonCek = 0;
/* pull: take the server's copy, keep ours, or merge them */
export const cek = () => (cekiyor ||= cek0().finally(() => (cekiyor = null)));
async function cek0() {
  if (!M.token) return;
  sonCek = Date.now();
  try {
    const r = await istek('veri');
    if (r.kod === 401) return dusur();
    if (r.kod !== 200) return;
    const { veri, surum } = r.j;
    const degisik = M.surum == null ? dolu(D) : imza(D) !== M.imza; // the first time on this device, anything here is news
    if (!veri) Object.assign(M, { surum: 0, imza: null, kirli: dolu(D) || degisik });
    else if (surum === M.surum) M.kirli = degisik;
    else if (!degisik) uygula(veri, surum, imza(veri));
    else uygula(birlestir(ortakKisim(D), veri), surum, imza(veri));
    M.sonT = Date.now();
    metaSakla();
    if (M.kirli) await it();
  } catch {}
  durumYaz();
}

/* the server no longer knows the session (logged out elsewhere, password changed, deleted) */
function dusur() {
  clearTimeout(saat);
  Object.assign(M, { token: null, dustu: true, kirli: false, surum: null, imza: null });
  metaSakla();
  durumYaz();
  if (location.hash === '#hesap') hesapEkran();
}

export function hesapBasla() {
  addEventListener('online', () => M.kirli && it());
  addEventListener('pagehide', cikarken);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') cikarken();
    else if (M.token && Date.now() - sonCek > 30000) cek();
  });
  if (M.token) cek();
}

/* ---------------------------------------------------------------- what is shown */
const zaman = (x) => tarih(new Date(x), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
function durumMetni() {
  if (M.sorun === 'buyuk') return t('Verin 1 MB sınırını aştı, gönderilemedi. Lütfen bize yaz.');
  if (M.kirli) return navigator.onLine === false ? t('Bağlantı yok. Değişikliklerin bu cihazda bekliyor, bağlanınca gönderilir.') : t('Değişikliklerin gönderiliyor…');
  return M.sonT ? t('Kayıtların hesabında. Son eşitleme: {zaman}.', { zaman: zaman(M.sonT) }) : t('Henüz eşitlenmedi.');
}
function durumYaz() {
  const d = $('#hs-durum');
  if (d) d.textContent = durumMetni();
}

/* one line on the first screens for those without an account */
export const davetHtml = () =>
  M.token ? '' : `<a class="hs-davet" href="#hesap">${M.dustu ? t('Oturumun kapandı. <b>Yeniden giriş yap</b>') : t('Kayıtların her cihazda olsun: <b>Hesap aç ya da giriş yap</b>')}</a>`;
/* the profile sheet's block */
export const hesapOzetHtml = () =>
  `<div class="blok" style="gap:6px"><h3>${t('Hesap')}</h3>${
    M.token
      ? `<a class="dug ikn hs-adres" href="#hesap">${kac(M.eposta || t('Hesabım'))}</a><p class="kck sol">${durumMetni()}</p>`
      : `<a class="dug ikn" href="#hesap">${M.dustu ? t('Yeniden giriş yap') : t('Giriş yap ya da hesap aç')}</a><p class="kck sol">${t('Şart değil. Açarsan programın ve kayıtların her cihazda olur.')}</p>`
  }</div>`;

const NOT = () => `<div class="blok genis hs-not"><h2>${t('Verin')}</h2><p class="kck sol">${t('Programın ve kayıtların hesabında saklanır. Hesabını ve bütün verini istediğinde silebilirsin. Şifre sıfırlama henüz yok, bu yüzden yedek dosyası almayı unutma.')}</p><a class="hs-bag" href="#gizlilik">${t('Gizlilik')} ${OK}</a></div>`;
const HATA = {
  eposta: t('E-posta adresini kontrol et.'),
  sifre: t('Şifre en az 8, en çok 128 karakter olmalı.'),
  var: t('Bu e-postayla bir hesap var. Giriş yapmayı dene.'),
  giris: t('E-posta ya da şifre yanlış.'),
  cok: t('Çok fazla deneme oldu. 15 dakika sonra yeniden dene.'),
};
const BAG = t('Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.');
const OLMADI = t('Şu an olmadı. Biraz sonra yeniden dene.');
const epostaIyi = (e) => e.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(e);

/* a password field with its show/hide button */
const sifreAlan = (id, ad, ac, aria = '') =>
  `<div class="hs-alan"><label for="${id}">${ad}</label><div class="hs-sifre"><input id="${id}" type="password" autocomplete="${ac}" maxlength="128" required${aria}><button type="button" class="hs-goz" data-goz="${id}" aria-pressed="false" aria-label="${t('Şifreyi göster')}">${t('Göster')}</button></div></div>`;
function gozKur(k) {
  $$('[data-goz]', k).forEach((b) => {
    b.onclick = () => {
      const i = $('#' + b.dataset.goz, k);
      const ac = i.type === 'password';
      i.type = ac ? 'text' : 'password';
      b.textContent = ac ? t('Gizle') : t('Göster');
      b.setAttribute('aria-pressed', ac);
      b.setAttribute('aria-label', ac ? t('Şifreyi gizle') : t('Şifreyi göster'));
    };
  });
}
const hataYaz = (k, m) => {
  const h = $('.hs-hata', k);
  h.textContent = m;
  h.hidden = !m;
};

let sekme = 'giris';
let bilgi = '';
export function hesapEkran() {
  const b = bilgi;
  bilgi = '';
  if (M.token) return icerde(b);
  ek.innerHTML = `<section class="ekran hesap"><div class="blok genis"><h1>${t('Hesap')}</h1><p class="sol">${b ? kac(b) : M.dustu ? t('Oturumun kapandı. Yeniden giriş yap, kayıtların bu cihazda duruyor.') : t('Hesabınla programın ve kayıtların her cihazda açılır. Hesap şart değil.')}</p></div>
  <div class="blok genis">${bolumHtml(
    t('Giriş ya da yeni hesap'),
    [
      ['giris', t('Giriş yap')],
      ['kayit', t('Hesap aç')],
    ],
    sekme,
  )}
  <form class="blok hs-form" id="hs-form" novalidate>
    <div class="hs-alan"><label for="hs-eposta">${t('E-posta')}</label><input id="hs-eposta" type="email" autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false" maxlength="254" value="${kac(M.eposta || '')}" required></div>
    ${sifreAlan('hs-sifre', t('Şifre'), 'current-password', ' aria-describedby="hs-ipucu"')}
    <p class="kck sol" id="hs-ipucu"></p>
    <p class="hs-hata" role="alert" hidden></p>
    <button class="dug tam" id="hs-gonder" type="submit"></button>
  </form></div>${NOT()}</section>`;
  const f = $('#hs-form');
  const dugme = $('#hs-gonder');
  const kur = () => {
    const ac = sekme === 'kayit';
    $('#hs-sifre').autocomplete = ac ? 'new-password' : 'current-password';
    dugme.textContent = ac ? t('Hesap aç') : t('Giriş yap');
    $('#hs-ipucu').textContent = [
      ac ? t('Şifre en az 8 karakter olsun.') : '',
      dolu(D) ? (ac ? t('Bu cihazdaki kayıtların yeni hesabına taşınır.') : t('Bu cihazdaki kayıtların hesabındakilerle birleşir.')) : '',
    ]
      .filter(Boolean)
      .join(' ');
  };
  bolumKur((x) => {
    sekme = x;
    kur();
    hataYaz(f, '');
  });
  gozKur(f);
  kur();
  f.onsubmit = async (e) => {
    e.preventDefault();
    const eposta = $('#hs-eposta').value.trim();
    const sifre = $('#hs-sifre').value;
    const n = [...sifre].length;
    if (!epostaIyi(eposta)) return hataYaz(f, HATA.eposta);
    if (n < 8 || n > 128) return hataYaz(f, sekme === 'kayit' || n > 128 ? HATA.sifre : HATA.giris);
    hataYaz(f, '');
    dugme.disabled = true;
    dugme.textContent = t('Bekle…');
    try {
      const r = await istek(sekme, 'POST', { eposta, sifre }, null);
      if (r.kod === 200 || r.kod === 201) return await girisYap(r.j, sekme === 'kayit');
      hataYaz(f, HATA[r.j.hata] || OLMADI);
    } catch {
      hataYaz(f, BAG);
    }
    dugme.disabled = false;
    kur();
  };
}

async function girisYap(j, yeni) {
  clearTimeout(saat);
  metaSil();
  Object.assign(M, { token: j.token, eposta: j.eposta, surum: null, imza: null, kirli: false });
  metaSakla();
  await cek();
  D.tanis = true;
  sakla();
  bilgi = yeni ? t('Hesabın açıldı. Programın ve kayıtların artık hesabında.') : t('Giriş yaptın. Kayıtların eşitlendi.');
  if (location.hash === '#hesap') hesapEkran();
}

function icerde(b) {
  ek.innerHTML = `<section class="ekran hesap"><div class="blok genis"><h1>${t('Hesap')}</h1><p class="sol hs-adres">${kac(M.eposta || '')}</p>${b ? `<p class="onr art" role="status"><b>${kac(b)}</b></p>` : ''}</div>
  <div class="kutu genis"><h2>${t('Eşitleme')}</h2><p class="kck sol" id="hs-durum" aria-live="polite">${durumMetni()}</p><button class="dug ikn" id="hs-simdi">${t('Şimdi eşitle')}</button></div>
  <div class="ben-sat genis"><button id="hs-sifre-d">${t('Şifre değiştir')} ${OK}</button><button id="hs-cikis">${t('Çıkış yap')} ${OK}</button><button id="hs-sil">${t('Hesabı sil')} ${OK}</button></div>
  ${NOT()}</section>`;
  $('#hs-simdi').onclick = async () => {
    $('#hs-durum').textContent = t('Eşitleniyor…');
    await cek();
    await it();
    durumYaz();
  };
  $('#hs-sifre-d').onclick = sifreDegis;
  $('#hs-cikis').onclick = cikis;
  $('#hs-sil').onclick = hesapSil;
}

function sifreDegis() {
  tabaka(
    t('Şifre değiştir'),
    `<form class="blok hs-form" novalidate><input class="gizli" type="email" autocomplete="username" value="${kac(M.eposta || '')}" tabindex="-1" aria-hidden="true">
    ${sifreAlan('hs-eski', t('Şu anki şifren'), 'current-password')}${sifreAlan('hs-yeni', t('Yeni şifre'), 'new-password')}
    <p class="kck sol">${t('En az 8 karakter. Öteki cihazlarda yeniden giriş yapman gerekir.')}</p><p class="hs-hata" role="alert" hidden></p>
    <button class="dug tam" type="submit">${t('Şifreyi değiştir')}</button></form>`,
    (d, kapat) => {
      const f = $('form', d);
      gozKur(d);
      f.onsubmit = async (e) => {
        e.preventDefault();
        const yeni = $('#hs-yeni', d).value;
        if ([...yeni].length < 8 || [...yeni].length > 128) return hataYaz(f, t('Yeni şifre en az 8, en çok 128 karakter olmalı.'));
        const dg = $('[type="submit"]', f);
        dg.disabled = true;
        try {
          const r = await istek('sifre', 'POST', { eski: $('#hs-eski', d).value, yeni });
          if (r.kod === 204) {
            kapat();
            bilgi = t('Şifren değişti.');
            return hesapEkran();
          }
          if (r.kod === 401) return (kapat(), dusur());
          hataYaz(f, r.kod === 403 ? t('Şu anki şifren yanlış.') : r.kod === 400 ? t('Yeni şifre en az 8, en çok 128 karakter olmalı.') : HATA[r.j.hata] || OLMADI);
        } catch {
          hataYaz(f, BAG);
        }
        dg.disabled = false;
      };
    },
  );
}

function cikis() {
  tabaka(
    t('Çıkış yap'),
    `<p>${t('Bu cihazdaki programın ve kayıtların ne olsun?')}</p>${M.kirli ? `<div class="onr"><b>${t('Son değişikliklerin henüz gönderilmedi.')}</b>${t('Bu cihazdan silersen onlar kaybolur. İnternete bağlanıp biraz bekle ya da cihazda kalsın.')}</div>` : ''}
    <button class="dug tam" data-kalsin>${t('Çıkış yap, bu cihazda kalsın')}</button><button class="dug ikn tam" data-silsin>${t('Çıkış yap, bu cihazdan sil')}</button>
    <p class="kck sol">${t('Hesabındaki verin silinmez, yeniden giriş yapınca geri gelir.')}</p>`,
    (d, kapat) => {
      const git = async (sil) => {
        $$('button', d).forEach((x) => (x.disabled = true));
        if (M.kirli) await it();
        const tok = M.token;
        clearTimeout(saat);
        metaSil();
        try {
          await istek('cikis', 'POST', undefined, tok);
        } catch {}
        if (sil) {
          kapandi = true;
          try {
            localStorage.removeItem('kd-site');
          } catch {}
          location.replace(location.pathname + location.search);
          return;
        }
        kapat();
        bilgi = t('Çıkış yaptın. Kayıtların bu cihazda duruyor.');
        hesapEkran();
      };
      $('[data-kalsin]', d).onclick = () => git(false);
      $('[data-silsin]', d).onclick = () => git(true);
    },
  );
}

function hesapSil() {
  tabaka(
    t('Hesap silinsin mi?'),
    `<form class="blok hs-form" novalidate><p>${t('Hesabın ve sunucudaki bütün verin silinir. Geri gelmez.')}</p><p class="kck sol">${t('Bu cihazdaki kayıtlar kalır. Onları Gizlilik sayfasından silebilirsin.')}</p>
    <input class="gizli" type="email" autocomplete="username" value="${kac(M.eposta || '')}" tabindex="-1" aria-hidden="true">
    ${sifreAlan('hs-onay', t('Onaylamak için şifren'), 'current-password')}<p class="hs-hata" role="alert" hidden></p>
    <button class="dug tam hs-kirmizi" type="submit">${t('Hesabı ve verimi sil')}</button><button class="dug ikn tam" type="button" data-v>${t('Vazgeç')}</button></form>`,
    (d, kapat) => {
      const f = $('form', d);
      gozKur(d);
      $('[data-v]', d).onclick = kapat;
      f.onsubmit = async (e) => {
        e.preventDefault();
        const dg = $('[type="submit"]', f);
        dg.disabled = true;
        try {
          const r = await istek('hesap', 'DELETE', { sifre: $('#hs-onay', d).value });
          if (r.kod === 204) {
            clearTimeout(saat);
            metaSil();
            kapat();
            bilgi = t('Hesabın ve sunucudaki verin silindi.');
            return hesapEkran();
          }
          if (r.kod === 401) return (kapat(), dusur());
          hataYaz(f, r.kod === 403 ? t('Şifre yanlış.') : HATA[r.j.hata] || OLMADI);
        } catch {
          hataYaz(f, BAG);
        }
        dg.disabled = false;
      };
    },
  );
}
