/* Anonymous counting: only a name is sent (never an id, an address or what the person typed), each name once per page
   load, and only from the real site or the store app. Nothing is sent from a preview, a local server or when the browser says Do Not Track. */
import { yerli } from './yerli.js';
import { adres } from './sunucu.js';
const ONIZLEME = /(^|\.)(claude\.ai|claudeusercontent\.com)$/;
const gercek = () => {
  try {
    if (yerli()) return true; // the store app (its page is https://localhost or capacitor://localhost)
    return location.protocol === 'https:' && !ONIZLEME.test(location.hostname) && location.hostname !== '127.0.0.1' && location.hostname !== 'localhost';
  } catch {
    return false;
  }
};
const izin = () => navigator.doNotTrack !== '1' && navigator.globalPrivacyControl !== true;
/* may feedback be sent from here (a deliberate act, so Do Not Track does not apply) */
export const gonderAcik = gercek();
/* the person's own switch (Profile): '0' = off; kept on this device only, never inside the data */
export const sayimOku = () => {
  try {
    return localStorage.getItem('kd-sayim') !== '0';
  } catch {
    return true;
  }
};
export const olayAcik = gonderAcik && izin();
const gitti = new Set();
export function olay(ad) {
  if (!olayAcik || !sayimOku() || gitti.has(ad)) return;
  gitti.add(ad);
  try {
    const govde = JSON.stringify({ ad });
    if (yerli()) fetch(adres('/olay'), { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: govde }).catch(() => {});
    else navigator.sendBeacon('/olay', new Blob([govde], { type: 'application/json' }));
  } catch {}
}
