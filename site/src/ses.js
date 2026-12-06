/* Speech to text with the browser's own recogniser (Web Speech API). Chrome sends the sound to Google, Safari to Apple;
   the page says so beside the button. Missing in Firefox and, it seems, in an iPhone home-screen app: then there is no
   button and typing stays. */
import { t, YER } from './dil.js';

const Tanima = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const sesVar = () => !!Tanima;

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
  if (!Tanima) {
    bitti?.(t('Bu tarayıcıda sesle yazma yok.'));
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
