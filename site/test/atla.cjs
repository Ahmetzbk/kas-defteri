/* Skipping a move with a reason, a move for today, the weight the home suggests and the analysis after the workout.
   node test/atla.cjs [shots dir]  (needs the site on 127.0.0.1:8793) */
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
const DIR = process.argv[2];
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
const durum = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
const foto = async (p, ad) => DIR && p.screenshot({ path: path.join(DIR, ad + '.png'), fullPage: true });

(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await p.goto(U, { waitUntil: 'networkidle2' });
  /* a program whose first day starts with squat, and a squat session two days ago with every set at the top of the range */
  await p.evaluate(async () => {
    const { programKur } = await import('/src/program.js');
    const prog = programKur({ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 60, agri: [], dur: [] });
    prog.gunler[0].har[0].h = 'squat';
    const x = prog.gunler[0].har[0];
    const t0 = Date.now() - 2 * 86400000;
    const gecmis = [{ t: t0, sn: 3000, ad: prog.gunler[0].ad, gun: 0, not: '', har: [{ h: 'squat', set: Array.from({ length: x.set }, () => ({ kg: '60', t: String(x.t[1]), kal: 1 })) }] }];
    localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, prog, sira: 0, kilo: [], gecmis, hnot: {} }));
  });
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#bugun'));
  await p.waitForSelector('.gun-sira');
  const liste = await p.$eval('.gun-sira', (e) => e.textContent);
  if (!liste.includes('62,5 kg ↑')) de('home: no raised weight for squat', liste.slice(0, 200));
  if (!(await p.$eval('.siradaki', (e) => e.textContent)).includes('Geçen sefer')) de('home: no last-time line');
  await foto(p, 'atla-1-bugun');

  /* the workout: skip squat for knee pain */
  await p.evaluate(() => (location.hash = '#antrenman'));
  await p.waitForSelector('#atla');
  const onr = await p.$eval('#govde', (e) => e.textContent);
  if (!onr.includes('62,5 kg')) de('session: suggestion missing');
  await p.$eval('#atla', (e) => e.click());
  await p.waitForSelector('dialog [data-n="agri"]');
  await foto(p, 'atla-2-neden');
  await p.click('dialog [data-n="agri"]');
  await p.waitForSelector('dialog [data-b="diz"]');
  if ((await p.$eval('dialog .tbk-ust h2', (e) => e.textContent)) !== 'Nerende ağrı var?') de('region title');
  await p.click('dialog [data-b="diz"]');
  await p.waitForSelector('dialog [data-sadece]');
  if (!(await p.$('dialog [data-yerine]'))) de('no knee-sparing swap offered');
  if (!(await p.$eval('dialog', (e) => e.textContent)).includes('fizyoterapist')) de('no safety note');
  await foto(p, 'atla-3-bolge');
  await p.click('dialog [data-sadece]');
  await bek(400);
  let d = await durum(p);
  if (JSON.stringify(d.oturum.atla) !== JSON.stringify([{ h: 'squat', n: 'agri', b: 'diz' }])) de('skip not kept', d.oturum.atla);
  if (d.oturum.i !== 1) de('did not move on', d.oturum.i);

  /* the skipped move can be undone and redone from the list */
  await p.evaluate(() => (location.hash = '#bugun'));
  await p.waitForSelector('.gun-sira');
  await p.evaluate(() => (location.hash = '#antrenman'));
  await p.waitForSelector('#cubuk button.atl');

  /* a move for today */
  const n0 = d.oturum.har.length;
  await p.$eval('#liste', (e) => e.click());
  await p.waitForSelector('dialog [data-ekle]');
  await p.click('dialog [data-ekle]');
  await p.waitForSelector('dialog input[type=search]');
  await p.type('dialog input[type=search]', 'plank');
  await bek(200);
  await p.click('dialog [data-id]');
  await bek(400);
  d = await durum(p);
  if (d.oturum.har.length !== n0 + 1 || !d.oturum.har[n0].x.ek) de('move for today not added', d.oturum.har.length);
  if (!(await p.$eval('#govde h1', (e) => e.textContent)).includes('Bugünlük')) de('no today tag');
  if (JSON.stringify(d.prog).includes('"ek":true')) de('the program changed');
  await foto(p, 'atla-4-ek');
  /* one set of it */
  await p.$eval('#g-t', (e) => (e.value = '30'));
  await p.$eval('#bit', (e) => e.click());
  await bek(300);
  /* and one set of the second move, then finish */
  await p.evaluate(() => (location.hash = '#bugun'));
  await p.waitForSelector('.gun-sira');
  await p.evaluate(() => (location.hash = '#antrenman'));
  await p.waitForSelector('#cubuk');
  await p.click('#cubuk button[data-i="1"]');
  await bek(300);
  if (await p.$('#ileri')) await p.$eval('#ileri', (e) => e.click()); // the rest after the plank's set
  await p.waitForSelector('#bit');
  if (await p.$('#g-kg')) await p.$eval('#g-kg', (e) => (e.value = '20'));
  await p.$eval('#g-t', (e) => (e.value = '10'));
  await p.$eval('#bit', (e) => e.click());
  await bek(300);
  await p.$eval('#liste', (e) => e.click());
  await p.waitForSelector('dialog [data-bitir]');
  await p.click('dialog [data-bitir]');
  await p.waitForSelector('#analiz');
  await bek(500);
  d = await durum(p);
  const son = d.gecmis[d.gecmis.length - 1];
  if (JSON.stringify(son.atla) !== JSON.stringify([{ h: 'squat', n: 'agri', b: 'diz' }])) de('record: skip missing', son.atla);
  if (!son.har.some((x) => x.h === 'plank' && x.ek)) de('record: move for today missing', son.har);
  const an = await p.$eval('#analiz', (e) => e.textContent);
  for (const s of ['Detaylı analiz', 'Atlandı', 'Eklem ağrısı ya da sakatlık', 'Diz', 'Bugünlük', 'Bu hafta kas grupları', 'Geçen seferle']) if (!an.includes(s)) de('analysis lacks', s);
  const oz = await p.$eval('#yz-ozet', (e) => e.textContent);
  if (!oz.includes('ağrısı')) de('debrief lacks the pain line', oz.slice(0, 300));
  await foto(p, 'atla-5-ozet');

  /* next time: squat starts 20 per cent lighter because of the pain */
  await p.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('kd-site'));
    d.sira = 0;
    if (d.dongu) d.dongu.gun = 0;
    localStorage.setItem('kd-site', JSON.stringify(d));
  });
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#bugun'));
  await p.waitForSelector('.gun-sira');
  const l2 = await p.$eval('.gun-sira', (e) => e.textContent);
  if (!l2.includes('45 kg ↓')) de('next time: squat should start 25 per cent lighter', l2.slice(0, 160));
  await b.close();
  console.log(hata ? `${hata} failed` : 'atla: all ok');
  process.exit(hata ? 1 : 0);
})().catch((e) => {
  console.log('FAIL', e.message);
  process.exit(1);
});
