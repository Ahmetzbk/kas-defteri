/* The way between the screens. */
import { $, $$, D, kapak, sahneDur } from './ortak.js';
import { benAc } from './ben.js';
import { yukleEkran, duzenEkran } from './programyukle.js';
import { ozelYukle } from './ozel.js';
import { ogren, hareket } from './ogren.js';
import { tanis, basla, kur, hazirSil, hazirlar, programim } from './programim.js';
import { bugun } from './bugun.js';
import { oturumBasla, oturumDur, ozet } from './oturum.js';
import { ilerleme } from './ilerleme.js';
import { gizlilik, hakkinda, kosullar, gorusAc } from './yasal.js';
import { olay } from './olay.js';
import { uygulamaBasla } from './uygulama.js';
import { hesapEkran, hesapBasla } from './hesap.js';
import { beslenme } from './beslenme.js';
import { sayfaCevir } from './dil.js';
import { kaliciGeri } from './kalici.js';
import { yerliBasla } from './yerli.js';
import { hataDinle } from './hata.js';

sayfaCevir();
hataDinle();
uygulamaBasla();

const EKRAN = { bugun, ogren, basla, kur, hazir: hazirlar, program: programim, antrenman: oturumBasla, ozet, gelisim: ilerleme, yukle: yukleEkran, taslak: duzenEkran, tanis, gizlilik, kosullar, hakkinda, hesap: hesapEkran, beslenme };
const SEKME = { hareket: 'ogren', basla: 'program', kur: 'program', hazir: 'program', yukle: 'program', taslak: 'program', antrenman: 'bugun', ozet: 'bugun', beslenme: 'bugun' };
const YALIN = ['tanis', 'kur', 'antrenman']; // no tabs on these
/* what is counted (anonymously, see olay.js), by screen */
const SAYIM = { hareket: 'hareket', gelisim: 'gelisim', program: 'program', antrenman: 'antrenman_basla', ozet: 'antrenman_bitir' };
let son = null;

function ciz() {
  let a = location.hash.slice(1);
  if (!a) a = D.tanis ? 'bugun' : 'tanis';
  const har = a.startsWith('hareket-');
  const ad = har ? 'hareket' : EKRAN[a] ? a : 'bugun';
  if (son === 'antrenman') oturumDur();
  sahneDur();
  if (ad !== 'kur') hazirSil();
  document.body.dataset.ekran = ad;
  document.body.classList.toggle('yalin', YALIN.includes(ad));
  const sek = SEKME[ad] || ad;
  $$('.sekme a').forEach((x) => (x.hash === '#' + sek ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
  $('#ben img').src = kapak('durus');
  $('#suren').hidden = !(D.prog && D.oturum?.har?.some((x) => x.set.length)) || ad === 'antrenman' || ad === 'bugun';
  son = ad;
  if (SAYIM[ad]) olay(SAYIM[ad]);
  if (har) hareket(a.slice(8));
  else EKRAN[ad]();
}
addEventListener('hashchange', () => {
  ciz();
  scrollTo(0, 0);
});
const yeniden = () => {
  const y = scrollY;
  ciz();
  scrollTo(0, y);
};
$('#ben').onclick = () => benAc(yeniden);
addEventListener('kd-yenile', yeniden); // the account brought new data
document.addEventListener('click', (e) => e.target.closest?.('[data-gorus]') && gorusAc());
/* inside the store app: when the phone cleared the web view's storage, the log comes back from the app's file */
if (await kaliciGeri()) {
  location.reload();
  await new Promise(() => {}); // stop here: nothing may save the stale copy over the one just put back
}
olay('ac');
ozelYukle();
yerliBasla();
if (location.hash && !D.tanis) D.tanis = true;
ciz();
hesapBasla();
document.documentElement.dataset.hazir = 1;
