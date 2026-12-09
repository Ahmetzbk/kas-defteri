/* Errors the page hits go to /hata, so a crash on a phone we never held still reaches us. Only the message, the
   place in our code, a short stack, the screen and web/app are sent; the Worker cuts out anything personal again.
   Same rules as the counting (olay.js): only from the real site or the app, and never when the person turned
   counting off in Profile. At most five a page load, each message once. */
import { gonderAcik, sayimOku } from './olay.js';
import { yerli } from './yerli.js';
import { adres } from './sunucu.js';

const giden = new Set();
const GURULTU = /^(Script error\.?|ResizeObserver loop|.*Load failed|.*NetworkError|.*Failed to fetch|AbortError)/i;

export function hataGonder(m, y, s) {
  try {
    m = String(m || '').slice(0, 300);
    if (!gonderAcik || !sayimOku() || !m || GURULTU.test(m) || giden.size >= 5 || giden.has(m)) return;
    giden.add(m);
    const govde = JSON.stringify({ m, y: String(y || '').slice(0, 200), s: String(s || '').slice(0, 1500), e: location.hash.slice(1) || 'bugun', o: yerli() ? 'app' : 'web' });
    if (yerli()) fetch(adres('/hata'), { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: govde }).catch(() => {});
    else navigator.sendBeacon('/hata', new Blob([govde], { type: 'application/json' }));
  } catch {}
}

export function hataDinle() {
  addEventListener('error', (e) => {
    if (!e.error && !e.message) return; // a picture or script that did not load: not an error in our code
    hataGonder(e.message || e.error?.message, e.filename ? `${e.filename}:${e.lineno}:${e.colno}` : '', e.error?.stack);
  });
  addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    hataGonder(r?.message || (typeof r === 'string' ? r : r?.name || 'rejection'), '', r?.stack);
  });
}
