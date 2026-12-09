/* Units: kg or lb for loads and body weight, cm or in for height and body measures.
   Everything is STORED in kg and cm, as before (set.kg, D.kilo[].kg, D.beden.boy, D.olcu): only what the person sees
   and types is in their unit. So old logs, backups and the account's merge never change, and switching the unit
   only changes the screens.
   A load typed in lb is kept as kg with three decimals, enough to come back as the same lb (135 lb -> "61,235" -> 135).
   The choice is D.birim = { a: 'kg'|'lb', u: 'cm'|'in' }; with none, it follows the phone's region (US, Liberia,
   Myanmar: lb and in). ortak.js hands the setting over with birimKaynak, so this file needs nothing but dil.js. */
import { sayi as sy, YER } from './dil.js';

export const LB = 0.45359237; // kg in one pound
export const INC = 2.54; // cm in one inch

/* the phone's region says lb? */
const bolge = () => {
  try {
    const l = (typeof navigator !== 'undefined' && (navigator.languages?.[0] || navigator.language)) || YER || '';
    return /-(US|LR|MM)\b/i.test(l);
  } catch {
    return false;
  }
};
let kaynak = () => null;
/* ortak.js: birimKaynak(() => D.birim) */
export const birimKaynak = (f) => (kaynak = f);
export const varsayilan = () => (bolge() ? { a: 'lb', u: 'in' } : { a: 'kg', u: 'cm' });
const sec = () => ({ ...varsayilan(), ...(kaynak() || {}) });
export const agB = () => (sec().a === 'lb' ? 'lb' : 'kg');
export const uzB = () => (sec().u === 'in' ? 'in' : 'cm');
export const lbMi = () => agB() === 'lb';
export const inMi = () => uzB() === 'in';

const sayiOku = (x) => {
  const n = parseFloat(String(x ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
};
const yuv = (n, k) => Math.round(n * 10 ** k) / 10 ** k;

/* ---- loads and body weight */
/* kg (number or stored string) -> a number in the person's unit, to one decimal */
export const kgdan = (kg) => {
  const n = sayiOku(kg);
  return lbMi() ? yuv(n / LB, 1) : yuv(n, 2);
};
/* a number in the person's unit -> kg (number) */
export const kgya = (v) => {
  const n = sayiOku(v);
  return lbMi() ? yuv(n * LB, 3) : n;
};
/* a value typed in the person's unit -> the stored kg string ('' for none), with the comma the log has always used */
export const kgSakla = (v) => {
  const n = sayiOku(v);
  return n > 0 ? String(kgya(n)).replace('.', ',') : '';
};
/* stored kg -> the input's text in the person's unit ('' for none), with the language's decimal mark */
const virgul = () => /,/.test(sy(1.5));
export const kgGir = (kg) => {
  const n = sayiOku(kg);
  return n > 0 ? String(kgdan(n)).replace('.', virgul() ? ',' : '.') : '';
};
/* stored kg -> "135" / "61,2" for the screen (no unit) */
export const agSayi = (kg, o = {}) => sy(kgdan(kg), { maximumFractionDigits: lbMi() ? 1 : 2, useGrouping: !!o.grup, ...o });
/* stored kg -> "135 lb" / "61,2 kg" */
export const agYaz = (kg, o) => `${agSayi(kg, o)} ${agB()}`;
/* a set: "135 lb × 8", or the reps alone for a bodyweight set */
export const setYaz = (s) => (sayiOku(s?.kg) > 0 ? `${agYaz(s.kg)} × ${s.t}` : String(s?.t ?? ''));
/* total load (kg) for a summary: "12.340 lb" / "4,2 ton" in kg */
export const yukYaz = (kg, tonF) => {
  if (lbMi()) return `${sy(Math.round(kg / LB))} lb`;
  return kg >= 1000 && tonF ? tonF(yuv(kg / 1000, 1)) : `${sy(Math.round(kg))} kg`;
};

/* ---- the equipment's steps, in the person's unit */
/* the increment to add, by equipment (dumbbells step 1 kg below 10 kg, 2 kg above; 5 lb pairs in the US) */
const ADIM = { kg: { bar: 2.5, dambil: 1, makine: 5, kablo: 2.5, kettlebell: 2, bant: 1 }, lb: { bar: 5, dambil: 5, makine: 10, kablo: 5, kettlebell: 5, bant: 2.5 } };
export const adimB = (alet, v) => (lbMi() ? ADIM.lb[alet] || 5 : alet === 'dambil' && v >= 10 ? 2 : ADIM.kg[alet] || 2.5);
/* the lightest load the equipment takes: the empty Olympic bar */
export const barB = () => (lbMi() ? 45 : 20);
/* plates for one side, heaviest first */
export const plakaB = () => (lbMi() ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25]);

/* ---- height and body measures (stored in cm) */
export const cmden = (cm) => (inMi() ? yuv(sayiOku(cm) / INC, 1) : yuv(sayiOku(cm), 1));
export const cmye = (v) => (inMi() ? yuv(sayiOku(v) * INC, 1) : sayiOku(v));
export const uzYaz = (cm) => `${sy(cmden(cm), { maximumFractionDigits: 1 })} ${uzB()}`;
/* height: 5'10" (in) or 178 cm */
export const boyYaz = (cm) => {
  if (!inMi()) return `${Math.round(sayiOku(cm))} cm`;
  const i = Math.round(sayiOku(cm) / INC);
  return `${Math.floor(i / 12)}′${i % 12}″`;
};
/* feet + inches typed -> cm */
export const ftInCm = (ft, inch) => yuv((sayiOku(ft) * 12 + sayiOku(inch)) * INC, 1);
export const cmFtIn = (cm) => {
  const i = Math.round(sayiOku(cm) / INC);
  return [Math.floor(i / 12), i % 12];
};

/* a finished sentence with the unit's symbol swapped: "kg" and "cm" are the same symbols in every language, so the
   translation tables keep their keys and the screen says lb / in where it should */
export const kgMetin = (s) => (lbMi() ? String(s).replace(/\bkg\b/g, 'lb') : s);
export const cmMetin = (s) => (inMi() ? String(s).replace(/\bcm\b/g, 'in') : s);
