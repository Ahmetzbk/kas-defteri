/* Anonymous counting: only a name is sent (never an id, an address or what the person typed), each name once per page
   load, and only from the real site. Nothing is sent from a preview, a local server or when the browser says Do Not Track. */
const ONIZLEME = /(^|\.)(claude\.ai|claudeusercontent\.com)$/;
const gercek = () => {
  try {
    return location.protocol === 'https:' && !ONIZLEME.test(location.hostname) && location.hostname !== '127.0.0.1' && location.hostname !== 'localhost';
  } catch {
    return false;
  }
};
const izin = () => navigator.doNotTrack !== '1' && navigator.globalPrivacyControl !== true;
/* may feedback be sent from here (a deliberate act, so Do Not Track does not apply) */
export const gonderAcik = gercek();
export const olayAcik = gonderAcik && izin();
const gitti = new Set();
export function olay(ad) {
  if (!olayAcik || gitti.has(ad)) return;
  gitti.add(ad);
  try {
    navigator.sendBeacon('/olay', new Blob([JSON.stringify({ ad })], { type: 'application/json' }));
  } catch {}
}
