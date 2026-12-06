/* Accounts end to end, on the dev server's /api (the real Worker on a node:sqlite D1, see tools/sun.js):
   sign up, log a set, log out removing this device's data, log in again and see it come back; then a second
   device with its own log logs in (merge), the first writes on a stale copy (409, merged and sent again), and both
   end with everything. Also the screens' sizes and texts.
   node test/hesap.cjs [port] [shots dir]   (node tools/sun.js <port> index must run; a fresh server is best) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const path = require('path');
const U = `http://127.0.0.1:${process.argv[2] || 8793}/`;
const cik = process.argv[3];
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
const EP = `deneme${Date.now()}@ornek.test`;
const SF = 'uzun-sifre-42';

(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] });
  const sayfa = async (tema = 'light', w = 390, h = 844) => {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de('page', e.message));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: tema }]);
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    return p;
  };
  const yerel = (p) => p.evaluate(() => ({ d: JSON.parse(localStorage.getItem('kd-site') || 'null'), m: JSON.parse(localStorage.getItem('kd-hesap') || 'null') }));
  const esit = (p) => p.waitForFunction(() => ((m) => m && m.token && !m.kirli && m.surum > 0)(JSON.parse(localStorage.getItem('kd-hesap') || 'null')), { timeout: 20000 });
  const sunucu = (p) => p.evaluate(() => fetch('/api/veri', { headers: { authorization: 'Bearer ' + JSON.parse(localStorage.getItem('kd-hesap')).token } }).then((r) => r.json()));
  const git = async (p, x) => {
    await p.evaluate((y) => (location.hash = y), x);
    await bek(300);
  };
  /* 44 px targets, no text under 12 px, nothing wider than the screen */
  const olc = async (p, ad) => {
    const r = await p.evaluate(() => {
      const gor = (x) => x.offsetParent && x.getBoundingClientRect().width > 0;
      const kck = [...document.querySelectorAll('main button, main a, main input, dialog button, dialog a, dialog input:not(.gizli)')]
        .filter((x) => gor(x) && x.getBoundingClientRect().height < 43.5)
        .map((x) => x.outerHTML.slice(0, 70));
      const yazi = [...document.querySelectorAll('main *, dialog *')].filter(
        (x) => gor(x) && [...x.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12,
      ).length;
      return { kck, yazi, tas: document.documentElement.scrollWidth - innerWidth };
    });
    if (r.kck.length) de(ad, 'small target', r.kck);
    if (r.yazi) de(ad, 'small text', r.yazi);
    if (r.tas > 0) de(ad, 'scrolls sideways', r.tas);
    if (cik) await p.screenshot({ path: path.join(cik, `hesap-${ad}.png`) });
  };
  const gir = async (p, mod, ep = EP, sf = SF, hataOlur = false) => {
    await git(p, 'hesap');
    await p.waitForSelector('#hs-form');
    if (mod === 'kayit') await p.$eval('[data-bolum="kayit"]', (e) => e.click());
    await p.$eval('#hs-eposta', (x) => (x.value = ''));
    await p.type('#hs-eposta', ep);
    await p.$eval('#hs-sifre', (x) => (x.value = ''));
    await p.type('#hs-sifre', sf);
    await p.$eval('#hs-gonder', (e) => e.click());
    await p.waitForFunction(() => document.querySelector('#hs-durum') || document.querySelector('.hs-hata')?.hidden === false, { timeout: 20000 });
    const h = await p.$eval('.hs-hata', (x) => (x.hidden ? '' : x.textContent)).catch(() => '');
    if (h && !hataOlur) de(mod, 'error shown:', h);
  };
  const hizli = async (p, id, kg, t) => {
    await git(p, 'hareket-' + id);
    await p.waitForSelector('[data-bolum="kayit"]');
    await p.$eval('[data-bolum="kayit"]', (e) => e.click());
    await p.waitForSelector('#hizli');
    await p.$eval('#hizli [name="kg"]', (x) => (x.value = ''));
    await p.type('#hizli [name="kg"]', kg);
    await p.$eval('#hizli [name="t"]', (x) => (x.value = ''));
    await p.type('#hizli [name="t"]', t);
    await p.$eval('#hizli .dug', (x) => x.click());
    await bek(200);
  };

  // ---- device A: the invite, then sign up with nothing on the device
  const a = await sayfa();
  await a.goto(U, { waitUntil: 'networkidle2' });
  if (!(await a.$('.tanis .hs-davet'))) de('no invite on the welcome screen');
  await olc(a, '01tanis');
  await a.evaluate(() => localStorage.setItem('kd-site', JSON.stringify({ kim: 'boga', tanis: true })));
  await a.reload({ waitUntil: 'networkidle2' });
  if (!(await a.$('.hs-davet'))) de('no invite on Bugün without a program');
  await git(a, 'hesap');
  await a.waitForSelector('#hs-form');
  await olc(a, '02giris');
  // client checks, in Turkish
  await a.$eval('[data-bolum="kayit"]', (e) => e.click());
  if ((await a.$eval('#hs-sifre', (x) => x.autocomplete)) !== 'new-password') de('sign-up password autocomplete');
  await a.type('#hs-eposta', 'kotu');
  await a.$eval('#hs-gonder', (e) => e.click());
  if (!(await a.$eval('.hs-hata', (x) => !x.hidden && /E-posta/.test(x.textContent)))) de('no email error');
  await a.$eval('#hs-eposta', (x, e) => (x.value = e), EP);
  await a.type('#hs-sifre', 'kisa');
  await a.$eval('#hs-gonder', (e) => e.click());
  if (!(await a.$eval('.hs-hata', (x) => /8/.test(x.textContent)))) de('no short password error');
  await a.$eval('[data-goz="hs-sifre"]', (e) => e.click());
  if ((await a.$eval('#hs-sifre', (x) => x.type)) !== 'text') de('show password');
  await olc(a, '03kayit-hata');
  await a.$eval('[data-bolum="giris"]', (e) => e.click());
  if ((await a.$eval('#hs-sifre', (x) => x.autocomplete)) !== 'current-password') de('log-in password autocomplete');
  await gir(a, 'kayit');
  await a.waitForSelector('#hs-durum', { timeout: 20000 });
  let y = await yerel(a);
  if (!y.m?.token || y.m.eposta !== EP) de('no session after sign-up', JSON.stringify(y.m));
  if (JSON.stringify(y.d).includes(y.m.token)) de('the token is inside the data');
  await olc(a, '04icerde');
  // a duplicate sign-up from another tab says so
  const a2 = await sayfa('dark', 360, 640);
  await a2.goto(U + '#hesap', { waitUntil: 'networkidle2' });
  await gir(a2, 'kayit', EP, SF, true);
  await a2.waitForFunction(() => !document.querySelector('.hs-hata').hidden, { timeout: 15000 });
  if (!/hesap var/.test(await a2.$eval('.hs-hata', (x) => x.textContent))) de('duplicate sign-up text', await a2.$eval('.hs-hata', (x) => x.textContent));
  await a2.$eval('[data-bolum="giris"]', (e) => e.click());
  await a2.$eval('#hs-sifre', (x) => (x.value = ''));
  await a2.type('#hs-sifre', 'yanlis-sifre');
  await a2.$eval('#hs-gonder', (e) => e.click());
  await a2.waitForFunction(() => /yanlış/.test(document.querySelector('.hs-hata').textContent), { timeout: 15000 }).catch(() => de('wrong password text'));
  await olc(a2, '05kucuk-koyu');
  await a2.browserContext().close();

  // ---- a set, pushed
  await hizli(a, 'curl', '12,5', '10');
  await esit(a);
  let s = await sunucu(a);
  if (s.veri?.gecmis?.length !== 1 || s.veri.gecmis[0].har[0].set.length !== 3) de('server has not the log', JSON.stringify(s.veri?.gecmis));
  if (s.veri && ('tanis' in s.veri || 'oturum' in s.veri)) de('device-only fields were sent');
  const t1 = s.veri?.gecmis?.[0]?.t;

  // the profile sheet shows the account
  await a.$eval('#ben', (e) => e.click());
  await a.waitForSelector('dialog .hs-adres');
  await olc(a, '06profil');
  await a.keyboard.press('Escape');

  // ---- log out, removing this device's data
  await git(a, 'hesap');
  await a.$eval('#hs-cikis', (e) => e.click());
  await a.waitForSelector('dialog [data-silsin]');
  await olc(a, '07cikis');
  await Promise.all([a.waitForNavigation({ waitUntil: 'networkidle2' }), a.click('dialog [data-silsin]')]);
  y = await yerel(a);
  if (y.d?.gecmis?.length || y.m) de('data or session left after log-out', JSON.stringify(y).slice(0, 200));

  // ---- log in again: it comes back
  await gir(a, 'giris');
  await a.waitForSelector('#hs-durum', { timeout: 20000 });
  await bek(500);
  y = await yerel(a);
  if (y.d?.gecmis?.length !== 1 || y.d.gecmis[0].t !== t1) de('the log did not come back', JSON.stringify(y.d?.gecmis));
  if (!y.d?.tanis) de('the welcome screen would show again');

  // ---- device B: its own log, then log in: both are kept
  const bb = await sayfa('dark');
  await bb.goto(U, { waitUntil: 'networkidle2' });
  const tB = Date.now() - 3 * 86400000;
  await bb.evaluate(
    (t) =>
      localStorage.setItem(
        'kd-site',
        JSON.stringify({
          kim: 'kiz',
          tanis: true,
          gecmis: [{ t, sn: 1800, ad: 'B cihazı', gun: -1, not: '', har: [{ h: 'squat', set: [{ kg: '60', t: '5', kal: null }] }], rekor: [], serbest: true }],
          kilo: [{ t, kg: 80 }],
          degisti: t,
        }),
      ),
    tB,
  );
  await bb.reload({ waitUntil: 'networkidle2' });
  await gir(bb, 'giris');
  await bb.waitForSelector('#hs-durum', { timeout: 20000 });
  await esit(bb);
  y = await yerel(bb);
  const ts = (l) => (l || []).map((x) => x.t).join();
  if (ts(y.d.gecmis) !== [tB, t1].join()) de('B: merged log', ts(y.d.gecmis));
  if (y.d.kilo?.length !== 1) de('B: body weight lost');
  s = await sunucu(bb);
  if (ts(s.veri.gecmis) !== [tB, t1].join()) de('server after B', ts(s.veri.gecmis));

  // ---- A writes on its stale copy: 409, merged, sent again
  const once = (await yerel(a)).m.surum;
  await hizli(a, 'curl', '15', '8');
  await esit(a);
  y = await yerel(a);
  if (!(y.m.surum > once + 1)) de('A did not go through a conflict', once, y.m.surum);
  if (ts(y.d.gecmis) !== [tB, t1].join()) de('A after the conflict', ts(y.d.gecmis));
  s = await sunucu(a);
  if (ts(s.veri.gecmis) !== [tB, t1].join() || s.veri.gecmis[1].har[0].set.length !== 6) de('server after the conflict', JSON.stringify(s.veri.gecmis).slice(0, 300));
  if (s.veri.kilo?.length !== 1) de('server lost the body weight');
  // B opens again and gets A's sets
  await bb.reload({ waitUntil: 'networkidle2' });
  await bb.waitForFunction(() => JSON.parse(localStorage.getItem('kd-site')).gecmis.some((x) => x.har[0].set.length === 6), { timeout: 15000 }).catch(() => de('B did not get A’s sets'));

  // ---- a password change closes B; deleting the account
  await git(a, 'hesap');
  await a.$eval('#hs-sifre-d', (e) => e.click());
  await a.waitForSelector('dialog #hs-eski');
  await olc(a, '08sifre');
  await a.type('dialog #hs-eski', SF);
  await a.type('dialog #hs-yeni', SF + '-yeni');
  await a.$eval('dialog [type="submit"]', (e) => e.click());
  await a.waitForFunction(() => !document.querySelector('dialog') && /değişti/.test(document.body.textContent), { timeout: 15000 }).catch(() => de('password change'));
  await bb.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await git(bb, 'gelisim');
  await git(bb, 'hesap');
  await bb
    .evaluate(() => fetch('/api/veri', { headers: { authorization: 'Bearer ' + JSON.parse(localStorage.getItem('kd-hesap')).token } }).then((r) => r.status))
    .then((k) => k !== 401 && de('B still in after the password change', k));
  await a.$eval('#hs-sil', (e) => e.click());
  await a.waitForSelector('dialog #hs-onay');
  await olc(a, '09sil');
  await a.type('dialog #hs-onay', SF + '-yeni');
  await a.$eval('dialog [type="submit"]', (e) => e.click());
  await a.waitForFunction(() => !document.querySelector('dialog') && /silindi/.test(document.body.textContent), { timeout: 15000 }).catch(() => de('delete'));
  y = await yerel(a);
  if (y.m) de('session kept after delete');
  if (!y.d?.gecmis?.length) de('the device’s log should stay after deleting the account');
  const k = await a.evaluate(
    (ep, sf) => fetch('/api/giris', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ eposta: ep, sifre: sf }) }).then((r) => r.status),
    EP,
    SF + '-yeni',
  );
  if (k !== 401) de('account still there', k);
  await olc(a, '10silindi');

  await b.close();
  console.log(hata ? `${hata} failed` : 'hesap e2e all ok');
  process.exit(hata ? 1 : 0);
})();
