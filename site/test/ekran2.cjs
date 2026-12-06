// node test/ekran2.cjs <out> [tel|kucuk|pc] : a first use played through on every screen, phone and desk, light and dark
// (node tools/sun.js 8793 index must run)
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const out = process.argv[2];
const yalniz = process.argv[3];
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  let kotu = 0;
  const de = (...x) => {
    kotu++;
    console.log('FAULT', ...x);
  };
  const bekle = (n) => new Promise((r) => setTimeout(r, n));
  for (const [ad, w, h, tema] of [['tel', 390, 844, 'light'], ['kucuk', 360, 640, 'dark'], ['pc', 1280, 860, 'light']]) {
    if (yalniz && yalniz !== ad) continue;
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(ad, 'ERR', e.message, (e.stack || '').split('\n')[1]));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, hasTouch: ad !== 'pc', isMobile: ad !== 'pc' });
    await p.goto('http://127.0.0.1:8793/', { waitUntil: 'networkidle2' });
    const cek = async (n, tam) => {
      const tas = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (tas > 0) de(ad, n, 'scrolls sideways by', tas);
      const r = await p.evaluate(() => {
        const gor = (x) => x.offsetParent && x.getBoundingClientRect().width > 0;
        const kck = [...document.querySelectorAll('button, a.dug, .sekme a, .kart, summary, select, .liste a')].filter((x) => gor(x) && (x.getBoundingClientRect().height < 43.5)).map((x) => x.outerHTML.slice(0, 60));
        const yazi = [...document.querySelectorAll('main *, dialog *')].filter((x) => gor(x) && [...x.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).length;
        const tasan = [...document.querySelectorAll('.tempo span, .dug, .cip, .adimla, .kutular div, .ost, .hafta li, .ikili button')].filter((x) => gor(x) && x.scrollWidth > x.clientWidth + 1).map((x) => x.className + ':' + x.textContent.trim().slice(0, 24));
        return { kck, yazi, tasan };
      });
      if (r.kck.length) de(ad, n, 'small target', r.kck);
      if (r.yazi) de(ad, n, 'small text', r.yazi);
      if (r.tasan.length) de(ad, n, 'cut', r.tasan);
      await p.screenshot({ path: `${out}/s-${ad}-${n}.png`, fullPage: !!tam });
    };
    const git = async (x) => {
      await p.evaluate((y) => (location.hash = y), x);
      await bekle(400);
    };
    const hazir = async () => {
      await p.waitForSelector('.sahne.hazir', { timeout: 30000 });
      await bekle(700);
    };
    const bas = (s) => p.$eval(s, (x) => x.click());
    const say = (s) => p.$$eval(s, (x) => x.length);
    const yazi = (s) => p.$eval(s, (x) => x.textContent);
    // welcome, the choice
    await cek('01tanis');
    await bas('[data-sec="kiz"]');
    await hazir();
    await cek('02basla');
    // the empty screens
    await git('bugun');
    await hazir();
    await cek('03bos');
    await git('gelisim');
    await hazir();
    await cek('04bosgel');
    await bas('#ornek');
    await bekle(300);
    await cek('05ornek', true);
    for (const x of ['kas', 'guc', 'kayit']) {
      await bas(`[data-bolum="${x}"]`);
      if (x === 'kas') await hazir();
      await bekle(200);
      await cek('05ornek-' + x, true);
    }
    if (await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).gecmis.length)) de('example was kept');
    await bas('#ornek-kapat');
    // the library
    await git('ogren');
    await hazir();
    await cek('06ogren', true);
    if ((await say('.kart')) < 40) de(ad, 'cards', await say('.kart'));
    const bos = await p.evaluate(async () => {
      const l = [...document.querySelectorAll('.kart img')].map((x) => x.src);
      const r = await Promise.all([...new Set(l)].map((u) => fetch(u).then((z) => (z.ok ? null : u))));
      return r.filter(Boolean);
    });
    if (bos.length) de(ad, 'missing pictures', bos);
    const kt = await p.$eval('.sahne canvas', (x) => ((r) => [r.left + r.width / 2, r.top + r.height * 0.36])(x.getBoundingClientRect()));
    await p.mouse.click(...kt);
    await bekle(400);
    const et = await yazi('#kas-et');
    if (et === 'Bir kasa dokun') de(ad, 'tap found no muscle');
    console.log(ad, 'tap:', et, await say('.kart'), 'cards');
    await cek('07kas');
    await bas('[data-t="grup"][data-v="sirt"]');
    await bekle(900);
    await cek('08sirt');
    await p.type('#ara', 'row');
    await bekle(200);
    if ((await say('.kart')) < 2) de(ad, 'search', await say('.kart'));
    // a set written on the move's page
    await git('hareket-curl');
    await hazir();
    await bas('[data-bolum="kayit"]');
    await p.type('[name="kg"]', '12,5');
    await p.type('[name="t"]', '10');
    await cek('09kayit', true);
    await bas('#hizli .dug');
    await bekle(100);
    if ((await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).gecmis[0]?.har[0].set.length)) !== 3) de(ad, 'quick log');
    await p.evaluate(() => {
      const x = JSON.parse(localStorage.getItem('kd-site'));
      x.gecmis = [];
      localStorage.setItem('kd-site', JSON.stringify(x));
    });
    await p.reload({ waitUntil: 'networkidle2' });
    for (const id of ['goblet', 'bench_db', 'leg_press', 'hammer']) {
      await git('hareket-' + id);
      await hazir();
      await cek('09' + id, id === 'goblet');
    }
    // the set-up: stopped by health, then through
    await git('kur');
    for (let i = 0; i < 5; i++) {
      await cek('10soru' + i);
      await bas(`.secenek button:nth-child(${i === 4 ? 4 : 1})`);
      await bekle(300);
    }
    await cek('10soru5');
    await bas('#devam');
    await bekle(100);
    await bas('#devam');
    await bekle(100);
    await bas('.secenek button');
    await cek('11dur');
    await bas('#devam');
    if (await p.$eval('#uyari', (x) => x.hidden)) de(ad, 'no stop');
    await bas('.secenek button');
    await bas('#devam');
    await bekle(500);
    await hazir();
    if (!(await p.evaluate(() => location.hash === '#program'))) de(ad, 'no program');
    await cek('12program', true);
    // editing
    await bas('.gun [data-duzen]');
    const once = await yazi('.gun .gun-h small');
    await bas('.gun [data-set="1"]');
    if ((await yazi('.gun .gun-h small')) === once) de(ad, 'set did not change');
    await bas('.gun [data-deg="0"]');
    await cek('13degis');
    const yeni = await p.$eval('dialog [data-id]', (x) => x.dataset.id);
    await bas('dialog [data-id]');
    await bekle(200);
    if (!(await p.evaluate((y) => JSON.parse(localStorage.getItem('kd-site')).prog.gunler[0].har[0].h === y, yeni))) de(ad, 'not swapped');
    await bas('.gun [data-ekle]');
    await p.type('dialog input', 'plank');
    await bekle(100);
    await bas('dialog [data-id]');
    await bekle(200);
    await cek('14duzen');
    await bas('.gun [data-tamam]');
    await git('hazir');
    await cek('15hazir', true);
    await git('bugun');
    await hazir();
    await cek('16bugun', true);
    // the session
    await git('antrenman');
    await hazir();
    await cek('17otr');
    if (await p.$('#g-kg')) {
      await p.$eval('#g-kg', (x) => ((x.value = ''), x.focus()));
      await p.type('#g-kg', '20');
      await bas('[data-ad="kg"][data-y="1"]');
    }
    await bas('[data-ad="t"][data-y="-1"]');
    await bas('#bit');
    await bekle(400);
    await cek('18din');
    await bas('[data-kal="2"]');
    await bas('#ileri');
    await cek('19set2');
    await bas('#nasil');
    await cek('20nasil');
    await bas('dialog [data-kapat]');
    await bas('#not');
    await p.type('#nt', 'Koltuk 4. delik');
    await bas('dialog [data-k]');
    await p.reload({ waitUntil: 'networkidle2' });
    await hazir();
    if ((await say('.ost.dolu')) !== 1) de(ad, 'set lost on reload');
    for (let i = 0; i < 60; i++) {
      if (await p.evaluate(() => location.hash === '#ozet')) break;
      await bas((await p.$('#bit')) ? '#bit' : '#ileri');
      await bekle(30);
    }
    await bekle(300);
    await hazir();
    await cek('21ozet', true);
    await p.type('#onot', 'İyi geçti');
    const k = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).gecmis);
    if (k.length !== 1 || !k[0].not || k[0].har.length < 5) de(ad, 'log', JSON.stringify(k).slice(0, 200));
    // the next time the same day comes, the load is suggested
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem('kd-site'));
      d.sira = 0;
      localStorage.setItem('kd-site', JSON.stringify(d));
    });
    await git('gelisim');
    await bekle(300);
    await cek('22gelisim', true);
    // body weight lives in Gelişim > Vücut (with the measures and the nutrition bars)
    await bas('[data-bolum="vucut"]');
    await bekle(300);
    await cek('22vucut', true);
    await p.type('#kilo input', '72,5');
    await bas('#kilo button');
    if ((await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).kilo[0].kg)) !== 72.5) de(ad, 'weight');
    await bas('#ben');
    await bekle(200);
    await cek('22ben');
    await bas('#kim-boga');
    await bas('dialog [data-kapat]');
    await git('antrenman');
    await hazir();
    await cek('23otr2');
    // the advanced level
    await p.evaluate(() => {
      const d = JSON.parse(localStorage.getItem('kd-site'));
      d.prog.a.seviye = 3;
      d.gecmis = [];
      localStorage.setItem('kd-site', JSON.stringify(d));
    });
    await p.reload({ waitUntil: 'networkidle2' });
    await git('gelisim');
    await hazir();
    await bas('#ornek');
    await bas('[data-bolum="kas"]');
    await hazir();
    await bas('[data-ara="dort"]');
    await bekle(300);
    await cek('24ileri', true);
    // one's own program: pasted, one line not known, saved over the old one, and back to the old one
    await git('yukle');
    await bekle(300);
    await cek('25yukle');
    await bas('[data-yol="yapistir"]');
    await p.$eval('#ty-yazi', (x) => (x.value = 'Pazartesi Göğüs\nBench press 4x8-10 60 kg\nKablo crossover 3x12\nZıbırtı hareketi 3x10\n\nPerşembe\nSquat 5x5\nLeg curl 3x12'));
    await cek('25yapistir');
    await bas('#ty-devam');
    await hazir();
    await cek('26taslak', true);
    if ((await say('.ty-har.not')) !== 1) de(ad, 'unknown rows', await say('.ty-har.not'));
    await bas('#ty-kaydet');
    await bekle(100);
    await bas('.ty-engel-dug');
    await bekle(200);
    await bas('dialog [data-evet]');
    await hazir();
    await cek('27kendi', true);
    const kp = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
    if (!kp.prog.kendi || kp.prog.gunler.length !== 2 || kp.prog.gunler[0].har.length !== 2 || kp.prog.gunler[1].gun !== 3 || kp.ilkKg.bench_bb !== 60) de(ad, 'own program', JSON.stringify(kp.prog.gunler));
    if (await p.$eval('.prg', (x) => x.dataset.b) !== 'kas') de(ad, 'muscles first');
    await bas('[data-bolum="gun"]');
    await bas('.gun [data-basla]');
    await hazir();
    await cek('28kendiotr');
    if ((await p.$eval('#g-kg', (x) => x.value)) !== '60') de(ad, 'first load');
    await git('program');
    await hazir();
    await bas('[data-eski="0"]');
    await hazir();
    if (await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')).prog.kendi)) de(ad, 'old program not back');
    await c.close();
  }
  await b.close();
  console.log(kotu ? kotu + ' faults' : 'all ok');
})();
