/* The pdf reader, a separate bundle (js/pdf.js) that dosya.js loads only when a pdf is chosen.
   pdf.js runs on the main thread here: the live page allows no eval and only 'self' and blob: workers.
   build: npx esbuild src/pdf.js --bundle --minify --format=esm --outfile=js/pdf.js --log-level=error */
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import * as isci from "pdfjs-dist/legacy/build/pdf.worker.mjs";

globalThis.pdfjsWorker = isci;
const MAKS_SAYFA = 30;

/* text items of one page -> rows (top to bottom), cells in a row (left to right) separated by a tab when the gap is wide */
export function sayfaSatirlari(ogeler) {
  const l = ogeler
    .filter((o) => typeof o.str === "string" && o.transform)
    .map((o) => ({
      s: o.str,
      x: o.transform[4],
      y: o.transform[5],
      w: o.width || 0,
      h: Math.abs(o.height) || Math.abs(o.transform[3]) || 10,
    }))
    .filter((o) => o.s.trim() || o.w > 0);
  l.sort((a, b) => b.y - a.y || a.x - b.x);
  const satirlar = [];
  for (const o of l) {
    const son = satirlar[satirlar.length - 1];
    if (
      son &&
      Math.abs(son.y - o.y) <= Math.max(2, Math.min(son.h, o.h) * 0.45)
    ) {
      son.o.push(o);
      son.y = (son.y * (son.o.length - 1) + o.y) / son.o.length;
    } else satirlar.push({ y: o.y, h: o.h, o: [o] });
  }
  return satirlar.map((r) => {
    r.o.sort((a, b) => a.x - b.x);
    let t = "";
    let sonX = null;
    for (const o of r.o) {
      if (!o.s.trim()) {
        /* a wide blank is a column gap (some writers put the gap into a blank item), a narrow one a space */
        if (sonX != null) {
          if (o.w > (r.h || 10) * 0.9) t = t.replace(/\s+$/, "") + "\t";
          else if (!/\s$/.test(t)) t += " ";
          sonX = Math.max(sonX, o.x + o.w);
        }
        continue;
      }
      if (sonX != null) {
        const bosluk = o.x - sonX;
        const h = r.h || 10;
        if (bosluk > h * 0.9) t = t.replace(/\s+$/, "") + "\t";
        else if (bosluk > h * 0.12 && !/\s$/.test(t) && !/^\s/.test(o.s))
          t += " ";
      }
      t += o.s;
      sonX = o.x + o.w;
    }
    return t
      .replace(/[ ]+\t/g, "\t")
      .replace(/\t[ ]+/g, "\t")
      .trimEnd();
  });
}

/* a page set in two columns of text (notes, rules) is read left column first, then the right one.
   A table row ("Bench press   3 × 8   RIR1") is not a column: its right side is short or a number. */
export function sutunlar(ogeler) {
  const l = ogeler.filter((o) => typeof o.str === "string" && o.str.trim() && o.transform);
  if (l.length < 12) return null;
  const x = (o) => o.transform[4];
  const y = (o) => o.transform[5];
  const son = (o) => x(o) + (o.width || 0);
  const duz = (o) => o.str.trim().length >= 12 && /^\p{L}/u.test(o.str.trim());
  const solX = Math.min(...l.map(x));
  /* the start of a right column: many prose lines beginning at about the same x, well right of the page's left edge */
  let en = null;
  /* a line that goes on from a bold word just left of it ("Failure sadece izolasyonda. Bileşik...") starts no column */
  const bas = (o) =>
    duz(o) && !l.some((p) => p !== o && Math.abs(y(p) - y(o)) < 3 && son(p) <= x(o) + 1 && son(p) > x(o) - 12);
  for (const o of l) {
    if (!bas(o) || x(o) < solX + 100) continue;
    const ayni = l.filter((p) => bas(p) && Math.abs(x(p) - x(o)) < 25);
    if (!en || ayni.length > en.l.length) en = { m: x(o), l: ayni };
  }
  if (!en || en.l.length < 6) return null;
  const m = Math.min(...en.l.map(x));
  const sinir = m - 8;
  /* the band of the columns: the column's prose lines, grown by the short lines just above or below them */
  let ust = Math.max(...en.l.map(y)) + 20;
  let alt = Math.min(...en.l.map(y)) - 20;
  for (let degisti = true; degisti; ) {
    degisti = false;
    for (const o of l)
      if (Math.abs(x(o) - m) < 25 && y(o) > alt - 20 && y(o) < ust + 20 && (y(o) > ust - 20 || y(o) < alt + 20)) {
        const u = Math.max(ust, y(o) + 20);
        const a = Math.min(alt, y(o) - 20);
        if (u !== ust || a !== alt) [ust, alt, degisti] = [u, a, true];
      }
  }
  const bolge = l.filter((o) => y(o) <= ust && y(o) >= alt);
  /* a table is not columns: in its band the right column's prose must be a good share of the text */
  if (en.l.length < bolge.length * 0.12) return null;
  const solda = bolge.filter((o) => x(o) < sinir);
  const kesen = solda.filter((o) => son(o) > sinir + 4);
  if (solda.length < 4 || kesen.length > solda.length * 0.15) return null;
  /* top to bottom: runs inside the band come out left then right; a line outside it, or across the line, is whole */
  const parca = [];
  let sol = [];
  let sag = [];
  let tam = [];
  const bosalt = () => {
    if (sol.length) parca.push(sol);
    if (sag.length) parca.push(sag);
    sol = [];
    sag = [];
  };
  const tamBosalt = () => {
    if (tam.length) parca.push(tam);
    tam = [];
  };
  for (const o of [...l].sort((a, b) => y(b) - y(a) || x(a) - x(b))) {
    const disari = y(o) > ust || y(o) < alt || (x(o) < sinir && son(o) > sinir + 4);
    if (disari) {
      bosalt();
      tam.push(o);
    } else {
      tamBosalt();
      (x(o) < sinir ? sol : sag).push(o);
    }
  }
  bosalt();
  tamBosalt();
  return parca;
}

export async function pdfMetin(arrayBuffer) {
  const gorev = pdfjs.getDocument({
    data: new Uint8Array(arrayBuffer),
    isEvalSupported: false,
    useWorkerFetch: false,
    disableFontFace: true,
    useSystemFonts: false,
    verbosity: 0,
    stopAtErrors: false,
  });
  const doc = await gorev.promise;
  try {
    const sayfalar = [];
    for (let i = 1; i <= Math.min(doc.numPages, MAKS_SAYFA); i++) {
      const sayfa = await doc.getPage(i);
      const ic = await sayfa.getTextContent();
      const iki = sutunlar(ic.items);
      sayfalar.push(
        iki
          ? iki.map((x) => sayfaSatirlari(x).join("\n")).join("\n")
          : sayfaSatirlari(ic.items).join("\n"),
      );
    }
    return sayfalar.join("\n\n");
  } finally {
    doc.destroy?.();
  }
}
