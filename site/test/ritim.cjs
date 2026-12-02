/* Voice tempo in the session: chip, cues in order, silence while resting, choice kept.
   node test/ritim.cjs  (needs the site on 127.0.0.1:8793) */
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const bek = (ms) => new Promise((r) => setTimeout(r, ms));
const URL0 = 'http://127.0.0.1:8793/';
let hata = 0;
const de = (...x) => {
  hata++;
  console.log('FAIL', ...x);
};
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage();
  p.on('pageerror', (e) => de('page', e.message));
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await p.evaluateOnNewDocument(() => {
    window.__ses = [];
    const fake = { getVoices: () => [{ lang: 'tr-TR', name: 'fake' }], speak: (u) => window.__ses.push(u.text.trim()), cancel() {}, speaking: false };
    Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
    window.SpeechSynthesisUtterance = function (t) {
      this.text = t;
    };
  });
  await p.goto(URL0, { waitUntil: 'networkidle2' });
  await p.evaluate(async () => {
    const { programKur } = await import('/src/program.js');
    const d = { kim: 'kiz', tanis: true, prog: programKur({ seviye: 1, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] }), sira: 0, kilo: [], gecmis: [] };
    d.prog.gunler[0].har[0].h = 'squat';
    localStorage.setItem('kd-site', JSON.stringify(d));
  });
  await p.reload({ waitUntil: 'networkidle2' });
  await p.evaluate(() => (location.hash = '#antrenman'));
  await p.waitForSelector('#nasil');
  if (!(await p.$('#ritim'))) return fin(b, de('no chip for squat'));
  if ((await p.$eval('#ritim', (e) => e.getAttribute('aria-pressed'))) !== 'false') de('chip should start off');
  await bek(1500);
  if ((await p.evaluate(() => window.__ses.length)) !== 0) de('spoke while off');
  await p.evaluate(() => document.querySelector('#ritim').scrollIntoView({ block: 'center' }));
  await p.click('#ritim');
  if ((await p.$eval('#ritim', (e) => e.getAttribute('aria-pressed'))) !== 'true') de('chip did not turn on');
  await p.evaluate(() => (window.__ses.length = 0));
  await bek(7000);
  const ses = await p.evaluate(() => window.__ses.slice());
  console.log('cues:', ses.join(' | '));
  if (ses.length < 3) de('too few cues', ses.length);
  const sira = ['iniş', 'dip', 'kalkış', 'üstte'];
  for (let i = 1; i < ses.length; i++) {
    const a = sira.indexOf(ses[i - 1]);
    const k = sira.indexOf(ses[i]);
    /* a phase under 0.4 s (the squat's dip) is skipped, so a step is 1 or 2 ahead */
    if (a < 0 || k < 0 || ![1, 2].includes((k - a + 4) % 4)) de('order broken at', i, ses[i - 1], '->', ses[i]);
  }
  /* rest: finish a set */
  await p.$eval('#g-t', (e) => (e.value = '8'));
  await p.evaluate(() => document.querySelector('#g-t').dispatchEvent(new Event('input')));
  await p.click('#bit');
  await p.waitForSelector('#din');
  await bek(300);
  await p.evaluate(() => (window.__ses.length = 0));
  await bek(3000);
  const dinlenme = await p.evaluate(() => window.__ses.slice());
  if (dinlenme.length) de('spoke while resting', dinlenme);
  /* kept across a reload */
  await p.reload({ waitUntil: 'networkidle2' });
  await p.waitForSelector('#nasil');
  if ((await p.$eval('#ritim', (e) => e.getAttribute('aria-pressed'))) !== 'true') de('choice lost after reload');
  /* leaving the screen: silent */
  await p.evaluate(() => (location.hash = '#bugun'));
  await bek(500);
  await p.evaluate(() => (window.__ses.length = 0));
  await bek(2500);
  if ((await p.evaluate(() => window.__ses.length)) !== 0) de('spoke after leaving the session');
  await fin(b);
})();
async function fin(b) {
  await b.close();
  console.log(hata ? `${hata} FAIL` : 'all ok');
  process.exit(hata ? 1 : 0);
}
