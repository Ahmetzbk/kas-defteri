/* The app's languages. Turkish is the source text: t('Antrenmana başla') looks the Turkish up in the chosen language's
   table (src/dil/*.js, one file per part of the app, each { en: {...}, es: {...}, de: {...}, pt: {...}, fr: {...} }),
   falls back to English, then to the Turkish itself, so an untranslated text still shows.
   Values: a string with {name} holes, or a function of the values for plurals and word order:
     t('{n} hareket', { n })   with   en: { '{n} hareket': (v) => (v.n === 1 ? '1 exercise' : `${v.n} exercises`) }
   The choice: the user's pick (localStorage 'kd-dil'), else the phone's language if we have it, else English.
   A test in a driven browser keeps Turkish unless it picks a language. */
import TABLOLAR from './dil/hepsi.js';

export const DILLER = [
  ['tr', 'Türkçe'],
  ['en', 'English'],
  ['es', 'Español'],
  ['de', 'Deutsch'],
  ['pt', 'Português'],
  ['fr', 'Français'],
];
const VAR = DILLER.map((d) => d[0]);
/* the locale for numbers and dates */
const YEREL = { tr: 'tr-TR', en: 'en-US', es: 'es-ES', de: 'de-DE', pt: 'pt-BR', fr: 'fr-FR' };

function sec() {
  try {
    const k = localStorage.getItem('kd-dil');
    if (VAR.includes(k)) return k;
  } catch {}
  if (typeof navigator === 'undefined' || navigator.webdriver) return 'tr';
  for (const x of navigator.languages || [navigator.language || 'en']) {
    const k = String(x).slice(0, 2).toLowerCase();
    if (VAR.includes(k)) return k;
  }
  return 'en';
}

export const DIL = sec();
export const YER = YEREL[DIL];
const TABLO = TABLOLAR[DIL] || {};
const EN = TABLOLAR.en || {};

export function t(s, v) {
  let r = DIL === 'tr' ? s : (TABLO[s] ?? EN[s] ?? s);
  if (typeof r === 'function') r = r(v || {});
  return v ? String(r).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)) : r;
}

/* numbers and dates in the chosen language */
export const sayi = (n, o) => new Intl.NumberFormat(YER, o).format(n);
export const tarih = (d, o) => new Intl.DateTimeFormat(YER, o).format(d);

export function dilKoy(k) {
  try {
    localStorage.setItem('kd-dil', k);
  } catch {}
  location.reload();
}

/* the static page: elements marked data-t get their text, data-t-aria their label */
export function sayfaCevir(kok = document) {
  document.documentElement.lang = DIL;
  if (DIL === 'tr') return;
  if (kok === document) {
    /* the app's name outside Turkish: Boga (the tab, the home-screen name and the install manifest) */
    document.title = t('Kas Defteri');
    document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', t('Kas Defteri'));
    document.querySelector('link[rel="manifest"]')?.setAttribute('href', '/manifest-en.webmanifest');
  }
  kok.querySelectorAll('[data-t]').forEach((x) => {
    const n = [...x.childNodes].reverse().find((c) => c.nodeType === 3 && c.textContent.trim());
    if (n) n.textContent = t(n.textContent.trim());
  });
  kok.querySelectorAll('[data-t-aria]').forEach((x) => x.setAttribute('aria-label', t(x.getAttribute('aria-label'))));
}
