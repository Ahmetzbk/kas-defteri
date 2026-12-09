/* Calories from a photo: the meal is photographed (or picked), cut down to 1024 px, sent to /yz/foto, and the foods the AI
   sees come back with grams. Each is matched to the app's own food table where it can be (its numbers are used then), else
   kept with the AI's own numbers as a quick-calorie entry. Nothing is added before the person checks the grams and taps Add.
   The button shows only when the server's AI is on; the photo is not stored anywhere. */
import { BESINLER } from './besin-veri.js';
import { besinAra, besinBul, hesapla } from './yemek.js';
import { $, $$, D, kac, tabaka } from './ortak.js';
import { t, DIL, sayi } from './dil.js';
import { yzAcik } from './yz.js';
import { adres } from './sunucu.js';

const EN = 1024;

/* the picture as a JPEG of at most EN px on its long side, base64 without the data: prefix */
async function kucult(dosya) {
  const bm = await createImageBitmap(dosya);
  const o = Math.min(1, EN / Math.max(bm.width, bm.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bm.width * o);
  cv.height = Math.round(bm.height * o);
  cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height);
  bm.close?.();
  const url = cv.toDataURL('image/jpeg', 0.82);
  cv.width = cv.height = 0;
  return { url, b64: url.slice(url.indexOf(',') + 1) };
}

/* one food from the AI as an entry of the log, with the table's numbers when the Turkish name finds a food */
export function kalemKayit(x, gram = x.gram) {
  const g = Math.max(1, Math.round(gram));
  const ara = besinAra(x.ad_tr || x.ad, BESINLER, D.kendiBesin || {});
  const b = ara.besin ? besinBul(ara.besin, BESINLER, D.kendiBesin || {}) : null;
  if (b) return { ad: b.ad, besin: b.id, miktar: g, birim: 'g', ...hesapla(b, g, 'g') };
  const f = x.gram > 0 ? g / x.gram : 1;
  const k = Math.round(x.kcal * f);
  const r = (v) => Math.round(v * f * 10) / 10;
  return { ad: x.ad, besin: 'hizli', miktar: k, birim: 'kcal', g, k, p: r(x.protein), c: r(x.karb), y: r(x.yag) };
}

const hataMetin = (kod) =>
  kod === 429 ? t('Bugünlük fotoğraf hakkın doldu. Yarın yine dene ya da yazarak ekle.') : kod === 503 ? t('Fotoğraftan kalori şu an kapalı. Yazarak ekleyebilirsin.') : t('Fotoğrafı okuyamadım. İnternetini kontrol et ya da yazarak ekle.');

/* wires the button: shown once the AI is on; ekle(list) puts the checked entries into the day */
export function fotoKur(dug, ekle) {
  if (!dug) return;
  yzAcik().then((acik) => (dug.hidden = !acik));
  const sec = document.createElement('input');
  sec.type = 'file';
  sec.accept = 'image/*';
  sec.setAttribute('capture', 'environment');
  sec.hidden = true;
  dug.after(sec);
  dug.onclick = () => sec.click();
  sec.onchange = async () => {
    const dosya = sec.files?.[0];
    sec.value = '';
    if (!dosya) return;
    let resim;
    try {
      resim = await kucult(dosya);
    } catch {
      return tabaka(t('Fotoğraftan kalori'), `<p>${t('Bu resmi açamadım. Başka bir fotoğraf dene.')}</p>`);
    }
    tabaka(
      t('Fotoğraftan kalori'),
      `<img class="yz-foto-on" src="${resim.url}" alt="${t('Yemeğinin fotoğrafı')}"><div id="yz-f" aria-live="polite"><p class="sol">${t('Tabağına bakıyorum…')}</p></div>`,
      async (d, kapat) => {
        const yer = $('#yz-f', d);
        let v = null;
        let kod = 0;
        try {
          const r = await fetch(adres('/yz/foto'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dil: DIL, resim: resim.b64, tur: 'image/jpeg' }) });
          kod = r.status;
          if (r.ok) v = await r.json();
        } catch {}
        if (!d.open) return;
        if (!v) return (yer.innerHTML = `<p>${hataMetin(kod)}</p>`);
        if (!v.kalemler.length) return (yer.innerHTML = `<p>${v.not ? kac(v.not) : t('Fotoğrafta yemek göremedim.')}</p>`);
        const ciz = () => {
          const l = v.kalemler.map((x, i) => ({ x, e: kalemKayit(x, x._g ?? x.gram) }));
          const top = l.reduce((a, { e }) => a + e.k, 0);
          yer.innerHTML = `${l
            .map(
              ({ x, e }, i) =>
                `<div class="yz-kalem"><b>${kac(e.besin === 'hizli' ? x.ad : t(e.ad))}</b><label><span class="gizli">${t('Gram')}</span><input type="number" inputmode="decimal" min="0" max="3000" step="10" value="${Math.round(x._g ?? x.gram)}" data-i="${i}" aria-label="${kac(x.ad)}: ${t('gram')}"></label><span class="kck sol say">${sayi(e.k)} kcal · ${t('protein {p} g', { p: sayi(e.p) })}</span></div>`,
            )
            .join('')}
          <p class="say"><b>${t('Toplam {k} kcal', { k: sayi(top) })}</b></p>
          <p class="kck sol">${v.emin === 'yuksek' ? '' : v.emin === 'orta' ? t('Porsiyonlar tahmini; gramları kontrol et.') : t('Emin değilim; gramları mutlaka kontrol et.')} ${v.not ? kac(v.not) : ''}</p>
          <button class="dug tam" data-ekle>${t('Ekle')}</button>`;
          $$('input[data-i]', yer).forEach(
            (inp) =>
              (inp.onchange = () => {
                const g = parseFloat(inp.value.replace(',', '.'));
                v.kalemler[+inp.dataset.i]._g = g >= 0 && g <= 3000 ? g : v.kalemler[+inp.dataset.i].gram;
                ciz();
              }),
          );
          $('[data-ekle]', yer).onclick = () => {
            ekle(l.map(({ e }) => e).filter((e) => e.g > 0));
            kapat();
          };
        };
        ciz();
      },
    );
  };
}
