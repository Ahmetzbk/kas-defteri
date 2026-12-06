/* A chosen file turned into text for yukle.js. Everything stays on this device.
   oku(file) -> text, or throws an Error whose message is simple Turkish for the person.
   .txt .md .csv .tsv: UTF-8 or Windows-1254. .xlsx and .docx: a small zip reader of our own. .pdf: js/pdf.js, loaded only then. */

import { t as T } from "./dil.js";

export const MAKS_BAYT = 10 * 1024 * 1024;
const MAKS_ACIK = 40 * 1024 * 1024; // the most a zip part may grow to

/* ---------------------------------------------------------------- plain text */
export function metinCoz(bayt) {
  const u = bayt instanceof Uint8Array ? bayt : new Uint8Array(bayt);
  if (u[0] === 0xff && u[1] === 0xfe)
    return new TextDecoder("utf-16le").decode(u.subarray(2));
  if (u[0] === 0xfe && u[1] === 0xff)
    return new TextDecoder("utf-16be").decode(u.subarray(2));
  try {
    return new TextDecoder("utf-8", { fatal: true })
      .decode(u)
      .replace(/^﻿/, "");
  } catch {
    try {
      return new TextDecoder("windows-1254").decode(u);
    } catch {
      return new TextDecoder("latin1").decode(u);
    }
  }
}

/* ---------------------------------------------------------------- zip */
async function sisir(u8) {
  if (typeof DecompressionStream === "undefined")
    throw new Error(T("Bu tarayıcı dosyayı açamıyor. Yazıyı yapıştır."));
  const akis = new Blob([u8])
    .stream()
    .pipeThrough(new DecompressionStream("deflate-raw"));
  const okur = akis.getReader();
  const parca = [];
  let top = 0;
  for (;;) {
    const { done, value } = await okur.read();
    if (done) break;
    top += value.length;
    if (top > MAKS_ACIK) {
      okur.cancel();
      throw new Error(T("Dosya çok büyük açılıyor."));
    }
    parca.push(value);
  }
  const s = new Uint8Array(top);
  let k = 0;
  for (const p of parca) {
    s.set(p, k);
    k += p.length;
  }
  return s;
}
/* { name: () => Promise<Uint8Array> } for the entries of a zip */
export function zipAc(bayt) {
  const u = bayt instanceof Uint8Array ? bayt : new Uint8Array(bayt);
  const v = new DataView(u.buffer, u.byteOffset, u.byteLength);
  let e = -1;
  for (let i = u.length - 22; i >= Math.max(0, u.length - 22 - 65557); i--) {
    if (v.getUint32(i, true) === 0x06054b50) {
      e = i;
      break;
    }
  }
  if (e < 0)
    throw new Error(T("Bu dosya açılamadı. Dosyanın bozuk olmadığına bak."));
  const say = v.getUint16(e + 10, true);
  let p = v.getUint32(e + 16, true);
  const r = {};
  const dec = new TextDecoder();
  for (let i = 0; i < say && p + 46 <= u.length; i++) {
    if (v.getUint32(p, true) !== 0x02014b50) break;
    const yontem = v.getUint16(p + 10, true);
    const boy = v.getUint32(p + 20, true);
    const ad = dec.decode(
      u.subarray(p + 46, p + 46 + v.getUint16(p + 28, true)),
    );
    const yer = v.getUint32(p + 42, true);
    const bas = () => {
      if (yer + 30 > u.length)
        throw new Error(T("Bu dosya açılamadı. Dosyanın bozuk olmadığına bak."));
      const b =
        yer + 30 + v.getUint16(yer + 26, true) + v.getUint16(yer + 28, true);
      return u.subarray(b, b + boy);
    };
    r[ad] = async () =>
      yontem === 0
        ? bas()
        : yontem === 8
          ? sisir(bas())
          : Promise.reject(new Error(T("Bu dosya açılamadı.")));
    p +=
      46 +
      v.getUint16(p + 28, true) +
      v.getUint16(p + 30, true) +
      v.getUint16(p + 32, true);
  }
  return r;
}
const yazi = async (z, ad) =>
  z[ad] ? new TextDecoder().decode(await z[ad]()) : "";
const cozXml = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, x) => {
    if (x[0] === "#")
      return String.fromCodePoint(
        x[1] === "x" || x[1] === "X" ? parseInt(x.slice(2), 16) : +x.slice(1),
      );
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[
      x.toLowerCase()
    ];
  });

/* ---------------------------------------------------------------- xlsx */
const sutun = (ref) => {
  let n = 0;
  for (const c of /^[A-Z]+/i.exec(ref)?.[0].toUpperCase() || "A")
    n = n * 26 + c.charCodeAt(0) - 64;
  return n - 1;
};
const GENEL_AD = /^(sayfa|sheet|sayfa\s*|tablo|table)\s*\d*$/i;
export async function xlsxMetin(bayt) {
  const z = zipAc(bayt);
  if (!z["xl/workbook.xml"])
    throw new Error(T("Bu bir Excel dosyası gibi görünmüyor."));
  /* shared strings: the text of each <si>, without phonetic runs */
  const ortak = [];
  const ss = await yazi(z, "xl/sharedStrings.xml");
  for (const si of ss.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)) {
    const temiz = si[1].replace(/<rPh\b[\s\S]*?<\/rPh>/g, "");
    ortak.push(
      cozXml(
        [...temiz.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)]
          .map((m) => m[1])
          .join(""),
      ),
    );
  }
  const wb = await yazi(z, "xl/workbook.xml");
  const rel = await yazi(z, "xl/_rels/workbook.xml.rels");
  const hedef = {};
  for (const m of rel.matchAll(/<Relationship\b([^>]*)>/g)) {
    const id = /\bId="([^"]*)"/.exec(m[1])?.[1];
    const t = /\bTarget="([^"]*)"/.exec(m[1])?.[1];
    if (id && t)
      hedef[id] = t.startsWith("/")
        ? t.slice(1)
        : "xl/" + t.replace(/^\.\//, "");
  }
  const sayfalar = [];
  for (const m of wb.matchAll(/<sheet\b([^>]*)>/g)) {
    const ad = cozXml(/\bname="([^"]*)"/.exec(m[1])?.[1] || "");
    const rid = /\br:id="([^"]*)"/.exec(m[1])?.[1];
    if (/\bstate="(hidden|veryHidden)"/.test(m[1])) continue;
    sayfalar.push({
      ad,
      yol: hedef[rid] || `xl/worksheets/sheet${sayfalar.length + 1}.xml`,
    });
  }
  const cikti = [];
  for (const sy of sayfalar.slice(0, 14)) {
    const xml = await yazi(z, sy.yol);
    if (!xml) continue;
    const satirlar = [];
    for (const row of xml.matchAll(
      /<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g,
    )) {
      const hucre = [];
      let sira = 0;
      const no = +(/\br="(\d+)"/.exec(row[1])?.[1] || 0);
      while (no > satirlar.length + 1 && satirlar.length < 600)
        satirlar.push(""); // rows left out are blank lines
      for (const c of (row[2] || "").matchAll(
        /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g,
      )) {
        const ref = /\br="([^"]*)"/.exec(c[1])?.[1];
        const tip = /\bt="([^"]*)"/.exec(c[1])?.[1] || "n";
        const k = ref ? sutun(ref) : sira;
        sira = k + 1;
        const ic = c[2] || "";
        let d = "";
        if (tip === "inlineStr")
          d = cozXml(
            [...ic.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)]
              .map((x) => x[1])
              .join(""),
          );
        else {
          const v = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(ic)?.[1];
          if (v == null) d = "";
          else if (tip === "s") d = ortak[+v] ?? "";
          else if (tip === "b") d = +v ? "Evet" : "Hayır";
          else if (tip === "e") d = "";
          else d = cozXml(v);
        }
        hucre[Math.min(k, 60)] = d.replace(/[\t\r\n]+/g, " ").trim();
      }
      for (let i = 0; i < hucre.length; i++) hucre[i] ??= "";
      while (hucre.length && !hucre[hucre.length - 1]) hucre.pop();
      satirlar.push(hucre.join("\t"));
      if (satirlar.length >= 600) break;
    }
    while (satirlar.length && !satirlar[satirlar.length - 1]) satirlar.pop();
    if (!satirlar.some(Boolean)) continue;
    if (sy.ad && !GENEL_AD.test(sy.ad.trim())) cikti.push(sy.ad);
    cikti.push(...satirlar, "");
  }
  return cikti.join("\n");
}

/* ---------------------------------------------------------------- docx */
export async function docxMetin(bayt) {
  const z = zipAc(bayt);
  const xml = await yazi(z, "word/document.xml");
  if (!xml) throw new Error(T("Bu bir Word dosyası gibi görünmüyor."));
  return cozXml(
    xml
      .replace(/<w:tab\b[^>]*\/>/g, "\t")
      .replace(/<w:br\b[^>]*\/>/g, "\n")
      .replace(/<\/w:p>\s*<\/w:tc>/g, "</w:tc>")
      .replace(/<\/w:tc>/g, "\t")
      .replace(/<\/w:tr>|<\/w:p>/g, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/\t+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
}

/* ---------------------------------------------------------------- pdf */
async function pdfOku(tampon) {
  let m;
  try {
    /* the address is computed, so the bundler leaves it alone: js/pdf.js sits next to js/app.js */
    m = await import(
      /* @vite-ignore */ new URL("pdf.js", import.meta.url).href
    );
  } catch {
    throw new Error(
      T("PDF okuyucu yüklenemedi. Bağlantını kontrol et ya da yazıyı yapıştır."),
    );
  }
  let t;
  try {
    t = await m.pdfMetin(tampon);
  } catch (e) {
    if (e && /password/i.test(String(e.name) + String(e.message)))
      throw new Error(T("Bu PDF şifreli. Şifresiz kaydedip dene."));
    throw new Error(T("PDF okunamadı. Yazıyı yapıştırmayı dene."));
  }
  if (!/[a-zçğıöşü]{3}/i.test(t))
    throw new Error(
      T("Bu PDF bir resim gibi görünüyor, içinde yazı yok. Yazıyı yapıştır."),
    );
  return t;
}

/* ---------------------------------------------------------------- the door */
export async function oku(dosya) {
  if (!dosya) throw new Error(T("Dosya seçilmedi."));
  const ad = String(dosya.name || "").toLowerCase();
  const tur = String(dosya.type || "").toLowerCase();
  const uzanti = /\.([a-z0-9]+)$/.exec(ad)?.[1] || "";
  if (dosya.size > MAKS_BAYT)
    throw new Error(T("Dosya çok büyük. En çok 10 MB olabilir."));
  if (
    tur.startsWith("image/") ||
    ["jpg", "jpeg", "png", "webp", "heic", "heif", "gif", "bmp"].includes(
      uzanti,
    )
  )
    throw new Error(T("Fotoğraftan okuma henüz yok, yazıyı yapıştır."));
  if (["xls", "ods", "numbers"].includes(uzanti))
    throw new Error(
      T("Bu Excel türünü okuyamıyorum. Dosyayı .xlsx olarak kaydet ya da yazıyı yapıştır."),
    );
  if (["doc", "pages", "rtf"].includes(uzanti))
    throw new Error(
      T("Bu dosya türünü okuyamıyorum. PDF ya da .docx olarak kaydet ya da yazıyı yapıştır."),
    );
  const tampon = await dosya.arrayBuffer();
  const u = new Uint8Array(tampon);
  const imza = u.length > 4 ? String.fromCharCode(u[0], u[1], u[2], u[3]) : "";
  let metin;
  if (uzanti === "pdf" || tur === "application/pdf" || imza === "%PDF")
    metin = await pdfOku(tampon);
  else if (
    uzanti === "xlsx" ||
    uzanti === "xlsm" ||
    (imza === "PK\u0003\u0004" && uzanti !== "docx")
  )
    metin = await xlsxMetin(u);
  else if (uzanti === "docx" || imza === "PK\u0003\u0004")
    metin = await docxMetin(u);
  else if (
    ["txt", "md", "csv", "tsv", "text", ""].includes(uzanti) ||
    tur.startsWith("text/")
  )
    metin = metinCoz(u);
  else
    throw new Error(
      T("Bu dosya türünü okuyamıyorum. PDF, Excel (.xlsx), CSV ya da düz yazı seç."),
    );
  if (!String(metin).trim()) throw new Error(T("Dosyada yazı bulamadım."));
  return metin;
}
