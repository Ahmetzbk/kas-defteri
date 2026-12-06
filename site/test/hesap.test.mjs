// node test/hesap.test.mjs : the accounts' API (worker/hesap.js through worker/kas.js) against a D1 made on node:sqlite
import assert from 'node:assert/strict';
import w from '../worker/kas.js';
import { DENEME_EN, BOY_VERI, epostaNorm } from '../worker/hesap.js';
import { sahteD1 } from '../tools/d1.mjs';

const O = 'https://kas.example';
const env = { DB: sahteD1() };
const db = env.DB.db;
let ip = '10.0.0.1';
const istek = (yontem, yol, v, { tok, ek = {} } = {}) =>
  w.fetch(
    new Request(O + yol, {
      method: yontem,
      headers: { origin: O, 'content-type': 'application/json', 'cf-connecting-ip': ip, ...(tok ? { authorization: 'Bearer ' + tok } : {}), ...ek },
      body: v === undefined ? undefined : typeof v === 'string' ? v : JSON.stringify(v),
    }),
    env,
  );
const al = (tok) => w.fetch(new Request(O + '/api/veri', { headers: tok ? { authorization: 'Bearer ' + tok } : {} }), env);
const kod = async (p) => (await p).status;
const j = async (p) => {
  const r = await p;
  return { kod: r.status, ...(await r.json()) };
};
const satir = (sql, ...a) => db.prepare(sql).get(...a);

// sign up
assert.equal(epostaNorm('  Ali@Ornek.COM '), 'ali@ornek.com');
assert.equal(epostaNorm('ali@ornek'), null);
assert.equal(epostaNorm('a li@ornek.com'), null);
let r = await j(istek('POST', '/api/kayit', { eposta: '  Deneme@Ornek.Test ', sifre: 'uzun-sifre-1' }));
assert.equal(r.kod, 201);
assert.equal(r.eposta, 'deneme@ornek.test', 'email trimmed and lower case');
assert.match(r.token, /^[A-Za-z0-9_-]{43}$/, '32 bytes, base64url');
let tok = r.token;
const k = satir('SELECT * FROM kullanici');
assert.equal(k.tur, 100000);
assert.equal(Buffer.from(k.tuz, 'base64').length, 16, '16-byte salt');
assert.ok(!JSON.stringify(k).includes('uzun-sifre-1'), 'no password stored');
const o = satir('SELECT * FROM oturum');
assert.ok(o.ozet !== tok && /^[0-9a-f]{64}$/.test(o.ozet), 'only the token hash is stored');
assert.ok(Math.abs(o.bitis - Date.now() - 90 * 86400000) < 60000, '90 days');
assert.equal(await kod(istek('POST', '/api/kayit', { eposta: 'deneme@ornek.test', sifre: 'baska-sifre-9' })), 409, 'duplicate');
assert.equal((await j(istek('POST', '/api/kayit', { eposta: 'DENEME@ornek.test ', sifre: 'baska-sifre-9' }))).hata, 'var');
assert.equal((await j(istek('POST', '/api/kayit', { eposta: 'kotu', sifre: 'uzun-sifre-1' }))).hata, 'eposta');
assert.equal((await j(istek('POST', '/api/kayit', { eposta: 'b@ornek.test', sifre: 'kisa' }))).hata, 'sifre');
assert.equal((await j(istek('POST', '/api/kayit', { eposta: 'b@ornek.test', sifre: 'x'.repeat(129) }))).hata, 'sifre');
assert.equal(await kod(istek('POST', '/api/kayit', { eposta: 'b@ornek.test', sifre: 'x'.repeat(128) })), 201, '128 is allowed');

// bad origin, not JSON, too big, wrong method, unknown path
assert.equal(await kod(istek('POST', '/api/kayit', { eposta: 'c@ornek.test', sifre: 'uzun-sifre-1' }, { ek: { origin: 'https://baska.example' } })), 403, 'other origin');
assert.equal(await kod(w.fetch(new Request(O + '/api/kayit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }), env)), 403, 'no origin');
assert.equal(await kod(istek('POST', '/api/giris', 'x{')), 400);
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'a@b.co', sifre: 'p'.repeat(3000) })), 413);
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'a@b.co' }, { ek: { 'content-type': 'text/plain' } })), 415);
assert.equal(await kod(istek('GET', '/api/giris')), 405);
assert.equal(await kod(istek('GET', '/api/yok')), 404);
assert.equal(satir('SELECT COUNT(*) AS c FROM kullanici').c, 2, 'nothing made by the bad requests');

// log in
ip = '10.0.0.2';
r = await j(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'yanlis-sifre' }));
assert.equal(r.kod, 401);
assert.equal(r.hata, 'giris');
const yok = await j(istek('POST', '/api/giris', { eposta: 'kimse@ornek.test', sifre: 'uzun-sifre-1' }));
assert.deepEqual(yok, r, 'unknown email and wrong password answer the same');
r = await j(istek('POST', '/api/giris', { eposta: ' DENEME@ornek.test', sifre: 'uzun-sifre-1' }));
assert.equal(r.kod, 200);
assert.equal(r.eposta, 'deneme@ornek.test');
const tok2 = r.token;
assert.notEqual(tok2, tok);
assert.equal(satir("SELECT COUNT(*) AS c FROM deneme WHERE anahtar LIKE 'i:%'").c, 2, 'failed tries are counted by IP hash');
assert.ok(!JSON.stringify(db.prepare('SELECT * FROM deneme').all()).includes('10.0.0'), 'no IP stored');

// throttle: per email
ip = '10.0.1.1';
for (let i = 0; i < DENEME_EN; i++) {
  ip = '10.0.1.' + (i + 1); // spread over IPs: the email's count stops it
  assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'b@ornek.test', sifre: 'yanlis-sifre' })), 401);
}
ip = '10.0.2.1';
r = await istek('POST', '/api/giris', { eposta: 'b@ornek.test', sifre: 'x'.repeat(128) });
assert.equal(r.status, 429, 'email stopped after 8, even with the right password');
assert.equal(r.headers.get('retry-after'), '900');
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'uzun-sifre-1' })), 200, 'other emails still fine');
// per IP
ip = '10.0.3.1';
for (let i = 0; i < DENEME_EN; i++) await istek('POST', '/api/giris', { eposta: `yok${i}@ornek.test`, sifre: 'yanlis-sifre' });
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'uzun-sifre-1' })), 429, 'IP stopped after 8');
db.prepare('UPDATE deneme SET t = t - 16 * 60000').run();
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'b@ornek.test', sifre: 'x'.repeat(128) })), 200, 'open again after 15 minutes');
db.prepare('UPDATE deneme SET t = t - 2 * 86400000').run();
await istek('POST', '/api/giris', { eposta: 'b@ornek.test', sifre: 'yanlis-sifre' });
assert.equal(satir('SELECT COUNT(*) AS c FROM deneme').c, 2, 'old rows pruned');
// sign-ups per IP
ip = '10.0.4.1';
for (let i = 0; i < DENEME_EN; i++) assert.equal(await kod(istek('POST', '/api/kayit', { eposta: `yeni${i}@ornek.test`, sifre: 'uzun-sifre-1' })), 201);
assert.equal(await kod(istek('POST', '/api/kayit', { eposta: 'yeni9@ornek.test', sifre: 'uzun-sifre-1' })), 429, 'sign-ups per IP');
ip = '10.0.5.1';

// the data
assert.equal(await kod(al()), 401, 'no token');
assert.equal(await kod(al('x'.repeat(43))), 401, 'unknown token');
assert.deepEqual(await j(al(tok)), { kod: 200, veri: null, surum: 0 });
const D1 = { gecmis: [{ t: 1, har: [] }], kim: 'kiz', not: 'ğüşİ' };
assert.deepEqual(await j(istek('PUT', '/api/veri', { veri: D1, surum: 0 }, { tok })), { kod: 200, surum: 1 });
assert.deepEqual(await j(al(tok2)), { kod: 200, veri: D1, surum: 1 }, 'the other session sees it');
assert.deepEqual(await j(istek('PUT', '/api/veri', { veri: { ...D1, kim: 'boga' }, surum: 1 }, { tok: tok2 })), { kod: 200, surum: 2 });
r = await j(istek('PUT', '/api/veri', { veri: { eski: true }, surum: 1 }, { tok }));
assert.equal(r.kod, 409, 'stale write');
assert.equal(r.surum, 2);
assert.equal(r.veri.kim, 'boga', 'the 409 carries the server copy');
assert.equal((await j(istek('PUT', '/api/veri', { veri: { yeni: 1 }, surum: 0 }, { tok }))).kod, 409, 'a first write when there is one already');
assert.equal(await kod(istek('PUT', '/api/veri', { veri: [1], surum: 2 }, { tok })), 400);
assert.equal(await kod(istek('PUT', '/api/veri', { veri: {}, surum: '2' }, { tok })), 400);
assert.equal(await kod(istek('PUT', '/api/veri', { veri: { x: 'y'.repeat(BOY_VERI) }, surum: 2 }, { tok })), 413, 'over 1 MB');
assert.equal(await kod(istek('PUT', '/api/veri', { veri: { x: 'y'.repeat(BOY_VERI - 100) }, surum: 2 }, { tok })), 200, 'just under 1 MB');
assert.equal(await kod(istek('PUT', '/api/veri', { veri: {}, surum: 3 }, { tok, ek: { origin: 'https://baska.example' } })), 403, 'write from another origin');
assert.equal(await kod(istek('PUT', '/api/veri', { veri: {}, surum: 3 })), 401, 'write without a token');
const res = await al(tok);
assert.equal(res.headers.get('cache-control'), 'no-store');
// a session past its end
db.prepare('UPDATE oturum SET bitis = ?1 WHERE ozet = (SELECT ozet FROM oturum ORDER BY rowid LIMIT 1)').run(Date.now() - 1);
assert.equal(await kod(al(tok)), 401, 'expired');
r = await j(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'uzun-sifre-1' }));
tok = r.token;
// sliding: a session used after a day gets its 90 days again
db.prepare('UPDATE oturum SET bitis = bitis - 5 * 86400000').run();
await al(tok);
assert.ok(satir('SELECT MAX(bitis) AS b FROM oturum').b > Date.now() + 89 * 86400000, 'slid ahead');

// password change
assert.equal((await j(istek('POST', '/api/sifre', { eski: 'yanlis-sifre', yeni: 'yeni-sifre-22' }, { tok }))).hata, 'sifre');
assert.equal(await kod(istek('POST', '/api/sifre', { eski: 'uzun-sifre-1', yeni: 'kisa' }, { tok })), 400);
assert.equal(await kod(istek('POST', '/api/sifre', { eski: 'uzun-sifre-1', yeni: 'yeni-sifre-22' }, { tok })), 204);
assert.equal(await kod(al(tok2)), 401, 'other sessions closed');
assert.equal(await kod(al(tok)), 200, 'this one kept');
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'uzun-sifre-1' })), 401, 'old password gone');
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'yeni-sifre-22' })), 200);

// log out
const t3 = (await j(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'yeni-sifre-22' }))).token;
assert.equal(await kod(istek('POST', '/api/cikis', undefined, { tok: t3 })), 204);
assert.equal(await kod(al(t3)), 401, 'logged out');
assert.equal(await kod(al(tok)), 200, 'other sessions stay');

// delete
const kid = satir("SELECT id FROM kullanici WHERE eposta = 'deneme@ornek.test'").id;
assert.equal(await kod(istek('DELETE', '/api/hesap', { sifre: 'yanlis-sifre' }, { tok })), 403);
assert.equal(await kod(istek('DELETE', '/api/hesap', { sifre: 'yeni-sifre-22' }, { tok, ek: { origin: 'https://baska.example' } })), 403);
assert.equal(await kod(istek('DELETE', '/api/hesap', { sifre: 'yeni-sifre-22' }, { tok })), 204);
assert.equal(satir('SELECT COUNT(*) AS c FROM kullanici WHERE id = ?1', kid).c, 0, 'user gone');
assert.equal(satir('SELECT COUNT(*) AS c FROM oturum WHERE kullanici = ?1', kid).c, 0, 'sessions gone');
assert.equal(satir('SELECT COUNT(*) AS c FROM veri WHERE kullanici = ?1', kid).c, 0, 'data gone');
assert.equal(await kod(al(tok)), 401);
assert.equal(await kod(istek('POST', '/api/giris', { eposta: 'deneme@ornek.test', sifre: 'yeni-sifre-22' })), 401);
assert.equal(await kod(istek('POST', '/api/kayit', { eposta: 'deneme@ornek.test', sifre: 'uzun-sifre-1' })), 201, 'the email can sign up again');

// no database: the API says so, the rest of the site is untouched
assert.equal(await kod(w.fetch(new Request(O + '/api/veri'), {})), 503);
console.log('hesap ok');
