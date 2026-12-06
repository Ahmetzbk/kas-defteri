/* Less than half a portion: a product from a barcode (an own food of 100 g a portion), its amount lowered by quarters in
   the preview, then the entry opened and the kcal eaten typed (the amount follows), or the grams typed.
   node test/miktar.cjs [shots dir]   (node tools/sun.js 8793 index must run) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const path = require('path');
const U = 'http://127.0.0.1:8793/';
const cik = process.argv[2];
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
const URUN = { id: 'off-8690000000001', ad: 'Fındıklı gofret (Deneme)', es: [], kat: 'ozel', k: 540, p: 6, c: 58, y: 31, lif: 0, ol: [['porsiyon', 100], ['paket', 300]], kay: 'off', kod: '8690000000001', kendi: 1 };

(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  for (const w of [360, 390]) {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(w, 'page', e.message));
    await p.setViewport({ width: w, height: 800, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await p.evaluateOnNewDocument((u) => {
      if (sessionStorage.tohum) return;
      sessionStorage.tohum = 1;
      localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, gecmis: [], kilo: [], hnot: {}, kendiBesin: { [u.id]: u } }));
    }, URUN);
    await p.goto(U + '#beslenme', { waitUntil: 'networkidle2' });
    await bek(500);
    const D = () => p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
    /* the preview: one portion, then a quarter less each press, down to a quarter */
    await p.$eval('main .bsl-satir input', (x) => ((x.value = '1 fındıklı gofret'), x.dispatchEvent(new Event('input'))));
    await bek(400);
    const miktarYazi = () => p.$eval('main .bsl-o .bsl-o2 .say', (x) => x.textContent.replace(/\s+/g, ' ').trim());
    if (!/^1 porsiyon/.test(await miktarYazi())) de(w, 'preview start', await miktarYazi());
    for (let i = 0; i < 4; i++) await p.$eval('main [data-az="0"]', (x) => x.click());
    await bek(100);
    if (!/^çeyrek porsiyon/.test(await miktarYazi())) de(w, 'preview after four presses', await miktarYazi());
    await p.$eval('main .bsl-gir', (f) => f.requestSubmit());
    await bek(400);
    let e = Object.values((await D()).yemek || {})[0]?.[0];
    if (!e || e.k !== 135) de(w, 'added a quarter', e && e.k);
    /* the entry: the kcal eaten typed, the amount follows */
    await p.$eval('main [data-duz]', (x) => x.click());
    await bek(400);
    await p.$eval('#kd-k', (x) => ((x.value = '81'), x.dispatchEvent(new Event('input'))));
    const m = await p.$eval('#kd-m', (x) => x.value);
    if (m !== '0,15') de(w, 'amount from kcal', m);
    if (!/81 kcal/.test(await p.$eval('#kd-d', (x) => x.textContent))) de(w, 'the line under it', await p.$eval('#kd-d', (x) => x.textContent));
    if (cik) await p.screenshot({ path: path.join(cik, `miktar-kcal-${w}.png`) });
    await p.$eval('dialog[open] [data-kaydet]', (x) => x.click());
    await bek(400);
    e = Object.values((await D()).yemek)[0][0];
    if (e.k !== 81 || e.miktar !== 0.15 || e.g !== 15) de(w, 'saved from kcal', JSON.stringify(e));
    /* grams typed */
    await p.$eval('main [data-duz]', (x) => x.click());
    await bek(400);
    await p.$eval('dialog[open] [data-birim="g"]', (x) => x.click());
    await p.$eval('#kd-m', (x) => ((x.value = '22'), x.dispatchEvent(new Event('input'))));
    if ((await p.$eval('#kd-k', (x) => x.value)) !== '119') de(w, 'kcal from grams', await p.$eval('#kd-k', (x) => x.value));
    await p.$eval('dialog[open] [data-kaydet]', (x) => x.click());
    await bek(400);
    e = Object.values((await D()).yemek)[0][0];
    if (e.k !== 119 || e.birim !== 'g' || e.miktar !== 22) de(w, 'saved from grams', JSON.stringify(e));
    /* the sheet's rules: 44 px, no sideways scroll */
    await p.$eval('main [data-duz]', (x) => x.click());
    await bek(400);
    const r = await p.evaluate(() => {
      const d = document.querySelector('dialog[open]');
      const kck = [...d.querySelectorAll('button, input')].filter((x) => x.offsetParent && x.getBoundingClientRect().height < 43.5).map((x) => x.outerHTML.slice(0, 60));
      return { kck, yan: d.scrollWidth - d.clientWidth };
    });
    if (r.kck.length) de(w, 'small targets', r.kck);
    if (r.yan > 0) de(w, 'sheet scrolls sideways', r.yan);
    if (cik) await p.screenshot({ path: path.join(cik, `miktar-g-${w}.png`) });
    await c.close();
  }
  await b.close();
  console.log(hata ? `${hata} failed` : 'miktar: all ok');
  process.exit(hata ? 1 : 0);
})();
