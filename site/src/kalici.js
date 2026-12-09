/* Keeping the log safe on the phone.
   The app keeps D in localStorage ('kd-site'). Inside the store app (Capacitor) the phone may clear a web view's
   storage when it runs low on space, so every save is also written to a file in the app's own data folder
   (Filesystem, Directory.Data: removed only with the app). On start, when that file is newer than localStorage (or
   localStorage is empty or does not read), it is put back and the page reloads once with it.
   In a browser there is no such folder: the browser is asked to keep this site's storage (navigator.storage.persist),
   and the account and the backup file stay the real safety.
   The file holds { t, d }: t = when it was saved, the same t as localStorage's 'kd-site-t'. Written to a .tmp file
   first and then renamed, so a crash halfway never leaves half a file. Writes run one at a time; a failed one is
   tried again with the next save or when the app goes to the background. */
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { App } from '@capacitor/app';

const DOSYA = 'kd-site.json';
const GECICI = 'kd-site.tmp';
const ANAHTAR = 'kd-site';
const ZAMAN = 'kd-site-t';

let deneme = null; // tests put a fake Filesystem here
export const _kaliciDeneme = (f) => (deneme = f);
const fs = () => deneme || (Capacitor.isNativePlatform() ? Filesystem : null);
const VERI = Directory?.Data || 'DATA';
const UTF8 = Encoding?.UTF8 || 'utf8';

const ls = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
      return true;
    } catch {
      return false;
    }
  },
};
const okunur = (s) => {
  try {
    JSON.parse(s);
    return true;
  } catch {
    return false;
  }
};

let bekleyen = null;
let zamanlayici = 0;
let zincir = Promise.resolve();
async function yaz1() {
  const f = fs();
  const v = bekleyen;
  bekleyen = null;
  if (!f || v == null) return;
  try {
    await f.writeFile({ path: GECICI, data: v, directory: VERI, encoding: UTF8 });
    await f.rename({ from: GECICI, to: DOSYA, directory: VERI, toDirectory: VERI });
  } catch (e) {
    if (bekleyen == null) bekleyen = v; // keep it for the next try, unless a newer save came meanwhile
    console.warn('kalici', e);
  }
}
/* one write at a time: two renames racing could put an older log over a newer one */
const yaz = () => (zincir = zincir.then(yaz1));
export const kaliciBosalt = () => {
  clearTimeout(zamanlayici);
  return bekleyen ? yaz() : zincir;
};

/* after each save of D: the json written to localStorage; the file follows a second later (or at once when hidden) */
export function kaliciSakla(json) {
  const t = Date.now();
  ls.set(ZAMAN, String(t));
  if (!fs()) return;
  bekleyen = JSON.stringify({ t, d: json });
  clearTimeout(zamanlayici);
  zamanlayici = setTimeout(yaz, 1000);
}
if (typeof document !== 'undefined')
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') kaliciBosalt();
  });
/* the app's own pause comes even when the web view does not fire visibilitychange */
try {
  if (Capacitor.isNativePlatform()) App.addListener('pause', () => kaliciBosalt());
} catch {}

/* on start: true when the file was newer and has been put back (the caller reloads) */
export async function kaliciGeri() {
  const f = fs();
  if (!f) {
    /* not awaited: Firefox may ask the person, and the app must not wait for that */
    try {
      navigator.storage?.persisted?.().then((v) => v || navigator.storage.persist()).catch(() => {});
    } catch {}
    return false;
  }
  try {
    const r = await f.readFile({ path: DOSYA, directory: VERI, encoding: UTF8 });
    const { t, d } = JSON.parse(r.data);
    const simdi = ls.get(ANAHTAR);
    const yerel = +(ls.get(ZAMAN) || 0);
    /* put back when localStorage is empty, does not read, or is older than the file */
    if (typeof d === 'string' && d.length > 2 && okunur(d) && (!simdi || !okunur(simdi) || t > yerel)) {
      if (ls.set(ANAHTAR, d) && ls.set(ZAMAN, String(t))) return true;
    }
  } catch {
    /* no file yet (first start) or it does not read: nothing to put back */
  }
  return false;
}
