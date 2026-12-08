/* The AI parts of Kas Defteri (worker/yz.js), through Gemini (GEMINI_API_KEY, free tier) or the Claude API
   (ANTHROPIC_API_KEY). Off unless one of the two secrets is set; Gemini goes first when both are.
   Gemini's free tier may not serve people in the EEA, Switzerland or the UK (its terms): there it is used only when
   GEMINI_UCRETLI is set (a project with billing on), else Claude if its key is set, else the AI is off for them.
   GET  /yz/durum                      -> {acik}
   POST /yz/ozet {dil, bilgi}          -> {ozet: {baslik, iyi[], eksik[], sonraki[]}}   a finished workout, in the person's language
   POST /yz/foto {dil, resim, tur}     -> {kalemler[], emin, not}                         the foods on a meal photo, with grams
   bilgi is what the app already worked out (moves, sets, last time, records, the plan, the week's balance): the model only
   reads it and writes it as a coach would; it gets no other data, no name, no email.
   Each IP (kept only as a hash) gets OZET_GUN summaries and FOTO_GUN photos a day; the photo is never stored. */
import Anthropic from '@anthropic-ai/sdk';
import { govde } from './kas.js';

export const MODEL = 'claude-opus-5-5';
export const GEMINI_MODEL = 'gemini-3.5-flash-lite'; // GEMINI_MODEL overrides it
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/';
// the EU, Iceland, Liechtenstein, Norway, Switzerland, the UK
const AVRUPA = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB'.split(' '));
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
  gemini: geminiCagir,
};
const sor = (q, env, istek) => (saglayici(q, env) === 'gemini' ? yzAyar.gemini(env, istek) : yzAyar.cagir(env, istek));

/* which model serves this request: 'gemini', 'claude' or null (off) */
export function saglayici(q, env) {
  const ulke = q.cf?.country || q.headers.get('cf-ipcountry') || '';
  if (env.GEMINI_API_KEY && (env.GEMINI_UCRETLI || !AVRUPA.has(ulke))) return 'gemini';
  return env.ANTHROPIC_API_KEY ? 'claude' : null;
}

/* the same request to Gemini (REST), answered in the shape of a Claude reply so the rest reads both alike */
function geminiParca(icerik) {
  if (typeof icerik === 'string') return [{ text: icerik }];
  return icerik.map((b) => (b.type === 'image' ? { inline_data: { mime_type: b.source.media_type, data: b.source.data } } : { text: b.text }));
}
async function geminiCagir(env, istek) {
  const url = GEMINI_URL + (env.GEMINI_MODEL || GEMINI_MODEL) + ':generateContent';
  const ana = { system_instruction: { parts: [{ text: istek.sistem }] }, contents: [{ role: 'user', parts: geminiParca(istek.icerik) }] };
  // the documented schema field first; if the API refuses that shape, the older responseJsonSchema
  const bicim = [{ responseFormat: { text: { mimeType: 'APPLICATION_JSON', schema: istek.sema } } }, { responseMimeType: 'application/json', responseJsonSchema: istek.sema }];
  let r;
  for (const generationConfig of bicim) {
    r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify({ ...ana, generationConfig }) });
    if (r.status !== 400) break;
  }
  if (!r.ok) throw Object.assign(new Error('gemini ' + r.status), { status: r.status });
  const v = await r.json();
  const a = v.candidates?.[0];
  if (!a || v.promptFeedback?.blockReason) return { stop_reason: 'refusal', content: [] };
  if (a.finishReason === 'MAX_TOKENS') return { stop_reason: 'max_tokens', content: [] };
  if (a.finishReason && a.finishReason !== 'STOP') return { stop_reason: 'refusal', content: [] };
  const metin = (a.content?.parts || []).filter((x) => typeof x.text === 'string' && !x.thought).map((x) => x.text).join('').trim();
  return { stop_reason: 'end_turn', content: [{ type: 'text', text: metin.replace(/^```(?:json)?\s*|\s*```$/g, '') }] };
}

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
Skipped moves carry the reason the lifter gave; a move skipped for pain (agri_ile_atlanan) goes under eksik with the advice to see a doctor or physiotherapist if it lasts, never a diagnosis. Moves marked bugunluk_eklendi were added for that day only.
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
  const v = cevap(await sor(q, env, { sema: OZET_SEMA, sistem: OZET_SISTEM, icerik: `Language: ${DILLER[dil]}.\nWorkout facts:\n${JSON.stringify(r.v.bilgi)}` }));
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
    await sor(q, env, {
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
  if (p === '/yz/durum') return q.method === 'GET' ? json({ acik: !!saglayici(q, env) }) : new Response(null, { status: 405 });
  if (q.method !== 'POST') return new Response(null, { status: 405 });
  if (!saglayici(q, env)) return hata(503, 'kapali');
  try {
    if (p === '/yz/ozet') return await ozet(q, env);
    if (p === '/yz/foto') return await foto(q, env);
  } catch (e) {
    return hata(e?.status === 429 ? 503 : 502, 'yz');
  }
  return new Response(null, { status: 404 });
}
