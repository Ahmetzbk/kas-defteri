/* The site as an app: the service worker (so it opens with no connection) and "add to the home screen".
   Android Chrome offers its own install sheet (kept from beforeinstallprompt); iPhone has none, so the steps are told. */
import { $ } from './ortak.js';
import { t } from './dil.js';
import { yerli } from './yerli.js';

let teklif = null;
const kurulu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function uygulamaBasla() {
  if (!yerli() && 'serviceWorker' in navigator && location.protocol !== 'file:')
    {
      const kaydet = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
      // the app module may start after 'load' has already fired
      document.readyState === 'complete' ? kaydet() : addEventListener('load', kaydet);
    }
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    teklif = e;
  });
  addEventListener('appinstalled', () => (teklif = null));
}

/* the profile's block: nothing once it is installed */
export function kurulumHtml() {
  if (yerli() || kurulu()) return '';
  if (teklif) return `<div class="blok" style="gap:6px"><h3>${t('Uygulama olarak ekle')}</h3><button class="dug ikn" data-kur>${t('Ana ekrana ekle')}</button><p class="kck sol">${t('Simgesiyle açılır, salonda internet çekmese de çalışır.')}</p></div>`;
  if (ios())
    return `<div class="blok" style="gap:6px"><h3>${t('Uygulama olarak ekle')}</h3><p class="kck sol">${t("Safari'de alttaki <b>Paylaş</b> düğmesine dokun, sonra <b>Ana Ekrana Ekle</b>'yi seç. Simgesiyle açılır, salonda internet çekmese de çalışır.")}</p></div>`;
  return '';
}
export function kurulumKur(k) {
  const b = $('[data-kur]', k);
  if (!b) return;
  b.onclick = async () => {
    if (!teklif) return;
    teklif.prompt();
    const { outcome } = await teklif.userChoice;
    if (outcome === 'accepted') b.closest('.blok')?.remove();
    teklif = null;
  };
}

/* a short soft bell when the rest is over (an iPhone does not vibrate for a web page) */
let ses = null;
export function sesHazirla() {
  try {
    ses ||= new AudioContext();
    if (ses.state === 'suspended') ses.resume();
  } catch {}
}
export function zil() {
  if (!ses) return;
  try {
    if (ses.state === 'suspended') ses.resume().catch(() => {}); // the phone may have paused it while the screen slept
    const t0 = ses.currentTime;
    for (const [f, d] of [
      [880, 0],
      [1320, 0.16],
    ]) {
      const o = ses.createOscillator();
      const g = ses.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d);
      g.gain.exponentialRampToValueAtTime(0.25, t0 + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.5);
      o.connect(g).connect(ses.destination);
      o.start(t0 + d);
      o.stop(t0 + d + 0.55);
    }
  } catch {}
}
