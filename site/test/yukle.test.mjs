// node test/yukle.test.mjs : free text of a training program becomes days and moves (src/yukle.js), no browser, no isim.js
import { coz, satirCoz, baslikCoz, ozetSatir, MAKS_GUN, MAKS_HAR } from "../src/yukle.js";

/* a small fake of isim.bul: words to move ids of src/veri.js */
const SOZLUK = [
  [/bench ?press|benç|bench\b|dumbbell bench|dambil bench/, "bench_bb"],
  [/incline|egimli/, "incline_m"],
  [/pushdown|push down|triceps pres|pushdown/, "pushdown"],
  [/pulldown|lat |barfiks|pull ?up|pullup/, "pulldown"],
  [/row|kuruk|kürek/, "row_m"],
  [/squat/, "squat"],
  [/leg press/, "leg_press"],
  [/leg curl/, "leg_curl"],
  [/\bcurl\b/, "curl"],
  [/leg ext/, "leg_ext"],
  [/plank/, "plank"],
  [/lateral/, "lateral"],
  [/shoulder press|omuz press|overhead press|ohp/, "press"],
  [/romen|rdl|romanian/, "rdl"],
  [/calf|baldir/, "calf_m"],
  [/face pull/, "face_pull"],
  [/hip thrust/, "hip_thrust"],
  [/sinav|push.?up/, "sinav"],
];
const sade = (s) =>
  String(s)
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");
const bul = (m) => {
  const f = sade(m);
  for (const [re, id] of SOZLUK)
    if (re.test(f)) return { id, guven: 0.9, adaylar: [{ id, guven: 0.9 }] };
  return { id: null, guven: 0.1, adaylar: [{ id: "curl", guven: 0.1 }] };
};

const ozet = (r) =>
  r.gunler
    .map(
      (g) =>
        `${g.ad}${g.gun != null ? "@" + g.gun : ""}: ` +
        g.har
          .map(
            (h) =>
              `${h.id || "?" + h.ad}~${h.set}x${h.t[0]}${h.t[1] !== h.t[0] ? "-" + h.t[1] : ""}${h.sure ? "s" : ""}${h.kg != null ? "/" + h.kg + "kg" : ""}${h.rir != null ? "/r" + h.rir : ""}${h.din ? "/d" + h.din : ""}`,
          )
          .join(", "),
    )
    .join(" | ");

const T = [];
const ekle = (ad, metin, beklenen, ek) => T.push({ ad, metin, beklenen, ek });

ekle(
  "weekdays, plain Turkish list",
  `Pazartesi
Bench Press 4x8-10
Incline Dumbbell Press 3x10-12
Triceps Pushdown 3x12
Çarşamba
Lat Pulldown 4x10
Barbell Row 4x8
Dumbbell Curl 3x12
Cuma
Squat 4x6-8
Leg Press 3x10
Leg curl 3x12 @RIR2
Plank 3x45 sn`,
  "Pazartesi@0: bench_bb~4x8-10, incline_m~3x10-12, pushdown~3x12 | Çarşamba@2: pulldown~4x10, row_m~4x8, curl~3x12 | Cuma@4: squat~4x6-8, leg_press~3x10, leg_curl~3x12/r2, plank~3x45s",
);
ekle(
  "Gün N with names, bullets, comma decimals, x10x3",
  `Programım
Gün 1: Göğüs Triceps
- Bench press 4 x 10 62,5 kg
- Incline press x10x3
* Pec deck 3x15
Gün 2: Sırt Biceps
1. Lat pulldown 4x10-12
2) Barbell row 4×8
3. Dumbbell curl: 3 x 12`,
  "Göğüs Triceps: bench_bb~4x10/62.5kg, incline_m~3x10, ?Pec deck~3x15 | Sırt Biceps: pulldown~4x10-12, row_m~4x8, curl~3x12",
  (r) => r.ad === "Programım" || "title: " + r.ad,
);
ekle(
  "English Day 1 - Push, sets of, lb",
  `Day 1 - Push
Bench Press 3 sets of 10 @ 135 lb
Overhead press 4 sets x 8-12 reps
Lateral raise 3 sets of 15 (rest 60s)
Triceps pushdown 3x12-15
Day 2 - Pull
Pull ups 4 sets of 6
Seated row 3x10
Face pull 3 x 15`,
  "Push: bench_bb~3x10/61kg, press~4x8-12, lateral~3x15/d60, pushdown~3x12-15 | Pull: pulldown~4x6, row_m~3x10, face_pull~3x15",
);
ekle(
  "capital PUSH PULL LEGS with rest after a dash",
  `PUSH
Bench press 4x8 - 90 sn dinlenme
Shoulder press 3x10 - 60 sn dinlenme
Tricep pushdown 3x12
PULL
Lat pulldown 4x10
Seated row 3x12
Bicep curl 3x12
LEGS
Squat 4x8
Romanian deadlift 3x10
Calf raise 4x15`,
  "PUSH: bench_bb~4x8/d90, press~3x10/d60, pushdown~3x12 | PULL: pulldown~4x10, row_m~3x12, curl~3x12 | LEGS: squat~4x8, rdl~3x10, calf_m~4x15",
);
ekle(
  "A Günü, B Günü, superset markers",
  `A Günü
A1) Bench press 4x8
A2) Seated row 4x8
B1. Shoulder press 3x10
B2. Lat pulldown 3x10
Bench press 3x10 + Lateral raise 3x15
B Günü
Squat 5x5 80kg
Leg curl 3x12`,
  "Gün A: bench_bb~4x8, row_m~4x8, press~3x10, pulldown~3x10, bench_bb~3x10, lateral~3x15 | Gün B: squat~5x5/80kg, leg_curl~3x12",
  (r) =>
    (r.gunler[0].har[0].not.includes("A1") &&
      r.gunler[0].har[2].not.includes("B1") &&
      r.gunler[0].har[5].not.includes("Süperset")) ||
    "ss notes",
);
ekle(
  "markdown table, header with five columns",
  `Gün 1 Üst vücut
| Hareket | Set | Tekrar | Kilo | Dinlenme |
|---|---|---|---|---|
| Bench press | 4 | 8-10 | 60 | 90 sn |
| Barbell row | 4 | 8-10 | 50 | 90 |
| Shoulder press | 3 | 10 | 30 kg | 1:30 |
| Pec deck | 3 | 12-15 | - | 60 |`,
  "Üst vücut: bench_bb~4x8-10/60kg/d90, row_m~4x8-10/50kg/d90, press~3x10/30kg/d90, ?Pec deck~3x12-15/d60",
);
ekle(
  "tab table in another column order, English",
  `Exercise\tWeight\tReps\tSets
Squat\t100\t5\t5
Bench press\t70\t8\t4
Barbell row\t60\t8-10\t4`,
  "Gün 1: squat~5x5/100kg, bench_bb~4x8-10/70kg".replace(
    "bench_bb~4x8-10/70kg",
    "bench_bb~4x8/70kg, row_m~4x8-10/60kg",
  ),
);
ekle(
  "semicolon csv with a combined sets x reps column and a day column",
  `Gün;Hareket;Set x Tekrar;Kilo
Pazartesi;Bench press;4x8-10;60
Pazartesi;Lateral raise;3x15;8
Salı;Squat;5x5;90
Salı;Leg curl;3x12;`,
  "Pazartesi@0: bench_bb~4x8-10/60kg, lateral~3x15/8kg | Salı@1: squat~5x5/90kg, leg_curl~3x12",
);
ekle(
  "WhatsApp style, several moves on a line, abbreviations",
  `ben şöyle yapıyorum hocam
pzt göğüs triceps
bench press 4x10 incline 3x12 pec deck 3x15
pushdown 3x12
sal sırt biceps
lat pulldown 4x10 / row 4x10 / curl 3x12`,
  "Göğüs triceps@0: bench_bb~4x10, incline_m~3x12, ?pec deck~3x15, pushdown~3x12 | Sırt biceps@1: pulldown~4x10, row_m~4x10, curl~3x12",
);
ekle(
  "pyramids",
  `Push günü
Bench press 12-10-8-6
Squat 15/12/10/8
Shoulder press 10-8-6 60kg
Lateral raise 4x12`,
  "Push günü: bench_bb~4x6-12, squat~4x8-15, press~3x6-10/60kg, lateral~4x12",
);
ekle(
  "sets in words, failure, time",
  `Gün 1
Squat: 5 set 5 tekrar 80kg
Lateral raise - 3 set x 12-15 tekrar (60 sn dinlenme)
Sinav 3 set maksimum
Pull up 3 set F
Plank 3 x 30-45 sn
Leg curl 3x12 @RIR2`,
  "Gün 1: squat~5x5/80kg, lateral~3x12-15/d60, sinav~3x8-12, pulldown~3x8-12/r0, plank~3x30-45s, leg_curl~3x12/r2",
  (r) =>
    (/Tükenene/.test(r.gunler[0].har[2].not) &&
      /Tükenene/.test(r.gunler[0].har[3].not)) ||
    "failure notes",
);
ekle(
  "warm-up, cardio and notes go to the notes",
  `Pazartesi
Isınma: 10 dk bisiklet
Bench press 4x8
Not: son sette tükenene kadar
Treadmill 15 dk
Incline press 3x10
(dar tutuş)
Esneme 5 dk`,
  "Pazartesi@0: bench_bb~4x8, incline_m~3x10",
  (r) =>
    (/bisiklet/.test(r.gunler[0].not) &&
      /Treadmill/.test(r.gunler[0].not) &&
      /tükenene/.test(r.gunler[0].har[0].not) &&
      /dar tutuş/.test(r.gunler[0].har[1].not)) ||
    "notes: " + JSON.stringify(r.gunler[0]),
);
ekle(
  "upper lower with numbered moves and RIR",
  `Üst vücut
1) Bench press 4x6-8 @RIR2
2) Barbell row 4x6-8 RIR 2
3) Shoulder press 3x8-10 RPE 8
Alt vücut
1) Squat 4x6-8 @RIR1
2) Romen deadlift 3x8-10
3) Calf raise 4x12-15`,
  "Üst vücut: bench_bb~4x6-8/r2, row_m~4x6-8/r2, press~3x8-10/r2 | Alt vücut: squat~4x6-8/r1, rdl~3x8-10, calf_m~4x12-15",
);
ekle(
  "unicode multiplication, nbsp and tabs inside lines, English weekdays",
  `Monday: Chest
Bench press 4 × 8
Incline press 3 × 10
Wednesday - Back
Pulldown 4×10
Row 3 x 12`,
  "Chest@0: bench_bb~4x8, incline_m~3x10 | Back@2: pulldown~4x10, row_m~3x12",
);
ekle(
  "numbers at the end of the name, a day with only a heading, a rest day",
  `Pazartesi
Bench press 4 8-10
Squat 5 5 100kg
Salı: Dinlenme
Çarşamba
Pazar: Dinlenme`,
  "Pazartesi@0: bench_bb~4x8-10, squat~5x5/100kg",
  (r) => r.gunler.length === 1 || "days " + r.gunler.length,
);
ekle(
  "a move with no sets and an unknown name",
  `Gün 1
Bench press
Güzel antrenman olsun
Spider kivirma 3x12`,
  "Gün 1: bench_bb~3x8-12, ?Spider kivirma~3x12",
  (r) =>
    (r.gunler[0].har[0].varsayilan && /Güzel/.test(r.gunler[0].not)) ||
    "default flag or note",
);

ekle(
  "comma csv with a quoted name, sheet heading and a note column",
  `Sayfa1
Hareket,Set,Tekrar,Kilo,Not
Bench press,4,8-10,60,dar tutuş
"Row, seated",3,12,40,
Squat,5,5,100,`,
  "Gün 1: bench_bb~4x8-10/60kg, row_m~3x12/40kg, squat~5x5/100kg",
  (r) => /dar tutuş/.test(r.gunler[0].har[0].not) || "csv note",
);
ekle(
  "headerless semicolon rows and a program title with weekdays in brackets",
  `4 Günlük Split Programı
Gün 1 (Pazartesi) - Göğüs
Bench press;4;8-10;60
Plank;3;45 sn
Gün 2 (Salı) - Sırt
Row 4 x 10
Bench Press (Smith) 3x10
Squat 4 set (8, 8, 6, 6 tekrar)`,
  "Göğüs@0: bench_bb~4x8-10/60kg, plank~3x45s | Sırt@1: row_m~4x10, bench_bb~3x10, squat~4x6-8",
  (r) => r.ad === "4 Günlük Split Programı" || "title",
);

/* ---- the cases run */
let ok = 0;
let hata = 0;
const kus = (a, b) => {
  console.log("FAIL", a, "\n  beklenen:", b.beklenen, "\n  gelen   :", b.gelen);
  hata++;
};
for (const k of T) {
  const r = coz(k.metin, bul);
  const g = ozet(r);
  if (g !== k.beklenen) kus(k.ad, { beklenen: k.beklenen, gelen: g });
  else if (k.ek) {
    const e = k.ek(r);
    if (e !== true) {
      console.log("FAIL", k.ad, e);
      hata++;
    } else ok++;
  } else ok++;
}

/* ---- single lines */
const sat = (s, ad, set, t, ek = {}) => {
  const r = satirCoz(s);
  const g =
    r &&
    `${r.ad}|${r.set}|${r.t && r.t.join("-")}|${r.kg ?? ""}|${r.rir ?? ""}|${r.din ?? ""}|${r.sure ? "s" : ""}`;
  const b = `${ad}|${set}|${t}|${ek.kg ?? ""}|${ek.rir ?? ""}|${ek.din ?? ""}|${ek.sure ? "s" : ""}`;
  if (g === b) ok++;
  else kus("line " + s, { beklenen: b, gelen: g });
};
sat("Bench Press 4x8-10", "Bench Press", 4, "8-10");
sat("4 x 10 Lat pulldown", "Lat pulldown", 4, "10-10");
sat("Squat: 5 set 5 tekrar 80kg", "Squat", 5, "5-5", { kg: 80 });
sat("Leg curl 3x12 @RIR2", "Leg curl", 3, "12-12", { rir: 2 });
sat("Plank 3x45 sn", "Plank", 3, "45-45", { sure: true });
sat(
  "Lateral raise - 3 set x 12-15 tekrar (60 sn dinlenme)",
  "Lateral raise",
  3,
  "12-15",
  { din: 60 },
);
sat("Bench press 12-10-8-6", "Bench press", 4, "6-12");
sat("Row x10x3", "Row", 3, "10-10");
sat("Bench 3x10x60kg", "Bench", 3, "10-10", { kg: 60 });
sat("Squat 3x8, 100,5 kg", "Squat", 3, "8-8", { kg: 100.5 });
sat("Plank 60 sn x 3", "Plank", 3, "60-60", { sure: true });
sat("Dead hang 2 x 1 dk", "Dead hang", 2, "60-60", { sure: true });
sat("Curl 12x3", "Curl", 3, "12-12");
sat("3 set maksimum şınav", "şınav", 3, "null");
if (satirCoz("12345") !== null)
  kus("digits only", { beklenen: "null", gelen: "x" });
else ok++;

/* ---- headings */
const bas = (s, gun, ad) => {
  const b = baslikCoz(s);
  const g = b && `${b.gun ?? ""}|${b.ad}`;
  if (g === `${gun ?? ""}|${ad}`) ok++;
  else kus("heading " + s, { beklenen: `${gun ?? ""}|${ad}`, gelen: g });
};
bas("Pazartesi", 0, "Pazartesi");
bas("Salı: Sırt Biceps", 1, "Sırt Biceps");
bas("1. Gün", null, "Gün 1");
bas("Gün 2: Göğüs Triceps", null, "Göğüs Triceps");
bas("Day 1 - Push", null, "Push");
bas("A Günü", null, "Gün A");
bas("Gün 3 - Cuma", 4, "Gün 3");
bas("Cumartesi günü", 5, "Cumartesi");
bas("Pzt - Üst", 0, "Üst");
if (baslikCoz("Bench press 4x8"))
  kus("heading false positive", { beklenen: null, gelen: "x" });
else ok++;
if (baslikCoz("Salto")) kus("Salto is not Sal", { beklenen: null, gelen: "x" });
else ok++;

/* ---- never throws, caps */
for (const x of [
  null,
  undefined,
  "",
  "   \n\n",
  42,
  "\u0000\u0001",
  "||||",
  "\t\t\t",
  "😀😀",
  "x".repeat(5000),
  "1\n2\n3",
  "3x",
  "x3x",
]) {
  try {
    const r = coz(x, bul);
    if (!r || !Array.isArray(r.gunler) || !Array.isArray(r.uyari))
      throw new Error("shape");
    ok++;
  } catch (e) {
    console.log("FAIL odd input", String(x).slice(0, 20), e.message);
    hata++;
  }
}
try {
  coz("Pazartesi\nBench 3x10", () => {
    throw new Error("bul broke");
  });
  coz("Pazartesi\nBench 3x10", () => null);
  ok++;
} catch (e) {
  console.log("FAIL bul that throws", e.message);
  hata++;
}
{
  const cok = Array.from(
    { length: 20 },
    (_, i) =>
      `Gün ${i + 1}\n${Array.from({ length: 30 }, (_, j) => `Hareket ${j} 3x10`).join("\n")}`,
  ).join("\n");
  const r = coz(cok, bul);
  if (
    r.gunler.length === MAKS_GUN &&
    r.gunler.every((g) => g.har.length === MAKS_HAR) &&
    r.uyari.length >= 2
  )
    ok++;
  else {
    console.log("FAIL caps", r.gunler.length, r.gunler[0]?.har.length, r.uyari);
    hata++;
  }
  const dev = "Bench press 3x10\n".repeat(8000);
  const t0 = Date.now();
  const r2 = coz(dev, bul);
  if (Date.now() - t0 < 3000 && r2.uyari.some((u) => /uzun/.test(u))) ok++;
  else {
    console.log("FAIL big text", Date.now() - t0, r2.uyari);
    hata++;
  }
}
/* ---- rest days: counted, never moves, never "unrecognized" */
{
  const kontrol = (ad, ok_) => {
    if (ok_) ok++;
    else {
      console.log("FAIL", ad);
      hata++;
    }
  };
  const BASE = "Gün 1 - Push\nBench press 4x8\nOmuz press 3x10\n";
  const SATIRLAR = [
    "OFF",
    "Off day",
    "4. Gün: OFF",
    "Gün 4 - Off",
    "Day 4: Rest",
    "Perşembe: off",
    "Pazar - dinlenme",
    "OFF (30 dk yürüyüş)",
    "Dinlenme / kardiyo 20 dk",
    "Aktif dinlenme: 30 dk yürüyüş",
    "Rest day - stretching 15 min",
    "Dinlenme günü",
    "İstirahat",
  ];
  for (const l of SATIRLAR) {
    const r = coz(BASE + l, bul);
    const har = r.gunler.reduce((a, g) => a + g.har.length, 0);
    const yok = r.gunler.some((g) => g.har.some((h) => !h.id));
    kontrol(
      `rest line "${l}": ${JSON.stringify(r.gunler.map((g) => [g.ad, g.har.length, g.off]))}`,
      r.gunler.length === 1 && har === 2 && !yok && r.gunler[0].off === 1,
    );
  }
  /* the user's cycle: 3 days, 1 off */
  const dongu = coz(
    "Gün 1 - Push\nBench press 4x8\nOmuz press 3x10\nGün 2 - Pull\nBarfiks 4x6\nBarbell row 3x10\nGün 3 - Legs\nSquat 4x6\nLeg curl 3x12\nGün 4 - OFF",
    bul,
  );
  kontrol(
    "3 days + off cycle",
    dongu.gunler.length === 3 &&
      dongu.takvim === "dongu" &&
      JSON.stringify(dongu.gunler.map((g) => g.off)) === "[0,0,1]" &&
      dongu.gunler.every((g) => g.gun === null),
  );
  kontrol("off in the summary", /1 gün off/.test(ozetSatir(dongu.gunler)));
  /* off in the middle and before the first day */
  const orta = coz(
    "OFF\nGün A\nBench press 3x10\nOFF\nOFF\nGün B\nSquat 3x10",
    bul,
  );
  kontrol(
    "off in the middle, off before the first day goes to the last",
    JSON.stringify(orta.gunler.map((g) => g.off)) === "[2,1]" &&
      orta.takvim === "dongu",
  );
  const cok = coz("Gün 1\nBench press 3x10\n" + "OFF\n".repeat(6), bul);
  kontrol("off capped at 3", cok.gunler[0].off === 3);
  /* weekdays stay a week */
  const hafta = coz(
    "Pazartesi\nBench press 4x8\nÇarşamba\nSquat 4x6\nPazar: off",
    bul,
  );
  kontrol(
    "weekday text with Pazar: off is a week",
    hafta.takvim === "hafta" &&
      hafta.gunler.length === 2 &&
      hafta.gunler[1].gun === 2,
  );
  kontrol(
    "no rest day, no weekdays: hafta",
    coz("Gün 1\nBench press 3x10\nGün 2\nSquat 3x10", bul).takvim === "hafta",
  );
  /* a header then OFF on the next line is one rest day */
  const ayri = coz("Pazartesi\nBench press 4x8\nSalı\nOFF\nÇarşamba\nSquat 4x6", bul);
  kontrol(
    "header and OFF below it",
    ayri.gunler.length === 2 && ayri.gunler[0].off === 1,
  );
  /* names and rest times that only look like rest words stay as they were */
  const rp = coz("Gün 1\nRest-pause curl 3x8\nBench press 3x10", bul);
  kontrol(
    "Rest-pause curl stays a move",
    rp.gunler.length === 1 &&
      rp.gunler[0].har.length === 2 &&
      rp.gunler[0].har[0].ad === "Rest-pause curl" &&
      rp.gunler[0].off === 0,
  );
  const dn = coz(
    "Gün 1\nBench press 4x8 dinlenme 90 sn\nDinlenme 90 sn\nSquat 4x6\nRest 2 dk",
    bul,
  );
  kontrol(
    "rest time inside and between moves is no rest day",
    dn.gunler.length === 1 &&
      dn.gunler[0].har.length === 2 &&
      dn.gunler[0].har[0].din === 90 &&
      dn.gunler[0].off === 0,
  );
}
console.log(`${ok} ok, ${hata} fail`);
process.exit(hata ? 1 : 0);
