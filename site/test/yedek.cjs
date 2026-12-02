/* The backup end to end: the home's nudge, save from the profile, clear the browser, load the file back.
   node test/yedek.cjs [shots dir]  (needs the site on 127.0.0.1:8793) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const fs = require('fs');
const path = require('path');
const os = require('os');
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
const URL0 = 'http://127.0.0.1:8793/';
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
(async () => {
  const cik = process.argv[2];
  const ind = fs.mkdtempSync(path.join(os.tmpdir(), 'kd-yedek-'));
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  const cdp = await p.createCDPSession();
  await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: ind });
  await p.goto(URL0, { waitUntil: 'networkidle2' });
  await p.evaluate(async () => {
    const { programKur } = await import('/src/program.js');
    const s = (n, kg) => Array.from({ length: n }, () => ({ kg, t: 8 }));
    const now = Date.now();
    const d = { kim: 'kiz', tanis: true, prog: programKur({ seviye: 1, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] }), sira: 0, kilo: [{ t: now, kg: 70 }] };
    d.gecmis = Array.from({ length: 5 }, (_, i) => ({ t: now - (i + 1) * 2 * 86400000, ad: 'Gün', har: [{ h: 'squat', set: s(3, 50 + i) }] }));
    localStorage.setItem('kd-site', JSON.stringify(d));
  });
  await p.goto(URL0 + '#bugun', { waitUntil: 'networkidle2' });
  await p.reload({ waitUntil: 'networkidle2' });
  await bek(800);
  const h = await p.$('#yedek-hatir');
  if (!h) de('no nudge on the home');
  else if (cik) {
    await h.scrollIntoView();
    await h.screenshot({ path: path.join(cik, 'yedek-hatir.png') });
  }
  /* save from the profile */
  await p.click('.yuzum, [data-ben], #ben');
  await p.waitForSelector('dialog [data-yedek-al]');
  if (cik) await p.screenshot({ path: path.join(cik, 'yedek-ben.png') });
  await p.click('dialog [data-yedek-al]');
  let f = null;
  for (let i = 0; i < 40 && !f; i++) {
    await bek(150);
    f = fs.readdirSync(ind).find((x) => /^kas-defteri-yedek-\d{4}-\d\d-\d\d\.json$/.test(x));
  }
  if (!f) de('no file saved');
  const t = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).yedekT);
  if (!t) de('the save time was not kept');
  /* the nudge goes once saved */
  await p.keyboard.press('Escape');
  await p.goto(URL0 + '#bugun', { waitUntil: 'networkidle2' });
  await p.reload({ waitUntil: 'networkidle2' });
  await bek(500);
  if (await p.$('#yedek-hatir')) de('the nudge stayed after a save');
  /* a cleared browser, then the file back */
  await p.evaluate(() => localStorage.setItem('kd-site', JSON.stringify({ tanis: true })));
  await p.goto(URL0 + '#gizlilik', { waitUntil: 'networkidle2' });
  await p.reload({ waitUntil: 'networkidle2' });
  await p.waitForSelector('[data-yedek-yukle]');
  if (f) {
    const [sec] = await Promise.all([p.waitForFileChooser(), p.click('[data-yedek-yukle]')]);
    await sec.accept([path.join(ind, f)]);
    await p.waitForSelector('dialog [data-e]');
    const metin = await p.$eval('dialog', (d) => d.textContent);
    if (!/5 antrenman/.test(metin)) de('the question does not say what is in the file:', metin.slice(0, 120));
    if (cik) await p.screenshot({ path: path.join(cik, 'yedek-soru.png') });
    await Promise.all([p.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), p.click('dialog [data-e]')]);
    await bek(800);
    const v = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
    if (v.gecmis?.length !== 5 || !v.prog || v.kim !== 'kiz' || v.kilo?.[0]?.kg !== 70) de('the log did not come back', JSON.stringify(v).slice(0, 160));
    if (!(await p.evaluate(() => location.hash)).includes('bugun')) de('not on the home after loading');
  }
  /* a wrong file is refused */
  const yanlis = path.join(ind, 'yanlis.json');
  fs.writeFileSync(yanlis, '{"merhaba": 1}');
  await p.goto(URL0 + '#gizlilik', { waitUntil: 'networkidle2' });
  await p.waitForSelector('[data-yedek-yukle]');
  const [sec2] = await Promise.all([p.waitForFileChooser(), p.click('[data-yedek-yukle]')]);
  await sec2.accept([yanlis]);
  await bek(400);
  if (!/açılamadı/.test(await p.$eval('dialog', (d) => d.textContent).catch(() => ''))) de('a wrong file was not refused');
  await b.close();
  console.log(hata ? `${hata} FAIL` : 'all ok');
  process.exit(hata ? 1 : 0);
})();
