/* Speech to text with the browser's own recogniser (Web Speech API). Chrome sends the sound to Google, Safari to Apple;
   the page says so beside the button. Missing in Firefox and, it seems, in an iPhone home-screen app: then there is no
   button and typing stays. */
import { t, YER } from './dil.js';
import { yerli } from './yerli.js';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

const Tanima = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
/* in the app the web API is not trusted: the native plugin is asked once, and the mic button shows only if it says yes */
let yerliSes = false;
if (yerli()) {
  try {
    SpeechRecognition.available()
      .then((r) => (yerliSes = !!r?.available))
      .catch(() => {});
  } catch {}
}
export const sesVar = () => (yerli() ? yerliSes : !!Tanima);

const HATA = {
  'not-allowed': 'Mikrofon izni yok. Tarayıcının ayarlarından izin verebilirsin.',
  'service-not-allowed': 'Bu tarayıcı burada sesle yazmaya izin vermiyor. Yazarak ekleyebilirsin.',
  'no-speech': 'Ses duyulmadı. Düğmeye basıp tekrar söyle.',
  'audio-capture': 'Mikrofon bulunamadı.',
  network: 'Sesle yazmak için internet gerekir.',
  'language-not-supported': 'Bu tarayıcı Türkçe sesi tanımıyor.',
};

/* listen once: ara(text) while speaking, son(text) when done, bitti(error message or '') at the end; returns stop() */
export function dinle({ ara, son, bitti }) {
  if (yerli()) return dinleYerli({ ara, son, bitti });
  if (!Tanima) {
    bitti?.(t(yerli() ? 'Bu telefonda sesle yazma yok.' : 'Bu tarayıcıda sesle yazma yok.'));
    return () => {};
  }
  const r = new Tanima();
  r.lang = YER; // the chosen language's locale (tr-TR, en-US, ...)
  r.interimResults = true;
  r.continuous = false;
  r.maxAlternatives = 1;
  let kesin = '';
  let hata = '';
  r.onresult = (e) => {
    let gecici = '';
    kesin = '';
    for (const x of e.results) {
      if (x.isFinal) kesin += x[0].transcript;
      else gecici += x[0].transcript;
    }
    ara?.((kesin + ' ' + gecici).trim());
  };
  r.onerror = (e) => {
    if (e.error !== 'aborted') hata = t(HATA[e.error] || 'Ses anlaşılamadı. Tekrar dene.');
  };
  r.onend = () => {
    if (kesin.trim()) son?.(kesin.trim());
    bitti?.(kesin.trim() ? '' : hata);
  };
  try {
    r.start();
  } catch {
    bitti?.(t('Sesle yazma başlatılamadı.'));
  }
  return () => {
    try {
      r.stop();
    } catch {}
  };
}

/* the same, through the native plugin: partial results come as events, the last one is kept as the final text */
function dinleYerli({ ara, son, bitti }) {
  let son_ = '';
  let hata = '';
  let bitis = false;
  let dinleyen = null;
  const bit = () => {
    if (bitis) return;
    bitis = true;
    clearTimeout(zt);
    try {
      dinleyen?.remove();
      SpeechRecognition.removeAllListeners().catch(() => {});
    } catch {}
    if (son_.trim()) son?.(son_.trim());
    bitti?.(son_.trim() ? '' : hata);
  };
  const zt = setTimeout(() => {
    SpeechRecognition.stop().catch(() => {});
    bit();
  }, 30000);
  (async () => {
    try {
      let iz = await SpeechRecognition.checkPermissions();
      if (iz.speechRecognition !== 'granted') iz = await SpeechRecognition.requestPermissions();
      if (iz.speechRecognition !== 'granted') {
        hata = t('Mikrofon izni yok. Telefonun ayarlarından izin verebilirsin.');
        return bit();
      }
      if (bitis) return;
      dinleyen = await SpeechRecognition.addListener('partialResults', (e) => {
        son_ = (e.matches?.[0] || '').trim();
        ara?.(son_);
      });
      await SpeechRecognition.addListener('listeningState', (e) => {
        if (e.status === 'stopped') bit();
      });
      const r = await SpeechRecognition.start({ language: YER, maxResults: 1, partialResults: true, popup: false });
      if (r?.matches?.[0] && !son_) son_ = r.matches[0].trim();
    } catch {
      hata = son_ ? '' : t('Sesle yazma başlatılamadı.');
      bit();
    }
  })();
  return () => {
    SpeechRecognition.stop().catch(() => {});
    setTimeout(bit, 400);
  };
}
