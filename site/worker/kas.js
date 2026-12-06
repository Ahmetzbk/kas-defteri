/* Kas Defteri on Cloudflare Workers: the static site (dist/) is served by the assets binding; this Worker only runs
   for /olay, /gorus, /rapor and /api/*.
   POST /olay {ad}  counts one of a few named events in a per-day row: no address, no id, no user agent is stored.
   POST /gorus {puan, metin, ekran, en}  stores a short feedback with the date only.
   GET  /rapor?k=<secret>  the counters and the feedback as JSON (the RAPOR secret).
   /api/*  accounts and the person's data (worker/hesap.js).
   /yz/*   the AI summary of a workout and the foods on a meal photo (worker/yz.js).
   Without the DB binding the POSTs answer 204 and do nothing. */
import { hesap } from './hesap.js';
import { yz } from './yz.js';

export const OLAYLAR = ['ac', 'program', 'antrenman_basla', 'antrenman_bitir', 'hareket', 'gelisim'];
export const GUNLUK_GORUS = 200; // feedback rows a day, in total
const BOY_OLAY = 512; // bytes
const BOY_GORUS = 4000;

const bos = (kod) => new Response(null, { status: kod });
const gun = () => new Date().toISOString().slice(0, 10);

/* the page and this Worker share an origin, so a request that says it came from elsewhere is not ours */
function ayniKaynak(q) {
  const o = q.headers.get('origin');
  return !!o && o === new URL(q.url).origin;
}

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

async function rapor(q, env) {
  const k = new URL(q.url).searchParams.get('k') || '';
  if (!env.RAPOR || !env.DB || !esit(k, env.RAPOR)) return bos(404);
  const [s, g] = await Promise.all([env.DB.prepare('SELECT gun, ad, n FROM sayac ORDER BY gun DESC, ad LIMIT 2000').all(), env.DB.prepare('SELECT gun, puan, metin, ekran, en FROM gorus ORDER BY id DESC LIMIT 500').all()]);
  return new Response(JSON.stringify({ sayac: s.results, gorus: g.results }, null, 1), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

export default {
  async fetch(q, env) {
    const p = new URL(q.url).pathname;
    try {
      if (p === '/olay' || p === '/gorus') return q.method === 'POST' ? (p === '/olay' ? await olay(q, env) : await gorus(q, env)) : bos(405);
      if (p === '/rapor') return q.method === 'GET' ? await rapor(q, env) : bos(405);
      if (p.startsWith('/api/')) return await hesap(q, env);
      if (p.startsWith('/yz/')) return await yz(q, env);
    } catch {
      return bos(500);
    }
    return env.ASSETS ? env.ASSETS.fetch(q) : bos(404);
  },
};
