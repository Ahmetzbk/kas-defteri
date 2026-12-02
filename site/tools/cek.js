// node tools/cek.js <out dir> : pictures of the mascot page (tools/sun.js 8791 maskot must run)
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
(async () => {
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  p.on('console', (e) => e.type() === 'error' && console.log(e.text()));
  for (const [ad, w, h] of [['tel', 390, 844], ['pc', 1200, 900]]) {
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('http://127.0.0.1:8791/?kim=' + (process.argv[3] || 'boga'), { waitUntil: 'networkidle2' });
    await p.waitForSelector('[data-hazir]');
    for (const [v, a] of ad === 'tel' ? [['tam', 0.45]] : [['tam', 0.5], ['tam', 0], ['tam', 3.14], ['tam', 1.57], ['tam', 3.6], ['el', 0], ['el', 1.2], ['yuz', 0.4], ['yuz', 0], ['yuz', 1.4]]) {
      await p.evaluate((x, y) => bak(x, y), v, a);
      await new Promise((r) => setTimeout(r, 900));
      await p.screenshot({ path: process.argv[2] + '/' + ad + '-' + v + a + '.png' });
    }
  }
  await b.close();
})();
