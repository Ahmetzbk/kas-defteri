/* "I have 30 minutes today": the day cut to the time (kisalt in program.js), for today only. */
import { dakika, kisalt } from './program.js';
import { D, sakla } from './ortak.js';
import { bas } from './gelisim.js';
import { t } from './dil.js';

/* the day as it will be done: cut when a time was picked today for this day */
export function bugunku(gun) {
  const g = D.prog.gunler[gun];
  const k = D.kisa;
  return k && k.gun === gun && bas(k.t) === bas(Date.now()) ? kisalt(g, k.dk) : g;
}
export const secilenDk = (gun) => (D.kisa && D.kisa.gun === gun && bas(D.kisa.t) === bas(Date.now()) ? D.kisa.dk : 0);

export function vakitHtml(gun) {
  const tam = dakika(D.prog.gunler[gun]);
  const l = [20, 30, 45, 60].filter((x) => x < tam - 4);
  if (!l.length) return '';
  const s = secilenDk(gun);
  return `<div class="vakit"><span class="sol">${t('Vaktin')}</span><div class="ikili" role="group" aria-label="${t('Bugün ne kadar vaktin var?')}">${l.map((x) => `<button data-dk="${x}" aria-pressed="${s === x}">${t('{n} dk', { n: x })}</button>`).join('')}<button data-dk="0" aria-pressed="${!s}">${t('Tamamı')}</button></div></div>`;
}
export function vakitKur(k, gun, yenile) {
  k.querySelectorAll('[data-dk]').forEach((b) => {
    b.onclick = () => {
      const dk = +b.dataset.dk;
      D.kisa = dk ? { gun, dk, t: Date.now() } : null;
      sakla();
      yenile();
    };
  });
}
