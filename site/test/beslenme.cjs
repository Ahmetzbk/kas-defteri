/* Beslenme end to end: type what was eaten, check what was read, add it, the day's sums and the Bugün card (adding from
   there too), the target sheet, an own food, edit and delete an entry (and undo), another day, the quick chips, and
   Gelişim > Vücut. Then the screens at 360, 390 and 1280 wide, dark and light: no sideways scroll, 44 px targets, no
   text under 12 px.  node test/beslenme.cjs [shots dir]   (node tools/sun.js 8793 index must run) */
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

(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const sayfa = async (w, h, tema) => {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(w, 'page', e.message));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    /* the light theme is set by the page's host (data-theme), not by the system */
    if (tema === 'light') await p.evaluateOnNewDocument(() => document.addEventListener('DOMContentLoaded', () => (document.documentElement.dataset.theme = 'light')));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 800, hasTouch: w < 800 });
    return p;
  };
  const D = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
  const git = async (p, x) => {
    await p.evaluate((y) => (location.hash = y), x);
    await bek(350);
  };
  /* a click on the element itself: the floating thumb bar may sit over it */
  const bas = (p, s) => p.$eval(s, (x) => x.click());
  const yazi = (p, s) => p.$eval(s, (x) => x.textContent.replace(/\s+/g, ' ').trim());
  /* the screen's rules: no sideways scroll, targets of 44 px, no text under 12 px */
  const kontrol = async (p, ad) => {
    const r = await p.evaluate(() => {
      const gor = (x) => x.offsetParent && x.getBoundingClientRect().width > 0;
      const kok = document.querySelector('dialog[open]') || document.querySelector('main');
      const kck = [...kok.querySelectorAll('button, a.dug, .cip, input, select, summary, .bsl-kart a')].filter((x) => gor(x) && x.getBoundingClientRect().height < 43.5).map((x) => x.outerHTML.slice(0, 70));
      const yazi = [...kok.querySelectorAll('*')].filter((x) => gor(x) && [...x.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).map((x) => x.outerHTML.slice(0, 70));
      const tasan = [...kok.querySelectorAll('.ikili button, .cip, .dug, .bsl-o2 .say, .bsl-mak b')].filter((x) => gor(x) && x.scrollWidth > x.clientWidth + 1).map((x) => x.className + ':' + x.textContent.trim().slice(0, 24));
      return { yan: document.documentElement.scrollWidth - innerWidth, kck, yazi, tasan };
    });
    if (r.yan > 0) de(ad, 'scrolls sideways by', r.yan);
    if (r.kck.length) de(ad, 'small targets', r.kck);
    if (r.yazi.length) de(ad, 'small text', r.yazi);
    if (r.tasan.length) de(ad, 'cut', r.tasan);
  };
  const resim = async (p, ad, tam = true) => cik && p.screenshot({ path: path.join(cik, ad + '.png'), fullPage: tam });

  // ---------------------------------------------------------------- a phone, dark
  const p = await sayfa(390, 844, 'dark');
  await p.goto(U, { waitUntil: 'networkidle2' });
  await p.evaluate(async (dun) => {
    const { programKur } = await import('/src/program.js');
    const { ornek } = await import('/src/gelisim.js');
    const prog = programKur({ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] });
    const GUN = 86400000;
    const gun = (n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      d.setHours(0, 0, 0, 0);
      return d;
    };
    const k = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const yemek = {};
    /* four weeks of breakfasts (so the last four calendar weeks all have some, whatever the weekday): bananas and eggs, a day off now and then */
    for (let n = 1; n <= 27; n++) {
      if (n % 6 === 0) continue;
      const t = gun(n).getTime() + 8 * 3600000;
      yemek[k(gun(n))] = [
        { t, ogun: 'kahvalti', ad: 'Muz', besin: 'muz', miktar: 1, birim: 'adet', g: 118, k: 105, p: 1.3, c: 26.9, y: 0.4 },
        { t: t + 1, ogun: 'kahvalti', ad: 'Yumurta', besin: 'yumurta', miktar: 2, birim: 'adet', g: 100, k: 155, p: 12.6, c: 1.1, y: 10.6 },
        { t: t + 2, ogun: 'aksam', ad: 'Pirinç pilavı', besin: 'pilav', miktar: 1, birim: 'porsiyon', g: 150, k: 1500 + n * 20, p: 60 + n, c: 30, y: 3 },
      ];
    }
    const kilo = [28, 21, 14, 10, 7, 3, 1].map((n, i) => ({ t: gun(n).getTime(), kg: 82 - i * 0.4 }));
    const gecmis = ornek(prog, Date.now());
    localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, cevap: { seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] }, prog, sira: 0, gecmis, kilo, hnot: {}, yemek, olcu: { bel: [{ t: gun(20).getTime(), v: 86 }, { t: gun(2).getTime(), v: 84.5 }] } }));
  }, DUN);
  await p.reload({ waitUntil: 'networkidle2' });
  await git(p, 'beslenme');
  await p.waitForSelector('#bsl-g-i');
  if (!(await p.$('.bsl-bos'))) de('today should start empty');
  if ((await yazi(p, '#bsl-gun-ad')) !== 'Bugün') de('day name', await yazi(p, '#bsl-gun-ad'));
  if (!(await p.$eval('#bsl-ileri', (x) => x.disabled))) de('no going past today');
  if (!(await p.$('[data-hizli]'))) de('no quick chips from the last 14 days');

  // type, read
  await p.type('#bsl-g-i', '1 muz, 2 yumurta ve yarım ekmek');
  await bek(500);
  const on = await p.$$eval('.bsl-o', (l) => l.map((x) => ({ yok: x.classList.contains('yok'), ad: x.querySelector('b').textContent, k: x.querySelector('.bsl-o1 .say')?.textContent })));
  if (on.length !== 3 || on.some((x) => x.yok)) de('preview', JSON.stringify(on));
  if (!on[0]?.ad.includes('Muz') || !on[1]?.ad.includes('Yumurta') || !/ekmek/i.test(on[2]?.ad || '')) de('preview names', on.map((x) => x.ad).join());
  if (!(await yazi(p, '.bsl-on-top')).includes('kcal')) de('preview total');
  if (!(await p.$('.bsl-ogun-sec [aria-pressed="true"]'))) de('no meal chosen by the hour');
  // ± on what was read
  await bas(p, '[data-cok="0"]');
  await bek(100);
  if (!(await yazi(p, '.bsl-o:nth-child(1) .bsl-o2 .say')).startsWith('1,5 adet')) de('plus', await yazi(p, '.bsl-o:nth-child(1) .bsl-o2 .say'));
  await bas(p, '[data-az="0"]');
  await bek(100);
  if (!(await yazi(p, '.bsl-o:nth-child(1) .bsl-o2 .say')).startsWith('1 adet')) de('minus');
  await bas(p, '.bsl-ogun-sec [data-ogun="kahvalti"]');
  await resim(p, 'beslenme-onizleme-390', false);
  await kontrol(p, 'preview 390');
  // add
  await bas(p, '#bsl-g button[type="submit"]');
  await bek(400);
  let d = await D(p);
  let l = d.yemek?.[BUGUN] || [];
  if (l.length !== 3) de('added', l.length);
  if (l.some((x) => x.ogun !== 'kahvalti')) de('the meal chosen');
  let top = l.reduce((a, x) => a + x.k, 0);
  if ((await yazi(p, '.bsl-halka-y b')) !== tr(top)) de('ring total', await yazi(p, '.bsl-halka-y b'), tr(top));
  if (!(await yazi(p, '#bsl-g-d')).includes('eklendi')) de('no message after adding');
  if ((await p.$eval('#bsl-g-i', (x) => x.value)) !== '') de('the input not emptied');
  if ((await p.$$('.bsl-l li')).length !== 3) de('listed entries');

  // the Bugün card, and adding from it
  await git(p, 'bugun');
  await p.waitForSelector('#bsl-kart #bsl-k-i');
  let kart = await yazi(p, '#bsl-kart .bsl-kisa');
  if (!kart.includes(tr(top)) || !kart.includes('kcal') || !kart.includes('protein')) de('card', kart);
  await p.type('#bsl-k-i', '1 bardak ayran');
  await bek(400);
  if ((await p.$$('#bsl-kart .bsl-o')).length !== 1) de('card preview');
  await bas(p, '#bsl-k button[type="submit"]');
  await bek(400);
  if ((await p.evaluate(() => location.hash)) !== '#bugun') de('left Bugün');
  l = (await D(p)).yemek[BUGUN];
  if (l.length !== 4) de('added from the card', l.length);
  top = l.reduce((a, x) => a + x.k, 0);
  kart = await yazi(p, '#bsl-kart .bsl-kisa');
  if (!kart.includes(tr(top))) de('card total after adding', kart, tr(top));
  await p.$eval('#bsl-kart', (x) => x.scrollIntoView({ block: 'center' }));
  await bek(200);
  await resim(p, 'bugun-kart-390', false);
  await kontrol(p, 'bugun 390');

  // the target
  await git(p, 'beslenme');
  await p.waitForSelector('[data-hedef]');
  await bas(p, '.bsl-bas [data-hedef]');
  await p.waitForSelector('dialog[open] #hf-boy');
  await p.type('#hf-boy', '180');
  await p.type('#hf-yas', '30');
  await p.$eval('#hf-kilo', (x) => (x.value = ''));
  await p.type('#hf-kilo', '80');
  await bas(p, '[data-cins="e"]');
  await bas(p, '[data-akt="1.55"]');
  await bas(p, '[data-hdf="koru"]');
  await bek(100);
  const ac = await yazi(p, '#hf-acik');
  if (!ac.includes('2.760 kcal') || !ac.includes('1.780 kcal') || !ac.includes('145 g')) de('target explained', ac);
  if (!(await yazi(p, 'dialog[open]')).includes('diyetisyen')) de('the dietitian line');
  await resim(p, 'hedefim-390', false);
  await kontrol(p, 'target sheet 390');
  await bas(p, 'dialog[open] button[type="submit"]');
  await bek(400);
  d = await D(p);
  if (d.beden?.boy !== 180 || d.beden.cins !== 'e' || d.beden.aktivite !== 1.55 || d.beden.hedef !== 'koru' || !d.beden.t) de('beden', JSON.stringify(d.beden));
  if (d.kilo[d.kilo.length - 1].kg !== 80) de('weight from the sheet');
  if (!(await yazi(p, '.bsl-halka-y small')).includes('2.760')) de('target on the ring', await yazi(p, '.bsl-halka-y small'));
  if (!(await yazi(p, '.bsl-maklar')).includes('/ 145 g')) de('protein target', await yazi(p, '.bsl-maklar'));

  // an own food for an unknown word
  await p.type('#bsl-g-i', '1 zıpzıp');
  await bek(500);
  if (!(await p.$('.bsl-o.yok'))) de('unknown not shown');
  await bas(p, '[data-kendi="0"]');
  await p.waitForSelector('dialog[open] #kb-k');
  if ((await p.$eval('#kb-ad', (x) => x.value)) !== 'zıpzıp') de('own food name', await p.$eval('#kb-ad', (x) => x.value));
  await p.type('#kb-k', '210');
  await p.type('#kb-p', '4,5');
  await bas(p, 'dialog[open] button[type="submit"]');
  await bek(400);
  if (await p.$('.bsl-o.yok')) de('own food not used');
  await bas(p, '#bsl-g button[type="submit"]');
  await bek(400);
  d = await D(p);
  const oz = Object.values(d.kendiBesin || {});
  if (oz.length !== 1 || oz[0].k !== 210 || oz[0].p !== 4.5 || !/^ozel-\d+$/.test(oz[0].id)) de('own food', JSON.stringify(oz));
  if (!d.yemek[BUGUN].some((x) => x.besin === oz[0]?.id && x.k === 210)) de('own food entry');

  // edit an amount
  const n0 = d.yemek[BUGUN].length;
  const t0 = d.yemek[BUGUN].find((x) => x.besin === 'yumurta').t;
  await bas(p, `[data-duz="${t0}"]`);
  await p.waitForSelector('dialog[open] [data-kaydet]');
  await bas(p, 'dialog[open] [data-cok]');
  await bas(p, 'dialog[open] [data-ogun="ogle"]');
  await resim(p, 'kayit-duzenle-390', false);
  await kontrol(p, 'entry sheet 390');
  await bas(p, 'dialog[open] [data-kaydet]');
  await bek(400);
  let e = (await D(p)).yemek[BUGUN].find((x) => x.t === t0);
  if (e.miktar !== 2.5 || e.ogun !== 'ogle' || !(e.k > 155) || !e.d) de('edited', JSON.stringify(e));

  // delete, undo, delete
  await bas(p, `[data-sil="${t0}"]`);
  await bek(300);
  if ((await D(p)).yemek[BUGUN].length !== n0 - 1) de('delete');
  if (!(await yazi(p, '#bsl-g-d')).includes('silindi')) de('delete message');
  await bas(p, '.bsl-geri-al');
  await bek(300);
  if ((await D(p)).yemek[BUGUN].length !== n0) de('undo');
  await bas(p, `[data-sil="${t0}"]`);
  await bek(300);
  d = await D(p);
  if (d.yemek[BUGUN].length !== n0 - 1 || !d.yemekSil?.includes(t0)) de('deleted and remembered', d.yemekSil);
  top = d.yemek[BUGUN].reduce((a, x) => a + x.k, 0);
  if ((await yazi(p, '.bsl-halka-y b')) !== tr(top)) de('ring after delete');
  await resim(p, 'beslenme-390');
  await kontrol(p, 'beslenme 390');

  // another day
  await bas(p, '#bsl-geri');
  await bek(300);
  if ((await yazi(p, '#bsl-gun-ad')) !== 'Dün') de('yesterday', await yazi(p, '#bsl-gun-ad'));
  const dun = (await D(p)).yemek[DUN] || [];
  if ((await yazi(p, '.bsl-halka-y b')) !== tr(dun.reduce((a, x) => a + x.k, 0))) de('yesterday total');
  await p.type('#bsl-g-i', '1 elma');
  await bek(400);
  await bas(p, '#bsl-g button[type="submit"]');
  await bek(300);
  if (((await D(p)).yemek[DUN] || []).length !== dun.length + 1) de('added to yesterday');
  if ((await yazi(p, '#bsl-gun-ad')) !== 'Dün') de('stayed on yesterday');
  await bas(p, '#bsl-geri');
  await bek(200);
  if (!/\d/.test(await yazi(p, '#bsl-gun-ad'))) de('a date for older days');
  await bas(p, '#bsl-ileri');
  await bas(p, '#bsl-ileri');
  await bek(300);
  if ((await yazi(p, '#bsl-gun-ad')) !== 'Bugün') de('back to today');
  // a quick chip
  const n1 = (await D(p)).yemek[BUGUN].length;
  await bas(p, '[data-hizli="0"]');
  await bek(300);
  if ((await D(p)).yemek[BUGUN].length !== n1 + 1) de('quick add');

  // the profile links here
  await git(p, 'bugun');
  await bas(p, '#ben');
  await p.waitForSelector('dialog[open] a[href="#beslenme"]');
  await bas(p, 'dialog[open] a[href="#beslenme"]');
  await bek(400);
  if ((await p.evaluate(() => location.hash)) !== '#beslenme') de('profile link');

  // Gelişim > Vücut
  await git(p, 'gelisim');
  await p.waitForSelector('[data-bolum="vucut"]');
  if (await p.$('#kilo')) de('the weight form is still in Özet');
  if (!(await p.$('#vucut-git'))) de('no line to Vücut in Özet');
  await bas(p, '#vucut-git');
  await bek(500);
  if ((await p.$eval('[data-bolum="vucut"]', (x) => x.getAttribute('aria-selected'))) !== 'true') de('Vücut not chosen');
  if (!(await p.$('#kilo')) || !(await p.$('#kgr svg'))) de('weight block');
  if (!(await p.$('#olcu')) || !(await p.$('#olcugr svg'))) de('measures block');
  if (!(await p.$('#bsl-kgr svg .gc-hedef')) || !(await p.$('#bsl-pgr svg .gc-hedef'))) de('nutrition bars with the target');
  if ((await p.$$('#bsl-kgr .gc-cb')).length !== 4) de('four weeks', (await p.$$('#bsl-kgr .gc-cb')).length);
  await p.type('#kilo input', '79,5');
  await bas(p, '#kilo button');
  await bek(400);
  d = await D(p);
  if (d.kilo[d.kilo.length - 1].kg !== 79.5) de('weight saved from Vücut');
  if ((await p.$eval('[data-bolum="vucut"]', (x) => x.getAttribute('aria-selected'))) !== 'true') de('stays on Vücut after saving');
  await resim(p, 'gelisim-vucut-390');
  await kontrol(p, 'vucut 390');
  const durum = await D(p);

  // ---------------------------------------------------------------- the same screens at 1280 (light) and 360 (dark)
  for (const [w, h, tema] of [[1280, 800, 'light'], [360, 640, 'dark'], [390, 844, 'light']]) {
    const q = await sayfa(w, h, tema);
    await q.goto(U, { waitUntil: 'networkidle2' });
    await q.evaluate((v) => localStorage.setItem('kd-site', JSON.stringify(v)), durum);
    await q.reload({ waitUntil: 'networkidle2' });
    await git(q, 'beslenme');
    await q.waitForSelector('#bsl-g-i');
    await q.type('#bsl-g-i', '2 dilim tam buğday ekmeği, 1 kase mercimek çorbası, xqzt');
    await bek(500);
    await kontrol(q, `beslenme ${w}`);
    await resim(q, `beslenme-${w}-${tema}`);
    await git(q, 'bugun');
    await q.waitForSelector('#bsl-kart');
    await bek(300);
    await kontrol(q, `bugun ${w}`);
    await q.$eval('#bsl-kart', (x) => x.scrollIntoView({ block: 'center' }));
    await bek(200);
    await resim(q, `bugun-${w}-${tema}`, false);
    await git(q, 'gelisim');
    await q.waitForSelector('[data-bolum="vucut"]');
    await kontrol(q, `gelisim ozet ${w}`);
    await bas(q, '[data-bolum="vucut"]');
    await bek(500);
    await kontrol(q, `vucut ${w}`);
    await resim(q, `gelisim-vucut-${w}-${tema}`);
    await git(q, 'beslenme');
    await q.waitForSelector('.bsl-bas [data-hedef]');
    await bas(q, '.bsl-bas [data-hedef]');
    await q.waitForSelector('dialog[open] #hf-boy');
    await kontrol(q, `target ${w}`);
    await resim(q, `hedefim-${w}-${tema}`, false);
  }

  // ---------------------------------------------------------------- Vücut with no workouts yet
  const r = await sayfa(390, 844, 'dark');
  await r.goto(U, { waitUntil: 'networkidle2' });
  await r.evaluate(() => localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true, kilo: [], gecmis: [] })));
  await r.reload({ waitUntil: 'networkidle2' });
  await git(r, 'gelisim');
  await r.waitForSelector('#vucut-bos');
  await bas(r, '#vucut-bos');
  await bek(400);
  if (!(await r.$('#kilo')) || !(await r.$('#olcu'))) de('Vücut without workouts');
  await r.type('#kilo input', '70');
  await bas(r, '#kilo button');
  await bek(300);
  if ((await D(r)).kilo?.[0]?.kg !== 70) de('weight without workouts');
  await bas(r, '#vucut-geri');
  await bek(300);
  if (!(await r.$('#vucut-bos'))) de('back from Vücut');

  await b.close();
  console.log(hata ? `${hata} failed` : 'beslenme: all ok');
  process.exit(hata ? 1 : 0);
})().catch((e) => {
  console.log('FAIL', e);
  process.exit(1);
});
