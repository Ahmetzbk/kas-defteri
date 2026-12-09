/* The one place that talks to the phone (Capacitor). Every call is a no-op on the web and never throws into the app. */
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';

export const yerli = () => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};
const guvenli = (f) => {
  if (!yerli()) return;
  try {
    Promise.resolve(f()).catch(() => {});
  } catch {}
};

/* a small tap: 'set' = a set logged, 'rekor' = a new record, 'hafif' = the rest is over */
export const titre = (tur) =>
  guvenli(() => (tur === 'rekor' ? Haptics.notification({ type: NotificationType.Success }) : Haptics.impact({ style: tur === 'set' ? ImpactStyle.Medium : ImpactStyle.Light })));

/* one rest notification at a time, always the same id. Calls run one after another, and each carries a number:
   a schedule that was overtaken (a cancel or a newer schedule came while it waited) never goes out. */
const DINLENME_ID = 7001;
let sira = 0;
let zincir = Promise.resolve();
const sirala = (f) => guvenli(() => (zincir = zincir.then(f).catch(() => {})));
const temizle = async () => {
  await LocalNotifications.cancel({ notifications: [{ id: DINLENME_ID }] });
  await LocalNotifications.removeDeliveredNotificationsById({ ids: [DINLENME_ID] }).catch(() => {});
};
export const dinlenmeIptal = () => {
  sira++;
  sirala(temizle);
};
export const dinlenmeKur = (ms, baslik, govde) => {
  const no = ++sira;
  if (!(ms > 500)) return sirala(temizle);
  const at = new Date(Date.now() + ms);
  sirala(async () => {
    await temizle();
    if (no !== sira) return;
    // allowWhileIdle: still comes when the phone dozes off in a pocket (Android may hold it back a little)
    await LocalNotifications.schedule({ notifications: [{ id: DINLENME_ID, title: baslik, body: govde, schedule: { at, allowWhileIdle: true } }] });
  });
};

/* ask only while the phone has not been answered; a "no" is never asked again (the phone keeps it) */
export const bildirimIzni = () =>
  guvenli(async () => {
    const d = (await LocalNotifications.checkPermissions()).display;
    if (d === 'prompt' || d === 'prompt-with-rationale') await LocalNotifications.requestPermissions();
  });

/* status bar text: light on dark screens (the workout is always dark), dark on light ones */
function barStil() {
  const k = document.documentElement.dataset.theme;
  const koyu = location.hash === '#antrenman' || k === 'dark' || (k !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  guvenli(() => StatusBar.setStyle({ style: koyu ? Style.Dark : Style.Light }));
}

let basladi = false;
export function yerliBasla() {
  if (basladi) return;
  basladi = true;
  guvenli(() => {
    document.documentElement.classList.add('yerli'); // the store app: no "trial version" labels ([data-beta])
    // Android back: close the topmost open sheet, else go back a screen, else send the app to the background
    App.addListener('backButton', (e) => {
      try {
        const acik = document.querySelectorAll('dialog[open]');
        if (acik.length) return acik[acik.length - 1].close();
        if (e?.canGoBack !== false && location.hash !== '' && location.hash !== '#bugun') return history.back();
        App.minimizeApp().catch(() => {});
      } catch {}
    });
    barStil();
    addEventListener('hashchange', barStil);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', barStil);
    new MutationObserver(barStil).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  });
}
