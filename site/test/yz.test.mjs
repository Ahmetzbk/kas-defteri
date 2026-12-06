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

console.log(hata ? `${hata} failed` : 'yz: all ok');
process.exit(hata ? 1 : 0);
