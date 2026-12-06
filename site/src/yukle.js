/* Reads a training program written as free text (typed, pasted, or turned into text from a file) into days and moves.
   Pure: no page, no state. `bul(metin)` (src/isim.js) is passed in, so tests can fake it.
   coz(metin, bul) -> { ad, takvim: 'hafta'|'dongu', gunler: [{ ad, gun|null, off, har: [move], not }], uyari: [] }
   off = rest days right after that training day (0-3); rest days before the first day count on the last (a cycle)
   move = { ham, id|null, guven, adaylar, set, t:[lo,hi], kg|null, rir|null, din|null, sure, not, varsayilan? } */

export const MAKS_GUN = 14;
export const MAKS_HAR = 25;
export const MAKS_METIN = 60 * 1024;
import { t as T } from "./dil.js";
/* a day's name in a message: the made-up "Gün 2" is said in the language, a written name is kept */
const gAd = (a) => {
  const m = /^Gün (\w+)$/.exec(String(a));
  return m ? T("Gün {n}", { n: m[1] }) : a;
};
export const ESIK = 0.5; // below this a match is only a candidate

const GUNAD = [
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
  "Pazar",
];
const BOS_ESLEME = () => ({ id: null, guven: 0, adaylar: [] });

/* lower case without Turkish letters, same length as the input, to match words with */
const sade = (s) =>
  String(s ?? "")
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u");

const sayi = (x) => parseFloat(String(x).replace(",", "."));
const sinir = (n, a, b) => Math.max(a, Math.min(b, n));

/* ---------------------------------------------------------------- the words */
const GUN_TAM = {
  pazartesi: 0,
  sali: 1,
  carsamba: 2,
  persembe: 3,
  cuma: 4,
  cumartesi: 5,
  pazar: 6,
  monday: 0,
  tuesday: 1,
  wednesday: 2,
  thursday: 3,
  friday: 4,
  saturday: 5,
  sunday: 6,
};
const GUN_KISA = {
  pzt: 0,
  sal: 1,
  car: 2,
  per: 3,
  cum: 4,
  cmt: 5,
  paz: 6,
  mon: 0,
  tue: 1,
  tues: 1,
  wed: 2,
  thu: 3,
  thur: 3,
  thurs: 3,
  fri: 4,
  sat: 5,
  sun: 6,
};
const KAS_SOZ = new Set(
  "push pull legs leg upper lower full body fullbody chest back shoulder shoulders arm arms biceps triceps abs core glute glutes quads quad hamstring hamstrings calves calf and day days workout session gogus sirt omuz kol kollar bacak bacaklar karin itis cekis ust alt tum vucut on arka kalca ve gunu antrenman antrenmani idman baldir trapez ayak program programi dinlenme rest off izin yok hepsi cardio kardiyo".split(
    " ",
  ),
);
const REST_GUN = /^(dinlenme|dinlen|rest|off|izin|yok|tatil|bos)\b/;
/* a rest day line or header: "OFF", "Day 4: Rest", "Perşembe: off", "OFF (30 dk yürüyüş)", "Aktif dinlenme: 30 dk yürüyüş".
   -> { not } (what follows the rest word) or null. A rest-time line ("Dinlenme 90 sn") and "Rest-pause curl" are not rest days. */
const GUN_ONEK =
  "(?:(?:pazartesi|sali|carsamba|persembe|cumartesi|cuma|pazar|monday|tuesday|wednesday|thursday|friday|saturday|sunday|pzt|cmt|mon|tues?|wed|thu(?:rs?)?|fri|sat|sun)(?![a-z0-9])(?:\\s*gunu(?![a-z]))?|(?:gun|day)\\s*[-#.]?\\s*\\d{1,2}(?![a-z0-9])|\\d{1,2}\\s*[.)\\-]?\\s*(?:gun|day)(?![a-z])|(?:gun|day)(?![a-z]))";
const REST_KELIME =
  "(?:aktif\\s*dinlenme|active\\s*recovery|off\\s*day|offday|off|rest\\s*day|restday|rest|dinlenme\\s*gunu|dinlenme|dinlen|istirahat|izin|tatil|bos\\s*gun|bos|free\\s*day|recovery)";
const REST_SATIR = new RegExp(
  `^(${GUN_ONEK})?[\\s:\\-–—.)·•|]*(${REST_KELIME})(?![a-z0-9]|-[a-z])`,
);
function dinlenmeSatir(s) {
  const f = sade(s);
  const m = REST_SATIR.exec(f);
  if (!m) return null;
  const kalan = s.slice(m[0].length);
  const k = sade(kalan);
  /* a bare "rest" / "dinlenme" in a day is mostly the rest time between sets */
  if (!m[1] && /^(?:rest|dinlenme|dinlen)$/.test(m[2].replace(/\s+/g, ""))) {
    if (
      /^[\s:=\-–]*\d+(?:[.,:]\d+)?\s*(?:sn|saniye|sec|seconds?|s|dk|dakika|min|minutes?)?\s*$/.test(
        k,
      ) ||
      /\b(?:sn|saniye|sec|seconds?)\b|^\s*(?:arasi|between|her\b|each\b|set)/.test(k)
    )
      return null;
  }
  const not = kalan
    .replace(/^[\s:;,.\-–—/|)(·•\t]+|[\s:;,.\-–—/|·•\t]+$/g, "")
    .replace(/\s*\t\s*/g, " ")
    .replace(/\s*(?<![\p{L}])(?:YENİ|YENI|NEW)(?![\p{L}])/gu, "")
    .replace(/\s+([;,.])/g, "$1")
    .replace(/^[\s;,.\-–—]+|[\s;,.\-–—]+$/g, "")
    .replace(/^\((.*)\)$/, "$1")
    .trim();
  return { not };
}
/* lines that are not moves: warm-up, cardio, stretching, totals */
const ISINMA =
  /^(isinma|isin\b|isinma|warm|esneme|stretch|sogu|cool|mobilite|mobility|aktivasyon|activation|kardiyo|cardio|dinlenme|rest|toplam|total|kalori|sure\b|duration|hedef\b|not\b|note\b|notlar|aciklama|uyari|dikkat|tip\b|ipucu|su\b|beslenme|protein|uyku)/;
const KARDIYO =
  /\b(kosu|kosu bandi|yuruyus|bisiklet|kardiyo|cardio|eliptik|elliptic|treadmill|jog|jogging|running|run|walk|walking|cycling|bike|stepper|merdiven|ip atlama|jump rope|yuzme|swim)\b/;
const ISARET = /[\u00a0\u2007\u202f]/g;

/* ---------------------------------------------------------------- numbers and units */
/* seconds from "90", "90 sn", "2 dk", "1:30" */
function saniye(v, birim, ipucu) {
  let n;
  if (/^\d+:\d{1,2}$/.test(v)) {
    const [a, b] = v.split(":").map(Number);
    n = a * 60 + b;
  } else {
    n = sayi(v);
    const b = sade(birim || ipucu || "");
    if (/^(dk|dakika|min|m)$/.test(b)) n *= 60;
    else if (!b && n <= 5) n *= 60;
  }
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}
const BIRIM_S = "(?:sn|saniye|sec|seconds?|s)";
const BIRIM_D = "(?:dk|dakika|min|minutes?)";
const BIRIM = `(?:${BIRIM_S}|${BIRIM_D})`;
const ARALIK = "(\\d+)(?:\\s*[-–—]\\s*(\\d+))*";
const ARALIK_ZINCIR = (m) => (m.match(/\d+/g) || []).map(Number);
const aralik = (lst) => [Math.min(...lst), Math.max(...lst)];
const birimSure = (b) =>
  new RegExp(`^${BIRIM_D}$`, "i").test(b || "") ? 60 : 1;

/* a line that carries sets, reps, a time or a weight */
const DESEN = new RegExp(
  [
    "\\d+\\s*[x*]\\s*\\d+",
    "\\bx\\s*\\d+\\s*x\\s*\\d+",
    "\\d+\\s*(?:set|sets|seri)\\b",
    "\\d+\\s*(?:tekrar|tkr|rep|reps|kez)\\b",
    "\\b\\d{1,2}(?:\\s*[-–/]\\s*\\d{1,2}){2,}\\b",
    `\\d+\\s*${BIRIM}\\b`,
    "\\d(?:[.,]\\d+)?\\s*(?:kg|kilo|lb|lbs)\\b",
  ].join("|"),
  "i",
);

/* ---------------------------------------------------------------- one move line */
function cikar(durum, re) {
  const m = re.exec(durum.w);
  if (m)
    durum.w =
      durum.w.slice(0, m.index) + " " + durum.w.slice(m.index + m[0].length);
  return m;
}
/* the same as cikar, matched on the folded text (İ, ş...: sade keeps the length) */
function cikarSade(durum, re) {
  const m = re.exec(sade(durum.w));
  if (m)
    durum.w =
      durum.w.slice(0, m.index) + " " + durum.w.slice(m.index + m[0].length);
  return m;
}
const ISTEGE = /(?<![a-z])(?:istege bagli|opsiyonel|optional|ops\.)(?![a-z])/;
/* a bracket that names another move to do instead ("dolu ise: Chest Press makine") gives no hint */
const KOSUL = /\b(?:ise|yoksa|olmazsa|dolu|if|or|veya|yerine|instead|alternatif)\b/;
const IPUCU =
  /\b(?:cable|kablo|kablolu|makine\w*|machine|smith|plate\s?loaded|hammer strength|tek kol|single arm|one arm|tek bacak|single leg|rear delt|adduction|abduction|v\s?bar|rope|halat|ip|dambil\w*|dumbbell|db|ez|duz bar|genis\w*|wide|dar|close|notr|neutral|ters tutus|reverse grip|oturarak|seated|ayakta|standing|yatarak|lying|egimli|incline|decline|barbell)\b/g;
const ipucuBul = (x) => sade(x).replace(/-/g, " ").match(IPUCU) || [];
/* rir, rest and weight: the same in the line and in its brackets */
function ekCoz(d, ip = {}) {
  let m;
  if ((m = cikar(d, /@?\s*\bRPE\s*[:=]?\s*(\d+(?:[.,]\d)?)/i)))
    d.rir ??= sinir(Math.round(10 - sayi(m[1])), 0, 5);
  if ((m = cikar(d, /@?\s*\bRIR\s*[:=]?\s*(\d)\b/i))) d.rir ??= +m[1];
  const dinRe = [
    new RegExp(
      `\\b(?:dinlenme|dinlen|rest|mola)\\s*(?:suresi|süresi|time)?\\s*[:=\\-]?\\s*(\\d+(?::\\d{1,2}|[.,]\\d+)?)\\s*(${BIRIM})?(?![a-z])`,
      "i",
    ),
    new RegExp(
      `(\\d+(?::\\d{1,2}|[.,]\\d+)?)\\s*(${BIRIM})\\.?\\s*(?:dinlenme|dinlen|rest|mola)\\b`,
      "i",
    ),
  ];
  for (const re of dinRe) {
    if ((m = cikar(d, re))) {
      d.din ??= saniye(m[1], m[2]);
      break;
    }
  }
  if (
    (m = cikar(
      d,
      /(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?\s*(?:kg|kgs|kilo)\b/i,
    ))
  )
    d.kg ??= sinir(sayi(m[1]), 0, 600);
  else if ((m = cikar(d, /(\d+(?:[.,]\d+)?)\s*(?:lb|lbs|pounds?)\b/i)))
    d.kg ??= Math.round(sayi(m[1]) * 0.4536 * 2) / 2;
  else if ((m = cikar(d, /\b(?:kg|kilo)\s*[:=]\s*(\d+(?:[.,]\d+)?)/i)))
    d.kg ??= sinir(sayi(m[1]), 0, 600);
  void ip;
}

/* the sets and reps of a line, taken out of d.w */
function setCoz(d) {
  let m;
  const SAYIM = `(\\d+)\\s*[x*]\\s*(\\d+(?:\\s*[-–—/]\\s*\\d+)*)\\s*(${BIRIM}\\b|tekrar\\b|tkr\\b|rep\\b|reps\\b|kez\\b)?`;
  const sureSet = (b) => b && new RegExp(`^${BIRIM}$`, "i").test(b);
  /* "x10x3": reps first, then sets */
  if (
    (m = cikar(d, /(?<![\w])x\s*(\d+(?:\s*[-–]\s*\d+)?)\s*x\s*(\d+)(?!\d)/i))
  ) {
    const l = ARALIK_ZINCIR(m[1]);
    d.set = +m[2];
    d.t = aralik(l);
    return;
  }
  /* "3 x 10 x 60": a weight at the end of a sets x reps x weight chain, when no unit was given */
  if ((m = cikar(d, new RegExp(SAYIM, "i")))) {
    let a = +m[1];
    let l = ARALIK_ZINCIR(m[2]);
    if (sureSet(m[3])) {
      d.sure = true;
      const k = birimSure(m[3]);
      d.set = a;
      d.t = aralik(l.map((x) => x * k));
    } else {
      if (a > 8 && l.length === 1 && l[0] <= 6) [a, l] = [l[0], [a]]; // "12x3" is 3 sets of 12
      d.set = a;
      d.t = aralik(l);
    }
    return;
  }
  /* "45 sn x 3" */
  if (
    (m = cikar(
      d,
      new RegExp(
        `(\\d+)(?:\\s*[-–]\\s*(\\d+))?\\s*(${BIRIM})\\s*[x*]\\s*(\\d+)(?!\\d)`,
        "i",
      ),
    ))
  ) {
    const k = birimSure(m[3]);
    d.sure = true;
    d.set = +m[4];
    d.t = aralik([+m[1], +(m[2] || m[1])].map((x) => x * k));
    return;
  }
  /* "3 set maksimum / F / failure" */
  if (
    (m = cikar(
      d,
      /(\d+)\s*(?:set|sets|seri|x)\s*(?:x\s*)?(?:of\s*)?(?:max(?:imum)?|maks(?:imum)?|failure|fail|amrap|f)(?![a-z])/i,
    ))
  ) {
    d.set = +m[1];
    d.tukenene = true;
    return;
  }
  /* "5 set 5 tekrar", "3 set x 12-15 tekrar", "3 sets of 10", "3 set 45 sn" */
  if (
    (m = cikar(
      d,
      new RegExp(
        `(\\d+)\\s*(?:set|sets|seri)\\s*(?:x|of|[:,\\-–])?\\s*(\\d+(?:\\s*[-–—/]\\s*\\d+|\\s*,\\s*\\d{1,2}(?!\\d))*)\\s*(${BIRIM}\\b|tekrar\\b|tkr\\b|rep\\b|reps\\b|kez\\b)?`,
        "i",
      ),
    ))
  ) {
    d.set = +m[1];
    const l = ARALIK_ZINCIR(m[2]);
    if (sureSet(m[3])) {
      d.sure = true;
      const k = birimSure(m[3]);
      d.t = aralik(l.map((x) => x * k));
    } else d.t = aralik(l);
    return;
  }
  /* "10 tekrar 3 set", "12-15 tekrar", "4 set" on their own */
  if (
    (m = cikar(
      d,
      /(\d+(?:\s*[-–,/]\s*\d+)*)\s*(?:tekrar|tkr|reps?|kez|times)\b/i,
    ))
  )
    d.t = aralik(ARALIK_ZINCIR(m[1]));
  if ((m = cikar(d, /(\d+)\s*(?:set|sets|seri)\b/i))) d.set = +m[1];
  else if ((m = cikar(d, /\b(?:set|seri)\w*\s*[:=]\s*(\d+)/i))) d.set = +m[1];
  if (!d.t && (m = cikar(d, /\btekrar\w*\s*[:=]\s*(\d+(?:\s*[-–]\s*\d+)*)/i)))
    d.t = aralik(ARALIK_ZINCIR(m[1]));
  if (
    d.set != null &&
    !d.t &&
    (m = cikar(
      d,
      new RegExp(`(\\d+)(?:\\s*[-–]\\s*(\\d+))?\\s*(${BIRIM})\\b`, "i"),
    ))
  ) {
    const k = birimSure(m[3]);
    d.sure = true;
    d.t = aralik([+m[1], +(m[2] || m[1])].map((x) => x * k));
  }
  if (d.set != null || d.t) return;
  /* a pyramid: 12-10-8-6 is four sets, from the heaviest to the lightest */
  if (
    (m = cikar(d, /(?<![\d.,])(\d{1,2}(?:\s*[-–/]\s*\d{1,2}){2,})(?![\d.,])/))
  ) {
    const l = ARALIK_ZINCIR(m[1]);
    d.set = l.length;
    d.t = aralik(l);
    d.piramit = true;
    return;
  }
  /* a time without sets: "Plank 45 sn" */
  if (
    (m = cikar(
      d,
      new RegExp(`(\\d+)(?:\\s*[-–]\\s*(\\d+))?\\s*(${BIRIM})\\b`, "i"),
    ))
  ) {
    const k = birimSure(m[3]);
    d.sure = true;
    d.t = aralik([+m[1], +(m[2] || m[1])].map((x) => x * k));
    return;
  }
  /* numbers at the end of the name: "Leg press 3 12", "Bench 4 8-10" */
  if ((m = /\s(\d{1,3})\s+(\d{1,3}(?:\s*[-–]\s*\d{1,3})?)\s*$/.exec(d.w))) {
    d.w = d.w.slice(0, m.index) + " ";
    d.set = +m[1];
    d.t = aralik(ARALIK_ZINCIR(m[2]));
    return;
  }
  /* "12-10": a range of reps */
  if ((m = cikar(d, /(?<![\d.,])(\d{1,3})\s*[-–]\s*(\d{1,3})(?![\d.,])/))) {
    d.t = aralik([+m[1], +m[2]]);
    return;
  }
  /* one number at the end: a few are sets, more are reps */
  if ((m = /\s(\d{1,3})\s*$/.exec(d.w))) {
    d.w = d.w.slice(0, m.index) + " ";
    if (+m[1] <= 5) d.set = +m[1];
    else d.t = [+m[1], +m[1]];
  }
}

/* name, sets, reps, weight, rest, effort of one line; null when it holds no name */
export function satirCoz(satir) {
  const ham = String(satir).replace(ISARET, " ").trim();
  const d = {
    w: ham.replace(/[×✕✖]/g, "x"),
    set: null,
    t: null,
    kg: null,
    rir: null,
    din: null,
    sure: false,
    not: [],
    tukenene: false,
    ss: "",
  };
  let m;
  if ((m = /^\s*([A-Da-d])\s*([1-4])\s*[).:\-]\s*/.exec(d.w))) {
    d.ss = (m[1] + m[2]).toUpperCase();
    d.w = d.w.slice(m[0].length);
  }
  if (cikar(d, /\b(?:s[uü]per\s?set|superset|biset|tri\s?set)\b\s*:?/i))
    d.ss ||= "S";
  if (cikar(d, /\bdrop\s?set\b/i)) d.not.push("Dropset");
  /* the brackets: rest, weight and effort are taken, the other words are kept as a note;
     the words that say which version of the move it is ("cable, tek kol", "makine") help to find it */
  const ic = [];
  const ipucu = [];
  d.w = d.w.replace(/[(\[]([^()\[\]]*)[)\]]/g, (_, c) => (ic.push(c), " "));
  for (const c of ic) {
    const e = { w: c, kg: null, rir: null, din: null };
    ekCoz(e);
    d.kg ??= e.kg;
    d.rir ??= e.rir;
    d.din ??= e.din;
    const yaz = e.w.replace(/[\s,;:.\-–@]+/g, " ").trim();
    if (/[a-zçğıöşü]{2}/i.test(yaz) && !/^\d/.test(yaz)) {
      if (/^(?:s[uü]per\s?set|superset|biset|tri\s?set)$/i.test(yaz)) d.ss ||= "S";
      else if (ISTEGE.test(sade(yaz))) d.not.push("İsteğe bağlı");
      else {
        d.not.push(e.w.replace(/\s+/g, " ").replace(/^[\s,;.\-–]+|[\s,;.\-–]+$/g, ""));
        if (!KOSUL.test(sade(yaz))) ipucu.push(...ipucuBul(yaz));
      }
    } else if (/\d/.test(yaz)) {
      d.w += " " + e.w.trim(); // sets and reps in brackets: "Bench press (4x10)"
    }
  }
  /* the marks of a printed table: "F" (to failure), "YENİ", "İSTEĞE BAĞLI", a lone dash */
  if (/\d/.test(d.w) && cikar(d, /(?<![\p{L}\d])F(?![\p{L}\d])/u)) {
    d.tukenene = true;
    d.rir ??= 0; // the last set to failure
  }
  cikar(d, /(?<![\p{L}])(?:YENİ|YENI|NEW)(?![\p{L}])/u);
  if (cikarSade(d, ISTEGE)) d.not.push("İsteğe bağlı");
  ekCoz(d);
  if (cikar(d, /\b(?:bw|body\s?weight|vucut agirligi|vücut ağırlığı)\b/i))
    d.not.push("Vücut ağırlığı");
  if (
    /(?<![a-z])(maksimum|maximum|maks|max|failure|amrap|tukenene kadar|tükenene kadar|tükenişe kadar)(?![a-z])/i.test(
      d.w,
    ) &&
    !d.tukenene
  ) {
    cikar(
      d,
      /(?<![a-z])(maksimum|maximum|maks|max|failure|amrap|tukenene kadar|tükenene kadar|tükenişe kadar)(?![a-z])/i,
    );
    d.tukenene = true;
  }
  setCoz(d);
  /* what is left is the name */
  let ad = d.w
    .replace(/\b(?:set|sets|seri|tekrar|tkr|reps?|kez|times)\b/gi, " ")
    .replace(/(?<![\w])[x*@](?![\w])/gi, " ")
    .replace(/\s+/g, " ")
    .replace(/^[\s:\-–—,;.|•*·>→\/]+|[\s:\-–—,;.|•*·>→\/]+$/g, "")
    .trim();
  if (!/[a-zçğıöşü]{2}/i.test(ad)) return null;
  if (ad.length > 80) ad = ad.slice(0, 80);
  if (d.tukenene) d.not.push("Tükenene kadar");
  return {
    ham,
    ad,
    ipucu: [...new Set(ipucu)].join(" "),
    set: d.set,
    t: d.t,
    kg: d.kg,
    rir: d.rir,
    din: d.din,
    sure: d.sure,
    not: d.not,
    ss: d.ss,
    tukenene: d.tukenene,
    piramit: !!d.piramit,
  };
}

/* ---------------------------------------------------------------- headings */
/* { gun: 0-6 | null, ad, gen } where gen says the name is made up (a weekday or "Gün 2") */
export function baslikCoz(satir) {
  const s = String(satir).trim();
  const f = sade(s);
  let m;
  const temiz = (a) =>
    a.replace(/^[\s:\-–—.)\]|&+·•]+|[\s:\-–—.(\[|&+·•]+$/g, "").trim();
  /* a weekday, with or without a name after it */
  if (
    (m =
      /^(pazartesi|sali|carsamba|persembe|cumartesi|cuma|pazar|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?![a-z0-9])\s*(?:gunu\b)?\s*(.*)$/.exec(
        f,
      ))
  ) {
    const rest = temiz(s.slice(s.length - m[2].length));
    return { gun: GUN_TAM[m[1]], ad: rest || GUNAD[GUN_TAM[m[1]]], gen: !rest };
  }
  if (
    (m =
      /^(pzt|sal|car|per|cum|cmt|paz|mon|tues?|wed|thu(?:rs?)?|fri|sat|sun)(?![a-z0-9])\s*(?:[:\-–—.]\s*)?(.*)$/.exec(
        f,
      ))
  ) {
    const sep = /^[a-z]+\s*[:\-–—.]/.test(f);
    const rest = temiz(s.slice(s.length - m[2].length));
    if (!rest || sep || bolgeBaslik(rest))
      return {
        gun: GUN_KISA[m[1]],
        ad: rest || GUNAD[GUN_KISA[m[1]]],
        gen: !rest,
      };
  }
  /* "Gün 2: Göğüs Triceps", "Day 1 - Push", "Antrenman B" */
  if (
    (m =
      /^(?:gun|day|antrenman|antrenmani|workout|session|seans|idman)\s*[-#.]?\s*(\d{1,2}|[a-f])(?![a-z0-9])\s*(.*)$/.exec(
        f,
      ))
  ) {
    const rest = temiz(s.slice(s.length - m[2].length));
    const g = baslikCoz(rest.replace(/^[(\[]\s*([^)\]]*)[)\]]\s*/, "$1 - "));
    if (g && g.gun != null)
      return {
        gun: g.gun,
        ad: g.gen ? `Gün ${m[1].toUpperCase()}` : g.ad,
        gen: g.gen,
      };
    return { gun: null, ad: rest || `Gün ${m[1].toUpperCase()}`, gen: !rest };
  }
  /* "1. Gün", "2) Day" */
  if ((m = /^(\d{1,2})\s*[.)\-]?\s*(?:gun|day)(?![a-z])\s*(.*)$/.exec(f))) {
    const rest = temiz(s.slice(s.length - m[2].length));
    return { gun: null, ad: rest || `Gün ${m[1]}`, gen: !rest };
  }
  /* "A Günü", "B day" */
  if (
    (m =
      /^([a-f])\s*(?:gunu|day|antrenman\w*)(?![a-z])\s*[:\-–—]?\s*(.*)$/.exec(
        f,
      ))
  ) {
    const rest = temiz(s.slice(s.length - m[2].length));
    return { gun: null, ad: rest || `Gün ${m[1].toUpperCase()}`, gen: !rest };
  }
  return null;
}
/* a line of split words: "Push", "Üst vücut", "Göğüs ve Triceps", "LEGS" */
function bolgeBaslik(s) {
  const f = sade(s.replace(/[:：]+$/, ""));
  if (/\d{2,}/.test(f)) return false;
  const k = f.split(/[\s,&+/\-–—]+/).filter(Boolean);
  if (!k.length || k.length > 6) return false;
  return k.every((x) => KAS_SOZ.has(x) || /^\d$/.test(x));
}
const BUYUK = (s) =>
  s.length > 2 &&
  s === s.toLocaleUpperCase("tr") &&
  s !== s.toLocaleLowerCase("tr");

/* ---------------------------------------------------------------- tables */
const KOLON = [
  [
    "setrep",
    /^(set|sets|seri)\s*(x|\/|-|ve|and)\s*(tekrar|tkr|reps?)$|^(sets?|seri)\s*(x|\/)\s*reps?$|^set\s*tekrar$/,
  ],
  [
    "ad",
    /^(hareket|hareketler|egzersiz|egzersizler|exercise|exercises|movement|move|name|isim|ad|hareket adi|egzersiz adi|exercise name)$/,
  ],
  ["set", /^(set|sets|seri|set sayisi|sets?\s*sayisi|no of sets)$/],
  [
    "rep",
    /^(tekrar|tkr|rep|reps|repetition|repetitions|tekrar sayisi|tekrarlar|reps range|rep range)$/,
  ],
  ["kg", /^(kilo|kg|agirlik|weight|yuk|load|kilo kg|agirlik kg|kg\/lb)$/],
  [
    "din",
    /^(dinlenme|dinlen|rest|mola|dinlenme suresi|rest time|rest period)$/,
  ],
  ["rir", /^(rir|rpe|zorluk|rir rpe|rpe rir)$/],
  ["not", /^(not|notlar|note|notes|aciklama|yorum|comment|comments|detay)$/],
  ["gun", /^(gun|day|gunler|antrenman|workout|session)$/],
];
const YOK_KOLON = /^(no|sira|#|nr|sn|dk|s\.?no)$/;
function ayir(satir, ayrac) {
  if (ayrac === "t") return satir.split("\t");
  if (ayrac === "b")
    return satir
      .replace(/^\s*\|/, "")
      .replace(/\|\s*$/, "")
      .split("|");
  if (ayrac === "s" || ayrac === "v") {
    const ch = ayrac === "s" ? ";" : ",";
    const r = [];
    let c = "";
    let q = false;
    for (let i = 0; i < satir.length; i++) {
      const x = satir[i];
      if (x === '"') {
        if (q && satir[i + 1] === '"') {
          c += '"';
          i++;
        } else q = !q;
      } else if (x === ch && !q) {
        r.push(c);
        c = "";
      } else c += x;
    }
    r.push(c);
    return r;
  }
  return satir.trim().split(/\s{2,}/);
}
/* which separator a line uses, or '' */
function ayracBul(satir) {
  if (satir.includes("\t")) return "t";
  if ((satir.match(/\|/g) || []).length >= 1 && satir.trim().length > 2)
    return "b";
  if ((satir.match(/;/g) || []).length >= 1) return "s";
  return "";
}
function baslikSatiri(hucre) {
  const kol = {};
  let say = 0;
  hucre.forEach((h, i) => {
    const f = sade(h)
      .replace(/\(.*?\)/g, " ")
      .replace(/[^a-z\s/#.]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!f || YOK_KOLON.test(f)) return;
    for (const [ad, re] of KOLON) {
      if (re.test(f) && kol[ad] == null) {
        kol[ad] = i;
        say++;
        break;
      }
    }
  });
  const ipucu = {};
  hucre.forEach((h, i) => {
    const f = sade(h);
    if (/\((?:sn|saniye|s)\)/.test(f)) ipucu[i] = "sn";
    else if (/\((?:dk|dakika|min)\)/.test(f)) ipucu[i] = "dk";
  });
  if (
    say >= 2 &&
    (kol.ad != null || kol.set != null || kol.rep != null || kol.setrep != null)
  )
    return { kol, ipucu };
  return null;
}
function tabloSatir(h, T) {
  const al = (k) => (T.kol[k] != null ? String(h[T.kol[k]] ?? "").trim() : "");
  let ad = al("ad");
  if (!ad) return { bos: true };
  const parca = [ad];
  const setH = al("set");
  const repH = al("rep");
  const srH = al("setrep");
  let kgH = al("kg");
  let dinH = al("din");
  if (/\d\s*(sn|saniye|dk|dakika|min)\b/i.test(kgH) && !dinH)
    [kgH, dinH] = ["", kgH]; // an empty cell shifted by a pdf
  const rirH = al("rir");
  const notH = al("not");
  /* the cells are put back into one line the free reader knows */
  if (srH) parca.push(/[x*×]|set/i.test(srH) ? srH : `${srH} tekrar`);
  if (setH) parca.push(/^\d+$/.test(setH) ? `${setH} set` : setH);
  if (repH) {
    const iph = T.ipucu[T.kol.rep];
    const bare = /^\d+(?:\s*[-–]\s*\d+)*$/.test(repH);
    parca.push(
      bare
        ? `${repH} ${iph === "sn" ? "sn" : iph === "dk" ? "dk" : "tekrar"}`
        : repH,
    );
  }
  if (kgH && /\d/.test(kgH))
    parca.push(/kg|lb|kilo/i.test(kgH) ? kgH : `${kgH} kg`);
  if (dinH && /\d/.test(dinH)) {
    const iph = T.ipucu[T.kol.din];
    parca.push(`dinlenme ${dinH} ${/[a-z]/i.test(dinH) ? "" : iph || ""}`);
  }
  if (rirH && /\d/.test(rirH))
    parca.push(/rpe|rir/i.test(rirH) ? rirH : `RIR ${rirH}`);
  const r = satirCoz(parca.join(" "));
  if (!r) return { bos: true };
  if (notH) r.not.push(notH);
  r.ham = h
    .map((x) => String(x ?? "").trim())
    .filter(Boolean)
    .join("  ");
  r.gunHucre = al("gun");
  return { r };
}
/* a row without a header: name first, then numbers */
function basliksizSatir(h) {
  const hc = h.map((x) => String(x ?? "").trim());
  while (hc.length && !hc[hc.length - 1]) hc.pop();
  if (hc.length < 2) return null;
  const i = hc.findIndex((x) => /[a-zçğıöşü]{2}/i.test(x));
  if (i < 0 || hc.slice(0, i).some(Boolean)) return null;
  const sayisal = hc
    .slice(i + 1)
    .filter((x) => x && /^[\d.,\-–x×*:/\s]+(?:kg|sn|dk)?$/i.test(x));
  if (!sayisal.length) return null;
  const cells = hc.slice(i + 1).filter(Boolean);
  const parca = [hc[i]];
  /* the first plain small number is the sets, the next range the reps, a "kg" cell the weight */
  let set = null;
  let rep = null;
  for (const c of cells) {
    if (/[x*×]|set|tekrar|rep|kg|sn|dk|rir|dinlen/i.test(c)) parca.push(c);
    else if (set == null && /^\d{1,2}$/.test(c) && +c <= 10) set = c;
    else if (rep == null && /^\d+(?:\s*[-–]\s*\d+)*$/.test(c)) rep = c;
    else if (/^\d+(?:[.,]\d+)?$/.test(c)) parca.push(`${c} kg`);
    else parca.push(c);
  }
  if (set != null) parca.push(`${set} set`);
  if (rep != null) parca.push(`${rep} tekrar`);
  const r = satirCoz(parca.join(" "));
  if (r) r.ham = hc.filter(Boolean).join("  ");
  return r;
}

/* ---------------------------------------------------------------- one line with several moves */
const COKLU =
  /(\d+\s*[x*]\s*\d+(?:\s*[-–]\s*\d+)*(?:\s*(?:sn|saniye|dk|dakika|min)\b)?)/gi;
function coklaBol(s) {
  const ms = [...s.matchAll(COKLU)];
  if (ms.length < 2 || /\t|\|/.test(s)) return [s];
  const ilk = ms[0].index;
  const onde = /[a-zçğıöşü]{2}/i.test(s.slice(0, ilk));
  const parcalar = [];
  if (onde) {
    /* name first: "bench 4x10 incline 3x12": a piece ends where its numbers end */
    let bas = 0;
    ms.forEach((m, i) => {
      let son = m.index + m[0].length;
      if (i < ms.length - 1) {
        /* a weight or a bracket right after the numbers still belongs to this move */
        const ek =
          /^\s*(?:@\s*)?(?:\d+(?:[.,]\d+)?\s*(?:kg|lb)\b|@?\s*RIR\s*\d|\([^)]*\))+/i.exec(
            s.slice(son),
          );
        if (ek) son += ek[0].length;
        parcalar.push(s.slice(bas, son));
        bas = son;
      } else parcalar.push(s.slice(bas));
    });
  } else {
    /* numbers first: "4x10 bench 3x12 incline" */
    ms.forEach((m, i) =>
      parcalar.push(
        s.slice(m.index, i < ms.length - 1 ? ms[i + 1].index : s.length),
      ),
    );
  }
  const ok = parcalar
    .map((x) => x.replace(/^[\s,;/+\-–]+|[\s,;/+\-–]+$/g, ""))
    .filter(Boolean);
  const adlar = ok.map((x) => (satirCoz(x) || { ad: "" }).ad);
  if (
    ok.length < 2 ||
    adlar.some((a) => a.replace(/[^a-zçğıöşü]/gi, "").length < 3)
  )
    return [s];
  return ok;
}

/* ---------------------------------------------------------------- the reader */
/* a day's name: no brackets around it, and not in capitals only */
const kucukHarf = (x) => x.toLocaleLowerCase("tr").replace(/(^|[\s\-/+,(])(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase("tr"));
function adDuzelt(ad) {
  let x = String(ad || "").trim();
  x = x.replace(/^\((.*)\)$/, "$1").trim();
  if (x.length > 5 && x === x.toLocaleUpperCase("tr") && /\p{L}{4}/u.test(x)) x = kucukHarf(x);
  return x.replace(/^\p{Ll}/u, (c) => c.toLocaleUpperCase("tr"));
}
export function coz(metin, bul) {
  const uyari = [];
  try {
    return cozIc(metin, bul, uyari);
  } catch (e) {
    return {
      ad: "",
      gunler: [],
      uyari: [T("Metin okunamadı. Başka bir şekilde yapıştırmayı dene.")],
    };
  }
}
function cozIc(metin, bulHam, uyari) {
  let t = String(metin ?? "").replace(/^\uFEFF/, "");
  if (t.length > MAKS_METIN) {
    t = t.slice(0, MAKS_METIN);
    const k = t.lastIndexOf("\n");
    if (k > 0) t = t.slice(0, k);
    uyari.push(T("Metin çok uzun, ilk kısmını okudum."));
  }
  const bul = typeof bulHam === "function" ? bulHam : BOS_ESLEME;
  const esle = (ad, ek = "", ipucu = "") => {
    let r = null;
    try {
      r = bul(ad);
      if (ipucu) {
        const r2 = bul(`${ad} ${ipucu}`);
        if (
          r2 &&
          r2.id &&
          (r2.guven || 0) >= ESIK &&
          (!r || !r.id || (r2.guven || 0) >= (r.guven || 0) - 0.15)
        )
          r = r2;
      }
      if (ek && (!r || !r.id || (r.guven || 0) < ESIK)) {
        const r2 = bul(`${ad} ${ek}`);
        if (r2 && (r2.guven || 0) > ((r && r.guven) || 0)) r = r2;
      }
    } catch {
      r = null;
    }
    r ||= BOS_ESLEME();
    const guven = Number.isFinite(+r.guven) ? +r.guven : 0;
    const adaylar = Array.isArray(r.adaylar) ? r.adaylar.slice(0, 8) : [];
    return {
      id: r.id && guven >= ESIK ? r.id : null,
      guven,
      adaylar:
        r.id && guven < ESIK && !adaylar.some((a) => a.id === r.id)
          ? [{ id: r.id, guven }, ...adaylar]
          : adaylar,
    };
  };

  const sonuc = { ad: "", gunler: [], uyari, not: [] };
  let notBolum = false; // under a "Kurallar ve notlar" heading: the lines are the program's notes
  const progNot = (x) => {
    const y = String(x).replace(/\s*\t\s*/g, "  ").trim();
    if (y && sonuc.not.join("\n").length < 4000) sonuc.not.push(y);
  };
  let cur = null;
  let tablo = null; // { kol, ipucu, ayrac }
  let sonHar = null; // the last move and whether the line just before it was that move
  let notMod = false; // in a warm-up block: the lines are the day's note
  let gunSay = 0;
  let kesildi = false;
  const gunNot = (g, x) => {
    if (!x) return;
    g.not = g.not ? `${g.not} ${x}` : x;
  };
  const yeniGun = (b) => {
    /* a heading right after an empty heading names the same day */
    if (cur && !cur.har.length && !cur.not && cur.bos) {
      const ayri = cur.gun != null && b.gun != null && cur.gun !== b.gun;
      if (!ayri && (cur.gen || b.gen)) {
        cur.gun = cur.gun ?? b.gun;
        if (cur.gen) cur.ad = b.ad;
        cur.gen = cur.gen && b.gen;
        return;
      }
    }
    if (sonuc.gunler.length >= MAKS_GUN) {
      if (!kesildi)
        uyari.push(
          T("En çok {n} gün okuyabiliyorum, fazlasını almadım.", { n: MAKS_GUN }),
        );
      kesildi = true;
      cur = null;
      return;
    }
    cur = {
      ad: b.ad,
      gun: b.gun ?? null,
      har: [],
      not: "",
      gen: !!b.gen,
      bos: true,
    };
    sonuc.gunler.push(cur);
  };
  const hareketEkle = (r) => {
    const pp = r.ad.split(/\s+\+\s+/);
    if (pp.length > 1 && pp.length <= 4 && pp.every((x) => /\p{L}{3}/u.test(x))) {
      /* the last part's noun goes to the bare ones: "Hammer + Reverse Curl" is a hammer curl and a reverse curl */
      const son = pp[pp.length - 1].trim().split(/\s+/).pop();
      const isim = /^(curl|press|raise|row|fly|extension|ext|pushdown|pulldown|squat|lunge|crunch|kickback|deadlift|shrug|raises|curls)$/i.test(son) ? son : "";
      for (const x of pp) {
        let ad = x.trim();
        if (isim && ad.split(/\s+/).length <= 2 && !new RegExp(`\\b${isim}\\b`, "i").test(ad)) ad += ` ${isim}`;
        tekEkle({ ...r, ad, ss: r.ss || "S", not: [...r.not] });
      }
      return;
    }
    tekEkle(r);
  };
  const tekEkle = (r) => {
    if (kesildi && !cur) return;
    if (!cur) yeniGun({ ad: `Gün ${++gunSay}`, gun: null, gen: true });
    if (!cur) return;
    if (cur.har.length >= MAKS_HAR) {
      if (!cur.dolu)
        uyari.push(
          T("{ad}: en çok {n} hareket alıyorum, fazlasını almadım.", {
            ad: gAd(cur.ad),
            n: MAKS_HAR,
          }),
        );
      cur.dolu = true;
      return;
    }
    const e = esle(r.ad, r.not.join(" "), r.ipucu);
    const varsayilan = r.set == null && !r.t;
    const h = {
      ham: r.ham,
      id: e.id,
      guven: e.guven,
      adaylar: e.adaylar,
      ad: r.ad,
      set: sinir(r.set ?? 3, 1, 10),
      t: r.t
        ? [
            sinir(r.t[0], 1, r.sure ? 3600 : 100),
            sinir(r.t[1], 1, r.sure ? 3600 : 100),
          ]
        : [8, 12],
      kg: r.kg,
      rir: r.rir,
      din: r.din,
      sure: !!r.sure,
      not: [
        r.ss ? `Süperset${r.ss.length > 1 ? " " + r.ss : ""}` : "",
        ...r.not,
      ]
        .filter(Boolean)
        .join(". "),
    };
    if (varsayilan) h.varsayilan = true;
    else if (r.set == null) h.setVarsayilan = true;
    cur.har.push(h);
    cur.bos = false;
    sonHar = h;
  };

  /* a rest day: kept in order so the training days can count the off days after them */
  const dinlenGun = (not) => {
    if (cur && !cur.har.length && !cur.not && cur.bos && !cur.dinlenme)
      cur.dinlenme = true; // "Pazar" and then "OFF" on the next line
    else if (sonuc.gunler.length < MAKS_GUN)
      sonuc.gunler.push({
        ad: "Off",
        gun: null,
        har: [],
        not: "",
        gen: true,
        bos: false,
        dinlenme: true,
      });
    const g = sonuc.gunler[sonuc.gunler.length - 1];
    if (g?.dinlenme && not) gunNot(g, not);
    cur = null;
  };

  const satirlar = t.replace(/\r\n?/g, "\n").split("\n");
  let onceki = ""; // the line before, when it was a move
  for (let i = 0; i < satirlar.length; i++) {
    const ham = satirlar[i].replace(ISARET, " ");
    let s = ham.trim();
    if (!s) {
      notMod = false;
      onceki = "";
      continue;
    }
    if (
      /^[\s|\-=_*~.:+]{3,}$/.test(s) ||
      /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(s)
    )
      continue;
    const sonOnceki = onceki;
    onceki = "";
    const duz = s.replace(/\s*\t\s*/g, "  ");
    const fd = sade(duz);

    /* a legend: "RIR1 = 1 tekrar daha çıkacakken bırak · F = failure" */
    if (/^[\p{Lu}\d]{1,5}\s*=\s*[\p{L}\d]/u.test(s)) {
      progNot(duz);
      continue;
    }
    /* "GÜN 1 · PUSH A    Göğüs odaklı · 19 set", "Day 4 - OFF  —  30 min walk": a day heading with a summary beside it */
    const gm = /^(?:(?:gun|day)\s*[-#.]?\s*\d{1,2}|\d{1,2}\s*[.)]\s*(?:gun|day))(?![\p{L}\d])/u.exec(fd);
    if (gm && !/\d\s*[x*×]\s*\d|\b(?:tekrar|reps?)\b/.test(fd.slice(gm[0].length))) {
      const dg0 = dinlenmeSatir(duz);
      if (dg0) {
        dinlenGun(dg0.not);
        notMod = false;
        notBolum = false;
        sonHar = null;
        continue;
      }
      const hc0 = s.split(/\t|\s{2,}/);
      const b0 = baslikCoz(hc0[0]);
      if (b0) {
        yeniGun(b0);
        notMod = false;
        notBolum = false;
        sonHar = null;
        const yan = hc0.slice(1).join(" ").replace(/\s+/g, " ").trim();
        if (cur && yan) cur.ozet = yan;
        continue;
      }
    }
    /* "Kurallar ve notlar", "Notes", "Beslenme": from here the lines are notes until the next day */
    if (
      /^(?:kurallar|kural|notlar|genel notlar|program notlari|notes|rules|tips|ipuclari|aciklamalar|beslenme|nutrition|kardiyo|cardio|saglik|health|deload|ilerleme kurali)(?![a-z])/.test(fd) &&
      !DESEN.test(s)
    ) {
      notBolum = true;
      progNot(duz);
      continue;
    }
    if (notBolum) {
      const b1 = baslikCoz(s.split("\t")[0]);
      if (!(b1 && /^(?:gun|day|antrenman|workout|\d)/.test(fd))) {
        progNot(duz);
        continue;
      }
      notBolum = false;
    }

    /* ---- tables */
    const ayrac =
      ayracBul(ham) ||
      (ham.includes(",") &&
      ((tablo && tablo.ayrac === "v") || baslikSatiri(ayir(ham, "v")))
        ? "v"
        : "") ||
      (/\S\s{2,}\S/.test(s) ? "c" : "");
    if (ayrac) {
      const hc = ayir(ayrac === "c" ? s : ham, ayrac);
      const bas = baslikSatiri(hc);
      if (bas) {
        tablo = { ...bas, ayrac };
        notMod = false;
        continue;
      }
      if (
        tablo &&
        tablo.ayrac === ayrac &&
        hc.filter((x) => x.trim()).length >= 1
      ) {
        const dolu = hc.filter((x) => x.trim()).length;
        if (dolu >= 2 || tablo.kol.ad === 0) {
          const { r, bos } = tabloSatir(hc, tablo);
          if (r) {
            if (r.gunHucre && (!cur || cur.hucre !== r.gunHucre)) {
              const b = baslikCoz(r.gunHucre) || {
                ad: r.gunHucre,
                gun: null,
                gen: false,
              };
              yeniGun(b);
              if (cur) cur.hucre = r.gunHucre;
            }
            hareketEkle(r);
            onceki = "har";
            continue;
          }
          void bos;
        }
        /* a row with one cell is a heading or a note: the lines below handle it as plain text */
        s = hc
          .map((x) => x.trim())
          .filter(Boolean)
          .join(" ");
        if (dolu === 1) {
          /* fall through with the cell text */
        }
      } else if (ayrac !== "c" && ayrac !== "v") {
        const r = basliksizSatir(hc);
        if (r) {
          const fa = sade(r.ad);
          if (!ISINMA.test(fa) && !(KARDIYO.test(fa) && !esle(r.ad).id)) {
            hareketEkle(r);
            onceki = "har";
            continue;
          }
        }
        s = hc
          .map((x) => x.trim())
          .filter(Boolean)
          .join(" ");
      }
    } else if (tablo && !/\S\s{2,}\S/.test(s)) {
      /* free text after a table: the table is over */
      tablo = tablo.ayrac === "c" || tablo.ayrac === "v" ? tablo : tablo;
    }

    /* ---- plain text: strip the bullet and numbering */
    s = s
      .replace(
        /^\s*(?:[-•*·▪●○►>→✔✓✅☑️]+\s+|[-•*·▪●○►>→✔✓✅]+(?=\S)|\d{1,2}\s*[.)]\s+(?=[^\d\s])|\(\d{1,2}\)\s*)/u,
        "",
      )
      .trim();
    if (!s) continue;
    const dg = dinlenmeSatir(s);
    if (dg) {
      dinlenGun(dg.not);
      notMod = false;
      sonHar = null;
      continue;
    }
    const f = sade(s);
    const desen =
      DESEN.test(s) && !/^(?:gun|day)\s*\d+\s*[:\-–]?\s*\D*$/.test(f);

    /* a note for the move just before */
    if (
      sonOnceki === "har" &&
      sonHar &&
      (/^(?:not|note|notes|aciklama|tip|ipucu|dikkat)\s*[:\-–]/.test(f) ||
        /^\(.*\)$/.test(s) ||
        (/^[-•*·→]\s*\S/.test(ham.trim()) && !desen && !esle(s).id))
    ) {
      const x = s
        .replace(
          /^(?:not|note|notes|açıklama|aciklama|tip|ipucu|dikkat)\s*[:\-–]\s*/i,
          "",
        )
        .replace(/^\(|\)$/g, "")
        .trim();
      sonHar.not = sonHar.not ? `${sonHar.not}. ${x}` : x;
      onceki = "har";
      continue;
    }

    if (!desen) {
      const b = baslikCoz(s);
      if (b) {
        yeniGun(b);
        notMod = false;
        sonHar = null;
        continue;
      }
      const yalin = f.replace(/[:：]+$/, "").trim();
      /* the title of the program */
      if (
        !cur &&
        !sonuc.ad &&
        /\b(program\w*|plan\w*|split|routine|rutin\w*)\b/.test(yalin)
      ) {
        /* "Aralık Antrenman Programı — PPL A/B · <name> · Güncelleme: ..." -> its first part */
        const pr = s.replace(/[:：]+$/, "").split(/\s+[—–|·•]\s+|\t/);
        const bir = pr.find((x) => /\b(program\w*|plan\w*|split|routine|rutin\w*)\b/.test(sade(x))) || pr[0];
        if (bir.length < 70) {
          sonuc.ad = bir.trim().slice(0, 60);
          continue;
        }
      }
      if (ISINMA.test(yalin) || (KARDIYO.test(yalin) && !esle(s).id)) {
        if (!cur) yeniGun({ ad: `Gün ${++gunSay}`, gun: null, gen: true });
        if (cur) {
          gunNot(cur, s.replace(/[:：]+$/, ""));
          cur.bos = false;
        }
        notMod =
          /[:：]$/.test(s) || /^(isinma|warm|esneme|stretch)/.test(yalin)
            ? true
            : false;
        continue;
      }
      if (REST_GUN.test(yalin) && yalin.split(" ").length <= 3) {
        yeniGun({ ad: s.replace(/[:：]+$/, ""), gun: null, gen: true });
        if (cur) cur.dinlenme = true;
        continue;
      }
      const e = esle(s.replace(/[:：]+$/, ""));
      const adSay = yalin.split(" ").filter(Boolean).length;
      /* split words or a line that ends with a colon or is all capitals, and is not a move we know */
      if (
        !e.id &&
        (bolgeBaslik(s) ||
          (/[:：]$/.test(s) && adSay <= 6) ||
          (BUYUK(s.replace(/[:：]+$/, "")) && adSay <= 5))
      ) {
        yeniGun({ ad: s.replace(/[:：]+$/, "").trim(), gun: null, gen: false });
        notMod = false;
        sonHar = null;
        continue;
      }
      if (e.id && adSay <= 6 && !notMod) {
        const r = satirCoz(s);
        if (r) {
          hareketEkle(r);
          onceki = "har";
          continue;
        }
      }
      /* any other line is a note, kept with the day */
      if (cur && yalin.length > 1) gunNot(cur, s);
      continue;
    }

    /* a line with numbers */
    if (notMod) {
      if (cur) gunNot(cur, s);
      continue;
    }
    const toplu = [];
    /* "bench 3x10 + fly 3x12" are two moves of a superset */
    const pp = s.split(/\s+\+\s+/);
    if (pp.length > 1 && pp.every((x) => /[a-zçğıöşü]{3}/i.test(x))) {
      let son = null;
      pp.forEach((x, k) => {
        const r = satirCoz(x);
        if (!r) return;
        if (k > 0 && son && r.set == null && !r.t) {
          r.set = son.set;
          r.t = son.t;
        }
        r.ss ||= "S";
        toplu.push(r);
        son = r;
      });
      const dolu = toplu.find((r) => r.set != null || r.t);
      if (dolu)
        for (const r of toplu)
          if (r.set == null && !r.t) {
            r.set = dolu.set;
            r.t = dolu.t;
            r.rir ??= dolu.rir;
            r.tukenene ||= dolu.tukenene;
          }
      /* the noun of the last part: "Hammer + Reverse curl 2x10" */
      const sonAd = toplu.length > 1 ? toplu[toplu.length - 1].ad.split(/\s+/).pop() : "";
      if (/^(curl|press|raise|row|fly|extension|pushdown|pulldown|crunch|kickback|shrug)$/i.test(sonAd))
        for (const r of toplu.slice(0, -1))
          if (r.ad.split(/\s+/).length <= 2 && !new RegExp(`\\b${sonAd}\\b`, "i").test(r.ad)) r.ad += ` ${sonAd}`;
    } else {
      for (const p0 of coklaBol(s)) {
        const r = satirCoz(p0);
        if (r) toplu.push(r);
      }
    }
    if (!toplu.length) {
      if (cur) gunNot(cur, s);
      continue;
    }
    let hepsi = 0;
    for (const r of toplu) {
      const fa = sade(r.ad);
      const e = esle(r.ad, r.not.join(" "));
      if ((ISINMA.test(fa) || (KARDIYO.test(fa) && !e.id)) && !e.id) {
        if (!cur) yeniGun({ ad: `Gün ${++gunSay}`, gun: null, gen: true });
        if (cur) {
          gunNot(cur, r.ham);
          cur.bos = false;
        }
        continue;
      }
      if (
        !e.id &&
        (r.ad.split(/\s+/).length > 7 ||
          /[.!?;:%]\s+\S|%|'(?:de|da|te|ta|e|a)\b/i.test(r.ad))
      ) {
        if (cur) gunNot(cur, r.ham);
        continue;
      }
      hareketEkle(r);
      hepsi++;
    }
    if (hepsi) onceki = "har";
  }

  /* the days: empty ones go; rest days are counted onto the training day before them */
  const gunler = [];
  let bastaOff = 0;
  let offGordu = false;
  for (const g of sonuc.gunler) {
    if (g.dinlenme && !g.har.length) {
      offGordu = true;
      if (gunler.length) {
        const o = gunler[gunler.length - 1];
        o.off++;
        if (g.not) o.offNot = o.offNot ? `${o.offNot} · ${g.not}` : g.not;
      } else bastaOff++;
      continue;
    }
    if (!g.har.length) {
      if (!REST_GUN.test(sade(g.ad)) && (g.not || !g.gen))
        uyari.push(T("{ad} günü boş kaldı.", { ad: gAd(g.ad) }));
      continue;
    }
    gunler.push({
      ad: adDuzelt(g.ad),
      gun: g.gun,
      har: g.har,
      not: [g.ozet, g.not].filter(Boolean).join(" · "),
      off: 0,
    });
  }
  if (gunler.length) gunler[gunler.length - 1].off += bastaOff; // a cycle: they come after the last day
  for (const g of gunler) g.off = Math.min(3, g.off);
  sonuc.gunler = gunler;
  sonuc.takvim = gunler.some((g) => g.gun != null)
    ? "hafta"
    : offGordu
      ? "dongu"
      : "hafta";
  sonuc.ad = adDuzelt(sonuc.ad);
  sonuc.not = sonuc.not.join("\n");
  if (!gunler.length && String(metin ?? "").trim())
    uyari.push(
      T(
        'Hiç hareket bulamadım. Her satıra bir hareket yaz, örneğin "Bench press 4x8-10".',
      ),
    );
  return sonuc;
}

/* a short line for the draft's top */
export function ozetSatir(gunler, bul = (h) => h.id) {
  const gun = gunler.length;
  const har = gunler.reduce((s, g) => s + g.har.length, 0);
  const yok = gunler.reduce(
    (s, g) => s + g.har.filter((h) => !bul(h)).length,
    0,
  );
  const off = gunler.reduce((s, g) => s + (g.off || 0), 0);
  return [
    T("{n} gün", { n: gun }),
    T("{n} hareket", { n: har }),
    ...(off ? [T("{n} gün off", { n: off })] : []),
    ...(yok ? [T("{n} hareket tanınmadı", { n: yok })] : []),
  ].join(", ");
}
