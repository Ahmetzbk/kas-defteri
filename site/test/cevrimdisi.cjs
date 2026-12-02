/* The built site with no connection: open it once, look at a move, cut the network, open it again.
   python tools/yayin.py, then serve dist on 8796 (cd dist && python -m http.server 8796), then node test/cevrimdisi.cjs */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
const U = 'http://localhost:8796/';
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await p.evaluateOnNewDocument(() => localStorage.setItem('kd-site', JSON.stringify({ kim: 'kiz', tanis: true })));
  await p.goto(U + '#hareket-squat', { waitUntil: 'networkidle2' });
  const sw = await p.evaluate(async () => {
    const r = await navigator.serviceWorker.ready;
    return !!r.active;
  });
  if (!sw) de('no service worker');
  /* the page is not controlled on its first load: open it again so the figure goes through the worker and is kept */
  await p.reload({ waitUntil: 'networkidle2' });
  await p.waitForSelector('.sahne.hazir', { timeout: 30000 });
  await bek(1500);
  const kasa = await p.evaluate(async () => {
    const l = await caches.keys();
    const k = await caches.open(l.find((x) => x.startsWith('kd-')));
    return (await k.keys()).map((r) => new URL(r.url).pathname);
  });
  for (const y of ['/', '/js/app.js', '/veri/kiz.txt']) if (!kasa.includes(y)) de('not kept:', y);
  await p.setOfflineMode(true);
  await p.goto(U + '#hareket-squat', { waitUntil: 'load' });
  await p.waitForSelector('.sahne.hazir', { timeout: 30000 }).catch(() => de('the figure did not open offline'));
  const h1 = await p.$eval('h1', (x) => x.textContent).catch(() => '');
  if (!/squat/i.test(h1)) de('the move page did not open offline:', h1);
  await p.screenshot({ path: process.argv[2] || 'cevrimdisi.png' });
  await p.goto(U + '#bugun', { waitUntil: 'load' });
  await bek(800);
  if (!(await p.$('.ekran'))) de('the home did not open offline');
  await b.close();
  console.log(hata ? `${hata} FAIL` : 'all ok');
  process.exit(hata ? 1 : 0);
})();
