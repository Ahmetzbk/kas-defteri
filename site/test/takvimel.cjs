/* The calendar changed by hand: paste a "3 on, 1 off" program, then on Bugün make a coming day Pull instead of what the
   cycle planned, make today off, put it back, and the same on a weekly program. At 360 and 390 wide: no sideways
   scroll, 44 px days.  node test/takvimel.cjs [shots dir]  (site on 127.0.0.1:8793) */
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
Gün 2 - Pull
Barfiks 4x6
Barbell row 3x10
Gün 3 - Legs
Squat 4x6
Leg curl 3x12
Gün 4 - OFF`;
const HAFTALIK = `Pazartesi - Üst
Bench press 4x8
Barbell row 3x10
Perşembe - Alt
Squat 4x6
Leg curl 3x12`;

(async () => {
  const cik = process.argv[2];
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  for (const w of [360, 390]) {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(w, 'page', e.message));
    await p.setViewport({ width: w, height: 800, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await p.goto(U, { waitUntil: 'networkidle2' });
    await p.evaluate(() => localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true })));
    const yukle = async (metin) => {
      await p.evaluate(() => (location.hash = '#yukle'));
      await p.waitForSelector('[data-yol="yapistir"]');
      await p.click('[data-yol="yapistir"]');
      await p.waitForSelector('#ty-yazi');
      await p.$eval('#ty-yazi', (y, m) => (y.value = m), metin);
      await p.click('#ty-devam');
      await bek(1200);
      await p.$eval('#ty-kaydet', (x) => x.click());
      await bek(1000);
      await p.evaluate(() => (location.hash = '#bugun'));
      await bek(900);
    };
    await p.reload({ waitUntil: 'networkidle2' });
    await yukle(METIN);
    const gunler = () => p.$$eval('.takvim2 li', (l) => l.map((x) => (x.querySelector('em')?.textContent || '') + (x.classList.contains('el') ? '*' : '')));
    const bugunIdx = await p.$$eval('.takvim2 li', (l) => l.findIndex((x) => x.classList.contains('bg')));
    const once = await gunler();
    const ileri = once.slice(bugunIdx, bugunIdx + 6);
    if (ileri.join() !== 'Push,Pull,Legs,off,Push,Pull') de(w, 'plan before', ileri.join());
    /* the days are buttons of 44 px */
    const kck = await p.$$eval('.takvim2 .tk-g', (l) => l.filter((x) => x.getBoundingClientRect().height < 43.5).length);
    if (kck) de(w, kck, 'calendar buttons under 44 px');
    /* the day after tomorrow (Legs) made Pull: it goes on from Pull */
    const dugme = async (k) => p.$$eval('.takvim2 li', (l, k) => l[k].querySelector('.tk-g').click(), k);
    await dugme(bugunIdx + 2);
    await bek(400);
    const baslik = await p.$eval('dialog[open] h2, dialog[open] .tabaka-bas h2, dialog[open] header', (x) => x.textContent.trim()).catch(() => '');
    if (!baslik) de(w, 'no sheet title');
    const secili = await p.$$eval('dialog[open] [data-sec][aria-pressed="true"]', (l) => l.map((x) => x.dataset.sec));
    if (secili.join() !== '2') de(w, 'the sheet should show Legs chosen', secili);
    if (cik) await p.screenshot({ path: path.join(cik, `takvimel-sayfa-${w}.png`) });
    await p.$eval('dialog[open] [data-sec="1"]', (x) => x.click());
    await bek(500);
    let l = (await gunler()).slice(bugunIdx, bugunIdx + 6);
    if (l.join() !== 'Push,Pull,Pull*,Legs,off,Push') de(w, 'after pull', l.join());
    /* today off: the cycle waits, so Push moves to tomorrow */
    await dugme(bugunIdx);
    await bek(400);
    await p.$eval('dialog[open] [data-sec="off"]', (x) => x.click());
    await bek(600);
    l = (await gunler()).slice(bugunIdx, bugunIdx + 4);
    if (l.join() !== 'off*,Push,Pull*,Legs') de(w, 'today off', l.join());
    const afis = await p.$eval('#sahne .afis small', (x) => x.textContent);
    if (afis !== 'Bugün off') de(w, 'the banner', afis);
    const yazi = await p.$eval('.siradaki', (x) => x.textContent);
    if (!/takvimden off yaptın/.test(yazi) || !/Sıradaki: Push, yarın/.test(yazi)) de(w, 'off card', yazi.replace(/\s+/g, ' '));
    if (cik) await p.screenshot({ path: path.join(cik, `takvimel-off-${w}.png`), fullPage: true });
    /* back to the program */
    await dugme(bugunIdx);
    await bek(400);
    await p.$eval('dialog[open] [data-geri-al]', (x) => x.click());
    await bek(600);
    l = (await gunler()).slice(bugunIdx, bugunIdx + 4);
    if (l.join() !== 'Push,Pull,Pull*,Legs') de(w, 'today back', l.join());
    const D = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
    if (Object.keys(D.takvimEl || {}).length !== 1) de(w, 'saved choices', JSON.stringify(D.takvimEl));
    /* stays after a reload */
    await p.reload({ waitUntil: 'networkidle2' });
    await bek(800);
    l = (await gunler()).slice(bugunIdx, bugunIdx + 4);
    if (l.join() !== 'Push,Pull,Pull*,Legs') de(w, 'after reload', l.join());
    const yan = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (yan > 0) de(w, 'sideways', yan);
    if (cik) await p.screenshot({ path: path.join(cik, `takvimel-${w}.png`), fullPage: true });
    /* a weekly program: today made off by hand */
    await yukle(HAFTALIK);
    const hb = await p.$$eval('.hafta li', (l) => l.findIndex((x) => x.classList.contains('bg')));
    const hbtn = await p.$$eval('.hafta li', (l, k) => !!l[k].querySelector('.tk-g'), hb);
    if (!hbtn) de(w, 'weekly: today not a button');
    else {
      await p.$$eval('.hafta li', (l, k) => l[k].querySelector('.tk-g').click(), hb);
      await bek(400);
      await p.$eval('dialog[open] [data-sec="off"]', (x) => x.click());
      await bek(600);
      const a2 = await p.$eval('#sahne .afis small', (x) => x.textContent);
      if (a2 !== 'Bugün off') de(w, 'weekly off banner', a2);
      const el = await p.$$eval('.hafta li', (l, k) => l[k].classList.contains('el'), hb);
      if (!el) de(w, 'weekly: no mark on the day');
    }
    await c.close();
  }
  await b.close();
  console.log(hata ? `${hata} failed` : 'takvimel: all ok');
  process.exit(hata ? 1 : 0);
})();
