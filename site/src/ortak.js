/* Shared by the screens: what is remembered, the one stage, the sheet from below, the small pieces, the line chart. */
import { HAREKETLER as H, GRUP, KAS } from './veri.js';
import { sahne } from './sahne.js';
import { tenKoy } from './maskot.js';
import { t, sayi, tarih as tarihD, DIL, YER } from './dil.js';
import { birimKaynak } from './birim.js';
import { kaliciSakla } from './kalici.js';

export const $ = (s, k = document) => k.querySelector(s);
export const $$ = (s, k = document) => [...k.querySelectorAll(s)];
export const ek = $('#ekran');
export const kac = (x) => String(x).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
export const yaz1 = (n) => sayi(n, { maximumFractionDigits: 1 });
/* the weekday names, Monday first: the Turkish ones as written, the others from the language's own calendar */
const gunler = (uzun, tr) => (DIL === 'tr' ? tr : [...Array(7)].map((_, i) => { // 5 January 2026 is a Monday
  const s = new Intl.DateTimeFormat(YER, { weekday: uzun ? 'long' : 'short' }).format(new Date(2026, 0, 5 + i)).replace(/\.$/, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}));
export const GUNAD = gunler(true, ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']);
export const GUNK = gunler(false, ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']);
export const tarih = (x, o = { day: 'numeric', month: 'long' }) => tarihD(new Date(x), o);
export const git = (x) => (location.hash = x);
export const tkr = (x) => (x.t[0] === x.t[1] ? String(x.t[0]) : x.t.join('-'));

/* what this browser remembers (with an account, hesap.js also keeps it on the server) */
export const D = { kim: 'boga', tanis: false, cevap: { seviye: 1, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] }, prog: null, sira: 0, oturum: null, gecmis: [], kilo: [], hnot: {} };
try {
  Object.assign(D, JSON.parse(localStorage.getItem('kd-site') || '{}'));
} catch {}
let saklaF = () => {
  try {
    const j = JSON.stringify(D);
    localStorage.setItem('kd-site', j);
    kaliciSakla(j); // and into the app's own file (kalici.js)
  } catch {}
};
/* kg/lb and cm/in follow D.birim (see birim.js) */
birimKaynak(() => D.birim);
export const sakla = () => saklaF();
/* a feature wraps the save (the account's sync): saklaSar((f0) => () => { ...; return f0(); }) */
export const saklaSar = (s) => (saklaF = s(saklaF));
/* the example log, only in this page's memory */
export const G = { ornek: null };
export const gecmis = () => G.ornek || D.gecmis;
export const sv = () => D.prog?.a.seviye || D.cevap.seviye;
export const ad = () => (D.kim === 'boga' ? 'Boğaç' : 'Selcen');

/* ---------------------------------------------------------------- small pieces */
export function plaka(n) {
  const p = [];
  for (let i = 0; i < 3; i++) p.push(`<rect x="${18 + i * 8}" y="${3 + i * 1.5}" width="6" height="${18 - i * 3}" rx="2"${i < n ? '' : ' fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"'}/>`);
  return `<svg viewBox="0 0 62 24" aria-hidden="true"><path d="M0 12h56" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".5"/><rect x="13" y="8" width="3" height="8" fill="currentColor" opacity=".7"/><g fill="var(--vurgu)">${p.join('')}</g></svg>`;
}
export const ZOR = ['', t('Kolay teknik'), t('Orta teknik'), t('Zor teknik')];
export const zorluk = (h) => `<span class="plk">${plaka(h.zor)}${ZOR[h.zor]}</span>`;
/* a move without an animation yet is shown by its main muscle lit on the standing figure */
const ilkKas = (h) => Object.keys(h.k).sort((a, b) => h.k[b] - h.k[a])[0];
export const kapak = (id, kim = D.kim) => `veri/k-${kim}-${H[id] && !H[id].oku ? 'kas' + ilkKas(H[id]) : id}.webp`;
export const ARKAK = [5, 8, 9, 12, 13, 14, 15, 16, 20, 21, 24, 26, 27]; // muscles seen from behind
export const aciKas = (h) => (ARKAK.includes(+ilkKas(h)) ? 2.75 : 0.35);
export const kucuk = (id) => `<img class="kcr" src="${kapak(id)}" alt="" width="56" height="56" loading="lazy">`;
/* a row of round pictures, with how many more there are */
export const dizi = (l, en = 6) => `<span class="dizi" aria-hidden="true">${l.slice(0, l.length > en ? en - 1 : en).map(kucuk).join('')}${l.length > en ? `<span class="say">+${l.length - en + 1}</span>` : ''}</span>`;
/* a move's card */
const OYNA = '<i><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg></i>';
export const kart = (h) => `<a class="kart" href="#hareket-${h.id}"><span class="kart-r"><img src="${kapak(h.id)}" alt="" width="420" height="420" loading="lazy">${h.oku ? OYNA : ''}</span><span><b>${kac(t(h.ad))}</b><span class="kck sol">${anaKas(h)}</span></span></a>`;
/* tabs inside a page */
export const bolumHtml = (ad, l, sec) => `<div class="ikili bolum" role="tablist" aria-label="${ad}">${l.map(([k, x]) => `<button role="tab" data-bolum="${k}" aria-selected="${k === sec}">${x}</button>`).join('')}</div>`;
export const bolumKur = (f, k = ek) => $$('[data-bolum]', k).forEach((b) => {
  b.onclick = () => {
    $$('[data-bolum]', k).forEach((x) => x.setAttribute('aria-selected', x === b));
    f(b.dataset.bolum);
  };
});

/* the two or three muscles a move is mainly for */
export const anaKas = (h) => Object.keys(h.k).filter((k) => h.k[k] === 1).map((k) => t(KAS[k])).join(', ');
export const TIK = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7"/></svg>';
export const OK = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

/* ---------------------------------------------------------------- the stage, moved from screen to screen */
export let S = null;
const cv = document.createElement('canvas');
export function sahneKur(yer, id, pay, bosKas = 0, ayir = false, etkSay = 0) {
  if (!yer) return null;
  if (cv.parentNode !== yer) yer.prepend(cv);
  yer.classList.remove('hazir');
  const af = $('.afis', yer); // the figure stands under the poster line, however long it is
  if (af) yer.style.setProperty('--us', af.offsetTop + af.offsetHeight - 4 + 'px');
  try {
    S ??= sahne(cv);
    tenKoy(D.ten);
  } catch {
    $('.bilgi', yer)?.replaceChildren(t('Bu cihazda 3B açılamadı, resim gösteriliyor.'));
    return null;
  }
  cv.style.touchAction = 'pan-y';
  Object.assign(S.st, { acik: true, elle: null, olay: null, dokun: null, kas: true, hiz: 1, bosKas, ayir, etkSay, etk: etkSay ? etiketKur(yer) : null, dur: matchMedia('(prefers-reduced-motion: reduce)').matches });
  const kim = D.kim;
  S.goster(kim, id, pay)
    .then(() => {
      if (yer.contains(cv) && D.kim === kim) requestAnimationFrame(() => requestAnimationFrame(() => yer.classList.add('hazir')));
    })
    .catch(() => $('.bilgi', yer)?.replaceChildren(t('Model yüklenemedi. Bağlantını kontrol edip sayfayı yenile.')));
  return S;
}
export const sahneDur = () => {
  document.body.classList.remove('sahne-buyuk'); // the session's full-screen stage ends with the screen
  if (S) S.orb.enableZoom = false;
  return S && Object.assign(S.st, { acik: false, olay: null, dokun: null, bosKas: 0, etk: null });
};
/* the muscles' names on the stage: a dot on the skin, the name in a column at the side, a thin line between them */
function etiketKur(yer) {
  $$('.etk, .etk-c', yer).forEach((x) => x.remove());
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'etk-c');
  yer.append(svg);
  const el = {};
  return (l0) => {
    /* the canvas may sit lower than the stage (room for the header): its points are moved into the stage's frame */
    const cv = $('canvas', yer);
    const o = cv ? cv.getBoundingClientRect() : null;
    const q = yer.getBoundingClientRect();
    const l = o ? l0.map((z) => ({ ...z, x: z.x + o.left - q.left, y: z.y + o.top - q.top })) : l0;
    const w = yer.clientWidth;
    const h = yer.clientHeight;
    const ust = 70;
    /* the right column stops above the "Kaslar" button */
    const altY = [h - 66, h - 104];
    /* each side's names in the order of their dots, at least 30 px apart, inside the free band */
    const yan = { 0: [], 1: [] };
    /* the view buttons on the right edge of a stage (the session): every name goes to the left */
    const tekYan = !!$('[data-aci]', yer);
    const sagMi = (x) => !tekYan && x > w / 2;
    for (const z of l) if (z.gor) yan[sagMi(z.x) ? 1 : 0].push(z);
    const yer1 = {};
    for (const k of [0, 1]) {
      const alt = altY[k];
      const a = yan[k].sort((p, q) => p.y - q.y);
      let y0 = ust;
      for (const z of a) {
        y0 = Math.max(y0, Math.min(alt, z.y));
        yer1[z.id] = y0;
        y0 += 30;
      }
      /* pushed past the bottom: shift the lot up */
      const asim = a.length ? yer1[a[a.length - 1].id] - alt : 0;
      if (asim > 0) for (const z of a) yer1[z.id] = Math.max(ust, yer1[z.id] - asim);
    }
    let cz = '';
    for (const { id, ana, x, y, gor } of l) {
      const e = (el[id] ||= Object.assign(document.createElement('span'), { className: 'etk', innerHTML: `<i></i><b>${t(KAS[id])}</b>` }));
      if (!e.isConnected) yer.append(e);
      e.hidden = !gor;
      e.classList.toggle('yar', !ana);
      if (!gor) continue;
      const sag = sagMi(x);
      const ly = yer1[id];
      e.classList.toggle('sag', sag);
      e.style.setProperty('--x', x.toFixed(1) + 'px');
      e.style.setProperty('--y', y.toFixed(1) + 'px');
      e.style.setProperty('--ly', ly.toFixed(1) + 'px');
      const lx = sag ? w - 14 - e.lastChild.offsetWidth : 14 + e.lastChild.offsetWidth;
      cz += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(sag ? lx - 10 : lx + 10).toFixed(1)} ${ly.toFixed(1)}H${lx.toFixed(1)}" class="${ana ? '' : 'yar'}"/>`;
    }
    svg.innerHTML = cz;
    for (const id in el) if (!l.some((z) => String(z.id) === id && z.gor)) el[id].hidden = true;
  };
}
export const sahneHtml = (resim, ic = '', sinif = '') => `<div class="sahne ${sinif}" id="sahne"><img src="${kapak(resim)}" alt="" width="420" height="420"><span class="bilgi">${t('3B model yükleniyor (3 MB)')}</span>${ic}</div>`;
export const aciHtml = `<button class="cip" data-aci="0">${t('Ön')}</button><button class="cip" data-aci="1.57">${t('Yan')}</button><button class="cip" data-aci="3.14">${t('Arka')}</button>`;
export const aciKur = (k = ek) => $$('[data-aci]', k).forEach((b) => (b.onclick = () => S?.bak(+b.dataset.aci)));

/* ---------------------------------------------------------------- the sheet from below */
export function tabaka(baslik, ic, kur) {
  const d = document.createElement('dialog');
  d.className = 'tabaka';
  d.innerHTML = `<div class="tbk-ust"><h2>${baslik}</h2><button class="yuv" data-kapat aria-label="${t('Kapat')}"><svg class="ik" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="tbk-ic">${ic}</div>`;
  document.body.append(d);
  const kapat = () => d.close();
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (e) => e.target === d && kapat());
  $('[data-kapat]', d).onclick = kapat;
  kur?.(d, kapat);
  d.showModal();
  return d;
}
addEventListener('hashchange', () => $$('dialog').forEach((d) => d.close()));

/* bars per group, with the week's line where there is one */
export function hacimHtml(v, hdf) {
  const en = Math.max(hdf * 1.6, ...Object.values(v), 1);
  return `<div class="hacim">${Object.entries(GRUP).map(([g, x]) => `<div><b>${t(x.ad)}</b><span class="ray"><i class="${g !== 'karin' && v[g] < hdf ? 'az' : ''}" style="width:${(v[g] / en) * 100}%"></i>${g === 'karin' ? '' : `<u style="left:${(hdf / en) * 100}%"></u>`}</span><span class="kck say">${t('{n} set', { n: yaz1(v[g]) })}</span></div>`).join('')}</div>`;
}
/* muscle weights turned into light */
export const isik = (k, en) => Object.fromEntries(Object.entries(k).map(([i, v]) => [i, Math.min(1, v / en)]));

/* ---------------------------------------------------------------- one line over time, read by finger or mouse */
export function grafik(yer, l, birim) {
  const w = Math.max(260, yer.clientWidth);
  const h = 190;
  const [sol, sag, ust, alt] = [44, 16, 22, 26];
  const min = Math.min(...l.map((x) => x.v));
  const max = Math.max(...l.map((x) => x.v));
  const ara = Math.max(max - min, max * 0.08, 1);
  const a = Math.max(0, min - ara * 0.25);
  const u = max + ara * 0.2;
  const [t0, t1] = [l[0].t, l[l.length - 1].t];
  const x = (t) => (t1 === t0 ? (sol + w - sag) / 2 : sol + ((t - t0) / (t1 - t0)) * (w - sol - sag));
  const y = (v) => ust + (1 - (v - a) / (u - a)) * (h - ust - alt);
  const iz = [a + (u - a) * 0.1, (a + u) / 2, a + (u - a) * 0.9].map((v) => Math.round(v * 2) / 2);
  const son = l[l.length - 1];
  yer.innerHTML = `<svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t('{n} kayıt, {a} {u} ile başladı, {b} {u} oldu', { n: l.length, a: yaz1(l[0].v), b: yaz1(son.v), u: birim })}">
    ${[...new Set(iz)].map((v) => `<path d="M${sol} ${y(v)}H${w - sag}" class="gr-iz"/><text x="${sol - 8}" y="${y(v) + 4}" text-anchor="end">${yaz1(v)}</text>`).join('')}
    <text x="${sol}" y="${h - 6}">${tarih(t0, { day: 'numeric', month: 'short' })}</text>${t1 > t0 ? `<text x="${w - sag}" y="${h - 6}" text-anchor="end">${tarih(t1, { day: 'numeric', month: 'short' })}</text>` : ''}
    <path class="gr-ck" d="M${l.map((p) => `${x(p.t).toFixed(1)} ${y(p.v).toFixed(1)}`).join('L')}"/>
    ${l.map((p) => `<circle cx="${x(p.t).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4.500"/>`).join('')}
    <text class="gr-son" x="${Math.min(w - sag, x(son.t))}" y="${y(Math.max(...l.slice(-2).map((p) => p.v))) - 11}" text-anchor="${t1 === t0 ? 'middle' : 'end'}">${yaz1(son.v)} ${birim}</text>
    <g class="gr-im" visibility="hidden"><path d="M0 ${ust - 8}V${h - alt}"/><circle r="6"/></g></svg><div class="gr-ip" hidden></div>`;
  const im = $('.gr-im', yer);
  const ip = $('.gr-ip', yer);
  const bak = (e) => {
    const r = yer.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * w;
    const p = l.reduce((b, q) => (Math.abs(x(q.t) - mx) < Math.abs(x(b.t) - mx) ? q : b));
    im.setAttribute('visibility', 'visible');
    $('path', im).setAttribute('transform', `translate(${x(p.t)} 0)`);
    $('circle', im).setAttribute('cx', x(p.t));
    $('circle', im).setAttribute('cy', y(p.v));
    ip.hidden = false;
    ip.innerHTML = `<b>${yaz1(p.v)} ${birim}</b>${p.ek ? `<span>${kac(p.ek)}</span>` : ''}<span>${tarih(p.t)}</span>`;
    ip.style.left = Math.max(0, Math.min(r.width - ip.offsetWidth, (x(p.t) / w) * r.width - ip.offsetWidth / 2)) + 'px';
  };
  const cik = () => {
    im.setAttribute('visibility', 'hidden');
    ip.hidden = true;
  };
  yer.onpointermove = yer.onpointerdown = bak;
  yer.onpointerleave = cik;
}
