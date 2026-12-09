/* Kas Defteri on Cloudflare Workers: the static site (dist/) is served by the assets binding; this Worker only runs
   for /olay, /gorus, /rapor and /api/*.
   POST /olay {ad}  counts one of a few named events in a per-day row: no address, no id, no user agent is stored.
   POST /gorus {puan, metin, ekran, en}  stores a short feedback with the date only.
   POST /hata {m, y, s, e, o}  an error the page hit: message, place, a short stack, the screen, web or app. Same
        errors on a day are one row with a count; addresses, long numbers and emails are cut out first.
   GET  /rapor?k=<secret>  the counters, the feedback and the errors as JSON (the RAPOR secret).
   /api/*  accounts and the person's data (worker/hesap.js).
   /yz/*   the AI summary of a workout and the foods on a meal photo (worker/yz.js).
   Without the DB binding the POSTs answer 204 and do nothing. */
import { hesap } from './hesap.js';
import { yz } from './yz.js';

export const OLAYLAR = ['ac', 'program', 'antrenman_basla', 'antrenman_bitir', 'hareket', 'gelisim'];
export const GUNLUK_GORUS = 200; // feedback rows a day, in total
const BOY_OLAY = 512; // bytes
const BOY_GORUS = 4000;
const BOY_HATA = 4000;
export const GUNLUK_HATA = 300; // distinct error rows a day, in total

const bos = (kod) => new Response(null, { status: kod });
const gun = () => new Date().toISOString().slice(0, 10);

/* the store app (Capacitor) loads the page from the phone: its origin is one of these, and it calls this Worker
   across origins. Logins use a bearer token, never cookies, so letting these in exposes nothing to other sites. */
export const UYGULAMA = new Set(['capacitor://localhost', 'https://localhost']);
/* the page and this Worker share an origin (or it is our app), so a request that says it came from elsewhere is not ours */
export function ayniKaynak(q) {
  const o = q.headers.get('origin');
  return !!o && (o === new URL(q.url).origin || UYGULAMA.has(o));
}
/* the answer to the app's preflight, and the header on every answer to it */
function cors(q, r) {
  const o = q.headers.get('origin');
  if (!o || !UYGULAMA.has(o)) return r;
  const y = new Response(r.body, r);
  y.headers.set('access-control-allow-origin', o);
  y.headers.append('vary', 'Origin');
  return y;
}
const onUcus = (q) =>
  new Response(null, {
    status: 204,
    headers: { 'access-control-allow-origin': q.headers.get('origin'), 'access-control-allow-methods': 'GET, POST, PUT, DELETE', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400', vary: 'Origin' },
  });

/* the body as JSON, or a status to answer with */
export async function govde(q, en) {
  if (!ayniKaynak(q)) return { kod: 403 };
  if (!(q.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return { kod: 415 };
  if (+(q.headers.get('content-length') || 0) > en) return { kod: 413 };
  const t = await q.text();
  if (t.length > en) return { kod: 413 };
  try {
    const v = JSON.parse(t);
    return v && typeof v === 'object' && !Array.isArray(v) ? { v } : { kod: 400 };
  } catch {
    return { kod: 400 };
  }
}

/* equal strings in the same time however far they agree */
export function esit(a, b) {
  const x = new TextEncoder().encode(String(a));
  const y = new TextEncoder().encode(String(b));
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}

async function olay(q, env) {
  const r = await govde(q, BOY_OLAY);
  if (r.kod) return bos(r.kod);
  if (typeof r.v.ad !== 'string' || !OLAYLAR.includes(r.v.ad)) return bos(400);
  if (!env.DB) return bos(204);
  await env.DB.prepare('INSERT INTO sayac (gun, ad, n) VALUES (?1, ?2, 1) ON CONFLICT (gun, ad) DO UPDATE SET n = n + 1').bind(gun(), r.v.ad).run();
  return bos(204);
}

async function gorus(q, env) {
  const r = await govde(q, BOY_GORUS);
  if (r.kod) return bos(r.kod);
  const v = r.v;
  const puan = Number.isInteger(v.puan) ? v.puan : NaN;
  if (!(puan >= 1 && puan <= 5)) return bos(400);
  // eslint-disable-next-line no-control-regex
  const metin = (typeof v.metin === 'string' ? v.metin : '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, 600);
  const ekran = (typeof v.ekran === 'string' ? v.ekran : '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  const en = Number.isFinite(+v.en) ? Math.min(10000, Math.max(0, Math.round(+v.en))) : 0;
  if (!env.DB) return bos(204);
  const g = gun();
  const say = await env.DB.prepare('SELECT COUNT(*) AS c FROM gorus WHERE gun = ?1').bind(g).first();
  if ((say?.c || 0) >= GUNLUK_GORUS) return bos(429);
  await env.DB.prepare('INSERT INTO gorus (gun, puan, metin, ekran, en) VALUES (?1, ?2, ?3, ?4, ?5)').bind(g, puan, metin, ekran, en).run();
  return bos(204);
}

/* nothing personal in an error text: no emails, no long numbers, no addresses of pages */
export const hataTemiz = (v, n) =>
  (typeof v === 'string' ? v : '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '<e>')
    .replace(/(https?|capacitor):\/\/[^\s/)]+/g, '')
    .replace(/[?#][^\s:)]*/g, '')
    .replace(/\d{6,}/g, '<n>')
    .trim()
    .slice(0, n);
async function hata(q, env) {
  const r = await govde(q, BOY_HATA);
  if (r.kod) return bos(r.kod);
  const v = r.v;
  const m = hataTemiz(v.m, 300);
  if (!m) return bos(400);
  const y = hataTemiz(v.y, 200);
  const s = hataTemiz(v.s, 1500);
  const e = (typeof v.e === 'string' ? v.e : '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  const o = v.o === 'app' ? 'app' : 'web';
  if (!env.DB) return bos(204);
  const g = gun();
  const var1 = await env.DB.prepare('UPDATE hata SET n = n + 1 WHERE gun = ?1 AND mesaj = ?2 AND yer = ?3').bind(g, m, y).run();
  if (var1?.meta?.changes) return bos(204);
  const say = await env.DB.prepare('SELECT COUNT(*) AS c FROM hata WHERE gun = ?1').bind(g).first();
  if ((say?.c || 0) >= GUNLUK_HATA) return bos(429);
  await env.DB.prepare('INSERT INTO hata (gun, mesaj, yer, yigin, ekran, ortam, n) VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1) ON CONFLICT (gun, mesaj, yer) DO UPDATE SET n = n + 1').bind(g, m, y, s, e, o).run();
  return bos(204);
}

async function rapor(q, env) {
  const k = new URL(q.url).searchParams.get('k') || '';
  if (!env.RAPOR || !env.DB || !esit(k, env.RAPOR)) return bos(404);
  const [s, g, h] = await Promise.all([
    env.DB.prepare('SELECT gun, ad, n FROM sayac ORDER BY gun DESC, ad LIMIT 2000').all(),
    env.DB.prepare('SELECT gun, puan, metin, ekran, en FROM gorus ORDER BY id DESC LIMIT 500').all(),
    env.DB.prepare('SELECT gun, n, mesaj, yer, yigin, ekran, ortam FROM hata ORDER BY gun DESC, n DESC LIMIT 300').all().catch(() => ({ results: [] })),
  ]);
  return new Response(JSON.stringify({ sayac: s.results, gorus: g.results, hata: h.results }, null, 1), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

export default {
  async fetch(q, env) {
    const p = new URL(q.url).pathname;
    if (p === '/rapor') return yonlen(q, env, p); // the owner's report: never open to another origin
    const api = p === '/olay' || p === '/gorus' || p === '/hata' || p.startsWith('/api/') || p.startsWith('/yz/');
    if (api && q.method === 'OPTIONS') return UYGULAMA.has(q.headers.get('origin')) ? onUcus(q) : bos(403);
    if (api) return cors(q, await yonlen(q, env, p));
    return env.ASSETS ? env.ASSETS.fetch(q) : bos(404);
  },
};
async function yonlen(q, env, p) {
  try {
    if (p === '/olay' || p === '/gorus' || p === '/hata') return q.method === 'POST' ? await { '/olay': olay, '/gorus': gorus, '/hata': hata }[p](q, env) : bos(405);
    if (p === '/rapor') return q.method === 'GET' ? await rapor(q, env) : bos(405);
    if (p.startsWith('/api/')) return await hesap(q, env);
    if (p.startsWith('/yz/')) return await yz(q, env);
  } catch {
    return bos(500);
  }
  return bos(404);
}
