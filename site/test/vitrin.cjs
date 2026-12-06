/* Screenshots of the main screens with a filled-in program and log, to look at a design change.
   node test/vitrin.cjs <outdir> [width height] [light|dark]   (the phone's own setting; the default is light)   (site on 127.0.0.1:8793: node tools/sun.js 8793 index) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const path = require('path');
const fs = require('fs');
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
const U = 'http://127.0.0.1:8793/';
(async () => {
  const cik = process.argv[2];
  const W = +(process.argv[3] || 390);
  const Hh = +(process.argv[4] || 844);
  const koyu = process.argv[5] === 'dark';
  fs.mkdirSync(cik, { recursive: true });
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const p = await b.newPage();
  const hata = [];
  p.on('pageerror', (e) => hata.push(e.message));
  await p.setViewport({ width: W, height: Hh, deviceScaleFactor: 2, isMobile: W < 700, hasTouch: W < 700 });
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: koyu ? 'dark' : 'light' }]);
  await p.goto(U, { waitUntil: 'networkidle2' });
  await p.evaluate(async () => {
    const { programKur } = await import('/src/program.js');
    const { ornek } = await import('/src/gelisim.js');
    const prog = programKur({ seviye: 2, hedef: 'kas', gun: 4, yer: 'salon', sure: 60, agri: [], dur: [] });
    const gecmis = ornek(prog, Date.now());
    localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, cevap: { seviye: 2, hedef: 'kas', gun: 4, yer: 'salon', sure: 60, agri: [], dur: [] }, prog, sira: 1, gecmis: Array.isArray(gecmis) ? gecmis : gecmis.gecmis || [], kilo: [], hnot: {} }));
  });
  const ekranlar = ['bugun', 'program', 'ogren', 'gelisim', 'hareket-pulldown', 'yukle', 'hesap'];
  for (const e of ekranlar) {
    await p.goto(U, { waitUntil: 'networkidle2' });
    await p.evaluate((e) => (location.hash = '#' + e), e);
    await bek(2200);
    const yatay = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (yatay) hata.push(`${e}: horizontal scroll`);
    const boy = await p.evaluate(() => document.documentElement.scrollHeight);
    await p.screenshot(boy > 7000 ? { path: path.join(cik, `${e}.png`), clip: { x: 0, y: 0, width: W, height: 7000 }, captureBeyondViewport: true } : { path: path.join(cik, `${e}.png`), fullPage: true });
  }
  await b.close();
  console.log(hata.length ? hata.join('\n') : 'no errors');
})();
