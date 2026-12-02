// node tools/kapak.cjs <dir> [what] : the cards' pictures as png, then python tools/kirp.py <dir>   (node tools/sun.js 8792 deneme must run)
// what: "kas" the standing figure with each muscle lit, "durus", or move names with commas; nothing = the moves
const pup = (() => {
  try {
    return require('puppeteer-core');
  } catch {
    return require('../../../tengri-alplari/node_modules/puppeteer-core');
  }
})();
const D = { squat: [0.85, 0.75], pulldown: [0.75, 2.5], lateral: [1, 0.3], curl: [0.85, 0.5], press: [0.75, 0.4], rdl: [0.9, 1.1], goblet: [0.85, 0.6], rdl_db: [0.9, 1.1], bench_db: [0.55, 0.9], sinav: [0.35, 1.0], cable_row: [0.9, 1.5], pushdown: [0.75, 1.0] };
const ARKA = [5, 8, 9, 12, 13, 14, 15, 16, 20, 21, 24, 26, 27];
(async () => {
  const { HAREKETLER, KAS } = await import('../src/veri.js');
  const b = await pup.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = await b.newPage();
  await p.setViewport({ width: 560, height: 560, deviceScaleFactor: 2 });
  await p.goto('http://127.0.0.1:8792/', { waitUntil: 'networkidle2' });
  await p.evaluate(() => (S.st.gozAcik = true));
  await p.addStyleTag({ content: 'html,body{background:transparent!important}' });
  const own = await p.evaluate(() => Object.fromEntries(Object.entries(window.HAREKET || {}).map(([k, v]) => [k, v.kapak || null])));
  const ne = process.argv[3] || 'hepsi';
  const is = []; // [file name, move or null, light, d, angle]
  if (ne === 'kas') for (const k of Object.keys(KAS)) is.push(['kas' + k, null, { [k]: 1 }, 0, ARKA.includes(+k) ? 2.75 : 0.35]);
  else if (ne === 'durus') is.push(['durus', null, {}, 0, 0.5]);
  else for (const h of ne === 'hepsi' ? Object.keys(own) : ne.split(',')) { const [d, a] = D[h] || own[h] || [0.8, 0.8]; is.push([h, h, HAREKETLER[h]?.k || {}, d, a]); }
  for (const kim of ['boga', 'kiz']) {
    for (const [ad, h, pay, d, a] of is) {
      await p.evaluate((k, x, y) => S.goster(k, x, y), kim, h, pay);
      await p.evaluate((x, y, z) => {
        S.st.bosKas = z;
        S.bak(x);
        S.st.elle = y;
      }, a, d, h ? 0 : 1);
      await new Promise((r) => setTimeout(r, 1200));
      await p.screenshot({ path: `${process.argv[2]}/k-${kim}-${ad}.png`, omitBackground: true });
    }
  }
  await b.close();
})();
