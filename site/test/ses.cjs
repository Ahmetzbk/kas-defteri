/* Voice in the food input, with a stand-in recogniser (a test cannot speak): the button shows, listens, puts what was
   heard in the box, the preview reads it; an error puts the box back; no button when the browser has no recogniser.
   node test/ses.cjs [shots dir]   (node tools/sun.js 8793 index must run) */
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
/* the stand-in: window.__soyle(text, final) gives a result, window.__hata(code) an error; both end the listening */
const SAHTE = () => {
  class Sahte {
    start() {
      window.__r = this;
      window.__basladi = (window.__basladi || 0) + 1;
    }
    stop() {
      this.onend?.();
    }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = Sahte;
  const sonuc = (t, kesin) => {
    const x = [{ transcript: t }];
    x.isFinal = kesin;
    return x;
  };
  window.__soyle = (t, kesin = true) => {
    window.__r.onresult?.({ results: [sonuc(t, kesin)] });
    if (kesin) window.__r.onend?.();
  };
  window.__hata = (c) => {
    window.__r.onerror?.({ error: c });
    window.__r.onend?.();
  };
};

(async () => {
  const b = await pup.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu'],
  });
  const sayfa = async (w, sahte) => {
    const c = await b.createBrowserContext();
    const p = await c.newPage();
    p.on('pageerror', (e) => de(w, 'page', e.message));
    if (sahte) await p.evaluateOnNewDocument(SAHTE);
    else
      await p.evaluateOnNewDocument(() => {
        delete window.webkitSpeechRecognition;
        delete window.SpeechRecognition;
      });
    await p.setViewport({
      width: w,
      height: 780,
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    await p.goto(U, { waitUntil: 'networkidle2' });
    await p.evaluate(() =>
      localStorage.setItem(
        'kd-site',
        JSON.stringify({
          kim: 'boga',
          tanis: true,
          gecmis: [],
          kilo: [],
          hnot: {},
        }),
      ),
    );
    await p.goto(U + '#beslenme', { waitUntil: 'networkidle2' });
    await bek(500);
    return p;
  };
  const yazi = (p, s) => p.$eval(s, (x) => x.textContent.replace(/\s+/g, ' ').trim());

  for (const w of [360, 390]) {
    const p = await sayfa(w, true);
    const mik = await p.$('main .bsl-mik');
    if (!mik) {
      de(w, 'no microphone button');
      continue;
    }
    const kutu = await p.evaluate(() => {
      const r = document.querySelector('main .bsl-satir').getBoundingClientRect();
      const m = document.querySelector('main .bsl-mik').getBoundingClientRect();
      const i = document.querySelector('main .bsl-satir input').getBoundingClientRect();
      return { sag: r.right, mSag: m.right, mH: m.height, iW: i.width };
    });
    if (kutu.mH < 44) de(w, 'microphone smaller than 44 px', kutu.mH);
    if (kutu.iW < 120) de(w, 'input too narrow beside the buttons', kutu.iW);
    await p.$eval('main .bsl-satir input', (x) => (x.value = '1 muz'));
    await p.$eval('main .bsl-mik', (x) => x.click());
    if ((await p.$eval('main .bsl-mik', (x) => x.getAttribute('aria-pressed'))) !== 'true') de(w, 'not pressed while listening');
    if (!/Dinliyorum/.test(await yazi(p, 'main .bsl-durum'))) de(w, 'no listening line');
    await p.evaluate(() => window.__soyle('iki yumurta', false));
    const ara = await p.$eval('main .bsl-satir input', (x) => x.value);
    if (ara !== '1 muz, iki yumurta') de(w, 'interim text', ara);
    await p.evaluate(() => window.__soyle('iki yumurta yüz elli gram tavuk göğsü'));
    await bek(150);
    const son = await p.$eval('main .bsl-satir input', (x) => x.value);
    if (son !== '1 muz, iki yumurta yüz elli gram tavuk göğsü') de(w, 'final text', son);
    const adlar = await p.$$eval('main .bsl-o .bsl-o1 b', (l) => l.map((x) => x.textContent));
    if (adlar.length !== 3 || !/Muz/.test(adlar[0]) || !/Yumurta/.test(adlar[1]) || !/Tavuk göğsü/.test(adlar[2])) de(w, 'preview', adlar);
    if ((await p.$eval('main .bsl-mik', (x) => x.getAttribute('aria-pressed'))) !== 'false') de(w, 'still pressed after');
    if (cik) await p.screenshot({ path: path.join(cik, `ses-${w}.png`) });
    /* add it, as a person would */
    await p.$eval('main .bsl-gir', (f) => f.requestSubmit());
    await bek(300);
    const D = await p.evaluate(() => JSON.parse(localStorage.getItem('kd-site')));
    const gun = Object.values(D.yemek || {})[0] || [];
    if (gun.length !== 3) de(w, 'added', gun.length);
    /* an error: the box goes back to what was there */
    await p.$eval('main .bsl-satir input', (x) => ((x.value = 'çay'), x.dispatchEvent(new Event('input'))));
    await p.$eval('main .bsl-mik', (x) => x.click());
    await p.evaluate(() => window.__hata('not-allowed'));
    await bek(100);
    if ((await p.$eval('main .bsl-satir input', (x) => x.value)) !== 'çay') de(w, 'box not restored after an error');
    if (!/izin/.test(await yazi(p, 'main .bsl-durum'))) de(w, 'no permission message');
    /* a second press while listening stops it */
    await p.$eval('main .bsl-mik', (x) => x.click());
    await p.$eval('main .bsl-mik', (x) => x.click());
    if ((await p.$eval('main .bsl-mik', (x) => x.getAttribute('aria-pressed'))) !== 'false') de(w, 'second press did not stop');
    /* the Bugün card has it too */
    await p.evaluate(() => (location.hash = '#bugun'));
    await bek(600);
    if (!(await p.$('main .bsl-kart .bsl-mik, main .bsl-gir.kucuk .bsl-mik'))) de(w, 'no microphone on the Bugün card');
    else if (cik) {
      const k = await p.$('main .bsl-gir.kucuk');
      await k.screenshot({ path: path.join(cik, `ses-bugun-${w}.png`) });
    }
    await p.browserContext().close();
  }
  /* no recogniser: no button, the old hint */
  const p = await sayfa(390, false);
  if (await p.$('main .bsl-mik')) de('a microphone without a recogniser');
  if (!/Virgülle ayır/.test(await yazi(p, 'main .bsl-ip'))) de('hint without a recogniser');
  await b.close();
  console.log(hata ? `${hata} failed` : 'ses: all ok');
  process.exit(hata ? 1 : 0);
})();
