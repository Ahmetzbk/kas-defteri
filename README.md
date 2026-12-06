# Kas Defteri — learn the moves, follow the plan, log the food, see the progress

![Kas Defteri](docs/banner.png)

**Live:** https://kas-defteri.ozbekahmet329.workers.dev · six languages (Turkish, English, Spanish,
German, Portuguese, French) · light or dark · installable as an app (PWA), works offline

I built Kas Defteri ("muscle notebook") for my own training. I wanted to see how much each muscle
really gets per week, whether it grows, what I eat, and to log a set in seconds at the gym — to a
standard a coach of ten years would take seriously.

## What it does
- **A 3D mascot shows every move:** Boğaç or Selcen (a human body with a bull's head), **177 moves,
  all animated**, the working muscles marked (red main, orange helper). Tap a muscle to see its
  moves; slow the move down, turn it around.
- **A program for you:** a few questions (goal, days, minutes per session, priority areas) → a plan
  built by rules: weekly set targets per muscle, a time budget, warm-up sets and plates. Or
  **upload your own program** (PDF, Excel, CSV or pasted text) and it is matched
  to the library.
- **Train by weekday or in cycles** (e.g. 3 on, 1 off); move any coming day by hand; a missed day
  makes the cycle wait.
- **One set at a time** in the session, with a rest timer, a voice tempo, and a cheer when you set
  a record.
- **Food:** 629 foods with portions (Turkish dishes included), a daily target from your body,
  water, yesterday's meal in one tap, saved meals, **barcodes**, and **typing or saying it**
  ("iki yumurta bir muz").
- **Progress:** this week vs last, sets per muscle per week, strength lines with records, body
  weight with a 7-day trend, measures, a recovery map, and plain advice from rules ("stuck on leg
  press for three sessions: drop 10 %…").
- **No account needed:** everything stays on the phone, with a backup file to move it. An optional
  account (email + password) keeps the program and the logs on every device.

| | | |
|---|---|---|
| ![](docs/screens/1-bugun.png) | ![](docs/screens/3-hareket.png) | ![](docs/screens/5-beslenme.png) |
| ![](docs/screens/2-gelisim.png) | ![](docs/screens/4-hareketler.png) | ![](docs/screens/6-program.png) |

## How it works
- **The body:** a [MakeHuman](http://www.makehuman.org) (CC0) body with the mascot head, built in
  Python/Blender (`site/tools/`), packed into binary meshes with a muscle weight per vertex
  (`site/veri/`). Moves are poses solved with simple inverse kinematics (`site/src/hareket.js`) and
  drawn with three.js (`site/src/sahne.js`).
- **The program:** a rule engine, no paid AI (`site/src/program.js`): weekly set lines, a time
  budget per session, rep ranges and progression by reps in reserve.
- **Food:** a food table per 100 g (`site/src/besin-veri.js`), a parser for what people type or say,
  and Open Food Facts for barcodes.
- **Languages:** `site/src/dil.js` looks each Turkish text up per language (the phone's language by
  default), falling back to English, then Turkish.
- **The server:** a Cloudflare Worker serves the site; D1 holds anonymous counters, feedback and the
  optional accounts (passwords as salted PBKDF2-SHA-256; the synced data is one versioned document
  per user). Without an account nothing you log leaves the device.

## Layout
- `site/` — the app above (source in `site/src`, built with esbuild, tests in `site/test`).
- root (`index.html`, `js/`, `kas/`) — the first version: a one-page log I made for myself, with a
  muscle map rendered from Z-Anatomy in Blender (`tools/render.py`, then `tools/paketle.py`).

## Built with
Plain JavaScript, three.js, esbuild, pdf.js · Python + Blender for the body · Cloudflare Workers + D1.

I built it together with **Claude Code** (Anthropic's AI coding tool): the idea, the product
decisions and the checking are mine; a lot of the code was written by the AI under my direction.
The move descriptions and the food values have not been reviewed by a coach or a dietitian yet.

## Run it
```bash
cd site
npm i                           # esbuild, three, pdf.js (add puppeteer-core for the screen tests)
node tools/sun.js 8793 index    # http://127.0.0.1:8793
node test/program.test.mjs && node test/gelisim.test.mjs && node test/takvim.test.mjs
node test/yedek.cjs             # one end-to-end test (needs the server above)
```

## Credits
- Body model: [MakeHuman](http://www.makehuman.org) (CC0).
- The first version's figure: [Z-Anatomy](https://www.z-anatomy.com) (CC BY-SA 4.0) and
  [BodyParts3D](https://lifesciencedb.jp/bp3d/) (© The Database Center for Life Science, CC BY 4.0),
  rendered in Blender and cut into frames; the frames in `kas/` are CC BY-SA 4.0.
- Food values: [USDA FoodData Central](https://fdc.nal.usda.gov) (public domain) for plain foods;
  recipe estimates for dishes.
- Barcodes: [Open Food Facts](https://world.openfoodfacts.org), data under the
  [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).
- Fonts under the SIL Open Font License. The mascots Boğaç and Selcen were made for this project.

---

**Türkçe özet:** Kas Defteri, kendi antrenmanım için yaptığım bir uygulama: 177 hareketi 3B
maskottan öğren, sana uygun programı al ya da kendi programını yükle, her seti saniyeler içinde
kaydet, yediğini yaz ya da söyle, her kasın haftalık yükünü ve gelişimini gör. Hesap şart değil.
