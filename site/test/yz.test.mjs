// node test/yz.test.mjs : the workout's facts and the plain debrief (src/yz.js), the AI routes of the Worker with a fake
// Claude (worker/yz.js): off without a key, bad bodies, the day's share per IP, a refusal; and a photo item matched to the
// food table (src/fotokalori.js kalemKayit is tested through yemek.js's own search, the same call it makes).
import { programKur } from '../src/program.js';
import { ornek } from '../src/gelisim.js';
import { bilgi, kuralOzet } from '../src/yz.js';
import { yz, yzAyar, OZET_GUN } from '../worker/yz.js';
import { sahteD1 } from '../tools/d1.mjs';
import { readFileSync } from 'node:fs';

let hata = 0;
const de = (...a) => (hata++, console.log('FAIL', ...a));

/* ---- the facts and the plain debrief */
const prog = programKur({ seviye: 2, hedef: 'kas', gun: 3, yer: 'salon', sure: 45, agri: [], dur: [] });
const g = ornek(prog, Date.now());
const gecmis = Array.isArray(g) ? g : g.gecmis;
const o = gecmis[gecmis.length - 1];
const b = bilgi(o, gecmis, prog);
if (!b.hareketler.length || !b.set || !b.dakika) de('facts', b);
if (b.hareketler.every((h) => !h.gecen)) de('no last time in the facts');
if (JSON.stringify(b).includes('@')) de('an @ in the facts');
const oz = kuralOzet(b);
if (!oz.baslik || !oz.iyi.length || !oz.sonraki.length) de('plain debrief', oz);
if ([oz.iyi, oz.eksik, oz.sonraki].some((l) => l.length > 3)) de('more than three lines');
/* a skipped move and a missing set show as missing */
const plan = prog.gunler[o.gun];
const kesik = { ...o, t: o.t + 1, har: o.har.slice(1).map((x, i) => (i ? x : { ...x, set: x.set.slice(0, 1) })), rekor: [] };
const b2 = bilgi(kesik, gecmis, prog);
if (plan && !b2.atlanan_hareketler.length) de('skipped move not seen');
if (plan && !kuralOzet(b2).eksik.length) de('nothing missing in the plain debrief', kuralOzet(b2));
/* the first workout ever */
const b3 = bilgi(gecmis[0], [gecmis[0]], prog);
if (!b3.ilk_antrenman || !kuralOzet(b3).iyi.length) de('first workout');

/* ---- the Worker's AI routes */
const U = 'https://kas.test';
const istek = (yol, govde, ek = {}) =>
  new Request(U + yol, { method: govde === undefined ? 'GET' : 'POST', headers: { origin: U, 'content-type': 'application/json', 'cf-connecting-ip': '1.2.3.4', ...ek }, body: govde === undefined ? undefined : JSON.stringify(govde) });
let son = null;
let cevap = { baslik: 'B', iyi: ['a', 'b', 'c', 'd'], eksik: [], sonraki: ['x'] };
yzAyar.cagir = async (env, i) => ((son = i), { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(cevap) }] });
const env = { DB: sahteD1(':memory:'), ANTHROPIC_API_KEY: 'k' };
await env.DB.exec(readFileSync(new URL('../worker/sema.sql', import.meta.url), 'utf8'));

let r = await yz(istek('/yz/durum'), {});
if ((await r.json()).acik !== false) de('durum without key');
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }), { DB: env.DB });
if (r.status !== 503) de('off without key', r.status);
r = await yz(istek('/yz/durum'), env);
if ((await r.json()).acik !== true) de('durum with key');
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, { origin: 'https://baska.test' }), env);
if (r.status !== 403) de('other origin', r.status);
r = await yz(istek('/yz/ozet', { dil: 'tr' }), env);
if (r.status !== 400) de('no facts', r.status);
r = await yz(istek('/yz/ozet', { dil: 'de', bilgi: b }), env);
const v = await r.json();
if (r.status !== 200 || v.ozet.baslik !== 'B' || v.ozet.iyi.length !== 3) de('summary', r.status, v);
if (!son.icerik.includes('German')) de('language not passed');
if (!son.sistem || !son.sema?.required?.includes('sonraki')) de('prompt or schema');
/* the day's share per IP */
for (let i = 1; i < OZET_GUN; i++) await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }), env);
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }), env);
if (r.status !== 429) de('daily cap', r.status);
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, { 'cf-connecting-ip': '5.6.7.8' }), env);
if (r.status !== 200) de('another IP blocked', r.status);
/* a refusal and a broken answer are a 502, never a crash */
yzAyar.cagir = async () => ({ stop_reason: 'refusal', content: [] });
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, { 'cf-connecting-ip': '9.9.9.9' }), env);
if (r.status !== 502) de('refusal', r.status);
yzAyar.cagir = async () => {
  throw Object.assign(new Error('x'), { status: 429 });
};
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, { 'cf-connecting-ip': '9.9.9.8' }), env);
if (r.status !== 503) de('API busy', r.status);
/* the photo */
cevap = { kalemler: [{ ad: 'Pilav', ad_tr: 'Pirinç pilavı', gram: 99999, kcal: 200, protein: 4, karb: 40, yag: 2 }], emin: 'kesin', not: 'n' };
yzAyar.cagir = async (env, i) => ((son = i), { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(cevap) }] });
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'not base64!', tur: 'image/jpeg' }), env);
if (r.status !== 400) de('bad image', r.status);
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'QUJD', tur: 'image/gif' }), env);
if (r.status !== 400) de('bad type', r.status);
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'QUJD', tur: 'image/jpeg' }), env);
const f = await r.json();
if (r.status !== 200 || f.kalemler[0].gram !== 3000 || f.emin !== 'dusuk') de('photo', r.status, f);
if (son.icerik[0].type !== 'image' || son.icerik[0].source.data !== 'QUJD') de('image not passed');

/* ---- Gemini: first when its key is set, never the free tier for Europe, its reply read like Claude's */
const yolla = [];
let gYanit = () => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: '```json\n' + JSON.stringify(cevap) + '\n```' }] } }] });
let gKod = 200;
globalThis.fetch = async (url, o) => (yolla.push({ url, o: JSON.parse(o.body), anahtar: o.headers['x-goog-api-key'] }), new Response(JSON.stringify(gYanit()), { status: gKod }));
const genv = { DB: env.DB, GEMINI_API_KEY: 'g' };
const gip = (n, ulke = 'TR') => ({ 'cf-connecting-ip': '7.7.7.' + n, 'cf-ipcountry': ulke });
r = await yz(istek('/yz/durum', undefined, gip(1)), genv);
if ((await r.json()).acik !== true) de('gemini durum');
r = await yz(istek('/yz/durum', undefined, gip(1, 'DE')), genv);
if ((await r.json()).acik !== false) de('gemini free tier served the EEA');
r = await yz(istek('/yz/durum', undefined, gip(1, 'DE')), { ...genv, GEMINI_UCRETLI: '1' });
if ((await r.json()).acik !== true) de('paid gemini in the EEA');
let claudeOldu = 0;
yzAyar.cagir = async () => (claudeOldu++, { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(cevap) }] });
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'QUJD', tur: 'image/jpeg' }, gip(2, 'FR')), { ...genv, ANTHROPIC_API_KEY: 'k' });
if (r.status !== 200 || claudeOldu !== 1 || yolla.length) de('EEA should go to Claude', r.status, claudeOldu, yolla.length);
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'QUJD', tur: 'image/jpeg' }, gip(3)), { ...genv, ANTHROPIC_API_KEY: 'k' });
const gf = await r.json();
if (r.status !== 200 || claudeOldu !== 1 || gf.kalemler[0].ad !== 'Pilav') de('gemini photo', r.status, gf);
const y0 = yolla[0];
if (!y0?.url.includes('gemini-3.5-flash-lite:generateContent') || y0.anahtar !== 'g') de('gemini url or key', y0?.url);
if (y0?.o.contents[0].parts[0].inline_data?.data !== 'QUJD' || !y0.o.system_instruction.parts[0].text) de('gemini body', y0?.o);
if (!y0?.o.generationConfig.responseFormat.text.schema.required.includes('kalemler')) de('gemini schema');
/* a refused body shape is tried once more in the older form */
yolla.length = 0;
gKod = 400;
r = await yz(istek('/yz/foto', { dil: 'en', resim: 'QUJD', tur: 'image/jpeg' }, gip(4)), genv);
if (yolla.length !== 2 || !yolla[1].o.generationConfig.responseJsonSchema || r.status !== 502) de('gemini second shape', yolla.length, r.status);
gKod = 429;
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, gip(5)), genv);
if (r.status !== 503) de('gemini busy', r.status);
gKod = 200;
gYanit = () => ({ candidates: [{ finishReason: 'SAFETY', content: { parts: [] } }] });
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, gip(6)), genv);
if (r.status !== 502) de('gemini safety stop', r.status);
gYanit = () => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'thinking', thought: true }, { text: JSON.stringify({ baslik: 'G', iyi: ['i'], eksik: [], sonraki: ['s'] }) }] } }] });
r = await yz(istek('/yz/ozet', { dil: 'tr', bilgi: b }, gip(7)), genv);
if (r.status !== 200 || (await r.json()).ozet.baslik !== 'G') de('gemini summary');

console.log(hata ? `${hata} failed` : 'yz: all ok');
process.exit(hata ? 1 : 0);
