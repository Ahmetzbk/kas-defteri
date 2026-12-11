/* Programs over time end to end: a log from before program ids, two programs (one in use, one saved); the list on
   Program, a program's sheet with its own last sets, switching back, and the workout going on from that program's
   numbers. node test/programlar.cjs [shots dir]  (site on 127.0.0.1:8793: node tools/sun.js 8793 index) */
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
(async () => {
  const cik = process.argv[2];
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 360, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(U, { waitUntil: 'networkidle2' });
  /* Program 1 (push/pull, heavy) used until 30 days ago, Program 2 (upper/lower, light) since; nothing has an id yet */
  await p.evaluate(async () => {
    const P = await import('/src/program.js');
    const G = 86400000;
    const now = Date.now();
    const gun = (ad, l) => ({ gun: ad === 'İtiş' || ad === 'Üst' ? 0 : 3, ad, har: l.map(([h, a, z]) => ({ h, set: 3, t: [a, z], kal: 2, din: 120, sure: false })) });
    const prog = (ad, gunler) => ({ ad, gunler, not: [], hacim: P.hacim(gunler), a: { seviye: 2, hedef: 'kas', gun: gunler.length, sure: 60, oncelik: [], agri: [], dur: [] }, kendi: true });
    const p1 = prog('Program 1', [gun('İtiş', [['bench_bb', 5, 6], ['press', 6, 8]]), gun('Çekiş', [['pulldown', 6, 8], ['bb_row', 6, 8]])]);
    const p2 = prog('Program 2', [gun('Üst', [['bench_bb', 10, 12], ['pulldown', 10, 12]]), gun('Alt', [['squat', 10, 12], ['rdl', 10, 12]])]);
    const s = (kg, ...r) => r.map((t) => ({ kg: String(kg), t: String(t) }));
    const o = (gunOnce, g, ad, har) => ({ t: now - gunOnce * G, sn: 3000, ad, gun: g, not: '', har: Object.entries(har).map(([h, set]) => ({ h, set })) });
    const gecmis = [
      o(40, 0, 'İtiş', { bench_bb: s(80, 6, 6, 5), press: s(50, 8, 7, 7) }),
      o(37, 1, 'Çekiş', { pulldown: s(70, 8, 8, 7) }),
      o(33, 0, 'İtiş', { bench_bb: s(80, 6, 6, 6), press: s(50, 8, 8, 8) }),
      o(10, 0, 'Üst', { bench_bb: s(60, 12, 12, 11), pulldown: s(55, 12, 12, 12) }),
      o(3, 0, 'Üst', { bench_bb: s(62.5, 12, 11, 10), pulldown: s(57.5, 12, 12, 11) }),
    ];
    localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, prog: p2, sira: 1, eskiProg: [{ ...p1, kaydedildi: now - 30 * G }], gecmis }));
  });
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#program'));
  await p.waitForSelector('#programlar');
  await bek(600);
  const liste = await p.$$eval('#programlar [data-prg]', (l) => l.map((x) => x.textContent.replace(/\s+/g, ' ').trim()));
  if (liste.length !== 2) de('two programs in the list', liste);
  if (!/Program 2.*Şu an.*2 antrenman/.test(liste[0] || '')) de('the one in use first, with its 2 workouts', liste[0]);
  if (!/Program 1.*3 antrenman/.test(liste[1] || '')) de('the saved one with its 3 old workouts', liste[1]);
  if (cik) {
    await p.$eval('#programlar', (e) => e.scrollIntoView());
    await p.screenshot({ path: path.join(cik, 'programlar-liste.png') });
  }
  /* the saved program's sheet: its own last sets */
  await p.click('#programlar [data-prg]:nth-child(2)');
  await p.waitForSelector('dialog.tabaka .prg-son');
  const son = await p.$$eval('dialog.tabaka .prg-son li', (l) => l.map((x) => x.textContent.replace(/\s+/g, ' ').trim()));
  if (!/80 kg × 6, 6, 6/.test(son[0] || '')) de('bench in Program 1: its last 80 x 6, 6, 6', son[0]);
  if (!/50 kg × 8, 8, 8/.test(son[1] || '')) de('press in Program 1', son[1]);
  if (!/-$/.test(son[3] || '')) de('a move never done in Program 1 shows a dash', son[3]);
  if (cik) await p.screenshot({ path: path.join(cik, 'programlar-tabaka.png') });
  /* rename it, then take it up again */
  await p.click('dialog.tabaka [data-ad]');
  await p.waitForSelector('#prg-ad');
  await p.$eval('#prg-ad', (g) => (g.value = 'Güç bloğu'));
  await p.click('dialog.tabaka [data-k]');
  await bek(500);
  const ad2 = await p.$$eval('#programlar [data-prg]', (l) => l[1]?.textContent || '');
  if (!ad2.includes('Güç bloğu')) de('renamed', ad2);
  await p.click('#programlar [data-prg]:nth-child(2)');
  await p.waitForSelector('dialog.tabaka [data-gec]');
  await p.click('dialog.tabaka [data-gec]');
  await bek(800);
  const d = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
  if (d.prog.ad !== 'Güç bloğu') de('switched', d.prog.ad);
  if (d.eskiProg.length !== 1 || d.eskiProg[0].ad !== 'Program 2' || d.eskiProg[0].yer?.sira !== 1) de('Program 2 saved with its place', JSON.stringify(d.eskiProg.map((x) => [x.ad, x.yer])));
  const etiket = d.gecmis.map((o) => (o.p === d.prog.id ? 1 : o.p === d.eskiProg[0].id ? 2 : 0)).join('');
  if (etiket !== '11122') de('old workouts tagged to their programs', etiket);
  const h1 = await p.$eval('h1', (x) => x.textContent);
  if (!h1.includes('Güç bloğu')) de('the program page shows it', h1);
  /* the workout: bench goes on from Program 1's 80 x 6, not from Program 2's 62.5 x 12 */
  await p.evaluate(() => (location.hash = '#antrenman'));
  await p.waitForSelector('.otr-set');
  await bek(800);
  const gecen = await p.$$eval('.otr-set .ost', (l) => l.map((x) => x.children[1].textContent.trim()));
  if (gecen[0] !== '80 × 6') de('"Geçen" from Program 1', gecen);
  const onr = await p.$eval('#govde .onr', (x) => x.textContent);
  if (!onr.startsWith('82,5')) de('the next weight from Program 1', onr);
  const not = await p.$eval('#govde', (x) => x.textContent);
  if (!not.includes('bu programdaki son antrenmanın')) de('the note that "Geçen" is this program\'s');
  if (cik) await p.screenshot({ path: path.join(cik, 'programlar-antrenman.png') });
  await b.close();
  console.log(hata ? `${hata} fail` : 'programlar e2e: all ok');
  process.exit(hata ? 1 : 0);
})();
