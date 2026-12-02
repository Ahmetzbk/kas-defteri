/* Voice tempo: says the phase of the move out loud (or beeps) so the set can be followed without looking. */
import { D, S, sakla } from './ortak.js';
import { HAREKET } from './hareket.js';
import { sesHazirla } from './uygulama.js';

let tr = null;
let beepCtx = null;
let son = -1;

const sesVar = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
const sesler = () => {
  try {
    return speechSynthesis.getVoices();
  } catch {
    return [];
  }
};
const trSes = () => (tr ||= sesler().find((v) => /^tr/i.test(v.lang)) || null);

/* a short soft tone: lower pitch for the moving phases, higher for the hard one */
function bip(zor) {
  try {
    beepCtx ||= new AudioContext();
    if (beepCtx.state === 'suspended') beepCtx.resume();
    const t = beepCtx.currentTime;
    const o = beepCtx.createOscillator();
    const g = beepCtx.createGain();
    o.type = 'sine';
    o.frequency.value = zor ? 880 : 520;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(beepCtx.destination);
    o.start(t);
    o.stop(t + 0.3);
  } catch {}
}
function soyle(metin, zor) {
  if (sesVar() && sesler().length) {
    try {
      const u = new SpeechSynthesisUtterance(metin);
      u.lang = 'tr-TR';
      const v = trSes();
      if (v) u.voice = v;
      u.rate = 1.1;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      return;
    } catch {}
  }
  bip(zor);
}

export const ritimAcik = () => !!D.ritim;
export function ritimDur() {
  son = -1;
  try {
    if (sesVar()) speechSynthesis.cancel();
  } catch {}
}
/* inside a tap: unlock audio and speech, flip the choice */
export function ritimDegis() {
  D.ritim = !D.ritim;
  sakla();
  sesHazirla();
  if (D.ritim) {
    bip(false); // unlocks a fallback beep context on iOS
    try {
      if (sesVar()) {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        speechSynthesis.speak(u);
      }
    } catch {}
  } else ritimDur();
  son = -1;
  return D.ritim;
}
/* hooks the stage loop for the current move; calis() says whether a set is in progress */
export function ritimKur(h, calis) {
  son = -1;
  const onceki = S?.st?.olay || null;
  const t = HAREKET[h.id]?.tempo;
  if (!S?.st || !h.oku || !t || !h.metin) return;
  const faz = h.metin.faz;
  S.st.olay = (d, z) => {
    onceki?.(d, z);
    if (!D.ritim || !calis()) {
      if (son !== -1) ritimDur();
      return;
    }
    let i = 0;
    while (i < 3 && z >= t[i]) {
      z -= t[i];
      i++;
    }
    if (i === son) return;
    son = i;
    if (t[i] < 0.4) return;
    soyle(faz[i].toLocaleLowerCase('tr-TR'), i === 1);
  };
}
