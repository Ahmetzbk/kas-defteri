/* The profile: whose body shows the moves, the level, the data, the pages about the site. */
import { $, $$, D, sakla, tabaka, kapak, OK } from './ortak.js';
import { yerli } from './yerli.js';
import { sayimOku } from './olay.js';
import { agB, uzB } from './birim.js';
import { yedekHtml, yedekKur } from './yedek.js';
import { kurulumHtml, kurulumKur } from './uygulama.js';
import { hesapOzetHtml, girdi } from './hesap.js';
import { t, DIL, DILLER, dilKoy } from './dil.js';
import { tenKoy } from './maskot.js';

/* the figure's skin tone: the swatch colours as they look on the stage */
const TONLAR = () => [['acik', t('Açık'), '#e8b996'], ['', t('Buğday'), '#c98a5c'], ['esmer', t('Esmer'), '#8d5a3e'], ['koyu', t('Koyu'), '#55331f']];

const SEV = () => [[1, t('Yeni')], [2, t('Orta')], [3, t('İleri')]];
/* light or dark: the phone's own by default; a pick is kept on this device (read before the first paint in index.html) */
const TEMA = () => [['', t('Telefon')], ['acik', t('Açık')], ['koyu', t('Koyu')]];
const temaOku = () => {
  try {
    return localStorage.getItem('kd-tema') || '';
  } catch {
    return '';
  }
};
function temaKoy(t) {
  try {
    if (t) localStorage.setItem('kd-tema', t);
    else localStorage.removeItem('kd-tema');
  } catch {}
  if (t) document.documentElement.dataset.theme = t === 'acik' ? 'light' : 'dark';
  else document.documentElement.removeAttribute('data-theme');
}
export function benAc(degisti) {
  const s = D.prog?.a.seviye || D.cevap.seviye;
  tabaka(t('Profil'), `
    <div class="ben-iki" role="group" aria-label="${t('Hareketi gösteren')}">${[['boga', 'Boğaç'], ['kiz', 'Selcen']].map(([k, x]) => `<button id="kim-${k}" data-kim="${k}" aria-pressed="${D.kim === k}"><img src="${kapak('durus', k)}" alt="" width="420" height="420">${x}</button>`).join('')}</div>
    <div class="blok" style="gap:6px"><h3>${t('Ten rengi')}</h3><div class="ikili ten-sec" role="group" aria-label="${t('Ten rengi')}">${TONLAR().map(([k, x, r]) => `<button data-ten="${k}" aria-pressed="${(D.ten || '') === k}"><i style="background:${r}"></i>${x}</button>`).join('')}</div></div>
    <div class="blok" style="gap:6px"><h3>${t('Anlatım ve öneri düzeyi')}</h3><div class="ikili" role="group" aria-label="${t('Düzey')}">${SEV().map(([n, x]) => `<button data-sev="${n}" aria-pressed="${s === n}">${x}</button>`).join('')}</div><p class="kck sol">${t('Programını değiştirmez, dili ve gösterilen ayrıntıyı değiştirir.')}</p></div>
    <div class="blok" style="gap:6px"><h3>${t('Dil')}</h3><label class="sec-kutu"><select id="dil" aria-label="${t('Dil')}">${DILLER.map(([k, x]) => `<option value="${k}"${k === DIL ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>
    <div class="blok" style="gap:6px"><h3>${t('Birimler')}</h3><div class="ikili" role="group" aria-label="${t('Ağırlık')}">${['kg', 'lb'].map((k) => `<button data-agb="${k}" aria-pressed="${agB() === k}">${k}</button>`).join('')}</div><div class="ikili" role="group" aria-label="${t('Boy ve ölçüler')}">${['cm', 'in'].map((k) => `<button data-uzb="${k}" aria-pressed="${uzB() === k}">${k}</button>`).join('')}</div></div>
    <div class="blok" style="gap:6px"><h3>${t('Görünüm')}</h3><div class="ikili" role="group" aria-label="${t('Görünüm')}">${TEMA().map(([k, x]) => `<button data-tema="${k}" aria-pressed="${temaOku() === k}">${x}</button>`).join('')}</div></div>
    <div class="blok" style="gap:6px"><h3>${t('Anonim kullanım sayımı')}</h3><div class="ikili" role="group" aria-label="${t('Anonim kullanım sayımı')}">${[['1', t('Sayım açık')], ['0', t('Sayım kapalı')]].map(([k, x]) => `<button data-sayim="${k}" aria-pressed="${(k === '1') === sayimOku()}">${x}</button>`).join('')}</div><p class="kck sol">${t('Yalnız olay adları ve hata mesajları gönderilir; seni tanıtan hiçbir şey gönderilmez.')}</p></div>
    ${hesapOzetHtml()}
    ${kurulumHtml()}
    <div class="blok" style="gap:6px"><h3>${t('Yedek')}</h3>${yedekHtml()}</div>
    <div class="ben-sat"><a href="#beslenme">${t('Beslenme')} ${OK}</a><a href="#gizlilik">${t('Verim ve gizlilik')} ${OK}</a><a href="#kosullar">${t('Kullanım koşulları')} ${OK}</a><a href="#hakkinda">${t('Hakkında ve kaynaklar')} ${OK}</a><button data-gorus>${t('Görüş yaz')} ${OK}</button></div>
    <p class="kaynak">${yerli() ? '' : t('Deneme sürümü.')}${girdi() ? '' : ' ' + t(yerli() ? 'Hesap açmazsan kayıtların yalnız bu telefonda durur.' : 'Hesap açmazsan kayıtların yalnız bu tarayıcıda durur.')}</p>`, (d, kapat) => {
    yedekKur(d);
    kurulumKur(d);
    $$('[data-kim]', d).forEach((b) => {
      b.onclick = () => {
        if (D.kim === b.dataset.kim) return;
        D.kim = b.dataset.kim;
        sakla();
        $$('[data-kim]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
        degisti();
      };
    });
    $$('[data-sev]', d).forEach((b) => {
      b.onclick = () => {
        D.cevap.seviye = +b.dataset.sev;
        if (D.prog) D.prog.a.seviye = +b.dataset.sev;
        sakla();
        $$('[data-sev]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
        degisti();
      };
    });
    $$('[data-ten]', d).forEach((b) => {
      b.onclick = () => {
        D.ten = b.dataset.ten;
        sakla();
        tenKoy(D.ten);
        $$('[data-ten]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
      };
    });
    /* kg/lb and cm/in: only the screens change, the log stays in kg and cm */
    for (const [n, k] of [['agb', 'a'], ['uzb', 'u']])
      $$(`[data-${n}]`, d).forEach((b) => {
        b.onclick = () => {
          D.birim = { a: agB(), u: uzB(), [k]: b.dataset[n] };
          sakla();
          $$(`[data-${n}]`, d).forEach((x) => x.setAttribute('aria-pressed', x === b));
          degisti();
        };
      });
    $('#dil', d).onchange = (e) => dilKoy(e.target.value);
    $$('[data-tema]', d).forEach((b) => {
      b.onclick = () => {
        temaKoy(b.dataset.tema);
        $$('[data-tema]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
      };
    });
    $$('[data-sayim]', d).forEach((b) => {
      b.onclick = () => {
        try {
          if (b.dataset.sayim === '0') localStorage.setItem('kd-sayim', '0');
          else localStorage.removeItem('kd-sayim');
        } catch {}
        $$('[data-sayim]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
      };
    });
    $('[data-gorus]', d).addEventListener('click', kapat);
  });
}
