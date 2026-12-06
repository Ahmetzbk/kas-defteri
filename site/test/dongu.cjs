/* A "3 days on, 1 off" program end to end: paste it, check the draft, save it, then the home's calendar,
   a workout and the off day after the third. node test/dongu.cjs [shots dir]  (site on 127.0.0.1:8793) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const path = require('path');
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
const U = 'http://127.0.0.1:8793/';
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
const METIN = `PPL programım
Gün 1 - Push
Bench press 4x8
Omuz press 3x10
Triceps pushdown 3x12
Gün 2 - Pull
Barfiks 4x6
Barbell row 3x10
Biceps curl 3x12
Gün 3 - Legs
Squat 4x6
Leg curl 3x12
Gün 4 - OFF (30 dk yürüyüş)`;
(async () => {
  const cik = process.argv[2];
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(U, { waitUntil: 'networkidle2' });
  await p.evaluate(() => localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true })));
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#yukle'));
  await p.waitForSelector('[data-yol="yapistir"]');
  await p.click('[data-yol="yapistir"]');
  await p.waitForSelector('#ty-yazi');
  await p.$eval('#ty-yazi', (y, m) => (y.value = m), METIN);
  await p.click('#ty-devam');
  await bek(1200);
  const t = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).taslak);
  if (!t) de('no draft');
  else {
    if (t.takvim !== 'dongu') de('the draft is not a cycle', t.takvim);
    if (JSON.stringify(t.gunler.map((g) => g.off || 0)) !== '[0,0,1]') de('off days', JSON.stringify(t.gunler.map((g) => g.off)));
    const yok = t.gunler.flatMap((g) => g.har).filter((h) => !h.id).map((h) => h.ad);
    if (yok.length) de('moves not recognised:', yok.join(', '));
  }
  if (cik) await p.screenshot({ path: path.join(cik, 'dongu-taslak.png') });
  await p.click('#ty-kaydet');
  await bek(1200);
  const pr = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).prog);
  if (!pr?.dongu) de('the program has no cycle');
  else if (JSON.stringify(pr.dongu.off) !== '[0,0,1]' || pr.gunler.map((g) => g.ad).join() !== 'Push,Pull,Legs') de('cycle saved wrong', JSON.stringify(pr.dongu), pr.gunler.map((g) => g.ad).join());
  /* home: day 1 next, the calendar shows the off day as the 4th */
  await p.evaluate(() => (location.hash = '#bugun'));
  await bek(1500);
  const et = await p.$$eval('.takvim2 li', (l) => l.map((x) => (x.className.includes('bg') ? '*' : '') + x.querySelector('em').textContent));
  const bi = et.findIndex((x) => x.startsWith('*'));
  const ileri = et.slice(bi, bi + 5).map((x) => x.replace('*', '')).join(',');
  if (ileri !== 'Push,Pull,Legs,off,Push') de('calendar from today', ileri);
  if (cik) await p.screenshot({ path: path.join(cik, 'dongu-bugun.png') });
  /* three workouts on three days, written as the session's finish would (via the page's own modules) */
  await p.evaluate(async () => {
    const T = await import('/src/takvim.js');
    const d = JSON.parse(localStorage.getItem('kd-site'));
    const G = 86400000;
    const now = Date.now();
    d.gecmis = [];
    [0, 1, 2].forEach((g, k) => {
      const t = now - (3 - k) * G;
      d.gecmis.push({ t, ad: d.prog.gunler[g].ad, gun: g, har: [{ h: d.prog.gunler[g].har[0].h, set: [{ kg: '40', t: '8' }] }] });
      T.bitti(d.prog, d, g, t);
    });
    localStorage.setItem('kd-site', JSON.stringify(d));
  });
  /* three days ago push, then pull, then legs yesterday: today is off */
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#bugun'));
  await bek(1500);
  const af = await p.$eval('.afis h1', (x) => x.textContent).catch(() => '');
  if (af !== 'Dinlen') de('today should be off', af);
  if (!/Push/.test(await p.$eval('.ustune', (x) => x.textContent))) de('the next day is not named');
  if (cik) await p.screenshot({ path: path.join(cik, 'dongu-off.png') });
  /* training anyway: push */
  await p.click('main a[href="#antrenman"]');
  await bek(1500);
  const h1 = await p.$eval('#govde h1', (x) => x.textContent).catch(() => '');
  const ilk = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).oturum?.ad);
  if (ilk !== 'Push') de('training on the off day should be push', ilk, h1);
  await b.close();
  console.log(hata ? `${hata} FAIL` : 'all ok');
  process.exit(hata ? 1 : 0);
})();
