/* Serves the page locally inside the same skeleton the artifact gets: node tools/sun.js [port] [page]
   /api/* is answered by the real Worker (worker/kas.js) on a D1 made on node:sqlite (tools/d1.mjs): in memory, so it
   starts empty each run, or in a file when KD_D1=<path> is set. /yz/* too: with KD_YZ=sahte it answers with canned
   AI replies (tools/yzsahte.mjs), no key and no cost; else it is off. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const K = path.join(__dirname, '..');
const T = { '.js': 'text/javascript', '.webp': 'image/webp', '.html': 'text/html; charset=utf-8' };
const BAS =
  '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>';
let api = null;
const apiAl = () =>
  (api ||= Promise.all([import('../worker/kas.js'), import('./d1.mjs'), import('../worker/yz.js'), import('./yzsahte.mjs')]).then(([w, d, y, s]) => {
    if (process.env.KD_YZ === 'sahte') y.yzAyar.cagir = s.sahteCagir;
    return { w: w.default, env: { DB: d.sahteD1(process.env.KD_D1 || ':memory:'), ...(process.env.KD_YZ === 'sahte' ? { ANTHROPIC_API_KEY: 'sahte' } : {}), ...(process.env.GEMINI_API_KEY ? { GEMINI_API_KEY: process.env.GEMINI_API_KEY } : {}) } };
  }));
function apiCevap(q, r) {
  const g = [];
  q.on('data', (c) => g.push(c));
  q.on('end', async () => {
    try {
      const { w, env } = await apiAl();
      const h = { 'cf-connecting-ip': q.socket.remoteAddress || '' };
      for (const k of ['origin', 'content-type', 'content-length', 'authorization']) if (q.headers[k]) h[k] = q.headers[k];
      const y = await w.fetch(new Request('http://' + q.headers.host + q.url, { method: q.method, headers: h, body: ['GET', 'HEAD'].includes(q.method) ? undefined : Buffer.concat(g) }), env);
      r.writeHead(y.status, Object.fromEntries(y.headers)).end(Buffer.from(await y.arrayBuffer()));
    } catch (e) {
      console.error(e);
      r.writeHead(500).end();
    }
  });
}
http
  .createServer((q, r) => {
    if (q.url.startsWith('/api/') || q.url.startsWith('/yz/')) return apiCevap(q, r);
    const u = decodeURIComponent(q.url.split('?')[0]);
    if (u === '/') return r.writeHead(200, { 'content-type': T['.html'] }).end(BAS + fs.readFileSync(path.join(K, (process.argv[3] || 'index') + '.html'), 'utf8') + '</body></html>');
    const f = path.join(K, u);
    if (!f.startsWith(K) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
    r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }).end(fs.readFileSync(f));
  })
  .listen(+process.argv[2] || 8791, '127.0.0.1');
