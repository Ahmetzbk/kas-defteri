// node tools/film.cjs <dir> <moves> [boga|kiz|both] : a small strip of each move (d 0, .5, 1 from its own camera, and d 1 from the side) to look at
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
  await p.setViewport({ width: 340, height: 340 });
  await p.goto('http://127.0.0.1:8792/', { waitUntil: 'networkidle2' });
  await p.evaluate(() => (S.st.gozAcik = true));
  const { HAREKETLER } = await import('../src/veri.js');
  const l = process.argv[3] === 'hepsi' ? await p.evaluate(() => Object.keys(HAREKET)) : process.argv[3].split(',');
  for (const kim of process.argv[4] === 'boga' ? ['boga'] : process.argv[4] === 'kiz' ? ['kiz'] : ['boga', 'kiz'])
    for (const h of l) {
      await p.evaluate((k, x, y) => S.goster(k, x, y), kim, h, HAREKETLER[h]?.k || {});
      let i = 0;
      for (const [d, a] of [[0, null], [0.5, null], [1, null], [0, 1.57], [1, 1.57]]) {
        await p.evaluate((x, y) => { S.bak(x); S.st.elle = y; }, a, d);
        await new Promise((r) => setTimeout(r, i ? 250 : 700));
        await p.screenshot({ path: `${process.argv[2]}/f-${kim}-${h}-${i++}.png` });
      }
    }
  await b.close();
})();
