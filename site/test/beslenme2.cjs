/* Beslenme, fewer taps: yesterday's meal again (and undo), another day's meal into today, water (+1 glass, the last one
   less, not listed among the meals), saved meals (save, add with one tap, rename, delete and undo), and the barcode by
   typed code with Open Food Facts answered here (found, found again offline, not found, no kcal, busy, no connection).
   Then the screens at 360 and 390 wide, dark and light: no sideways scroll, 44 px targets, no text under 12 px.
   node test/beslenme2.cjs [shots dir]   (node tools/sun.js 8793 index must run) */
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
const tr = (n) => Math.round(n).toLocaleString('tr');
const anahtar = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const BUGUN = anahtar(Date.now());
const DUN = anahtar(new Date().setDate(new Date().getDate() - 1));
const saatOgun = (h) => (h >= 4 && h < 11 ? 'kahvalti' : h >= 11 && h < 16 ? 'ogle' : h >= 17 && h < 22 ? 'aksam' : 'ara');

/* Open Food Facts, answered here */
const KOD = { var: '8690504012345', yok: '1234567890128', yok2: '1111111111116', kcal: '5000000000001', yogun: '4000000000002', ag: '3000000000003', garip: '2000000000004' };
const URUN = {
  [KOD.var]: [200, { code: KOD.var, status: 1, product: { product_name: 'Chocolate wafer', product_name_tr: 'Çikolatalı gofret', brands: 'Ülker', serving_size: '36 g', serving_quantity: 36, nutriments: { 'energy-kcal_100g': 521, proteins_100g: 6.3, carbohydrates_100g: 60.2, fat_100g: 28 } } }],
  [KOD.yok]: [404, { code: KOD.yok, status: 0, status_verbose: 'product not found' }],
  [KOD.yok2]: [404, { code: KOD.yok2, status: 0, status_verbose: 'product not found' }],
  [KOD.kcal]: [200, { code: KOD.kcal, status: 1, product: { product_name: 'Bir şey', nutriments: {} } }],
  [KOD.yogun]: [429, null],
  [KOD.garip]: [200, { code: KOD.garip, status: 1, product: { product_name: 'Tom & Jerry\'s "Bar" <img src=x onerror=alert(1)>', nutriments: { 'energy-kcal_100g': 400 } } }],
};

(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const istek = {}; // code → how many times asked
  const sayfa = async (w, h, tema) => {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(w, 'page', e.message));
    p.on('dialog', (d) => (de(w, 'a dialog opened', d.message()), d.dismiss()));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    if (tema === 'light') await p.evaluateOnNewDocument(() => document.addEventListener('DOMContentLoaded', () => (document.documentElement.dataset.theme = 'light')));
    /* the typed path: this Chrome has no barcode reader, and no camera here */
    await p.evaluateOnNewDocument(() => delete window.BarcodeDetector);
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 800, hasTouch: w < 800 });
    await p.setRequestInterception(true);
    p.on('request', (q) => {
      const m = /^https:\/\/world\.openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json\?fields=/.exec(q.url());
      if (!m) return q.continue();
      istek[m[1]] = (istek[m[1]] || 0) + 1;
      if (m[1] === KOD.ag || !URUN[m[1]]) return q.abort('internetdisconnected');
      const [st, j] = URUN[m[1]];
      q.respond({ status: st, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: j ? JSON.stringify(j) : '' });
    });
    return p;
  };
  const D = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
  const git = async (p, x) => {
    await p.evaluate((y) => (location.hash = y), x);
    await bek(350);
  };
  const bas = (p, s) => p.$eval(s, (x) => x.click());
  const yazi = (p, s) => p.$eval(s, (x) => x.textContent.replace(/\s+/g, ' ').trim());
  const kontrol = async (p, ad) => {
    const r = await p.evaluate(() => {
      const gor = (x) => x.offsetParent && x.getBoundingClientRect().width > 0;
      const kok = document.querySelector('dialog[open]') || document.querySelector('main');
      const kck = [...kok.querySelectorAll('button, a.dug, .cip, input, select, summary')].filter((x) => gor(x) && x.getBoundingClientRect().height < 43.5).map((x) => x.outerHTML.slice(0, 70));
      const yazi = [...kok.querySelectorAll('*')].filter((x) => gor(x) && [...x.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).map((x) => x.outerHTML.slice(0, 70));
      const tasan = [...kok.querySelectorAll('.ikili button, .cip, .dug, .bsl-su-y, .bsl-mak b')].filter((x) => gor(x) && x.scrollWidth > x.clientWidth + 1).map((x) => x.className + ':' + x.textContent.trim().slice(0, 24));
      return { yan: document.documentElement.scrollWidth - innerWidth, kck, yazi, tasan };
    });
    if (r.yan > 0) de(ad, 'scrolls sideways by', r.yan);
    if (r.kck.length) de(ad, 'small targets', r.kck);
    if (r.yazi.length) de(ad, 'small text', r.yazi);
    if (r.tasan.length) de(ad, 'cut', r.tasan);
  };
  const resim = async (p, ad, tam = true) => cik && p.screenshot({ path: path.join(cik, ad + '.png'), fullPage: tam });
  const tohum = async (p) => {
    await p.goto(U, { waitUntil: 'networkidle2' });
    await p.evaluate((dun) => {
      const t = new Date().setHours(0, 0, 0, 0) - 86400000;
      const e = (dt, ogun, ad, besin, miktar, birim, g, k, pr) => ({ t: t + dt, ogun, ad, besin, miktar, birim, g, k, p: pr, c: 10, y: 3 });
      const yemek = {
        [dun]: [
          e(8 * 3600000, 'kahvalti', 'Muz', 'muz', 1, 'adet', 118, 105, 1.3),
          e(8 * 3600000 + 1, 'kahvalti', 'Yumurta', 'yumurta', 2, 'adet', 100, 155, 12.6),
          e(8 * 3600000 + 2, 'kahvalti', 'Su', 'su', 1, 'bardak', 200, 0, 0),
          e(19 * 3600000, 'aksam', 'Pirinç pilavı', 'pilav', 1, 'porsiyon', 150, 240, 4.2),
        ],
      };
      localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, gecmis: [], kilo: [{ t: t - 86400000, kg: 80 }], hnot: {}, yemek, beden: { boy: 180, yas: 30, cins: 'e', aktivite: 1.55, hedef: 'koru', t: 1 } }));
    }, DUN);
    await p.reload({ waitUntil: 'networkidle2' });
    await git(p, 'beslenme');
    await p.waitForSelector('#bsl-g-i');
  };

  // ---------------------------------------------------------------- a phone, dark
  const p = await sayfa(390, 844, 'dark');
  await tohum(p);

  // yesterday's meal again: only the meals yesterday had, water left out
  if (!(await p.$('[data-dunku="kahvalti"]')) || !(await p.$('[data-dunku="aksam"]'))) de('no copy of yesterday');
  if (await p.$('[data-dunku="ogle"]')) de('a copy of a meal yesterday did not have');
  let t = await p.$eval('[data-dunku="kahvalti"]', (x) => x.closest('.bsl-dunku').textContent.replace(/\s+/g, ' '));
  if (!t.includes('Dünkü kahvaltıyı ekle') || !t.includes('dün 260 kcal')) de('copy text', t);
  if (!(await yazi(p, '[data-dunku="aksam"]')).includes('Dünkü akşam yemeğini ekle')) de('copy text aksam');
  await kontrol(p, 'copy 390');
  await bas(p, '[data-dunku="kahvalti"]');
  await bek(300);
  let d = await D(p);
  let l = d.yemek[BUGUN] || [];
  if (l.length !== 2 || l.some((x) => x.ogun !== 'kahvalti' || x.besin === 'su')) de('copied', JSON.stringify(l));
  const dunT = d.yemek[DUN].map((x) => x.t);
  if (l.some((x) => dunT.includes(x.t)) || new Set(l.map((x) => x.t)).size !== 2) de('new keys for the copies');
  if (!(await yazi(p, '#bsl-g-d')).includes('Dünkü kahvaltı eklendi, 260 kcal')) de('copy message', await yazi(p, '#bsl-g-d'));
  if (await p.$('[data-dunku="kahvalti"]')) de('the copy offered again after copying');
  if ((await yazi(p, '.bsl-halka-y b')) !== '260') de('ring after the copy', await yazi(p, '.bsl-halka-y b'));
  await bas(p, '.bsl-geri-al');
  await bek(300);
  if ((await D(p)).yemek[BUGUN]?.length) de('copy undone');
  if (!(await p.$('[data-dunku="kahvalti"]'))) de('copy offered after the undo');
  await bas(p, '[data-dunku="kahvalti"]');
  await bek(300);

  // water: +1 glass twice, one less; not listed, no kcal
  t = await yazi(p, '.bsl-su-y b');
  if (t !== '0 L') de('water at first', t);
  if (!(await p.$eval('[data-su="-1"]', (x) => x.disabled))) de('minus with no water');
  await bas(p, '[data-su="1"]');
  await bek(250);
  await bas(p, '[data-su="1"]');
  await bek(250);
  t = await yazi(p, '.bsl-su-y b');
  if (t !== '0,4 L') de('water after two glasses', t);
  d = await D(p);
  const su = d.yemek[BUGUN].filter((x) => x.besin === 'su');
  if (su.length !== 2 || su.some((x) => x.g !== 200 || x.k !== 0 || x.ogun !== saatOgun(new Date(x.t).getHours()))) de('water entries', JSON.stringify(su));
  if (await p.$$eval('.bsl-l li b', (x) => x.some((y) => y.textContent === 'Su'))) de('water listed among the meals');
  if ((await yazi(p, '.bsl-halka-y b')) !== '260') de('water counted as kcal');
  if (!(await yazi(p, '#bsl-g-d')).includes('Bir bardak su eklendi')) de('water message');
  if ((await p.evaluate(() => document.activeElement?.dataset.su)) !== '1') de('focus stays on the glass button');
  await bas(p, '[data-su="-1"]');
  await bek(250);
  if ((await yazi(p, '.bsl-su-y b')) !== '0,2 L') de('water after one less', await yazi(p, '.bsl-su-y b'));
  d = await D(p);
  const silinen = su.sort((x, y) => y.t - x.t)[0].t;
  if (d.yemek[BUGUN].some((x) => x.t === silinen) || !d.yemekSil?.includes(silinen)) de('the last water removed and remembered');
  if (await p.$$eval('[data-hizli]', (x) => x.some((y) => /^\+ Su\b/.test(y.textContent.trim())))) de('water among the quick chips');

  // saved meals: save today's breakfast under a name
  await bas(p, '[data-ogun-kaydet="kahvalti"]');
  await p.waitForSelector('dialog[open] #ok-ad');
  const ad0 = await p.$eval('#ok-ad', (x) => x.value);
  if (!/^Kahvaltı \d{1,2} \S+$/.test(ad0)) de('default name', ad0);
  if (!(await yazi(p, 'dialog[open]')).includes('260 kcal')) de('save sheet total');
  await kontrol(p, 'save sheet 390');
  if (cik) await resim(p, 'ogun-kaydet-390', false);
  await p.$eval('#ok-ad', (x) => (x.value = ''));
  await p.type('#ok-ad', 'Sabah klasiği');
  await bas(p, 'dialog[open] button[type="submit"]');
  await bek(350);
  d = await D(p);
  let og = Object.values(d.ogunlerim || {});
  if (og.length !== 1 || og[0].ad !== 'Sabah klasiği' || og[0].l.length !== 2 || !og[0].t || og[0].l.some((x) => 't' in x || 'ogun' in x)) de('saved meal', JSON.stringify(d.ogunlerim));
  const oid = Object.keys(d.ogunlerim)[0];
  if (!(await p.$(`[data-ogl="${oid}"]`))) de('no chip for the saved meal');
  if (!(await yazi(p, `[data-ogl="${oid}"]`)).includes('Sabah klasiği')) de('chip text');
  // one tap: both foods, into the meal of the hour
  const n0 = d.yemek[BUGUN].length;
  await bas(p, `[data-ogl="${oid}"]`);
  await bek(300);
  l = (await D(p)).yemek[BUGUN];
  const ekli = l.slice(-2);
  if (l.length !== n0 + 2 || ekli.some((x) => x.ogun !== saatOgun(new Date().getHours()))) de('saved meal added', l.length, JSON.stringify(ekli));
  if (!(await yazi(p, '#bsl-g-d')).includes('Sabah klasiği eklendi, 260 kcal')) de('saved meal message', await yazi(p, '#bsl-g-d'));
  await bas(p, '.bsl-geri-al');
  await bek(300);
  if ((await D(p)).yemek[BUGUN].length !== n0) de('saved meal undone');

  // another day's meal into today
  await bas(p, '#bsl-geri');
  await bek(300);
  if (!(await p.$('[data-bugune="aksam"]')) || !(await p.$('[data-bugune="kahvalti"]'))) de('no "Bugüne ekle" on yesterday');
  if (await p.$('[data-dunku]')) de('copy of yesterday offered on yesterday');
  await bas(p, '[data-bugune="aksam"]');
  await bek(300);
  l = (await D(p)).yemek[BUGUN];
  if (!l.some((x) => x.besin === 'pilav' && x.ogun === 'aksam')) de('aksam into today');
  if ((await yazi(p, '#bsl-gun-ad')) !== 'Dün') de('stays on yesterday');
  if (!(await yazi(p, '#bsl-g-d')).includes('Akşam bugüne eklendi')) de('to today message', await yazi(p, '#bsl-g-d'));
  await bas(p, '#bsl-ileri');
  await bek(300);
  if (await p.$('[data-dunku="aksam"]')) de('copy of yesterday still offered for a meal that has entries');
  await resim(p, 'beslenme-adim3-390-dark');
  await kontrol(p, 'beslenme 390');

  // Öğünlerim: rename on closing, delete and undo
  await bas(p, '[data-ogl-duz]');
  await p.waitForSelector('dialog[open] [data-ad]');
  await kontrol(p, 'saved meals sheet 390');
  await p.$eval('dialog[open] [data-ad]', (x) => (x.value = ''));
  await p.type('dialog[open] [data-ad]', 'Sabah');
  await bas(p, 'dialog[open] [data-ogl-sil]');
  await bek(200);
  d = await D(p);
  if (!d.ogunlerim[oid]?.sil) de('deleted', JSON.stringify(d.ogunlerim[oid]));
  if (!(await yazi(p, 'dialog[open] .bsl-durum')).includes('silindi')) de('delete message in the sheet');
  await bas(p, 'dialog[open] .bsl-geri-al');
  await bek(200);
  d = await D(p);
  if (d.ogunlerim[oid]?.ad !== 'Sabah') de('undo of delete (the new name kept)', JSON.stringify(d.ogunlerim[oid]));
  if (cik) await resim(p, 'ogunlerim-390', false);
  await bas(p, 'dialog[open] [data-tamam]');
  await bek(350);
  if (!(await yazi(p, `[data-ogl="${oid}"]`)).includes('Sabah')) de('chip renamed');

  // barcode by typed code: found
  await bas(p, '.bsl-bk-ac');
  await p.waitForSelector('dialog[open] #bk-kod');
  if (await p.$('dialog[open] video')) de('a camera without a barcode reader');
  if (!(await yazi(p, 'dialog[open]')).includes('Open Food Facts (ODbL)')) de('the credit line');
  await p.type('#bk-kod', '123');
  await bas(p, 'dialog[open] #bk-f button[type="submit"]');
  await bek(200);
  if (!(await yazi(p, '#bk-d')).includes('8 ile 14')) de('a short code', await yazi(p, '#bk-d'));
  await p.$eval('#bk-kod', (x) => (x.value = ''));
  await p.type('#bk-kod', KOD.var);
  await bas(p, 'dialog[open] #bk-f button[type="submit"]');
  await bek(600);
  if (await p.$('dialog[open]')) de('the sheet stays open after finding');
  if ((await p.$eval('#bsl-g-i', (x) => x.value)) !== '1 Çikolatalı gofret (Ülker)') de('the input', await p.$eval('#bsl-g-i', (x) => x.value));
  let on = await p.$$eval('.bsl-o', (x) => x.map((y) => [y.classList.contains('yok'), y.querySelector('b').textContent, y.querySelector('.bsl-o1 .say')?.textContent]));
  if (on.length !== 1 || on[0][0] || on[0][1] !== 'Çikolatalı gofret (Ülker)' || on[0][2] !== '188 kcal') de('preview of the product', JSON.stringify(on));
  d = await D(p);
  const ob = d.kendiBesin?.['off-' + KOD.var];
  if (!ob || ob.k !== 521 || ob.kay !== 'off' || ob.ol[0][1] !== 36) de('the product kept', JSON.stringify(ob));
  if (!(await yazi(p, '#bsl-g-d')).includes('bulundu')) de('found message');
  await bas(p, '#bsl-g button[type="submit"]');
  await bek(350);
  if (!(await D(p)).yemek[BUGUN].some((x) => x.besin === 'off-' + KOD.var && x.k === 188)) de('the product added');
  // the same code again: from the kept copy, no request
  await bas(p, '.bsl-bk-ac');
  await p.waitForSelector('dialog[open] #bk-kod');
  await p.type('#bk-kod', KOD.var);
  await bas(p, 'dialog[open] #bk-f button[type="submit"]');
  await bek(400);
  if (istek[KOD.var] !== 1) de('asked again for a kept product', istek[KOD.var]);
  if ((await p.$eval('#bsl-g-i', (x) => x.value)) !== '1 Çikolatalı gofret (Ülker)') de('kept product into the input');
  await p.$eval('#bsl-g-i', (x) => (x.value = ''));
  await p.type('#bsl-g-i', ' ');
  await bek(300);

  // not found, no kcal, busy, no connection: a message and the own food offered
  const dene = async (kod, parca, ad) => {
    if (!(await p.$('dialog[open] #bk-kod'))) {
      await bas(p, '.bsl-bk-ac');
      await p.waitForSelector('dialog[open] #bk-kod');
    }
    await p.$eval('#bk-kod', (x) => (x.value = ''));
    await p.type('#bk-kod', kod);
    await bas(p, 'dialog[open] #bk-f button[type="submit"]');
    await bek(500);
    const m = await yazi(p, '#bk-d');
    if (!m.includes(parca)) de(ad, m);
    if (await p.$eval('#bk-yok', (x) => x.hidden)) de(ad, 'no own food offered');
  };
  await dene(KOD.kcal, 'kalori bilgisi yok', 'no kcal');
  await dene(KOD.yogun, 'yoğun', 'busy');
  await dene(KOD.ag, 'Bağlantı yok', 'no connection');
  await dene(KOD.yok, 'Open Food Facts’te yok', 'not found');
  await kontrol(p, 'barcode sheet 390');
  await resim(p, 'barkod-yok-390-dark', false);
  // by hand, with the code kept for the next scan
  await bas(p, 'dialog[open] [data-bk-kendi]');
  await p.waitForSelector('dialog[open] #kb-ad');
  await p.type('#kb-ad', 'Ev granolası');
  await p.type('#kb-k', '300');
  await p.type('#kb-p', '8');
  await bas(p, 'dialog[open] button[type="submit"]');
  await bek(400);
  if ((await p.$eval('#bsl-g-i', (x) => x.value)) !== '1 Ev granolası') de('own food into the input', await p.$eval('#bsl-g-i', (x) => x.value));
  d = await D(p);
  const el = Object.values(d.kendiBesin).find((x) => x.ad === 'Ev granolası');
  if (el?.kod !== KOD.yok) de('own food with the code', JSON.stringify(el));
  on = await p.$$eval('.bsl-o', (x) => x.map((y) => y.querySelector('.bsl-o1 .say')?.textContent));
  if (on[0] !== '300 kcal') de('own food in the preview', on);
  await p.$eval('#bsl-g-i', (x) => (x.value = ''));
  await p.type('#bsl-g-i', ' ');
  await bek(300);
  // a name with marks in it: text, not markup
  await bas(p, '.bsl-bk-ac');
  await p.waitForSelector('dialog[open] #bk-kod');
  await p.type('#bk-kod', KOD.garip);
  await bas(p, 'dialog[open] #bk-f button[type="submit"]');
  await bek(500);
  if (await p.$('#bsl-g img, .bsl-o img')) de('markup from a product name');
  t = await p.$eval('#bsl-g-i', (x) => x.value);
  if (!t.includes("Jerry's Bar") || /[<>"&]/.test(t)) de('odd name', t);
  await p.$eval('#bsl-g-i', (x) => (x.value = ''));
  await p.type('#bsl-g-i', ' ');
  await bek(300);
  const durum = await D(p);

  // ---------------------------------------------------------------- the screens at 360 and 390, dark and light
  for (const [w, h, tema] of [[360, 780, 'dark'], [390, 844, 'light'], [360, 780, 'light']]) {
    const q = await sayfa(w, h, tema);
    await q.goto(U, { waitUntil: 'networkidle2' });
    /* today without its breakfast, so yesterday's is offered beside the rest */
    await q.evaluate((v, bg) => {
      v.yemek[bg] = v.yemek[bg].filter((x) => x.ogun !== 'kahvalti');
      localStorage.setItem('kd-site', JSON.stringify(v));
    }, durum, BUGUN);
    await q.reload({ waitUntil: 'networkidle2' });
    await git(q, 'beslenme');
    await q.waitForSelector('#bsl-g-i');
    if (!(await q.$('[data-dunku="kahvalti"]'))) de(w, 'no copy of yesterday');
    if (!(await q.$('[data-ogl]'))) de(w, 'no saved meal chip');
    await kontrol(q, `beslenme ${w} ${tema}`);
    await resim(q, `beslenme-adim3-${w}-${tema}`);
    await q.$eval('#bsl-g', (x) => x.scrollIntoView({ block: 'start' }));
    await bek(150);
    await resim(q, `beslenme-girdi-${w}-${tema}`, false);
    await bas(q, '.bsl-bk-ac');
    await q.waitForSelector('dialog[open] #bk-kod');
    await q.type('#bk-kod', KOD.yok2);
    await bas(q, 'dialog[open] #bk-f button[type="submit"]');
    await bek(500);
    await kontrol(q, `barcode ${w} ${tema}`);
    await resim(q, `barkod-${w}-${tema}`, false);
    await bas(q, 'dialog[open] [data-kapat]');
    await bek(200);
    await bas(q, '[data-ogl-duz]');
    await q.waitForSelector('dialog[open] [data-ad]');
    await kontrol(q, `saved meals ${w} ${tema}`);
    await bas(q, 'dialog[open] [data-kapat]');
    await bek(200);
    await bas(q, '#bsl-geri');
    await bek(300);
    await kontrol(q, `yesterday ${w} ${tema}`);
    await resim(q, `beslenme-dun-${w}-${tema}`);
  }

  await b.close();
  console.log(hata ? `${hata} failed` : 'beslenme2: all ok');
  process.exit(hata ? 1 : 0);
})().catch((e) => {
  console.log('FAIL', e);
  process.exit(1);
});
