/* A program printed to PDF in the layout of a real one a user uploaded (two pages: a borderless table of an 8-day cycle
   with marks and OFF rows, then a page of rules in two columns; made up, no one's data): the file becomes text, the text
   becomes days, moves, off days and the program's notes. node test/pdfprogram.test.mjs   (--yaz prints the pdf again) */
import { readFileSync, writeFileSync } from "fs";
import { createRequire } from "module";
import { oku } from "../src/dosya.js";
import { coz } from "../src/yukle.js";
import { bul } from "../src/isim.js";

let ok = 0;
let fail = 0;
const dogru = (ad, kosul, ek = "") => {
  if (kosul) ok++;
  else {
    fail++;
    console.log("FAIL", ad, ek);
  }
};
if (process.argv.includes("--yaz")) {
  const req = createRequire(import.meta.url);
  let pup;
  try {
    pup = req("puppeteer-core");
  } catch {
    pup = req("../../../tengri-alplari/node_modules/puppeteer-core");
  }
  const tr = await pup.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  const p = await tr.newPage();
  await p.goto(new URL("./fikstur/dongu-program.html", import.meta.url).href);
  writeFileSync(new URL("./fikstur/dongu-program.pdf", import.meta.url), await p.pdf({ format: "A4", printBackground: true }));
  await tr.close();
}
const b = readFileSync(new URL("./fikstur/dongu-program.pdf", import.meta.url));
const f = { name: "dongu-program.pdf", type: "application/pdf", size: b.length, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length) };
const t = await oku(f);
const metin = typeof t === "string" ? t : t.metin;
if (process.argv.includes("--metin")) console.log(metin);

/* the rules page is in two columns: each column is read on its own */
const sol = metin.indexOf("Yoğunluk ve ilerleme");
dogru("left column read down", sol > 0 && metin.indexOf("Kilo artırma kuralı") > sol && metin.indexOf("Deload") > metin.indexOf("Kilo artırma kuralı"));
dogru("no line made of both columns", !metin.split("\n").some((x) => /Kilo artırma|Tükeniş yalnız|Dinlenme: çok/.test(x) && /Kardiyo|Beslenme|Uyku|Eğimli yürüyüş|Tempo:/.test(x)));
dogru("full-width part after the columns", metin.indexOf("Bu ay değişenler") > metin.indexOf("Uyku 7-9 saat"));

const r = coz(metin, bul);
dogru("title", r.ad === "Örnek Antrenman Programı", r.ad);
dogru("cycle", r.takvim === "dongu", r.takvim);
dogru("days", r.gunler.map((g) => g.ad).join() === "Push A,Pull A,Legs A,Push B,Pull B,Legs B", r.gunler.map((g) => g.ad).join());
dogru("off days", r.gunler.map((g) => g.off).join() === "0,0,1,0,0,1", r.gunler.map((g) => g.off).join());
dogru("off note", /tempolu yürüyüş/.test(r.gunler[2].offNot || ""), r.gunler[2].offNot);
dogru("off note without the NEW mark", !/YENİ/.test(r.gunler[2].offNot || "") && !/YENİ/.test(r.gunler[5].offNot || ""), r.gunler[5].offNot);
dogru("day summary", r.gunler[0].not === "Göğüs odaklı · 19 set", r.gunler[0].not);
dogru("move counts", r.gunler.map((g) => g.har.length).join() === "7,7,8,7,7,8", r.gunler.map((g) => g.har.length).join());
const hep = r.gunler.flatMap((g) => g.har);
dogru("no marks in the names", !hep.some((h) => /(^|\s)(F|YENİ|İSTEĞE|BAĞLI|–)(\s|$)/.test(h.ad)), hep.map((h) => h.ad).filter((a) => /(^|\s)(F|YENİ)(\s|$)/.test(a)).join());
dogru("no rules as moves", hep.length === 44, hep.length);
const ilk = r.gunler[0].har[0];
dogru("sets and reps", ilk.set === 3 && ilk.t.join() === "6,8" && ilk.rir === 1, JSON.stringify([ilk.set, ilk.t, ilk.rir]));
const fly = r.gunler[0].har[2];
dogru("F is to failure", fly.rir === 0 && /Tükenene/.test(fly.not), JSON.stringify([fly.rir, fly.not]));
const abd = r.gunler[2].har[6];
dogru("optional", /İsteğe bağlı/.test(abd.not), abd.not);
const ss = r.gunler[1].har.slice(4, 6);
dogru("superset split", ss.map((h) => h.ad).join() === "Hammer Curl,Reverse Curl" && ss.every((h) => /Süperset/.test(h.not) && h.set === 2), ss.map((h) => h.ad).join());
dogru("rules kept as notes", /Kilo artırma kuralı/.test(r.not) && /Deload/.test(r.not) && /Beslenme/.test(r.not) && /Bu ay değişenler/.test(r.not), r.not.slice(0, 80));
dogru("legend kept as a note", /RIR1 = bir tekrar/.test(r.not));
dogru("rules not in a day", !r.gunler.some((g) => /Kilo artırma/.test(g.not)));
/* every move found, and the right ones */
const bek = {
  "Push A": "incline_m smith_bench pec_deck omuz_m cable_lateral pushdown oh_cable",
  "Pull A": "pulldown row_otur_m cable_row cable_curl hammer ters_curl face_pull",
  "Legs A": "leg_press leg_curl leg_ext hip_thrust calf_otur cable_lateral abductor crunch",
  "Push B": "omuz_m cable_lateral smith_incline pec_deck ters_pec pushdown oh_cable",
  "Pull B": "row_otur_m pulldown_v cable_row incline_curl hammer ters_curl face_pull",
  "Legs B": "leg_press leg_ext leg_curl back_ext calf_otur adductor crunch pallof",
};
for (const g of r.gunler) {
  const gel = g.har.map((h) => h.id || "??").join(" ");
  dogru(`moves of ${g.ad}`, gel === bek[g.ad], `\n  beklenen: ${bek[g.ad]}\n  gelen   : ${gel}`);
}
console.log(`${ok} ok, ${fail} fail`);
process.exit(fail ? 1 : 0);
