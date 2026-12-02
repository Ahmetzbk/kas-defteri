// node test/dosya.test.mjs : files become text (src/dosya.js): txt in two encodings, a hand-made xlsx and docx, a pdf printed by Chrome
import { deflateRawSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { oku, xlsxMetin } from "../src/dosya.js";
import { coz } from "../src/yukle.js";
import { sayfaSatirlari } from "../src/pdf.js";

let ok = 0;
let hata = 0;
const dogru = (ad, kosul, ek = "") => {
  if (kosul) ok++;
  else {
    hata++;
    console.log("FAIL", ad, ek);
  }
};

/* a zip writer, just enough: entries [name, string], deflate or stored */
function zip(girdiler, depola = false) {
  const parca = [];
  const merkez = [];
  let konum = 0;
  for (const [ad, ic] of girdiler) {
    const ham = Buffer.from(ic, "utf8");
    const sik = depola ? ham : deflateRawSync(ham);
    const adB = Buffer.from(ad);
    const yer = Buffer.alloc(30);
    yer.writeUInt32LE(0x04034b50, 0);
    yer.writeUInt16LE(20, 4);
    yer.writeUInt16LE(depola ? 0 : 8, 8);
    yer.writeUInt32LE(sik.length, 18);
    yer.writeUInt32LE(ham.length, 22);
    yer.writeUInt16LE(adB.length, 26);
    parca.push(yer, adB, sik);
    const m = Buffer.alloc(46);
    m.writeUInt32LE(0x02014b50, 0);
    m.writeUInt16LE(20, 4);
    m.writeUInt16LE(20, 6);
    m.writeUInt16LE(depola ? 0 : 8, 10);
    m.writeUInt32LE(sik.length, 20);
    m.writeUInt32LE(ham.length, 24);
    m.writeUInt16LE(adB.length, 28);
    m.writeUInt32LE(konum, 42);
    merkez.push(m, adB);
    konum += 30 + adB.length + sik.length;
  }
  const mb = Buffer.concat(merkez);
  const son = Buffer.alloc(22);
  son.writeUInt32LE(0x06054b50, 0);
  son.writeUInt16LE(girdiler.length, 8);
  son.writeUInt16LE(girdiler.length, 10);
  son.writeUInt32LE(mb.length, 12);
  son.writeUInt32LE(konum, 16);
  return Buffer.concat([...parca, mb, son]);
}
const dosya = (bayt, ad, tur = "") => new File([bayt], ad, { type: tur });
const hataMi = async (f) => {
  try {
    await oku(f);
    return null;
  } catch (e) {
    return e.message;
  }
};

/* ---- text: UTF-8 and Windows-1254 */
{
  const tr = "Göğüs günü\nIncline press 3x10\nŞınav 3x15\nÇıkış İşaret";
  dogru(
    "utf8",
    (await oku(dosya(Buffer.from(tr, "utf8"), "p.txt", "text/plain"))) === tr,
  );
  dogru(
    "utf8 bom",
    (await oku(
      dosya(
        Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(tr)]),
        "p.csv",
      ),
    )) === tr,
  );
  const cp = Buffer.from([
    0x47, 0xf6, 0xf0, 0xfc, 0x73, 0x20, 0xfd, 0xfe, 0xdd, 0xc7, 0xd6, 0xdc,
    0xde, 0xd0,
  ]); // "Göğüs ışİÇÖÜŞĞ"
  const t = await oku(dosya(cp, "p.txt"));
  dogru("windows-1254", t === "Göğüs ışİÇÖÜŞĞ", JSON.stringify(t));
  const u16 = Buffer.concat([
    Buffer.from([0xff, 0xfe]),
    Buffer.from("Squat 5x5", "utf16le"),
  ]);
  dogru("utf16", (await oku(dosya(u16, "p.txt"))) === "Squat 5x5");
}

/* ---- xlsx: shared strings, inline strings, a formula, two sheets, a hidden one, a gap, entities */
{
  const wb = `<?xml version="1.0"?><workbook xmlns="x" xmlns:r="r"><sheets><sheet name="Gün 1 &amp; Göğüs" sheetId="1" r:id="rId1"/><sheet name="Gizli" sheetId="2" state="hidden" r:id="rId2"/><sheet name="Sayfa2" sheetId="3" r:id="rId3"/></sheets></workbook>`;
  const rel = `<Relationships><Relationship Id="rId1" Type="t" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="t" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="t" Target="/xl/worksheets/sheet3.xml"/></Relationships>`;
  const sst = `<sst><si><t>Hareket</t></si><si><t>Set</t></si><si><t>Tekrar</t></si><si><t>Kilo</t></si><si><t>Bench press</t></si><si><r><t>Squat</t></r><r><t xml:space="preserve"> (bar)</t></r><rPh><t>x</t></rPh></si><si><t>8-10</t></si><si><t>Barbell row</t></si></sst>`;
  const s1 = `<worksheet><sheetData>
    <row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c><c r="D1" t="s"><v>3</v></c></row>
    <row r="2"><c r="A2" t="s"><v>4</v></c><c r="B2"><v>4</v></c><c r="C2" t="s"><v>6</v></c><c r="D2"><f>30*2</f><v>60</v></c></row>
    <row r="3"><c r="A3" t="s"><v>5</v></c><c r="B3"><v>5</v></c><c r="C3"><v>5</v></c><c r="D3"><v>102.5</v></c></row>
    <row r="4"/>
    <row r="5"><c r="A5" t="inlineStr"><is><t>Lateral &amp; fly</t></is></c><c r="B5"><v>3</v></c><c r="D5"><v>8</v></c><c r="F5" t="str"><f>A1</f><v>nota</v></c></row></sheetData></worksheet>`;
  const s2 = `<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>7</v></c><c r="B1"><v>9</v></c></row></sheetData></worksheet>`;
  const s3 = `<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>7</v></c><c r="B1"><v>4</v></c><c r="C1"><v>10</v></c></row></sheetData></worksheet>`;
  const x = zip([
    ["[Content_Types].xml", "<Types/>"],
    ["xl/workbook.xml", wb],
    ["xl/_rels/workbook.xml.rels", rel],
    ["xl/sharedStrings.xml", sst],
    ["xl/worksheets/sheet1.xml", s1],
    ["xl/worksheets/sheet2.xml", s2],
    ["xl/worksheets/sheet3.xml", s3],
  ]);
  const t = await oku(dosya(x, "program.xlsx"));
  const satir = t.split("\n");
  dogru(
    "xlsx sheet heading",
    satir[0] === "Gün 1 & Göğüs",
    JSON.stringify(satir.slice(0, 3)),
  );
  dogru("xlsx header row", satir[1] === "Hareket\tSet\tTekrar\tKilo");
  dogru(
    "xlsx formula cached value, shared string",
    satir[2] === "Bench press\t4\t8-10\t60",
    satir[2],
  );
  dogru(
    "xlsx rich text without phonetic",
    satir[3] === "Squat (bar)\t5\t5\t102.5",
    satir[3],
  );
  dogru("xlsx empty row kept as blank line", satir[4] === "");
  dogru(
    "xlsx inline string, entity, gap, formula string",
    satir[5] === "Lateral & fly\t3\t\t8\t\tnota",
    JSON.stringify(satir[5]),
  );
  dogru(
    "xlsx hidden sheet left out",
    !t.includes("Gizli") && !t.includes("Barbell row\t9"),
  );
  dogru("xlsx generic sheet name is no heading", !t.includes("Sayfa2"));
  dogru("xlsx second sheet", t.includes("Barbell row\t4\t10"));
  const stored = zip(
    [
      ["xl/workbook.xml", wb],
      ["xl/_rels/workbook.xml.rels", rel],
      ["xl/sharedStrings.xml", sst],
      ["xl/worksheets/sheet1.xml", s1],
      ["xl/worksheets/sheet3.xml", s3],
    ],
    true,
  );
  dogru(
    "xlsx stored (not deflated) entries",
    (await xlsxMetin(stored)).includes("Bench press\t4\t8-10\t60"),
  );
  /* the text goes through the program reader */
  const r = coz(t, (m) =>
    /bench/i.test(m)
      ? { id: "bench_bb", guven: 0.9, adaylar: [] }
      : { id: null, guven: 0, adaylar: [] },
  );
  dogru(
    "xlsx -> coz",
    r.gunler.length === 1 &&
      r.gunler[0].har[0].id === "bench_bb" &&
      r.gunler[0].har[0].set === 4 &&
      r.gunler[0].har[0].kg === 60 &&
      r.gunler[0].har[1].kg === 102.5 &&
      r.gunler[0].ad === "Göğüs",
    JSON.stringify(r.gunler),
  );
  dogru(
    "xlsx not a workbook",
    (await hataMi(dosya(zip([["a.txt", "x"]]), "p.xlsx"))) ===
      "Bu bir Excel dosyası gibi görünmüyor.",
  );
  dogru(
    "xlsx broken",
    /açılamadı/.test(
      (await hataMi(
        dosya(
          Buffer.from("PK\u0003\u0004 garbage garbage garbage garbage"),
          "p.xlsx",
        ),
      )) || "",
    ),
  );
}

/* ---- docx */
{
  const d = `<w:document><w:body><w:p><w:r><w:t>Pazartesi</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Bench press</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>4x8</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:p><w:r><w:t>Not &amp; son</w:t></w:r></w:p></w:body></w:document>`;
  const t = await oku(dosya(zip([["word/document.xml", d]]), "p.docx"));
  dogru(
    "docx",
    t.includes("Pazartesi\n") &&
      t.includes("Bench press\t4x8") &&
      t.includes("Not & son"),
    JSON.stringify(t),
  );
}

/* ---- pdf printed by Chrome: a table page with two days */
{
  const b = readFileSync(new URL("./fikstur/program.pdf", import.meta.url));
  const t = await oku(dosya(b, "program.pdf", "application/pdf"));
  dogru(
    "pdf rows and tabs",
    t.includes("Bench press\t4\t8-10\t60\t90 sn") &&
      t.includes("Hareket\tSet\tTekrar\tKilo\tDinlenme"),
    JSON.stringify(t),
  );
  const bul = (m) =>
    /bench|incline|pushdown|pulldown|row|plank/i.test(m)
      ? { id: m.toLowerCase().replace(/\W+/g, "_"), guven: 0.9, adaylar: [] }
      : { id: null, guven: 0, adaylar: [] };
  const r = coz(t, bul);
  const g = r.gunler
    .map(
      (x) =>
        `${x.ad}@${x.gun}:${x.har.map((h) => `${h.set}x${h.t.join("-")}${h.sure ? "s" : ""}${h.kg ? "/" + h.kg : ""}${h.din ? "/d" + h.din : ""}`).join(",")}`,
    )
    .join(" | ");
  dogru(
    "pdf -> coz",
    g ===
      "Göğüs Triceps@0:4x8-10/60/d90,3x10-12/22/d75,3x12-12/25/d60 | Sırt Biceps@2:4x10-10/50/d90,4x8-10/45/d90,3x45-45s/d60",
    g,
  );
  dogru("pdf title", r.ad === "Haftalık Antrenman Programı", r.ad);
  dogru(
    "pdf garbage",
    /PDF okunamadı|yazı yok/.test(
      (await hataMi(dosya(Buffer.from("%PDF-1.4 nothing"), "x.pdf"))) || "",
    ),
  );
}
/* the row builder on its own: a wide blank item is a column gap, text items far apart too */
{
  const oge = (s, x, y, w, h = 10) => ({
    str: s,
    transform: [h, 0, 0, h, x, y],
    width: w,
    height: h,
  });
  const l = sayfaSatirlari([
    oge("Squat", 10, 700, 30),
    oge(" ", 40, 700, 100),
    oge("4", 140, 700, 5),
    oge("x", 146, 700, 5),
    oge("8", 152, 700, 5),
    oge("Row", 10, 680.5, 20),
    oge("5", 100, 680, 5),
  ]);
  dogru("rows", l[0] === "Squat\t4x8" && l[1] === "Row\t5", JSON.stringify(l));
}

/* ---- refusals */
{
  dogru(
    "photo says so",
    (await hataMi(dosya(Buffer.from([1, 2, 3]), "p.jpg", "image/jpeg"))) ===
      "Fotoğraftan okuma henüz yok, yazıyı yapıştır.",
  );
  dogru(
    "photo by type only",
    (await hataMi(dosya(Buffer.from([1, 2, 3]), "foto", "image/png"))) ===
      "Fotoğraftan okuma henüz yok, yazıyı yapıştır.",
  );
  const buyuk = {
    name: "b.txt",
    type: "text/plain",
    size: 11 * 1024 * 1024,
    arrayBuffer: async () => new ArrayBuffer(0),
  };
  dogru("size limit", /10 MB/.test((await hataMi(buyuk)) || ""));
  dogru(
    "old xls",
    /xlsx/.test((await hataMi(dosya(Buffer.from([1]), "p.xls"))) || ""),
  );
  dogru(
    "unknown type",
    /okuyamıyorum/.test(
      (await hataMi(dosya(Buffer.from("abc"), "p.exe"))) || "",
    ),
  );
  dogru(
    "empty",
    /bulamadım/.test(
      (await hataMi(dosya(Buffer.from("   \n"), "p.txt"))) || "",
    ),
  );
  dogru("no file", (await hataMi(null)) === "Dosya seçilmedi.");
}
console.log(`${ok} ok, ${hata} fail`);
process.exit(hata ? 1 : 0);
