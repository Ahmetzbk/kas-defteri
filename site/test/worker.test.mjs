// node test/worker.test.mjs : the Worker's rules, against a fake D1
import assert from 'node:assert/strict';
import w, { OLAYLAR, GUNLUK_GORUS, GUNLUK_HATA, esit, hataTemiz } from '../worker/kas.js';

const gun = new Date().toISOString().slice(0, 10);
const yeniDB = () => {
  const sayac = new Map();
  const gorus = [];
  return {
    sayac,
    gorus,
    prepare(sql) {
      return {
        bind: (...a) => ({
          run: async () => {
            if (/INSERT INTO sayac/.test(sql)) sayac.set(a[0] + '|' + a[1], (sayac.get(a[0] + '|' + a[1]) || 0) + 1);
            else if (/INSERT INTO gorus/.test(sql)) gorus.push({ gun: a[0], puan: a[1], metin: a[2], ekran: a[3], en: a[4] });
          },
          first: async () => ({ c: gorus.filter((g) => g.gun === a[0]).length }),
        }),
        all: async () => ({ results: /FROM sayac/.test(sql) ? [...sayac].map(([k, n]) => ({ gun: k.split('|')[0], ad: k.split('|')[1], n })) : gorus }),
      };
    },
  };
};
const O = 'https://kas.example';
const post = (yol, v, ek = {}) => w.fetch(new Request(O + yol, { method: 'POST', headers: { origin: O, 'content-type': 'application/json', ...ek }, body: typeof v === 'string' ? v : JSON.stringify(v) }), env);
let env = { DB: yeniDB(), RAPOR: 'gizli', ASSETS: { fetch: async () => new Response('dosya') } };
const kod = async (p) => (await p).status;

assert.equal(await kod(post('/olay', { ad: 'ac' })), 204);
assert.equal(await kod(post('/olay', { ad: 'ac' })), 204);
assert.equal(env.DB.sayac.get(gun + '|ac'), 2, 'counter goes up');
for (const ad of OLAYLAR) assert.equal(await kod(post('/olay', { ad })), 204);
assert.equal(await kod(post('/olay', { ad: 'baska' })), 400, 'unknown name');
assert.equal(await kod(post('/olay', { ad: 'ac', ip: '1.2.3.4' })), 204);
assert.deepEqual([...env.DB.sayac.keys()].every((k) => k.split('|').length === 2), true);
assert.equal(await kod(post('/olay', 'x{')), 400, 'not JSON');
assert.equal(await kod(post('/olay', { ad: 'ac' }, { 'content-type': 'text/plain' })), 415);
assert.equal(await kod(post('/olay', { ad: 'ac' }, { origin: 'https://baska.example' })), 403, 'other origin');
assert.equal(await kod(post('/olay', { ad: 'x'.repeat(900) })), 413, 'too big');
assert.equal(await kod(w.fetch(new Request(O + '/olay'), env)), 405);

assert.equal(await kod(post('/gorus', { puan: 4, metin: '  güzel\u0000 ', ekran: 'Gizlilik!', en: 390 })), 204);
assert.deepEqual(env.DB.gorus[0], { gun, puan: 4, metin: 'güzel', ekran: 'gizlilik', en: 390 });
assert.equal(await kod(post('/gorus', { puan: 0, metin: 'a' })), 400);
assert.equal(await kod(post('/gorus', { puan: 6 })), 400);
assert.equal(await kod(post('/gorus', { puan: '5' })), 400);
await post('/gorus', { puan: 5, metin: 'a'.repeat(3000) });
assert.equal(env.DB.gorus[1].metin.length, 600, 'text cut to 600');
assert.equal(Object.keys(env.DB.gorus[1]).sort().join(), 'ekran,en,gun,metin,puan', 'only these are stored');
while (env.DB.gorus.length < GUNLUK_GORUS) env.DB.gorus.push({ gun });
assert.equal(await kod(post('/gorus', { puan: 3 })), 429, 'daily cap');

const rp = (k) => w.fetch(new Request(O + '/rapor' + (k ? '?k=' + k : '')), env);
assert.equal((await rp()).status, 404);
assert.equal((await rp('yanlis')).status, 404);
const j = await (await rp('gizli')).json();
assert.ok(j.sayac.length && j.gorus.length);
assert.equal(esit('abc', 'abc'), true);
assert.equal(esit('abc', 'abd'), false);
assert.equal(esit('abc', 'abcd'), false);
assert.equal((await w.fetch(new Request(O + '/'), env)).status, 200, 'static files pass through');

/* errors: one row a day per message and place, with a count; nothing personal survives */
{
  const rows = new Map();
  const DB = {
    prepare(sql) {
      return {
        bind: (...a) => ({
          run: async () => {
            const k = a[0] + '|' + a[1] + '|' + a[2];
            if (/^UPDATE hata/.test(sql)) {
              if (!rows.has(k)) return { meta: { changes: 0 } };
              rows.get(k).n++;
              return { meta: { changes: 1 } };
            }
            if (/INSERT INTO hata/.test(sql)) rows.set(k, { gun: a[0], mesaj: a[1], yer: a[2], yigin: a[3], ekran: a[4], ortam: a[5], n: 1 });
            return { meta: { changes: 1 } };
          },
          first: async () => ({ c: [...rows.values()].filter((r) => r.gun === a[0]).length }),
        }),
      };
    },
  };
  const e2 = { DB, ASSETS: env.ASSETS };
  const hp = (v, ek = {}) => w.fetch(new Request(O + '/hata', { method: 'POST', headers: { origin: O, 'content-type': 'application/json', ...ek }, body: JSON.stringify(v) }), e2);
  const h = { m: "TypeError: x is undefined for ali@example.com", y: 'https://kas.example/js/app.js?v=3:1:2345', s: 'at f (https://kas.example/js/app.js:1:2345)', e: '#Antrenman', o: 'app' };
  assert.equal((await hp(h)).status, 204);
  assert.equal((await hp(h)).status, 204);
  assert.equal(rows.size, 1, 'the same error is one row');
  const r = [...rows.values()][0];
  assert.equal(r.n, 2);
  assert.equal(r.mesaj, 'TypeError: x is undefined for <e>');
  assert.equal(r.yer, '/js/app.js:1:2345');
  assert.equal(r.ekran, 'antrenman');
  assert.equal(r.ortam, 'app');
  assert.equal(hataTemiz('id 12345678 at capacitor://localhost/x#a', 99), 'id <n> at /x');
  assert.equal((await hp({ m: '' })).status, 400);
  assert.equal((await hp(h, { origin: 'https://baska.example' })).status, 403);
  for (let i = 0; i < GUNLUK_HATA + 5; i++) await hp({ m: 'e' + i });
  assert.equal(rows.size, GUNLUK_HATA, 'a daily cap');
  assert.equal((await w.fetch(new Request(O + '/hata'), e2)).status, 405);
  /* the app may send it across origins; the owner's report never answers another origin */
  const pre = await w.fetch(new Request(O + '/hata', { method: 'OPTIONS', headers: { origin: 'https://localhost' } }), e2);
  assert.equal(pre.headers.get('access-control-allow-origin'), 'https://localhost');
  const rap = await w.fetch(new Request(O + '/rapor?k=x', { headers: { origin: 'https://localhost' } }), e2);
  assert.equal(rap.headers.get('access-control-allow-origin'), null);
  assert.equal((await w.fetch(new Request(O + '/x', { method: 'OPTIONS', headers: { origin: 'http://localhost' } }), e2)).status !== 204, true);
}

env = { ASSETS: env.ASSETS }; // no DB: nothing happens
assert.equal(await kod(post('/olay', { ad: 'ac' })), 204);
assert.equal(await kod(post('/gorus', { puan: 3 })), 204);
assert.equal((await rp('gizli')).status, 404);
console.log('worker ok');
