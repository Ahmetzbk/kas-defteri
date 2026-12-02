# Kas Defteri — learn the moves, follow the plan, see the progress

![Kas Defteri](docs/banner.png)

**Live:** https://kas-defteri.ozbekahmet329.workers.dev · Turkish UI · installable as an app (PWA), works offline

I built Kas Defteri ("muscle notebook") for my own training. I wanted to see how much each muscle
really gets per week, whether it grows, and to log a set in seconds at the gym — to a standard a
coach of ten years would take seriously.

## What it does
- **A 3D mascot shows every move:** Boğaç or Selcen (a human body with a bull's head), 123 moves,
  57 of them animated, the working muscles marked (red main, orange helper). Tap a muscle to see its
  moves; slow the move down, turn it around.
- **A program for you:** a few questions (goal, days, minutes per session, priority areas) → a
  weekly plan built by rules: set targets per muscle, a time budget, warm-up sets and plates.
  Or **upload your own program** (PDF, Excel, CSV or pasted text) and it is matched to the library.
- **Train by weekday or in cycles** (e.g. 3 on, 1 off); a missed day makes the cycle wait.
- **One set at a time** in the session, with a rest timer and a voice tempo.
- **Gelişim (progress):** sets per muscle per week, strength per move, body measures, a recovery
  map, and plain advice from rules ("stuck on leg press for three sessions: drop 10 %…").
- **Your data stays on the phone;** a backup file moves it to another device. No account.

| | | | |
|---|---|---|---|
| ![](docs/screens/1-giris.png) | ![](docs/screens/3-hareket.png) | ![](docs/screens/4-kutuphane.png) | ![](docs/screens/2-gelisim.png) |

## How it works
- **The body:** a [MakeHuman](http://www.makehuman.org) (CC0) body with the mascot head, built in
  Python/Blender (`site/tools/`), packed into binary meshes with a muscle weight per vertex
  (`site/veri/`). Moves are poses solved with simple inverse kinematics (`site/src/hareket.js`) and
  drawn with three.js (`site/src/sahne.js`).
- **The program:** a rule engine, no paid AI (`site/src/program.js`): weekly set lines, a time
  budget per session, rep ranges and progression by reps in reserve.
- **The server:** a Cloudflare Worker serves the site; a tiny D1 table counts anonymous events and
  takes feedback. The sets you log never leave the device.

## Layout
- `site/` — the app above (source in `site/src`, built with esbuild, tests in `site/test`).
- root (`index.html`, `js/`, `kas/`) — the first version: a one-page log I made for myself, with a
  muscle map rendered from Z-Anatomy in Blender (`tools/render.py`, then `tools/paketle.py`).

## Built with
Plain JavaScript, three.js, esbuild, pdf.js · Python + Blender for the body · Cloudflare Workers + D1.

I built it together with **Claude Code** (Anthropic's AI coding tool): the idea, the product
decisions and the checking are mine; a lot of the code was written by the AI under my direction.
The move descriptions have not been reviewed by a coach yet.

## Run it
```bash
cd site
npm i                           # esbuild, three, pdf.js (add puppeteer-core for the screen tests)
node tools/sun.js 8793 index    # http://127.0.0.1:8793
node test/program.test.mjs && node test/gelisim.test.mjs && node test/takvim.test.mjs
node test/yedek.cjs             # one end-to-end test (needs the server above)
```

## Credits
Body model: MakeHuman (CC0). The first version's figure: Z-Anatomy (CC BY-SA 4.0) and BodyParts3D
(© The Database Center for Life Science, CC BY 4.0); the frames in `kas/` are CC BY-SA 4.0.
Fonts under the SIL Open Font License. The mascots Boğaç and Selcen were made for this project.

---

**Türkçe özet:** Kas Defteri, kendi antrenmanım için yaptığım bir uygulama: hareketleri 3B maskottan
öğren, sana uygun programı al ya da kendi programını yükle, her seti saniyeler içinde kaydet; her
kasın haftalık yükünü ve gelişimini gör. Verin telefonunda kalır.
