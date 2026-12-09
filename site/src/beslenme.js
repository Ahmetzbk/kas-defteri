/* Beslenme: what was eaten, written in plain words ("1 muz, 2 yumurta"), the day against a target, the target sheet,
   and the small card on Bugün. The reading and the numbers are in yemek.js; the foods in besin-veri.js.
   Tone: neutral. Over the target is not red and is not scolded; nothing counts days of eating less. */
import { BESINLER } from './besin-veri.js';
import { yerli } from './yerli.js';
import { yemekCoz, besinBul, hesapla, miktarYaz, birimAd, adimla, porsiyonG, hedefHesap, gunAnahtar, gunKaydir, anahtarT, ogunSaat, OGUN, gunToplam, enCok, yemekKirp, AKTIVITE, ogunlerimListe, ogunlerimKirp, ogunKopya, suToplam, OGUNLERIM_EN } from './yemek.js';
import { kodTemiz, offAdres, offCevap, kodluBesin } from './barkod.js';
import { $, $$, ek, kac, D, sakla, tabaka, TIK } from './ortak.js';
import { t, sayi, tarih, YER } from './dil.js';
import { agB, agYaz, boyYaz, kgdan, kgya, kgGir, kgMetin, lbMi, inMi, ftInCm, cmFtIn } from './birim.js';
import { sesVar, dinle } from './ses.js';
import { CapacitorBarcodeScanner, CapacitorBarcodeScannerTypeHint, CapacitorBarcodeScannerScanOrientation } from '@capacitor/barcode-scanner';
import { fotoKur } from './fotokalori.js';
import { harcamaTahmin, eksikMetin } from './harcama.js';

const sayiYaz = (n) => sayi(Math.round(n));
const yaz1 = (n) => sayi(n, { maximumFractionDigits: 1 });
/* a food's or meal's name for the page: translated when it is one we know, escaped */
const adK = (a) => kac(t(a));
/* a macro's name with a capital, from the lower case key ("yağ") so the capital word is not a key of its own */
const mak = (k) => t(k).charAt(0).toLocaleUpperCase(YER) + t(k).slice(1);
const gYaz = (n) => yaz1(Math.round(n * 10) / 10);
export const DIYETISYEN = t('Tahmini, genel bilgidir. Hamilelik, emzirme, bir hastalık ya da yeme bozukluğu geçmişi varsa bir diyetisyene danış.');
const IK_SIL = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13M10 11v6M14 11v6"/></svg>';
const IK_GERI = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const IK_ILERI = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const IK_FOTO = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const IK_BARKOD = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V5h3M18 5h3v3M21 16v3h-3M6 19H3v-3M8 9v6M11 9v6M14 9v6M17 9v6"/></svg>';

/* ---------------------------------------------------------------- data */
const bugunK = () => gunAnahtar(Date.now());
const kendi = () => D.kendiBesin || {};
const bul = (id) => besinBul(id, BESINLER, kendi());
export const sonKilo = () => {
  const l = [...(D.kilo || [])].sort((a, b) => a.t - b.t);
  return l.length ? l[l.length - 1].kg : null;
};
export const hedef = () => hedefHesap(D.beden, sonKilo());
const gunListe = (k) => D.yemek?.[k] || [];
let sonT = 0;
/* an entry's key: when it was written, never twice the same */
const yeniT = () => (sonT = Math.max(Date.now(), sonT + 1));
function ekle(k, l) {
  D.yemek ||= {};
  D.yemek[k] = [...gunListe(k), ...l].sort((a, b) => a.t - b.t);
  D.yemek = yemekKirp(D.yemek);
  sakla();
}
function sil(k, t) {
  const l = gunListe(k);
  const e = l.find((x) => x.t === t);
  if (!e) return null;
  const kalan = l.filter((x) => x.t !== t);
  if (kalan.length) D.yemek[k] = kalan;
  else delete D.yemek[k];
  D.yemekSil = [...(D.yemekSil || []), t].slice(-1000); // so a merge does not bring it back
  sakla();
  return e;
}
function geriKoy(k, e) {
  D.yemekSil = (D.yemekSil || []).filter((t) => t !== e.t);
  ekle(k, [e]);
}
const kayitYap = (x, ogun) => ({ t: yeniT(), ogun, ad: x.ad, besin: x.besin, miktar: x.miktar, birim: x.birim, g: x.g, k: x.k, p: x.p, c: x.c, y: x.y });

/* ---------------------------------------------------------------- the day's numbers */
function halka(top, h, r = 52) {
  const c = 2 * Math.PI * r;
  const o = h ? Math.min(1, top.k / h.kcal) : 0;
  const w = r * 2 + 14;
  return `<svg class="bsl-halka" viewBox="0 0 ${w} ${w}" width="${w}" height="${w}" aria-hidden="true"><circle cx="${w / 2}" cy="${w / 2}" r="${r}" class="iz"/>${o > 0 ? `<circle cx="${w / 2}" cy="${w / 2}" r="${r}" class="dolu" stroke-dasharray="${(o * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${w / 2} ${w / 2})"/>` : ''}</svg>`;
}
const cubuk = (ad, v, hdf, sinif) =>
  `<div class="bsl-mak ${sinif}"><span>${ad}</span><b class="say">${gYaz(v)}${hdf ? ` / ${hdf}` : ''} g</b>${hdf ? `<span class="bsl-ray" aria-hidden="true"><i style="width:${Math.min(100, (v / hdf) * 100).toFixed(1)}%"></i></span>` : ''}</div>`;
function ozetHtml(top, h) {
  const fark = h ? h.kcal - top.k : 0;
  return `<div class="bsl-ozet-ic">
      <div class="bsl-halka-k" role="img" aria-label="${h ? `${sayiYaz(top.k)} / ${sayiYaz(h.kcal)} kcal` : `${sayiYaz(top.k)} kcal`}">${halka(top, h)}<div class="bsl-halka-y"><b class="say">${sayiYaz(top.k)}</b><small>${h ? `/ ${sayiYaz(h.kcal)} kcal` : 'kcal'}</small></div></div>
      <div class="bsl-maklar">${cubuk(mak('protein'), top.p, h?.p, 'p')}${cubuk(mak('karbonhidrat'), top.c, h?.c, 'c')}${cubuk(mak('yağ'), top.y, h?.y, 'y')}</div>
    </div>
    ${h ? `<p class="kck sol say">${fark >= 0 ? t('Kalan {n} kcal.', { n: sayiYaz(fark) }) : t('Hedefin {n} kcal üstü.', { n: sayiYaz(-fark) })} ${t('Hedef tahminidir.')}</p>` : `<p class="kck sol">${t('Boyun, yaşın ve kilonla tahmini bir günlük hedef çıkar.')}</p><button class="dug ikn" data-hedef>${t('Hedefimi hesapla')}</button>`}`;
}

/* ---------------------------------------------------------------- the input and what it read */
/* the words typed, the choices made for unknown ones and the amounts changed, kept while the page is open */
const GIR = {}; // id → { metin, l, ogun, secim: { ham → besin id } }
const yeniDurum = () => ({ metin: '', l: [], ogun: null, secim: {} });
export const girdiHtml = (id, kucuk = false, barkod = false) => `<form class="bsl-gir${kucuk ? ' kucuk' : ''}" id="${id}" autocomplete="off" novalidate>
    <label for="${id}-i" class="${kucuk ? 'gizli' : 'bsl-et'}">${t('Ne yedin?')}</label>
    <div class="bsl-satir"><input id="${id}-i" type="text" inputmode="text" enterkeyhint="done" placeholder="${t('Örn. 1 muz, 2 yumurta')}" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="${id}-ip">${sesVar() ? `<button class="yuv bsl-mik" type="button" aria-pressed="false" aria-label="${t('Sesle söyle')}"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>` : ''}<button class="dug" type="submit">${t('Ekle')}</button></div>
    ${barkod ? '<div class="bsl-arac">' : ''}<p class="kck sol bsl-ip" id="${id}-ip">${sesVar() ? t('Yaz ya da mikrofona söyle: “iki yumurta bir muz”.') : t('Virgülle ayır.')} ${t('Miktar yazmazsan 1 porsiyon sayılır.')}</p>${barkod ? `<button type="button" class="cip bsl-bk-ac">${IK_BARKOD}${t('Barkod')}</button><button type="button" class="cip bsl-foto-ac" hidden>${IK_FOTO}${t('Fotoğraf')}</button></div>` : ''}
    <div class="bsl-on" id="${id}-on"></div>
    <p class="bsl-durum" id="${id}-d" role="status" aria-live="polite"></p>
  </form>`;

function oku(s) {
  s.l = yemekCoz(s.metin, BESINLER, kendi()).map((x) => {
    const id = s.secim[x.ham];
    const b = id && bul(id);
    if (!b) return x;
    const birim = x.birim === 'porsiyon' ? b.ol?.[0]?.[0] || 'porsiyon' : x.birim;
    return { ...x, besin: b.id, ad: b.ad, birim, ...hesapla(b, x.miktar, birim) };
  });
}
function onHtml(s, id) {
  if (!s.l.length) return '';
  const tanin = s.l.filter((x) => x.besin);
  const top = gunToplam(tanin);
  const ogun = s.ogun || ogunSaat(Date.now());
  return `<ul class="bsl-onl" aria-label="${t('Okunan besinler')}">${s.l
    .map((x, i) =>
      x.besin
        ? `<li class="bsl-o"><div class="bsl-o1"><b>${adK(x.ad)}</b><span class="say">${sayiYaz(x.k)} kcal</span></div>
        <div class="bsl-o2"><button type="button" class="yuv" data-az="${i}" aria-label="${t('{ad}: azalt', { ad: adK(x.ad) })}">−</button><span class="say" aria-live="polite">${kac(miktarYaz(x.miktar, x.birim))}${x.birim !== 'g' && x.birim !== 'ml' && x.birim !== 'kcal' ? ` <small>${gYaz(x.g)} g</small>` : ''}</span><button type="button" class="yuv" data-cok="${i}" aria-label="${t('{ad}: artır', { ad: adK(x.ad) })}">+</button><button type="button" class="yuv bsl-x" data-cikar="${i}" aria-label="${t('{ad}: listeden çıkar', { ad: adK(x.ad) })}"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></li>`
        : `<li class="bsl-o yok"><div class="bsl-o1"><b>“${kac(x.ham)}”</b><span class="sol">${t('bulunamadı')}</span></div>
        ${x.adaylar.length ? `<p class="kck sol">${t('Bunu mu demek istedin?')}</p><div class="bsl-aday">${x.adaylar.map((a) => bul(a)).filter(Boolean).map((b) => `<button type="button" class="cip" data-aday="${i}" data-id="${kac(b.id)}">${adK(b.ad)}</button>`).join('')}</div>` : ''}
        <div class="bsl-o2"><button type="button" class="cip" data-kendi="${i}">${t('Kendi besinini ekle')}</button><button type="button" class="yuv bsl-x" data-cikar="${i}" aria-label="${t('{ad}: listeden çıkar', { ad: `“${kac(x.ham)}”` })}"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></li>`,
    )
    .join('')}</ul>
    ${tanin.length ? `<div class="ikili bsl-ogun-sec" role="group" aria-label="${t('Öğün')}">${OGUN.map(([k, ad]) => `<button type="button" data-ogun="${k}" aria-pressed="${k === ogun}">${ad}</button>`).join('')}</div>` : ''}
    <p class="kck say bsl-on-top">${tanin.length ? t('Eklenecek: {k} · protein {p} g.', { k: `<b>${sayiYaz(top.k)} kcal</b>`, p: gYaz(top.p) }) : t('Eklenecek besin yok.')}${tanin.length < s.l.length ? ' ' + t('Bulunamayanlar eklenmez.') : ''}${tanin.length ? ' ' + t('Ekledikten sonra üstüne dokunup gramını ya da kalorisini yazabilirsin.') : ''}</p>`;
}
/* the form: reads as one types, ± and choices on what was read, adds on Ekle; `sonra(mesaj, geri)` redraws the owner */
export function girdiKur(f, gunF, sonra) {
  if (!f) return;
  const id = f.id;
  const s = (GIR[id] ||= yeniDurum());
  const inp = $('input', f);
  const on = $('.bsl-on', f);
  const ciz = () => {
    on.innerHTML = onHtml(s, id);
    on.hidden = !s.l.length;
  };
  inp.value = s.metin;
  ciz();
  let saat = 0;
  inp.addEventListener('input', () => {
    clearTimeout(saat);
    saat = setTimeout(() => {
      s.metin = inp.value;
      oku(s);
      ciz();
    }, 120);
  });
  /* the microphone: what is heard goes into the box after what was there; nothing is added until Ekle */
  const mik = $('.bsl-mik', f);
  let durdur = null;
  if (mik) mik.onclick = () => {
    if (durdur) return durdur();
    const once = inp.value.trim();
    const birles = (t) => (once ? `${once}, ${t}` : t);
    const durum = $('.bsl-durum', f);
    mik.setAttribute('aria-pressed', 'true');
    mik.setAttribute('aria-label', t('Dinlemeyi bitir'));
    durum.textContent = t(yerli() ? 'Dinliyorum… Söylediğin, telefonun ses tanıma hizmetine gider.' : 'Dinliyorum… Söylediğin, tarayıcının ses tanıma hizmetine gider.');
    durdur = dinle({
      ara: (t) => (inp.value = birles(t)),
      son: (t) => {
        inp.value = birles(t);
        s.metin = inp.value;
        oku(s);
        ciz();
      },
      bitti: (hata) => {
        durdur = null;
        mik.setAttribute('aria-pressed', 'false');
        mik.setAttribute('aria-label', t('Sesle söyle'));
        if (hata) inp.value = once;
        durum.textContent = hata || (s.l.length ? t('Bak, doğruysa Ekle’ye bas.') : '');
      },
    });
  };
  /* a food put into the box as "1 <its name>" (without the marks that cut a line), the reading tied to it; added on
     Ekle as usual */
  const koy = (b, m) => {
    const metin = `1 ${String(t(b.ad))
      .replace(/[,;+&]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()}`;
    const once = inp.value.trim().replace(/,\s*$/, '');
    inp.value = once ? `${once}, ${metin}` : metin;
    s.metin = inp.value;
    s.secim[metin] = b.id;
    oku(s);
    ciz();
    $('.bsl-durum', f).textContent = `${m || t('{ad} bulundu.', { ad: t(b.ad) })} ${t('Bak, doğruysa Ekle’ye bas.')}`;
  };
  const bk = $('.bsl-bk-ac', f);
  if (bk) bk.onclick = () => barkodAc(koy);
  fotoKur($('.bsl-foto-ac', f), (l) => {
    if (!l.length) return;
    const yeni = l.map((x) => kayitYap(x, s.ogun || ogunSaat(Date.now())));
    ekle(gunF(), yeni);
    const top = gunToplam(yeni);
    sonra(t('{n} besin eklendi, {k} kcal.', { n: yeni.length, k: sayiYaz(top.k) }));
  });
  on.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.ogun) s.ogun = d.ogun;
    else if (d.az || d.cok) {
      const x = s.l[+(d.az ?? d.cok)];
      x.miktar = adimla(x.birim, x.miktar, d.az ? -1 : 1);
      Object.assign(x, hesapla(bul(x.besin), x.miktar, x.birim));
    } else if (d.cikar) {
      const x = s.l[+d.cikar];
      s.l.splice(+d.cikar, 1);
      /* the words go too, so typing on does not bring it back */
      s.metin = inp.value = s.l.map((z) => z.ham).join(', ');
      if (!s.l.length) inp.focus();
      $('.bsl-durum', f).textContent = t('{ad} çıkarıldı.', { ad: x.besin ? t(x.ad) : x.ham });
    } else if (d.aday) {
      const x = s.l[+d.aday];
      s.secim[x.ham] = d.id;
      oku(s);
    } else if (d.kendi) return kendiBesinAc(s.l[+d.kendi], (yeni) => {
      s.secim[s.l[+d.kendi].ham] = yeni.id;
      oku(s);
      ciz();
    });
    else return;
    ciz();
    if (d.az || d.cok) $(`[data-${d.az ? 'az' : 'cok'}="${d.az ?? d.cok}"]`, on)?.focus();
  });
  f.onsubmit = (e) => {
    e.preventDefault();
    clearTimeout(saat);
    if (s.metin !== inp.value) {
      s.metin = inp.value;
      oku(s);
    }
    const l = s.l.filter((x) => x.besin);
    const durum = $('.bsl-durum', f);
    if (!l.length) {
      durum.textContent = s.l.length ? t('Listede bulamadım. Bir aday seç ya da kendi besinini ekle.') : `${t('Önce ne yediğini yaz.')} ${t('Örn. 1 muz, 2 yumurta')}.`;
      ciz();
      return inp.focus();
    }
    const k = gunF();
    const ogun = s.ogun || ogunSaat(Date.now());
    const yeni = l.map((x) => kayitYap(x, ogun));
    ekle(k, yeni);
    const kalan = s.l.filter((x) => !x.besin);
    GIR[id] = { ...yeniDurum(), metin: kalan.map((x) => x.ham).join(', ') };
    if (kalan.length) oku(GIR[id]);
    const top = gunToplam(yeni);
    sonra(`${yeni.length === 1 ? t('{ad} eklendi, {k} kcal.', { ad: adK(yeni[0].ad), k: sayiYaz(top.k) }) : t('{n} besin eklendi, {k} kcal.', { n: yeni.length, k: sayiYaz(top.k) })}${kalan.length ? ' ' + t('Bulunamayanlar kutuda kaldı.') : ''}`);
  };
}

/* one's own food: a name, the kcal and protein of a portion (kept per 100 g with a 100 g portion, so the numbers stay as typed) */
function kendiBesinAc(x, sonra, ek = {}) {
  const ad0 = String(x?.ham || '')
    .replace(/^\s*[\d.,½¼¾/]+\s*/, '')
    .trim();
  tabaka(
    t('Kendi besinin'),
    `<form class="blok bsl-form" novalidate>
      <div class="bsl-alan"><label for="kb-ad">${t('Adı')}</label><input id="kb-ad" maxlength="60" autocomplete="off" value="${kac(ad0)}" required></div>
      <div class="bsl-iki-alan"><div class="bsl-alan"><label for="kb-k">${t('Kalori, 1 porsiyon')}</label><div class="bsl-birimli"><input id="kb-k" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="250"><i>kcal</i></div></div>
      <div class="bsl-alan"><label for="kb-p">${t('Protein, 1 porsiyon')}</label><div class="bsl-birimli"><input id="kb-p" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="10"><i>g</i></div></div></div>
      <p class="kck sol">${t('Paketin üstündeki ya da tarifinin değerlerini yaz. Sonra “1 {ad}” yazınca bu sayılır.', { ad: kac(ad0 || t('besinim')) })}</p>
      <p class="bsl-hata" role="alert" hidden></p>
      <button class="dug tam" type="submit">${t('Kaydet ve ekle')}</button></form>`,
    (d, kapat) => {
      const f = $('form', d);
      f.onsubmit = (e) => {
        e.preventDefault();
        const ad = $('#kb-ad', d).value.trim();
        const k = parseFloat($('#kb-k', d).value.replace(',', '.'));
        const p = parseFloat(($('#kb-p', d).value || '0').replace(',', '.'));
        const h = $('.bsl-hata', d);
        const yanlis = !ad ? ['#kb-ad', t('Bir ad yaz.')] : !(k >= 0 && k <= 3000) ? ['#kb-k', t('Kaloriyi 0 ile 3000 arasında yaz.')] : !(p >= 0 && p <= 300) ? ['#kb-p', t('Proteini 0 ile 300 gram arasında yaz.')] : null;
        $$('input', d).forEach((i) => i.removeAttribute('aria-invalid'));
        if (yanlis) {
          h.textContent = yanlis[1];
          h.hidden = false;
          $(yanlis[0], d).setAttribute('aria-invalid', 'true');
          return $(yanlis[0], d).focus();
        }
        const b = { id: 'ozel-' + Date.now(), ad, es: [], kat: 'ozel', k: Math.round(k), p: Math.round(p * 10) / 10, c: 0, y: 0, lif: 0, ol: [['porsiyon', 100]], kendi: 1, ...ek };
        D.kendiBesin = { ...kendi(), [b.id]: b };
        sakla();
        kapat();
        sonra(b);
      };
      setTimeout(() => $(ad0 ? '#kb-k' : '#kb-ad', d)?.focus(), 50);
    },
  );
}

/* ---------------------------------------------------------------- a barcode (Open Food Facts) */
const BK_MESAJ = {
  yok: t('Bu barkod Open Food Facts’te yok. Kendi besinin olarak ekleyebilirsin.'),
  kcal: t('Ürün bulundu ama kalori bilgisi yok. Paketteki değerlerle kendi besinin olarak ekle.'),
  yogun: t('Open Food Facts şu an yoğun. Biraz sonra yeniden dene ya da kendi besinin olarak ekle.'),
  hata: t('Ürün bilgisi alınamadı. Biraz sonra yeniden dene ya da kendi besinin olarak ekle.'),
  ag: t('Bağlantı yok gibi. Bağlanınca yeniden dene ya da kendi besinin olarak ekle.'),
};
/* the rear camera where the browser reads barcodes (Chrome on Android), the number typed everywhere. A product found
   is kept as an own food, so the second scan needs no connection. `koy(food, message)` puts it into the box. */
function barkodAc(koy) {
  const tara = yerli(); // in the app the native scanner is used: the web view's BarcodeDetector is not
  const kamVar = !tara && 'BarcodeDetector' in window && !!navigator.mediaDevices?.getUserMedia;
  let akis = null;
  let saat = 0;
  let mesgul = false;
  tabaka(
    t('Barkod'),
    `<div class="blok bsl-bk">
      ${kamVar ? `<div class="bsl-kam"><video muted playsinline aria-label="${t('Kamera')}"></video><span class="bsl-kam-c" aria-hidden="true"></span></div>` : ''}
      ${tara ? `<button type="button" class="dug ikn" data-bk-tara>${IK_BARKOD}${t('Barkodu okut')}</button>` : ''}
      <form class="bsl-gir" id="bk-f" novalidate><label for="bk-kod" class="bsl-alan-et">${t('Barkod numarası')}</label>
        <div class="bsl-satir"><input id="bk-kod" type="text" inputmode="numeric" maxlength="16" autocomplete="off" enterkeyhint="search" placeholder="8690000000000" aria-describedby="bk-ip"><button class="dug" type="submit">${t('Bul')}</button></div>
        <p class="kck sol" id="bk-ip">${kamVar ? t('Barkodu çerçeveye getir ya da altındaki numarayı yaz.') : tara ? t('Okut düğmesine bas ya da altındaki numarayı yaz.') : t('Barkodun altındaki numarayı yaz.')}</p></form>
      <p class="bsl-durum" id="bk-d" role="status" aria-live="polite"></p>
      <div class="bsl-iki-dug" id="bk-yok" hidden>${kamVar ? `<button type="button" class="dug ikn" data-bk-yeniden>${t('Yeniden okut')}</button>` : ''}<button type="button" class="dug ikn" data-bk-kendi>${t('Kendi besinin olarak ekle')}</button></div>
      <p class="kaynak">${t('Ürün bilgisi: Open Food Facts (ODbL). Değerleri gönüllüler paketten yazar; paketle karşılaştır.')}</p></div>`,
    (d, kapat) => {
      const v = $('video', d);
      const inp = $('#bk-kod', d);
      const durum = $('#bk-d', d);
      const yok = $('#bk-yok', d);
      let sonKod = null;
      const dur = () => {
        clearInterval(saat);
        akis?.getTracks().forEach((t) => t.stop());
        akis = null;
        if (v) v.srcObject = null;
        $('.bsl-kam', d)?.toggleAttribute('hidden', true);
      };
      d.addEventListener('close', dur);
      const ara = async (ham) => {
        const kod = kodTemiz(ham);
        yok.hidden = true;
        if (!kod) {
          durum.textContent = t('Barkod 8 ile 14 rakamdır. Numarayı yeniden yaz.');
          inp.setAttribute('aria-invalid', 'true');
          return inp.focus();
        }
        inp.removeAttribute('aria-invalid');
        sonKod = kod;
        const eski = kodluBesin(kendi(), kod);
        if (eski) {
          kapat();
          return koy(eski, t('{ad}: bu ürünü daha önce okuttun.', { ad: t(eski.ad) }));
        }
        durum.textContent = t('Aranıyor…');
        let c;
        try {
          const ac = new AbortController();
          const zt = setTimeout(() => ac.abort(), 10000);
          const r = await fetch(offAdres(kod), { signal: ac.signal });
          clearTimeout(zt);
          let j = null;
          try {
            j = await r.json();
          } catch {}
          c = offCevap(kod, r.status, j);
        } catch {
          c = { durum: 'ag' };
        }
        if (!d.open || sonKod !== kod) return;
        if (c.durum === 'tamam') {
          D.kendiBesin = { ...kendi(), [c.besin.id]: c.besin };
          sakla();
          kapat();
          return koy(c.besin, t('{ad} bulundu.', { ad: t(c.besin.ad) }));
        }
        durum.textContent = BK_MESAJ[c.durum];
        yok.hidden = false;
      };
      $('#bk-f', d).onsubmit = (e) => {
        e.preventDefault();
        dur();
        ara(inp.value);
      };
      $('[data-bk-kendi]', d).onclick = () => {
        const kod = sonKod;
        kapat();
        kendiBesinAc({ ham: '' }, (b) => koy(b, t('{ad} kaydedildi.', { ad: t(b.ad) })), kod ? { kod } : {});
      };
      const kamera = async () => {
        if (!v) return;
        $('.bsl-kam', d).hidden = false;
        yok.hidden = true;
        durum.textContent = '';
        try {
          const det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
          akis = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
          if (!d.open) return dur();
          v.srcObject = akis;
          await v.play();
          saat = setInterval(async () => {
            if (mesgul || !akis || v.readyState < 2) return;
            mesgul = true;
            try {
              const kod = (await det.detect(v)).map((x) => kodTemiz(x.rawValue)).find(Boolean);
              if (kod && akis) {
                dur();
                inp.value = kod;
                ara(kod);
              }
            } catch {}
            mesgul = false;
          }, 250);
        } catch {
          dur();
          durum.textContent = t('Kamera açılamadı. Barkodun altındaki numarayı yaz.');
        }
      };
      /* the native scanner; cancelled, denied or unreadable leaves the typed field */
      const okut = async () => {
        yok.hidden = true;
        durum.textContent = '';
        let kod = '';
        try {
          const o = await CapacitorBarcodeScanner.scanBarcode({ hint: CapacitorBarcodeScannerTypeHint.ALL, scanButton: false, scanOrientation: CapacitorBarcodeScannerScanOrientation.ADAPTIVE });
          kod = kodTemiz(o?.ScanResult);
        } catch (e) {
          // a cancel comes as an error too: only a real failure gets the message
          if (d.open && !/cancel|iptal/i.test(`${e?.message} ${e?.code}`)) durum.textContent = t('Kamera açılamadı. Barkodun altındaki numarayı yaz.');
        }
        if (!d.open) return;
        if (kod) {
          inp.value = kod;
          return ara(kod);
        }
        inp.focus();
      };
      const taraDug = $('[data-bk-tara]', d);
      if (taraDug) taraDug.onclick = okut;
      const yeniden = $('[data-bk-yeniden]', d);
      if (yeniden) yeniden.onclick = kamera;
      if (kamVar) kamera();
      else if (tara) okut();
      else setTimeout(() => inp.focus(), 50);
    },
  );
}

/* ---------------------------------------------------------------- an entry: amount, meal, delete */
function kayitAc(k, tk, sonra) {
  const e = gunListe(k).find((x) => x.t === tk);
  if (!e) return;
  const b = bul(e.besin);
  const birimler = b ? [...new Set([...(b.ol || []).map((o) => o[0]), b.ml ? 'ml' : 'g'])] : [e.birim];
  const v = { miktar: e.miktar, birim: e.birim, ogun: e.ogun };
  const say = () => {
    if (b) return hesapla(b, v.miktar, v.birim);
    const f = e.miktar ? v.miktar / e.miktar : 1; // the food is gone from the list: scale what was written
    return { g: e.g * f, k: Math.round(e.k * f), p: e.p * f, c: e.c * f, y: e.y * f };
  };
  tabaka(
    adK(e.ad),
    `<div class="blok bsl-duz">
      <div class="bsl-adim" role="group" aria-label="${t('Miktar')}"><button class="yuv" data-az aria-label="${t('Azalt')}">−</button><label class="bsl-m"><input id="kd-m" inputmode="decimal" maxlength="7" autocomplete="off" aria-label="${t('Miktar')}"><span id="kd-b"></span></label><button class="yuv" data-cok aria-label="${t('Artır')}">+</button></div>
      ${birimler.length > 1 ? `<div class="cipler ince bsl-birimler" role="group" aria-label="${t('Ölçü')}">${birimler.map((x) => `<button class="cip" data-birim="${kac(x)}" aria-pressed="${x === v.birim}">${kac(birimAd(x, 1))}</button>`).join('')}</div>` : ''}
      <div class="bsl-alan bsl-kk"><label for="kd-k">${t('Ya da yediğin kaloriyi yaz')}</label><div class="bsl-birimli"><input id="kd-k" inputmode="numeric" maxlength="5" autocomplete="off"><i>kcal</i></div></div>
      <p class="say sol" id="kd-d" aria-live="polite"></p>
      <h3>${t('Öğün')}</h3><div class="ikili bsl-ogun-sec" role="group" aria-label="${t('Öğün')}">${OGUN.map(([x, ad]) => `<button data-ogun="${x}" aria-pressed="${x === v.ogun}">${ad}</button>`).join('')}</div>
      <button class="dug tam" data-kaydet>${t('Kaydet')}</button><button class="dug ikn tam" data-sil>${t('Sil')}</button></div>`,
    (d, kapat) => {
      /* the kcal of one of the unit: typing kcal sets the amount */
      const birimK = () => (b ? (b.k * porsiyonG(b, v.birim)) / 100 : e.miktar ? e.k / e.miktar : 0);
      const sayiOku = (s) => parseFloat(String(s).replace(',', '.'));
      const yaz = (kim) => {
        const n = say();
        if (kim !== 'm') $('#kd-m', d).value = sayi(Math.round(v.miktar * 100) / 100, { useGrouping: false });
        $('#kd-b', d).textContent = birimAd(v.birim, v.miktar);
        if (kim !== 'k') $('#kd-k', d).value = n.k;
        $('#kd-d', d).textContent = `${gYaz(n.g)} ${b?.ml ? 'ml' : 'g'} · ${sayiYaz(n.k)} kcal · ${t('protein')} ${gYaz(n.p)} g · ${t('karbonhidrat')} ${gYaz(n.c)} g · ${t('yağ')} ${gYaz(n.y)} g`;
        $$('[data-birim]', d).forEach((x) => x.setAttribute('aria-pressed', x.dataset.birim === v.birim));
        $$('[data-ogun]', d).forEach((x) => x.setAttribute('aria-pressed', x.dataset.ogun === v.ogun));
      };
      yaz();
      $('[data-az]', d).onclick = () => {
        v.miktar = adimla(v.birim, v.miktar, -1);
        yaz();
      };
      $('[data-cok]', d).onclick = () => {
        v.miktar = adimla(v.birim, v.miktar, 1);
        yaz();
      };
      $('#kd-m', d).oninput = (ev) => {
        const m = sayiOku(ev.target.value);
        if (m > 0 && m < 100000) {
          v.miktar = Math.round(m * 1000) / 1000;
          yaz('m');
        }
      };
      $('#kd-k', d).oninput = (ev) => {
        const kc = sayiOku(ev.target.value);
        const bk = birimK();
        if (kc > 0 && bk > 0) {
          v.miktar = Math.round((kc / bk) * 1000) / 1000;
          yaz('k');
        }
      };
      $$('#kd-m, #kd-k', d).forEach((x) => (x.onfocus = () => x.select()));
      $$('[data-birim]', d).forEach((x) => {
        x.onclick = () => {
          const g = say().g;
          v.birim = x.dataset.birim;
          v.miktar = v.birim === 'g' || v.birim === 'ml' ? Math.max(10, Math.round(g / 10) * 10) : 1;
          yaz();
        };
      });
      $$('[data-ogun]', d).forEach((x) => (x.onclick = () => ((v.ogun = x.dataset.ogun), yaz())));
      $('[data-kaydet]', d).onclick = () => {
        const n = say();
        const l = gunListe(k).map((x) => (x.t === tk ? { ...x, ...v, g: Math.round(n.g * 10) / 10, k: n.k, p: Math.round(n.p * 10) / 10, c: Math.round(n.c * 10) / 10, y: Math.round(n.y * 10) / 10, d: Date.now() } : x));
        D.yemek[k] = l;
        sakla();
        kapat();
        sonra(t('{ad} değişti.', { ad: adK(e.ad) }));
      };
      $('[data-sil]', d).onclick = () => {
        kapat();
        silVeHaber(k, tk, sonra);
      };
    },
  );
}
function silVeHaber(k, tk, sonra) {
  const e = sil(k, tk);
  if (e) sonra(t('{ad} silindi.', { ad: adK(e.ad) }), () => geriKoy(k, e));
}

/* ---------------------------------------------------------------- the screen */
let gun = null;
let durum = null; // the last message, shown once after a redraw: [text, undo]
addEventListener('hashchange', () => {
  if (location.hash !== '#beslenme') gun = null;
});
const gunAd = (k) => {
  const b = bugunK();
  if (k === b) return t('Bugün');
  if (k === gunKaydir(b, -1)) return t('Dün');
  return tarih(anahtarT(k), { weekday: 'long', day: 'numeric', month: 'long' });
};
/* the meal's name as the object of "ekle": "Dünkü kahvaltıyı ekle" */
const OGUN_I = { kahvalti: t('Dünkü kahvaltıyı ekle'), ogle: t('Dünkü öğle yemeğini ekle'), aksam: t('Dünkü akşam yemeğini ekle'), ara: t('Dünkü ara öğünü ekle') };
const OGUN_DUNKU = { kahvalti: 'Dünkü kahvaltı eklendi, {k} kcal.', ogle: 'Dünkü öğle eklendi, {k} kcal.', aksam: 'Dünkü akşam eklendi, {k} kcal.', ara: 'Dünkü ara öğün eklendi, {k} kcal.' };
const ogunAdi = (o) => OGUN.find((x) => x[0] === o)?.[1] || o;
const yemekMi = (e) => e.besin !== 'su';
/* the day's meals; water is not listed (it has its own row). Today: an empty meal offers yesterday's same meal. Another
   day: a meal can be added to today. Any meal can be kept in Öğünlerim. */
function ogunlerHtml(k, l) {
  const b = bugunK();
  const dun = k === b ? gunListe(gunKaydir(b, -1)).filter(yemekMi) : [];
  const kartlar = OGUN.map(([o, ad]) => {
    const x = l.filter((e) => e.ogun === o);
    if (!x.length) {
      const y = ogunKopya(dun.filter((e) => e.ogun === o));
      const yk = sayiYaz(gunToplam(y).k);
      return y.length ? `<div class="kutu bsl-ogun bsl-dunku"><div class="satir"><h2>${ad}</h2><span class="say sol">${t('dün {k} kcal', { k: yk })}</span></div><button class="dug ikn tam" data-dunku="${o}" aria-label="${OGUN_I[o]}, ${yk} kcal">+ ${OGUN_I[o]}</button></div>` : '';
    }
    const top = gunToplam(x);
    return `<div class="kutu bsl-ogun"><div class="satir"><h2>${ad}</h2><span class="say sol">${sayiYaz(top.k)} kcal</span></div>
      <ul class="bsl-l">${x
        .map(
          (e) =>
            `<li><button class="bsl-e" data-duz="${e.t}" aria-label="${t('{ad}, {miktar}, {k} kcal. Düzenle', { ad: adK(e.ad), miktar: kac(miktarYaz(e.miktar, e.birim)), k: sayiYaz(e.k) })}"><b>${adK(e.ad)}</b><small class="sol say">${kac(miktarYaz(e.miktar, e.birim))} · ${t('protein')} ${gYaz(e.p)} g</small></button><span class="say bsl-k">${sayiYaz(e.k)} <small>kcal</small></span><button class="yuv bsl-sil" data-sil="${e.t}" aria-label="${t('{ad} sil', { ad: adK(e.ad) })}">${IK_SIL}</button></li>`,
        )
        .join('')}</ul>
      <div class="bsl-og-dug">${k !== b ? `<button class="cip" data-bugune="${o}" aria-label="${t('{ogun} öğününü bugüne ekle', { ogun: ad })}">+ ${t('Bugüne ekle')}</button>` : ''}<button class="cip" data-ogun-kaydet="${o}" aria-label="${t('{ogun} öğününü Öğünlerim’e kaydet', { ogun: ad })}">${t('Öğünlerime kaydet')}</button></div></div>`;
  }).join('');
  if (!l.length) return `<div class="kutu bsl-bos"><p class="sol">${k === b ? t('Bugün henüz bir şey yazılmadı.') : t('Bu gün henüz bir şey yazılmadı.')}</p></div>${kartlar}`;
  return kartlar;
}
/* the day's water: the entries of the food 'su'; a glass more or the last one less. The bar runs to 2,5 L, no more. */
const SU_HEDEF = 2500;
const suHtml = (ml) => `<div class="bsl-su">
    <div class="bsl-su-y"><span>${t('Su')}</span><b class="say">${yaz1(Math.round(ml / 100) / 10)} L</b><small class="sol say">/ ${yaz1(SU_HEDEF / 1000)} L</small></div>
    <div class="bsl-su-d"><button class="yuv" data-su="-1" aria-label="${t('Son suyu sil')}"${ml ? '' : ' disabled'}>−</button><button class="cip" data-su="1">${t('+1 bardak')}</button></div>
    <span class="bsl-ray" aria-hidden="true"><i style="width:${Math.min(100, (ml / SU_HEDEF) * 100).toFixed(1)}%"></i></span>
  </div>`;
/* entries copied into a day as new ones */
function kopyala(l, k, ogun) {
  const yeni = ogunKopya(l).map((x) => ({ t: yeniT(), ogun, ...x }));
  if (yeni.length) ekle(k, yeni);
  return yeni;
}
const geriAl = (k, l) => () => l.forEach((e) => sil(k, e.t));
export function beslenme() {
  const b = bugunK();
  if (!gun || gun > b) gun = b;
  const l = gunListe(gun);
  const yl = l.filter(yemekMi);
  const h = hedef();
  const cok = enCok(D.yemek, Date.now(), 14, 9)
    .filter((x) => x.besin !== 'su')
    .slice(0, 8);
  const ogl = ogunlerimListe(D.ogunlerim);
  ek.innerHTML = `<section class="ekran bsl">
    <div class="bsl-bas"><h1>${t('Beslenme')}</h1><button class="cip" data-hedef>${t('Hedefim')}</button></div>
    <div class="bsl-iki"><div class="ekran bsl-sol">
      <div class="bsl-gun" role="group" aria-label="${t('Gün')}"><button class="yuv" id="bsl-geri" aria-label="${t('Önceki gün')}">${IK_GERI}</button><b id="bsl-gun-ad" aria-live="polite">${gunAd(gun)}</b><button class="yuv" id="bsl-ileri" aria-label="${t('Sonraki gün')}"${gun >= b ? ' disabled' : ''}>${IK_ILERI}</button></div>
      <div class="kutu bsl-ozet">${ozetHtml(gunToplam(l), h)}${suHtml(suToplam(l))}</div>
      ${girdiHtml('bsl-g', false, true)}
      ${cok.length ? `<div class="blok bsl-sik"><h2>${t('Sık yediklerin')}</h2><div class="cipler bsl-cip">${cok.map((x, i) => `<button class="cip" data-hizli="${i}" aria-label="${t('{ad}, {miktar} ekle', { ad: adK(x.ad), miktar: kac(miktarYaz(x.miktar, x.birim)) })}">+ ${adK(x.ad)} <small>${kac(miktarYaz(x.miktar, x.birim))}</small></button>`).join('')}</div></div>` : ''}
      ${ogl.length ? `<div class="blok bsl-sik bsl-oglr"><div class="satir"><h2>${t('Öğünlerim')}</h2><button class="cip" data-ogl-duz>${t('Düzenle')}</button></div><div class="cipler bsl-cip">${ogl.map((x) => `<button class="cip" data-ogl="${kac(x.id)}" aria-label="${t('{ad}: {n} besin, {k} kcal ekle', { ad: adK(x.ad), n: x.l.length, k: sayiYaz(gunToplam(x.l).k) })}">+ ${adK(x.ad)} <small>${sayiYaz(gunToplam(x.l).k)} kcal</small></button>`).join('')}</div></div>` : ''}
    </div><div class="ekran bsl-sag">
      ${ogunlerHtml(gun, yl)}
      <p class="kaynak">${t("Değerler tahminidir: düz besinler USDA FoodData Central'a, yemekler tipik ev tariflerine dayanır.")} ${DIYETISYEN}</p>
    </div></div></section>`;
  const yenile = (m, geri) => {
    durum = m ? [m, geri] : null;
    const y = scrollY;
    beslenme();
    scrollTo(0, y);
  };
  $('#bsl-geri').onclick = () => {
    gun = gunKaydir(gun, -1);
    yenile();
    $('#bsl-geri').focus();
  };
  $('#bsl-ileri').onclick = () => {
    gun = gunKaydir(gun, 1);
    yenile();
    ($('#bsl-ileri:not(:disabled)') || $('#bsl-geri')).focus();
  };
  $$('[data-hedef]').forEach((x) => (x.onclick = () => hedefAc(() => yenile())));
  const gunF = () => gun;
  girdiKur($('#bsl-g'), gunF, (m) => {
    yenile(m);
    $('#bsl-g-i').focus();
  });
  $$('[data-hizli]').forEach((x) => {
    x.onclick = () => {
      const c = cok[+x.dataset.hizli];
      const bs = bul(c.besin);
      if (!bs) return;
      const e = { t: yeniT(), ogun: ogunSaat(Date.now()), ad: bs.ad, besin: bs.id, miktar: c.miktar, birim: c.birim, ...hesapla(bs, c.miktar, c.birim) };
      ekle(gun, [e]);
      yenile(t('{ad} eklendi, {k} kcal.', { ad: adK(bs.ad), k: sayiYaz(e.k) }), () => sil(gun, e.t));
    };
  });
  /* water */
  $$('[data-su]').forEach((x) => {
    x.onclick = () => {
      const k = gun;
      const art = x.dataset.su === '1';
      if (art) {
        const bs = bul('su') || { id: 'su', ad: 'Su', k: 0, ml: 1, ol: [['bardak', 200]] };
        const e = { t: yeniT(), ogun: ogunSaat(Date.now()), ad: bs.ad, besin: 'su', miktar: 1, birim: 'bardak', ...hesapla(bs, 1, 'bardak') };
        ekle(k, [e]);
        yenile(t('Bir bardak su eklendi, toplam {l} L.', { l: yaz1(Math.round(suToplam(gunListe(k)) / 100) / 10) }), () => sil(k, e.t));
      } else {
        const son = gunListe(k)
          .filter((e) => e.besin === 'su')
          .sort((p, q) => q.t - p.t)[0];
        if (!son || !sil(k, son.t)) return;
        yenile(t('{miktar} su silindi.', { miktar: kac(miktarYaz(son.miktar, son.birim)) }), () => geriKoy(k, son));
      }
      ($(`[data-su="${art ? 1 : -1}"]:not(:disabled)`) || $('[data-su="1"]')).focus();
    };
  });
  /* a meal again: yesterday's into today, another day's into today */
  $$('[data-dunku]').forEach((x) => {
    x.onclick = () => {
      const o = x.dataset.dunku;
      const yeni = kopyala(gunListe(gunKaydir(b, -1)).filter((e) => e.ogun === o && yemekMi(e)), b, o);
      if (!yeni.length) return;
      yenile(t(OGUN_DUNKU[o], { k: sayiYaz(gunToplam(yeni).k) }), geriAl(b, yeni));
      $('#bsl-g-d')?.scrollIntoView({ block: 'nearest' });
    };
  });
  $$('[data-bugune]').forEach((x) => {
    x.onclick = () => {
      const o = x.dataset.bugune;
      const yeni = kopyala(gunListe(gun).filter((e) => e.ogun === o && yemekMi(e)), b, o);
      if (!yeni.length) return;
      yenile(t('{ogun} bugüne eklendi, {k} kcal.', { ogun: ogunAdi(o), k: sayiYaz(gunToplam(yeni).k) }), geriAl(b, yeni));
    };
  });
  /* saved meals */
  $$('[data-ogun-kaydet]').forEach((x) => (x.onclick = () => ogunKaydetAc(gun, x.dataset.ogunKaydet, yenile)));
  $$('[data-ogl]').forEach((x) => {
    x.onclick = () => {
      const o = D.ogunlerim?.[x.dataset.ogl];
      if (!o || o.sil || !o.l?.length) return;
      const k = gun;
      const yeni = o.l.map((z) => ({ t: yeniT(), ogun: ogunSaat(Date.now()), ...z }));
      ekle(k, yeni);
      yenile(t('{ad} eklendi, {k} kcal.', { ad: adK(o.ad), k: sayiYaz(gunToplam(yeni).k) }), geriAl(k, yeni));
    };
  });
  const duz = $('[data-ogl-duz]');
  if (duz) duz.onclick = () => ogunlerimAc(() => yenile());
  $$('[data-duz]').forEach((x) => (x.onclick = () => kayitAc(gun, +x.dataset.duz, yenile)));
  $$('[data-sil]').forEach((x) => (x.onclick = () => silVeHaber(gun, +x.dataset.sil, yenile)));
  haberYaz($('#bsl-g-d'), () => yenile());
}

/* ---------------------------------------------------------------- saved meals (Öğünlerim) */
/* a meal of a day kept under a name, "Kahvaltı 3 Ara" unless one is written */
function ogunKaydetAc(k, o, sonra) {
  const l = ogunKopya(gunListe(k).filter((e) => e.ogun === o));
  if (!l.length) return;
  const ad0 = `${ogunAdi(o)} ${tarih(anahtarT(k), { day: 'numeric', month: 'short' })}`;
  tabaka(
    t('Öğünlerime kaydet'),
    `<form class="blok bsl-form" novalidate>
      <div class="bsl-alan"><label for="ok-ad">${t('Adı')}</label><input id="ok-ad" maxlength="40" autocomplete="off" value="${kac(ad0)}"></div>
      <p class="sol say">${l.map((x) => adK(x.ad)).join(', ')} · <b>${sayiYaz(gunToplam(l).k)} kcal</b></p>
      <p class="kck sol">${t('Sonra Öğünlerim’den tek dokunuşla eklersin; o saatin öğününe girer.')}</p>
      <p class="bsl-hata" role="alert" hidden></p>
      <button class="dug tam" type="submit">${t('Kaydet')}</button></form>`,
    (d, kapat) => {
      $('form', d).onsubmit = (e) => {
        e.preventDefault();
        const ad = $('#ok-ad', d).value.trim() || ad0;
        if (ogunlerimListe(D.ogunlerim).length >= OGUNLERIM_EN) {
          const h = $('.bsl-hata', d);
          h.textContent = t('En çok {n} öğün kaydedilir. Öğünlerim’de Düzenle’den birini sil.', { n: OGUNLERIM_EN });
          h.hidden = false;
          return;
        }
        const id = 'o' + yeniT().toString(36);
        D.ogunlerim = ogunlerimKirp({ ...(D.ogunlerim || {}), [id]: { ad, l, t: Date.now() } });
        sakla();
        kapat();
        sonra(t('{ad} Öğünlerim’e kaydedildi.', { ad: kac(ad) }));
      };
    },
  );
}
/* rename (kept as typed, on leaving the box or closing) and delete, with an undo */
function ogunlerimAc(sonra) {
  tabaka(t('Öğünlerim'), '<div class="blok bsl-ogl"></div>', (d, kapat) => {
    const yer = $('.bsl-ogl', d);
    const adlar = () => {
      let degisti = false;
      $$('[data-ad]', yer).forEach((i) => {
        const o = D.ogunlerim?.[i.dataset.ad];
        const ad = i.value.trim();
        if (o && !o.sil && ad && ad !== o.ad) {
          D.ogunlerim[i.dataset.ad] = { ...o, ad, t: Date.now() };
          degisti = true;
        }
      });
      if (degisti) sakla();
    };
    const ciz = (m, geri) => {
      const l = ogunlerimListe(D.ogunlerim);
      yer.innerHTML = `${
        l.length
          ? `<ul class="bsl-ogl-l">${l
              .map(
                (x) => `<li><div class="bsl-ogl-s"><label class="gizli" for="ogl-${kac(x.id)}">${t('Öğünün adı')}</label><input id="ogl-${kac(x.id)}" data-ad="${kac(x.id)}" maxlength="40" autocomplete="off" value="${kac(x.ad)}"><button type="button" class="yuv bsl-sil" data-ogl-sil="${kac(x.id)}" aria-label="${t('{ad} sil', { ad: adK(x.ad) })}">${IK_SIL}</button></div>
                <p class="kck sol say">${x.l.map((z) => adK(z.ad)).join(', ')} · ${sayiYaz(gunToplam(x.l).k)} kcal</p></li>`,
              )
              .join('')}</ul>`
          : `<p class="sol">${t('Kayıtlı öğün yok. Bir öğünün altındaki “Öğünlerime kaydet” ile eklersin.')}</p>`
      }
        ${l.length ? `<p class="kck sol">${t('Adını değiştirmek için kutuya yaz.')}</p>` : ''}
        <p class="bsl-durum" role="status" aria-live="polite">${m || ''}${geri ? ` <button type="button" class="bsl-geri-al">${t('Geri al')}</button>` : ''}</p>
        <button type="button" class="dug tam" data-tamam>${t('Tamam')}</button>`;
      $$('[data-ad]', yer).forEach((i) => i.addEventListener('change', adlar));
      $$('[data-ogl-sil]', yer).forEach((x) => {
        x.onclick = () => {
          adlar();
          const id = x.dataset.oglSil;
          const o = D.ogunlerim[id];
          D.ogunlerim = { ...D.ogunlerim, [id]: { sil: 1, t: Date.now() } };
          sakla();
          ciz(t('{ad} silindi.', { ad: adK(o.ad) }), () => {
            D.ogunlerim = ogunlerimKirp({ ...D.ogunlerim, [id]: { ...o, t: Date.now() } });
            sakla();
          });
          ($('[data-ogl-sil]', yer) || $('.bsl-geri-al', yer))?.focus();
        };
      });
      const g = $('.bsl-geri-al', yer);
      if (g)
        g.onclick = () => {
          geri();
          ciz(t('Geri alındı.'));
        };
      $('[data-tamam]', yer).onclick = kapat;
    };
    ciz();
    d.addEventListener('close', () => {
      adlar();
      if (location.hash === '#beslenme') sonra();
    });
  });
}
/* the message after a redraw, with its undo */
function haberYaz(yer, yenile) {
  if (!durum || !yer) return;
  const [m, geri] = durum;
  durum = null;
  yer.innerHTML = `${m}${geri ? ` <button type="button" class="bsl-geri-al">${t('Geri al')}</button>` : ''}`;
  const b = $('.bsl-geri-al', yer);
  if (b)
    b.onclick = () => {
      geri();
      durum = [t('Geri alındı.')];
      yenile();
    };
}

/* ---------------------------------------------------------------- the target sheet */
const HEDEF = [['ver', t('Kilo vermek')], ['koru', t('Korumak')], ['al', t('Kilo almak')]];
function acikHtml(v, kilo) {
  const h = hedefHesap(v, kilo);
  if (!h) return `<p class="sol">${t('Hepsini doldurunca günlük hedefin burada hesaplanır.')}</p>`;
  const akt = sayi(v.aktivite);
  const neden = { ver: t('Harcamadan 400 kcal eksik.'), koru: t('Harcaman kadar.'), al: t('Harcamadan 250 kcal fazla.') }[v.hedef];
  return `<dl class="bsl-acik-l">
    <div><dt>${t('Günlük hedef')}</dt><dd class="say"><b>${sayiYaz(h.kcal)} kcal</b>${neden}${h.taban ? ' ' + t('Ama en az bazal kadar ve en az {min} kcal olsun diye {k}.', { min: sayi(v.cins === 'e' ? 1500 : 1200), k: sayiYaz(h.kcal) }) : ''}</dd></div>
    <div><dt>${t('Bazal metabolizma')}</dt><dd class="say"><b>${sayiYaz(h.bmr)} kcal</b>${t('Dinlenirken harcadığın; Mifflin-St Jeor formülüyle.')}</dd></div>
    <div><dt>${t('Günlük harcama')}</dt><dd class="say"><b>${sayiYaz(h.tdee)} kcal</b>${h.olcum ? t('Kayıtlarından ölçüldü (formül {n} diyor).', { n: sayiYaz(h.formul) }) : t('Bazal × hareket katsayın ({n}).', { n: akt })}</dd></div>
    <div><dt>${mak('protein')}</dt><dd class="say"><b>${h.p} g</b>${t('Kilogram başına {n} g; kas için.', { n: sayi(h.pK) })}</dd></div>
    <div><dt>${mak('yağ')}</dt><dd class="say"><b>${h.y} g</b>${t('Kalorinin dörtte biri.')}</dd></div>
    <div><dt>${mak('karbonhidrat')}</dt><dd class="say"><b>${h.c} g</b>${t('Kalan kalori.')}</dd></div></dl>
    ${v.yas < 18 ? `<p class="kck">${t('18 yaşından küçüksen bu hesap sana uymayabilir; bir uzmana danış.')}</p>` : ''}`;
}
/* the expenditure the log shows, and the choice to aim from it instead of the formula */
function olcumHtml(v, kg) {
  const o = harcamaTahmin(D.yemek, D.kilo, Date.now());
  const h = hedefHesap({ ...v, olcum: null }, kg);
  if (!o.kcal) return `<h2>${t('Gerçek harcaman')}</h2><p class="kck sol">${t('Yediklerini ve kilonu birkaç hafta yazınca gerçek harcamanı hesaplarız.')} ${eksikMetin(o)}</p>${v.olcum ? `<button type="button" class="dug ikn tam" data-olcum="0">${t('Formüle dön')}</button>` : ''}`;
  const yon = o.haftalik > 0.05 ? kgMetin(t('haftada {n} kg alırken', { n: yaz1(kgdan(o.haftalik)) })) : o.haftalik < -0.05 ? kgMetin(t('haftada {n} kg verirken', { n: yaz1(kgdan(-o.haftalik)) })) : t('kilon sabitken');
  return `<h2>${t('Gerçek harcaman')}</h2>
    <p class="sol say">${t('Son 4 haftada günde ortalama {alim} yedin, {yon}. Buna göre harcaman yaklaşık {harcama}{formul}.', { alim: `<b>${sayiYaz(o.alim)} kcal</b>`, yon, harcama: `<b>${sayiYaz(o.kcal)} kcal</b>`, formul: h ? '; ' + t('formül {n} diyor', { n: sayiYaz(h.formul) }) : '' })}</p>
    <p class="kck sol">${o.guven === 'iyi' ? t('Yeterince kayıt var.') : t('Kayıt arttıkça daha doğru olur.')} ${t('{gun} tam gün, {tarti} tartı.', { gun: o.gun, tarti: o.tarti })} ${t('Eksik yazılan günler sonucu düşürür.')}</p>
    ${v.olcum ? `<p class="kck sol">${t('Hedefin bununla hesaplanıyor ({n} kcal).', { n: sayiYaz(v.olcum) })}</p><div class="bsl-iki-dug">${v.olcum !== o.kcal ? `<button type="button" class="dug ikn" data-olcum="1">${t('Güncelle')}</button>` : ''}<button type="button" class="dug ikn" data-olcum="0">${t('Formüle dön')}</button></div>` : `<button type="button" class="dug ikn tam" data-olcum="1">${t('Hedefimi buna göre kur')}</button>`}`;
}
export function hedefAc(sonra) {
  const b0 = D.beden || {};
  const v = { boy: b0.boy || null, yas: b0.yas || null, cins: b0.cins || null, aktivite: b0.aktivite || null, hedef: b0.hedef || null, olcum: b0.olcum || null };
  const kg0 = sonKilo();
  tabaka(
    t('Hedefim'),
    `<form class="blok bsl-form bsl-hf" novalidate>
      <div class="bsl-uc">
        <div class="bsl-alan"><label for="${inMi() ? 'hf-ft' : 'hf-boy'}">${t('Boy')}</label><div class="bsl-birimli">${inMi() ? `<input id="hf-ft" inputmode="numeric" maxlength="1" autocomplete="off" placeholder="5" value="${v.boy ? cmFtIn(v.boy)[0] : ''}"><i>′</i><input id="hf-in" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="9" aria-label="${t('Boy')} (in)" value="${v.boy ? cmFtIn(v.boy)[1] : ''}"><i>″</i>` : `<input id="hf-boy" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="175" value="${v.boy ?? ''}"><i>cm</i>`}</div></div>
        <div class="bsl-alan"><label for="hf-yas">${t('Yaş')}</label><div class="bsl-birimli"><input id="hf-yas" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="30" value="${v.yas ?? ''}"></div></div>
        <div class="bsl-alan"><label for="hf-kilo">${t('Kilo')}</label><div class="bsl-birimli"><input id="hf-kilo" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="${lbMi() ? '165' : '75'}" value="${kg0 != null ? kgGir(kg0) : ''}"><i>${agB()}</i></div></div>
      </div>
      <fieldset class="bsl-fs"><legend>${t('Cinsiyet')}</legend><div class="ikili" role="group" aria-label="${t('Cinsiyet')}">${[['e', t('Erkek')], ['k', t('Kadın')]].map(([x, ad]) => `<button type="button" data-cins="${x}" aria-pressed="${x === v.cins}">${ad}</button>`).join('')}</div></fieldset>
      <fieldset class="bsl-fs"><legend>${t('Ne kadar hareketlisin?')}</legend><div class="secenek bsl-akt">${AKTIVITE.map(([x, ad, alt]) => `<button type="button" data-akt="${x}" aria-pressed="${x === v.aktivite}"><span><b>${ad}</b><small>${alt}</small></span><i class="tk" aria-hidden="true">${TIK}</i></button>`).join('')}</div></fieldset>
      <fieldset class="bsl-fs"><legend>${t('Hedefin')}</legend><div class="ikili" role="group" aria-label="${t('Hedef')}">${HEDEF.map(([x, ad]) => `<button type="button" data-hdf="${x}" aria-pressed="${x === v.hedef}">${ad}</button>`).join('')}</div></fieldset>
      <div class="kutu bsl-acik" id="hf-acik" aria-live="polite"></div>
      <div class="kutu bsl-olcum" id="hf-olcum"></div>
      <p class="kck sol">${DIYETISYEN}</p>
      <p class="bsl-hata" role="alert" hidden></p>
      <button class="dug tam" type="submit">${t('Kaydet')}</button></form>`,
    (d, kapat) => {
      const say0 = (s) => parseFloat(String(s).replace(',', '.'));
      const oku = () => {
        v.boy = (inMi() ? ftInCm(say0($('#hf-ft', d).value), say0($('#hf-in', d).value)) : say0($('#hf-boy', d).value)) || null; // always cm
        v.yas = say0($('#hf-yas', d).value) || null;
        return kgya(say0($('#hf-kilo', d).value) || 0) || null; // always kg
      };
      const ciz = () => {
        const kg = oku();
        $('#hf-acik', d).innerHTML = acikHtml(v, kg);
        $('#hf-olcum', d).innerHTML = olcumHtml(v, kg);
        $$('[data-olcum]', d).forEach((ob) => (ob.onclick = () => ((v.olcum = ob.dataset.olcum === '1' ? harcamaTahmin(D.yemek, D.kilo, Date.now()).kcal : null), ciz())));
        $$('[data-cins]', d).forEach((x) => x.setAttribute('aria-pressed', x.dataset.cins === v.cins));
        $$('[data-akt]', d).forEach((x) => x.setAttribute('aria-pressed', +x.dataset.akt === v.aktivite));
        $$('[data-hdf]', d).forEach((x) => x.setAttribute('aria-pressed', x.dataset.hdf === v.hedef));
      };
      ciz();
      $$('input', d).forEach((x) => x.addEventListener('input', ciz));
      $$('[data-cins]', d).forEach((x) => (x.onclick = () => ((v.cins = x.dataset.cins), ciz())));
      $$('[data-akt]', d).forEach((x) => (x.onclick = () => ((v.aktivite = +x.dataset.akt), ciz())));
      $$('[data-hdf]', d).forEach((x) => (x.onclick = () => ((v.hedef = x.dataset.hdf), ciz())));
      $('form', d).onsubmit = (e) => {
        e.preventDefault();
        const kg = oku();
        const h = $('.bsl-hata', d);
        $$('input', d).forEach((i) => i.removeAttribute('aria-invalid'));
        const yanlis = !(v.boy >= 120 && v.boy <= 230)
          ? [inMi() ? '#hf-ft' : '#hf-boy', t('Boyunu {a} ile {b} arasında yaz.', { a: boyYaz(120), b: boyYaz(230) })]
          : !(v.yas >= 13 && v.yas <= 100)
            ? ['#hf-yas', t('Yaşını 13 ile 100 arasında yaz.')]
            : !(kg >= 30 && kg <= 300)
              ? ['#hf-kilo', t('Kilonu {a} ile {b} arasında yaz.', { a: agYaz(30, { maximumFractionDigits: 0 }), b: agYaz(300, { maximumFractionDigits: 0 }) })]
              : !v.cins
                ? ['[data-cins]', t('Cinsiyetini seç.')]
                : !v.aktivite
                  ? ['[data-akt]', t('Ne kadar hareketli olduğunu seç.')]
                  : !v.hedef
                    ? ['[data-hdf]', t('Hedefini seç.')]
                    : null;
        if (yanlis) {
          h.textContent = yanlis[1];
          h.hidden = false;
          const i = $(yanlis[0], d);
          if (i.tagName === 'INPUT') i.setAttribute('aria-invalid', 'true');
          return i.focus();
        }
        D.beden = { boy: Math.round(v.boy), yas: Math.round(v.yas), cins: v.cins, aktivite: v.aktivite, hedef: v.hedef, ...(v.olcum ? { olcum: v.olcum } : {}), t: Date.now() };
        /* the weight goes to the body weight log (Gelişim > Vücut), today's replaced */
        if (kgdan(kg) !== kgdan(kg0)) {
          const bg = new Date().setHours(0, 0, 0, 0);
          D.kilo = (D.kilo || []).filter((x) => new Date(x.t).setHours(0, 0, 0, 0) !== bg).concat({ t: bg, kg: Math.round(kg * 10) / 10 });
        }
        sakla();
        kapat();
        sonra?.();
      };
    },
  );
}

/* ---------------------------------------------------------------- the card on Bugün */
export const kartHtml = () => '<div class="kutu bsl-kart" id="bsl-kart"></div>';
export function kartKur() {
  const yer = $('#bsl-kart');
  if (!yer) return;
  const k = bugunK();
  const top = gunToplam(gunListe(k));
  const h = hedef();
  const bos = !top.k && !gunListe(k).length;
  yer.innerHTML = `<div class="satir"><h2>${t('Beslenme')}</h2><a href="#beslenme">${t('Hepsi')}</a></div>
    <p class="say bsl-kisa">${bos ? `<span class="sol">${t('Bugün bir şey yazmadın.')}</span>` : `<b>${sayiYaz(top.k)}</b>${h ? ` / ${sayiYaz(h.kcal)}` : ''} kcal · ${t('protein')} ${gYaz(top.p)}${h ? ` / ${h.p}` : ''} g`}</p>
    ${h && !bos ? `<span class="bsl-ray buyuk" aria-hidden="true"><i style="width:${Math.min(100, (top.k / h.kcal) * 100).toFixed(1)}%"></i></span>` : ''}
    ${girdiHtml('bsl-k', true)}`;
  girdiKur($('#bsl-k', yer), bugunK, (m) => {
    durum = [m];
    kartKur();
    $('#bsl-k-i')?.focus();
  });
  haberYaz($('#bsl-k-d', yer), kartKur);
}
