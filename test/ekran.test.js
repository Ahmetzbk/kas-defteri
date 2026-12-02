/* Screens on a real browser: node test/ekran.test.js <puppeteer-core dir> <out dir>  (tools/sun.js must run)
   Checks: no page error, no sideways scroll, targets big enough, a whole session logged end to end. */
const pup = require(process.argv[2]);
const out = process.argv[3];
const H = require('../js/hesap.js');
let hata = 0;
const ok = (ad, x) => {
  if (!x) hata++;
  console.log((x ? 'ok   ' : 'FAIL ') + ad);
};
/* eight invented weeks, for the test only */
function kayit() {
  const seans = {};
  const olcum = {};
  const t0 = H.iso(new Date());
  let g = 0;
  let i = 0;
  const kg = {};
  const rp = {};
  for (let d = 56; d >= 1; d--) {
    const t = H.gunEkle(t0, -d);
    const gun = PROGRAM.gunler[g];
    if (!gun.off) {
      const har = gun.har
        .filter((x) => !x.o)
        .map((x) => {
          const h = HAREKETLER[x.h];
          kg[x.h] = kg[x.h] || (h.tip === 'b' ? 50 : 20);
          rp[x.h] = rp[x.h] ?? x.a;
          const set = Array.from({ length: x.s }, (_, q) => ({ kg: kg[x.h], rep: Math.max(1, (rp[x.h] - (q > 1 ? 1 : 0)) * (h.cift ? 2 : 1)), rir: q === x.s - 1 && x.r === 'F' ? 0 : 1, ok: true }));
          if (x.h !== 'leg_curl') rp[x.h]++;
          if (rp[x.h] > x.b + 1) {
            rp[x.h] = x.a;
            kg[x.h] += h.adim;
          }
          return { h: x.h, a: x.a, b: x.b, r: x.r, s: x.s, set, ...(x.ss ? { ss: true } : {}) };
        });
      const id = 's' + i++;
      const bas = new Date(t + 'T18:00').getTime();
      seans[id] = { tarih: t, bas, son: bas + 4e6, gun: g, ad: gun.ad, mod: '', bitti: true, kardiyo: g === 2 || g === 6 ? 0 : 25, not: '', har, g: bas };
    }
    g = (g + 1) % 8;
    if (d % 2 === 0) olcum[t] = { tarih: t, kilo: H.yuv(88 - (56 - d) * 0.055 + (d % 3) * 0.2, 1), ...(d % 28 === 0 ? { bel: 97 - (56 - d) / 20, kol: 37, omuz: 121, gogus: 104 } : {}), g: 1 };
  }
  return { d: { ayar: {}, seans, olcum }, bek: {} };
}
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  for (const [w, h] of [[360, 740], [390, 844], [430, 932], [768, 1024], [1280, 860]]) {
    for (const dolu of [0, 1]) {
      const c = await b.createBrowserContext();
      const p = await c.newPage();
      const er = [];
      p.on('pageerror', (e) => er.push(e.message));
      await p.setViewport({ width: w, height: h, deviceScaleFactor: w < 700 ? 2 : 1, isMobile: w < 700, hasTouch: w < 700 });
      if (dolu)
        await p.evaluateOnNewDocument((k) => {
          if (!localStorage.getItem('kasdefteri-v1')) localStorage.setItem('kasdefteri-v1', k);
        }, JSON.stringify(kayit()));
      await p.goto('http://127.0.0.1:8790/', { waitUntil: 'networkidle2' });
      await p.waitForSelector('.vucut.hazir');
      const ad = w + (dolu ? 'd' : 'b');
      const bak = async (n) => {
        const r = await p.evaluate(() => {
          const kucuk = [];
          const tas = [];
          for (const e of document.querySelectorAll('button,input,select,summary')) {
            const q = e.getBoundingClientRect();
            if (!q.width || e.closest('[hidden]') || e.readOnly) continue;
            if (q.height < 35.5 || q.width < 36) kucuk.push((e.dataset.e || e.id) + ' ' + Math.round(q.width) + 'x' + Math.round(q.height));
            if (!e.closest('.kayan,.tab') && (q.left < -1 || q.right > innerWidth + 1)) tas.push(e.dataset.e || e.id);
          }
          return { sx: document.documentElement.scrollWidth - innerWidth, kucuk: [...new Set(kucuk)].slice(0, 6), tas: [...new Set(tas)].slice(0, 6) };
        });
        const iyi = r.sx <= 0 && !r.kucuk.length && !r.tas.length;
        ok(ad + ' ' + n + (iyi ? '' : ' ' + JSON.stringify(r)), iyi);
        if (w === 390 || w === 1280) await p.screenshot({ path: out + '/' + ad + '-' + n + '.png', fullPage: !/yaprak|ilk|sure/.test(n) });
      };
      const bas = (s) =>
        p.evaluate((q) => {
          const e = document.querySelector(q);
          if (!e) throw Error('no ' + q);
          e.click();
        }, s);
      await new Promise((r) => setTimeout(r, 400));
      await bak('ilk');
      /* the figure: a finger on a muscle opens that muscle, on both views; a drag turns it */
      const dokun = async (i, fx, fy) => {
        const q = await p.evaluate((n) => { scrollTo(0, 0); const r = document.querySelectorAll('.vucut canvas')[n].getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }, i);
        const X = q[0] + q[2] * fx, Y = q[1] + q[3] * fy;
        if (Y > h - 70) return 'below';
        await p.mouse.click(X, Y);
        const t = await p.evaluate(() => { const e = document.querySelector('.yaprak h2'); const x = e ? e.textContent : ''; if (e) kapat(); return x; });
        return t;
      };
      const yer = [[0, 0.42, 0.24, 'Orta-alt göğüs'], [0, 0.46, 0.4, 'Karın'], [0, 0.214, 0.215, 'Yan omuz'], [1, 0.5, 0.16, 'Üst trapez'], [1, 0.47, 0.25, 'Orta sırt'], [1, 0.5, 0.4, 'Bel'], [1, 0.4, 0.52, 'Kalça'], [1, 0.42, 0.64, 'Arka bacak'], [1, 0.42, 0.78, 'Baldır, dış']];
      for (const [i, x, y, m] of yer) {
        const t = await dokun(i, x, y);
        if (t !== 'below') ok(ad + ' tap ' + m + (t === m ? '' : ' got ' + t), t === m);
      }
      await p.mouse.move(w * 0.3 > 400 ? 250 : w * 0.3, 360);
      await p.mouse.down();
      await p.mouse.move(w * 0.3 > 400 ? 330 : w * 0.3 + 80, 362, { steps: 6 });
      await p.mouse.up();
      ok(ad + ' drag turns ' + (await p.evaluate(() => govde.aci)), await p.evaluate(() => govde.aci !== 0 && !document.querySelector('.yaprak')));
      if (w === 390 && dolu) { await new Promise((r) => setTimeout(r, 400)); await p.screenshot({ path: out + '/don.png' }); }
      await p.evaluate(() => govde.don(0));
      await bas('[data-e=yorum]');
      await bak('analiz');
      await bas('[data-e=kas][data-v="26"]');
      await bak('kas-yaprak');
      await bas('[data-e=kapat]');
      await bas('[data-e=aralik][data-v=gun]');
      await bak('gun');
      await bas('[data-e=gorunum][data-v=topar]');
      await bak('topar');
      await bas('[data-e=gorunum][data-v=gelisim]');
      await bak('kasgel');
      await bas('[data-e=gorunum][data-v=hacim]');
      for (const s of ['gelisim', 'program', 'olcu', 'antrenman']) {
        await bas('nav [data-v=' + s + ']');
        await bak(s);
      }
      if (dolu) {
        await bas('nav [data-v=gelisim]');
        await bas('#s-gelisim [data-e=har]');
        await bak('har-yaprak');
        await bas('[data-e=kapat]');
        await bas('nav [data-v=antrenman]');
      }
      /* a whole session */
      await bas('#s-antrenman .izg [data-e=basla][data-v="0"]');
      await bak('seans');
      const n = await p.evaluate(() => {
        let k = 0;
        for (let i = 0; i < 60 && document.querySelector('[data-e=setOk]'); i++) {
          document.querySelector('#gkg').value = '42,5';
          document.querySelector('#grep').value = '8';
          document.querySelector('[data-e=setOk]').click();
          k++;
          if (aktif().har.every((x) => x.set.every((y) => y.ok))) break;
        }
        return [k, H.setSay({ har: aktif().har })];
      });
      ok(ad + ' session sets ' + n, n[1] === 19);
      await p.evaluate(() => sureBas(90, 'x'));
      await bak('sure');
      await bas('[data-e=bitir]');
      await bak('bitti-yaprak');
      const s = await p.evaluate(() => {
        const l = biten();
        const x = l[l.length - 1];
        return [H.setSay(x), x.har[0].set[0].kg, JSON.parse(localStorage.getItem('kasdefteri-v1')).d.seans[x.id].bitti];
      });
      ok(ad + ' saved ' + s, s[0] === 19 && s[1] === 42.5 && s[2] === true);
      await bas('[data-e=kapat]');
      await bas('nav [data-v=program]');
      await bas('[data-e=duzen]');
      await bas('[data-e=satirDuz][data-v="0.0"]');
      await bak('satir-yaprak');
      await bas('[data-e=sAdim][data-k=s][data-v="1"]');
      ok(ad + ' program edit', await p.evaluate(() => P.gunler[0].har[0].s === 4 && PROGRAM.gunler[0].har[0].s === 3));
      await bas('[data-e=sDegis]');
      await bak('kutuphane-yaprak');
      await bas('[data-e=yeniHar]');
      await bas('[data-e=yKas][data-v="26"]');
      await p.evaluate(() => {
        const i = document.querySelector('#yad');
        i.value = 'Deneme <b>';
        i.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await bak('yeni-yaprak');
      await bas('[data-e=yKaydet]');
      ok(ad + ' custom exercise', await p.evaluate(() => H.har(P.gunler[0].har[0].h).ad === 'Deneme <b>'));
      await p.reload({ waitUntil: 'networkidle2' });
      ok(ad + ' kept after reload', await p.evaluate(() => H.har(P.gunler[0].har[0].h).ad === 'Deneme <b>'));
      ok(ad + ' no page error ' + er.join(' | '), !er.length);
      await c.close();
    }
  }
  await b.close();
  console.log(hata ? hata + ' FAILED' : 'all ok');
  process.exit(hata ? 1 : 0);
})();
