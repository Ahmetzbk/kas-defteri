// node test/ekran.cjs <out> : every screen at phone and desk size, light and dark, with a first use played through
// (node tools/sun.js 8793 index must run)
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const out = process.argv[2];
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  let kotu = 0;
  const de = (...x) => {
    kotu++;
    console.log(...x);
  };
  const bekle = (n) => new Promise((r) => setTimeout(r, n));
  for (const [ad, w, h, tema] of [['tel', 390, 844, 'light'], ['kucuk', 360, 640, 'dark'], ['pc', 1280, 860, 'light']]) {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(ad, 'ERR', e.message));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, hasTouch: ad !== 'pc', isMobile: ad !== 'pc' });
    await p.goto('http://127.0.0.1:8793/', { waitUntil: 'networkidle2' });
    const cek = async (n, tam) => {
      const tas = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (tas > 0) de(ad, n, 'scrolls sideways by', tas);
      const kck = await p.evaluate(() => [...document.querySelectorAll('button, a.dug, .sekme a, .kart')].filter((x) => x.offsetParent && x.getBoundingClientRect().height < 44).map((x) => x.textContent.trim().slice(0, 20)));
      if (kck.length) de(ad, n, 'small target', kck);
      await p.screenshot({ path: `${out}/s-${ad}-${n}.png`, fullPage: !!tam });
    };
    const git = async (x) => {
      await p.evaluate((y) => (location.hash = y), x);
      await bekle(500);
    };
    const hazir = async () => {
      await p.waitForSelector('.sahne.hazir', { timeout: 30000 });
      await bekle(900);
    };
    const bas = (s) => p.$eval(s, (x) => x.click());
    await cek('1ogren', true);
    for (const id of ['squat', 'pulldown', 'lateral']) {
      await git('hareket-' + id);
      await hazir();
      await cek('2' + id, id === 'squat');
    }
    await bas('#kim-kiz');
    await hazir();
    await bas('#yavas');
    await bas('[data-aci="3.14"]');
    await bekle(500);
    await cek('3kiz');
    await git('bugun');
    await hazir();
    await cek('4bos');
    await git('program');
    await cek('5soru', true);
    await bas('[data-soru="dur"]');
    await bas('#kur');
    if (await p.$eval('#uyari', (x) => x.hidden)) de('no stop');
    await bas('[data-soru="dur"]');
    await bas('#kur');
    await hazir();
    await cek('6hafta', true);
    await git('bugun');
    await cek('7bugun', true);
    await p.type('#kg-0-0', '20');
    for (const x of (await p.$$('.set button')).slice(0, 5)) await x.evaluate((y) => y.click());
    await cek('8set');
    const kg = await p.$eval('#kg-0-1', (x) => x.value);
    if (kg !== '20') de('kg not carried', kg);
    await p.reload({ waitUntil: 'networkidle2' });
    const kal = await p.$$eval('.set button[aria-pressed="true"]', (x) => x.length);
    if (kal !== 5) de('kept', kal);
    await bas('#bitir');
    await hazir();
    await cek('9ozet');
    await c.close();
  }
  await b.close();
  console.log(kotu ? kotu + ' faults' : 'all ok');
})();
