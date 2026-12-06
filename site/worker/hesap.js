/* Accounts for Kas Defteri: sign up, log in, and the person's data kept on the server (D1, tables in sema.sql).
   POST   /api/kayit {eposta, sifre}   -> 201 {token, eposta}
   POST   /api/giris {eposta, sifre}   -> 200 {token, eposta}; the same 401 for an unknown email and a wrong password
   POST   /api/cikis                   -> 204, the session is gone
   GET    /api/veri                    -> {veri, surum} (veri is null until the first write; surum 0)
   PUT    /api/veri {veri, surum}      -> {surum}; 409 {veri, surum} when surum is not the server's
   POST   /api/sifre {eski, yeni}      -> 204; the other sessions are closed
   DELETE /api/hesap {sifre}           -> 204; the user, the sessions and the data are deleted
   Auth: "Authorization: Bearer <token>". Passwords: PBKDF2-SHA-256, 100000 iterations (the Workers cap), 16-byte salt.
   Tokens: 32 random bytes, base64url; only their SHA-256 is stored; 90 days, pushed ahead as they are used.
   Failed logins are counted per email and per IP (both only as hashes) and stopped at 8 in 15 minutes. */
import { esit, govde } from './kas.js';

const DK = 60000;
const GUN = 86400000;
const OMUR = 90 * GUN;
export const TUR = 100000;
export const DENEME_EN = 8; // failed tries in the window, per email and per IP; also sign-ups per IP
export const DENEME_SURE = 15 * DK;
const BOY_GIRIS = 2048;
export const BOY_VERI = 1024 * 1024;

const yaziya = new TextEncoder();
const b64 = (u8) => btoa(String.fromCharCode(...u8));
const b64Coz = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const b64url = (u8) => b64(u8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', yaziya.encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');

const json = (v, kod = 200, ek = {}) =>
  new Response(typeof v === 'string' ? v : JSON.stringify(v), { status: kod, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...ek } });
const hata = (kod, h, ek) => json({ hata: h }, kod, ek);
const bos = (kod) => new Response(null, { status: kod, headers: { 'cache-control': 'no-store' } });

/* the email as it is kept: trimmed, lower case; null when it does not look like one */
export function epostaNorm(e) {
  if (typeof e !== 'string') return null;
  const x = e.trim().toLowerCase();
  return x.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(x) ? x : null;
}
export const sifreIyi = (s) => typeof s === 'string' && [...s].length >= 8 && [...s].length <= 128;

async function turet(sifre, tuz, tur) {
  const k = await crypto.subtle.importKey('raw', yaziya.encode(sifre), 'PBKDF2', false, ['deriveBits']);
  return b64(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: tuz, iterations: tur }, k, 256)));
}
async function sifreOzet(sifre) {
  const tuz = crypto.getRandomValues(new Uint8Array(16));
  return { tuz: b64(tuz), ozet: await turet(sifre, tuz, TUR), tur: TUR };
}
/* an unknown email costs the same time as a known one */
const SAHTE = { tuz: 'AAAAAAAAAAAAAAAAAAAAAA==', ozet: '', tur: TUR };
async function sifreDogru(k, sifre) {
  const u = k || SAHTE;
  const o = await turet(String(sifre ?? ''), b64Coz(u.tuz), u.tur);
  return !!k && esit(o, u.ozet);
}

/* ---------------------------------------------------------------- failed tries */
async function anahtar(q, env, eposta) {
  const ip = q.headers.get('cf-connecting-ip') || '';
  const iph = await sha('kd-ip|' + (env.IP_TUZ || '') + '|' + ip);
  return { e: eposta ? 'e:' + (await sha('kd-e|' + eposta)) : null, i: 'i:' + iph, k: 'k:' + iph };
}
async function cok(env, l) {
  const a = l.filter(Boolean);
  const r = await env.DB.prepare(`SELECT anahtar, COUNT(*) AS c FROM deneme WHERE anahtar IN (${a.map((_, i) => '?' + (i + 2)).join(', ')}) AND t > ?1 GROUP BY anahtar`)
    .bind(Date.now() - DENEME_SURE, ...a)
    .all();
  return (r.results || []).some((x) => x.c >= DENEME_EN);
}
async function say(env, l) {
  const t = Date.now();
  await env.DB.batch([...l.filter(Boolean).map((a) => env.DB.prepare('INSERT INTO deneme (anahtar, t) VALUES (?1, ?2)').bind(a, t)), env.DB.prepare('DELETE FROM deneme WHERE t < ?1').bind(t - GUN)]);
}
const yavas = () => hata(429, 'cok', { 'retry-after': String(DENEME_SURE / 1000) });

/* ---------------------------------------------------------------- sessions */
async function oturumAc(env, id) {
  const tok = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const t = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO oturum (ozet, kullanici, bitis) VALUES (?1, ?2, ?3)').bind(await sha(tok), id, t + OMUR),
    env.DB.prepare('DELETE FROM oturum WHERE kullanici = ?1 AND bitis < ?2').bind(id, t),
  ]);
  return tok;
}
/* the person behind the Bearer token, or null */
async function kim(q, env) {
  const m = /^Bearer ([A-Za-z0-9_-]{20,128})$/.exec(q.headers.get('authorization') || '');
  if (!m) return null;
  const oz = await sha(m[1]);
  const r = await env.DB.prepare(
    'SELECT o.kullanici AS id, o.bitis AS bitis, k.eposta AS eposta, k.tuz AS tuz, k.ozet AS kozet, k.tur AS tur FROM oturum o JOIN kullanici k ON k.id = o.kullanici WHERE o.ozet = ?1',
  )
    .bind(oz)
    .first();
  if (!r) return null;
  const t = Date.now();
  if (r.bitis < t) {
    await env.DB.prepare('DELETE FROM oturum WHERE ozet = ?1').bind(oz).run();
    return null;
  }
  if (r.bitis - t < OMUR - GUN)
    await env.DB.prepare('UPDATE oturum SET bitis = ?1 WHERE ozet = ?2')
      .bind(t + OMUR, oz)
      .run(); // sliding, at most one write a day
  return { id: r.id, eposta: r.eposta, oz, k: { tuz: r.tuz, ozet: r.kozet, tur: r.tur } };
}

/* ---------------------------------------------------------------- the routes */
async function kayit(q, env) {
  const g = await govde(q, BOY_GIRIS);
  if (g.kod) return bos(g.kod);
  const eposta = epostaNorm(g.v.eposta);
  if (!eposta) return hata(400, 'eposta');
  if (!sifreIyi(g.v.sifre)) return hata(400, 'sifre');
  const a = await anahtar(q, env, null);
  if (await cok(env, [a.k])) return yavas();
  const s = await sifreOzet(g.v.sifre);
  const r = await env.DB.prepare('INSERT INTO kullanici (eposta, tuz, ozet, tur, olusma) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (eposta) DO NOTHING')
    .bind(eposta, s.tuz, s.ozet, s.tur, Date.now())
    .run();
  await say(env, [a.k]);
  if (!r.meta?.changes) return hata(409, 'var');
  return json({ token: await oturumAc(env, r.meta.last_row_id), eposta }, 201);
}

async function giris(q, env) {
  const g = await govde(q, BOY_GIRIS);
  if (g.kod) return bos(g.kod);
  const eposta = epostaNorm(g.v.eposta);
  if (!eposta) return hata(400, 'eposta');
  const a = await anahtar(q, env, eposta);
  if (await cok(env, [a.e, a.i])) return yavas();
  const k = await env.DB.prepare('SELECT id, tuz, ozet, tur FROM kullanici WHERE eposta = ?1').bind(eposta).first();
  if (!(await sifreDogru(k, g.v.sifre))) {
    await say(env, [a.e, a.i]);
    return hata(401, 'giris');
  }
  await env.DB.prepare('DELETE FROM deneme WHERE anahtar = ?1').bind(a.e).run();
  return json({ token: await oturumAc(env, k.id), eposta });
}

async function veriAl(q, env, u) {
  const r = await env.DB.prepare('SELECT icerik, surum FROM veri WHERE kullanici = ?1').bind(u.id).first();
  return json(r ? `{"veri":${r.icerik},"surum":${r.surum}}` : { veri: null, surum: 0 });
}

async function veriYaz(q, env, u) {
  const g = await govde(q, BOY_VERI);
  if (g.kod) return bos(g.kod);
  const { veri, surum } = g.v;
  if (!veri || typeof veri !== 'object' || Array.isArray(veri) || !Number.isInteger(surum) || surum < 0) return hata(400, 'veri');
  const icerik = JSON.stringify(veri);
  if (icerik.length > BOY_VERI) return bos(413);
  const t = Date.now();
  const r =
    surum === 0
      ? await env.DB.prepare('INSERT INTO veri (kullanici, icerik, surum, t) VALUES (?1, ?2, 1, ?3) ON CONFLICT (kullanici) DO NOTHING').bind(u.id, icerik, t).run()
      : await env.DB.prepare('UPDATE veri SET icerik = ?1, surum = surum + 1, t = ?2 WHERE kullanici = ?3 AND surum = ?4').bind(icerik, t, u.id, surum).run();
  if (r.meta?.changes) return json({ surum: surum + 1 });
  /* someone else wrote first: the server's copy, to be merged and sent again */
  const s = await env.DB.prepare('SELECT icerik, surum FROM veri WHERE kullanici = ?1').bind(u.id).first();
  return json(s ? `{"veri":${s.icerik},"surum":${s.surum}}` : { veri: null, surum: 0 }, 409);
}

async function sifre(q, env, u) {
  const g = await govde(q, BOY_GIRIS);
  if (g.kod) return bos(g.kod);
  const a = await anahtar(q, env, u.eposta);
  if (await cok(env, [a.e, a.i])) return yavas();
  if (!(await sifreDogru(u.k, g.v.eski))) {
    await say(env, [a.e, a.i]);
    return hata(403, 'sifre');
  }
  if (!sifreIyi(g.v.yeni)) return hata(400, 'yeni');
  const s = await sifreOzet(g.v.yeni);
  await env.DB.batch([
    env.DB.prepare('UPDATE kullanici SET tuz = ?1, ozet = ?2, tur = ?3 WHERE id = ?4').bind(s.tuz, s.ozet, s.tur, u.id),
    env.DB.prepare('DELETE FROM oturum WHERE kullanici = ?1 AND ozet != ?2').bind(u.id, u.oz),
  ]);
  return bos(204);
}

async function hesapSil(q, env, u) {
  const g = await govde(q, BOY_GIRIS);
  if (g.kod) return bos(g.kod);
  const a = await anahtar(q, env, u.eposta);
  if (await cok(env, [a.e, a.i])) return yavas();
  if (!(await sifreDogru(u.k, g.v.sifre))) {
    await say(env, [a.e, a.i]);
    return hata(403, 'sifre');
  }
  await env.DB.batch([
    env.DB.prepare('DELETE FROM veri WHERE kullanici = ?1').bind(u.id),
    env.DB.prepare('DELETE FROM oturum WHERE kullanici = ?1').bind(u.id),
    env.DB.prepare('DELETE FROM kullanici WHERE id = ?1').bind(u.id),
    env.DB.prepare('DELETE FROM deneme WHERE anahtar = ?1').bind(a.e),
  ]);
  return bos(204);
}

const YOL = {
  '/api/kayit': { POST: kayit },
  '/api/giris': { POST: giris },
  '/api/cikis': { POST: 'u' },
  '/api/veri': { GET: veriAl, PUT: veriYaz },
  '/api/sifre': { POST: sifre },
  '/api/hesap': { DELETE: hesapSil },
};
const ACIK = [kayit, giris]; // no session needed

export async function hesap(q, env) {
  const y = YOL[new URL(q.url).pathname];
  if (!y) return hata(404, 'yok');
  const f = y[q.method];
  if (!f) return bos(405);
  if (!env.DB) return hata(503, 'kapali');
  /* writes come from our own page only; a GET carries no Origin from the same page, and needs the token anyway */
  if (q.method !== 'GET' && q.headers.get('origin') !== new URL(q.url).origin) return bos(403);
  if (ACIK.includes(f)) return f(q, env);
  const u = await kim(q, env);
  if (f === 'u') {
    if (u) await env.DB.prepare('DELETE FROM oturum WHERE ozet = ?1').bind(u.oz).run();
    return bos(204);
  }
  if (!u) return hata(401, 'oturum');
  return f(q, env, u);
}
