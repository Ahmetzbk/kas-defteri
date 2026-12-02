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
      sayfalar.push(sayfaSatirlari(ic.items).join("\n"));
    }
    return sayfalar.join("\n\n");
  } finally {
    doc.destroy?.();
  }
}
