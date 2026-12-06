/* The AI parts of Kas Defteri, through the Claude API (worker/yz.js). Off unless the ANTHROPIC_API_KEY secret is set.
   GET  /yz/durum                      -> {acik}
   POST /yz/ozet {dil, bilgi}          -> {ozet: {baslik, iyi[], eksik[], sonraki[]}}   a finished workout, in the person's language
   POST /yz/foto {dil, resim, tur}     -> {kalemler[], emin, not}                         the foods on a meal photo, with grams
   bilgi is what the app already worked out (moves, sets, last time, records, the plan, the week's balance): the model only
   reads it and writes it as a coach would; it gets no other data, no name, no email.
   Each IP (kept only as a hash) gets OZET_GUN summaries and FOTO_GUN photos a day; the photo is never stored. */
import Anthropic from '@anthropic-ai/sdk';
import { govde } from './kas.js';

export const MODEL = 'claude-opus-5-5';
export const OZET_GUN = 12;
export const FOTO_GUN = 10;
const GUN = 86400000;
const BOY_OZET = 24 * 1024;
const BOY_FOTO = 1600 * 1024; // the app sends a JPEG of at most 1024 px
const DILLER = { tr: 'Turkish', en: 'English', es: 'Spanish', de: 'German', pt: 'Brazilian Portuguese', fr: 'French' };
const TURLER = ['image/jpeg', 'image/png', 'image/webp'];

const json = (v, kod = 200) => new Response(JSON.stringify(v), { status: kod, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const hata = (kod, h) => json({ hata: h }, kod);
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');

/* the call to Claude; tests put their own in its place */
export const yzAyar = {
  async cagir(env, istek) {
    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    return client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: istek.sema } },
      system: istek.sistem,
      messages: [{ role: 'user', content: istek.icerik }],
    });
  },
};

/* the first text block as JSON, or null (a refusal, a cut answer) */
function cevap(r) {
  if (!r || r.stop_reason === 'refusal' || r.stop_reason === 'max_tokens') return null;
  const b = (r.content || []).find((x) => x.type === 'text');
  try {
    return b ? JSON.parse(b.text) : null;
  } catch {
    return null;
  }
}

/* one more use today for this IP, or false when it has had its share */
async function hak(q, env, tur, en) {
  if (!env.DB) return true;
  const ip = q.headers.get('cf-connecting-ip') || '';
  const a = tur + ':' + (await sha('kd-ip|' + (env.IP_TUZ || '') + '|' + ip));
  const t = Date.now();
  const r = await env.DB.prepare('SELECT COUNT(*) AS c FROM deneme WHERE anahtar = ?1 AND t > ?2').bind(a, t - GUN).first();
  if ((r?.c || 0) >= en) return false;
  await env.DB.batch([env.DB.prepare('INSERT INTO deneme (anahtar, t) VALUES (?1, ?2)').bind(a, t), env.DB.prepare('DELETE FROM deneme WHERE t < ?1').bind(t - GUN)]);
  return true;
}

const metinler = { type: 'array', items: { type: 'string' } };
const OZET_SEMA = {
  type: 'object',
  properties: { baslik: { type: 'string' }, iyi: metinler, eksik: metinler, sonraki: metinler },
  required: ['baslik', 'iyi', 'eksik', 'sonraki'],
  additionalProperties: false,
};
const OZET_SISTEM = `You are the coach inside a strength-training log app. You get the facts of one finished workout as JSON, already worked out by the app: the moves with the sets done (kg x reps), the same move last time, records, what the plan asked for, the muscle groups' share and the last two weeks' balance, and the app's own suggestion for the next session of each move.
Write a short debrief in the language you are told to use, in the informal second person, like a good coach talking to the lifter after the session:
- baslik: one line, at most 70 characters, the main point of the day.
- iyi: 1 to 3 things that went well, each one sentence with a number from the facts.
- eksik: 0 to 3 things that were missing or weak (skipped moves or sets, reps under the range, a group neglected this fortnight). Empty if nothing.
- sonraki: 1 to 3 concrete steps for the next session, using the app's suggestion where there is one (kg and reps).
Use only the facts given; never invent numbers, injuries or advice on food or medicine. Use move names exactly as given. No emoji, no exclamation marks in a row, no headings, no markdown.`;

const FOTO_SEMA = {
  type: 'object',
  properties: {
    kalemler: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          ad: { type: 'string' },
          ad_tr: { type: 'string' },
          gram: { type: 'number' },
          kcal: { type: 'number' },
          protein: { type: 'number' },
          karb: { type: 'number' },
          yag: { type: 'number' },
        },
        required: ['ad', 'ad_tr', 'gram', 'kcal', 'protein', 'karb', 'yag'],
        additionalProperties: false,
      },
    },
    emin: { type: 'string', enum: ['yuksek', 'orta', 'dusuk'] },
    not: { type: 'string' },
  },
  required: ['kalemler', 'emin', 'not'],
  additionalProperties: false,
};
const FOTO_SISTEM = `You estimate the food on a meal photo for a calorie log. List each food you can see as one item: ad is its plain name in the language you are told to use, ad_tr the same food's common Turkish name (the app matches it to its own table), gram your best estimate of the portion on the plate (judge by the plate, cutlery and hands), and kcal, protein, karb, yag (g) for that portion. Count oil and sauces you can see as part of the dish. emin says how sure you are of the portions. not is one short sentence in that language: what to check (a hidden ingredient, a size you could not judge); empty if nothing. If there is no food on the photo, return no items and say so in not.`;

async function ozet(q, env) {
  const r = await govde(q, BOY_OZET);
  if (r.kod) return new Response(null, { status: r.kod });
  const dil = DILLER[r.v.dil] ? r.v.dil : 'en';
  if (!r.v.bilgi || typeof r.v.bilgi !== 'object') return hata(400, 'bilgi');
  if (!(await hak(q, env, 'yo', OZET_GUN))) return hata(429, 'cok');
  const v = cevap(await yzAyar.cagir(env, { sema: OZET_SEMA, sistem: OZET_SISTEM, icerik: `Language: ${DILLER[dil]}.\nWorkout facts:\n${JSON.stringify(r.v.bilgi)}` }));
  if (!v) return hata(502, 'yok');
  const kis = (l) => (Array.isArray(l) ? l : []).filter((x) => typeof x === 'string').slice(0, 3).map((x) => x.slice(0, 280));
  return json({ ozet: { baslik: String(v.baslik || '').slice(0, 120), iyi: kis(v.iyi), eksik: kis(v.eksik), sonraki: kis(v.sonraki) } });
}

async function foto(q, env) {
  const r = await govde(q, BOY_FOTO);
  if (r.kod) return new Response(null, { status: r.kod });
  const dil = DILLER[r.v.dil] ? r.v.dil : 'en';
  const tur = TURLER.includes(r.v.tur) ? r.v.tur : null;
  if (!tur || typeof r.v.resim !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(r.v.resim)) return hata(400, 'resim');
  if (!(await hak(q, env, 'yf', FOTO_GUN))) return hata(429, 'cok');
  const v = cevap(
    await yzAyar.cagir(env, {
      sema: FOTO_SEMA,
      sistem: FOTO_SISTEM,
      icerik: [
        { type: 'image', source: { type: 'base64', media_type: tur, data: r.v.resim } },
        { type: 'text', text: `Language: ${DILLER[dil]}. List the foods on this meal.` },
      ],
    }),
  );
  if (!v) return hata(502, 'yok');
  const sy = (x, en) => (Number.isFinite(+x) ? Math.min(en, Math.max(0, Math.round(+x * 10) / 10)) : 0);
  const kalemler = (Array.isArray(v.kalemler) ? v.kalemler : []).slice(0, 12).map((k) => ({
    ad: String(k.ad || '').slice(0, 60),
    ad_tr: String(k.ad_tr || '').slice(0, 60),
    gram: sy(k.gram, 3000),
    kcal: sy(k.kcal, 5000),
    protein: sy(k.protein, 500),
    karb: sy(k.karb, 1000),
    yag: sy(k.yag, 500),
  }));
  return json({ kalemler, emin: ['yuksek', 'orta', 'dusuk'].includes(v.emin) ? v.emin : 'dusuk', not: String(v.not || '').slice(0, 200) });
}

export async function yz(q, env) {
  const p = new URL(q.url).pathname;
  if (p === '/yz/durum') return q.method === 'GET' ? json({ acik: !!env.ANTHROPIC_API_KEY }) : new Response(null, { status: 405 });
  if (q.method !== 'POST') return new Response(null, { status: 405 });
  if (!env.ANTHROPIC_API_KEY) return hata(503, 'kapali');
  try {
    if (p === '/yz/ozet') return await ozet(q, env);
    if (p === '/yz/foto') return await foto(q, env);
  } catch (e) {
    return hata(e?.status === 429 ? 503 : 502, 'yz');
  }
  return new Response(null, { status: 404 });
}
