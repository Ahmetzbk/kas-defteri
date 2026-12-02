/* Serves the page locally inside the same skeleton the artifact gets: node tools/sun.js [port] */
const http = require('http');
const fs = require('fs');
const path = require('path');
const K = path.join(__dirname, '..');
const T = { '.js': 'text/javascript', '.webp': 'image/webp', '.html': 'text/html; charset=utf-8' };
const BAS =
  '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>';
http
  .createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    if (u === '/') return r.writeHead(200, { 'content-type': T['.html'] }).end(BAS + fs.readFileSync(path.join(K, (process.argv[3] || 'index') + '.html'), 'utf8') + '</body></html>');
    const f = path.join(K, u);
    if (!f.startsWith(K) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
    r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }).end(fs.readFileSync(f));
  })
  .listen(+process.argv[2] || 8791, '127.0.0.1');
