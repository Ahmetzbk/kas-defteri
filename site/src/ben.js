/* The profile: whose body shows the moves, the level, the data, the pages about the site. */
import { $, $$, D, sakla, tabaka, kapak, OK } from './ortak.js';
import { yedekHtml, yedekKur } from './yedek.js';
import { kurulumHtml, kurulumKur } from './uygulama.js';

const SEV = [[1, 'Yeni'], [2, 'Orta'], [3, 'İleri']];
export function benAc(degisti) {
  const s = D.prog?.a.seviye || D.cevap.seviye;
  tabaka('Profil', `
    <div class="ben-iki" role="group" aria-label="Hareketi gösteren">${[['boga', 'Boğaç'], ['kiz', 'Selcen']].map(([k, x]) => `<button id="kim-${k}" data-kim="${k}" aria-pressed="${D.kim === k}"><img src="${kapak('durus', k)}" alt="" width="420" height="420">${x}</button>`).join('')}</div>
    <div class="blok" style="gap:6px"><h3>Anlatım ve öneri düzeyi</h3><div class="ikili" role="group" aria-label="Düzey">${SEV.map(([n, x]) => `<button data-sev="${n}" aria-pressed="${s === n}">${x}</button>`).join('')}</div><p class="kck sol">Programını değiştirmez, dili ve gösterilen ayrıntıyı değiştirir.</p></div>
    ${kurulumHtml()}
    <div class="blok" style="gap:6px"><h3>Yedek</h3>${yedekHtml()}</div>
    <div class="ben-sat"><a href="#gizlilik">Verim ve gizlilik ${OK}</a><a href="#hakkinda">Hakkında ve kaynaklar ${OK}</a><button data-gorus>Görüş yaz ${OK}</button></div>
    <p class="kaynak">Deneme sürümü. Üyelik yok, kayıtların yalnız bu tarayıcıda durur.</p>`, (d, kapat) => {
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
    $('[data-gorus]', d).addEventListener('click', kapat);
  });
}
