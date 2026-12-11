/* The workout's debrief: what went well, what was missing, what to do next time.
   The app works out the facts itself (bilgi) and writes a plain debrief from them (kuralOzet), always, with no network.
   When the server's AI is on (/yz/durum), the same facts go to /yz/ozet and a coach-like text comes back, kept in the log
   (o.yz) so it is asked for once. The facts hold no name and no email. */
import { HAREKETLER as H, GRUP } from './veri.js';
import { cizgi, sayi, sonraki, yapilan, GUN, progGecmis } from './gelisim.js';
import { gunAd } from './program.js';
import { nedenAd, bolgeAd } from './atla.js';
import { t, DIL, sayi as sy } from './dil.js';
import { setYaz, agYaz, kgdan, agB } from './birim.js';
import { adres } from './sunucu.js';
const kac = (x) => String(x).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

let durum = null;
/* is the server's AI on? asked once a page load; false when offline or off */
export const yzAcik = () =>
  (durum ||= fetch(adres('/yz/durum'), { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : { acik: false }))
    .then((v) => !!v.acik)
    .catch(() => false));

const kgT = (s) => setYaz(s); // in the person's unit

/* the facts of one finished workout: o is the log entry, gecmis the whole log (o in it or not) */
export function bilgi(o, gecmis, prog) {
  const once = gecmis.filter((x) => x !== o && x.t < o.t);
  const plan = prog?.gunler?.[o.gun];
  const hareketler = o.har.map((x) => {
    const l = cizgi(progGecmis(once, x.h, o.p), x.h);
    const son = l[l.length - 1];
    const [bu] = cizgi([o], x.h);
    const p = plan?.har.find((y) => y.h === x.h);
    const r = { ad: t(H[x.h]?.ad || x.h), setler: x.set.map(kgT) };
    if (x.ek) r.bugunluk_eklendi = true;
    if (son) {
      r.gecen = son.set.map(kgT);
      if (bu && son.kgli === bu.kgli && son.v) r.degisim_yuzde = Math.round((bu.v / son.v - 1) * 1000) / 10;
    }
    if (p) {
      r.plan = { set: p.set, tekrar: `${p.t[0]}-${p.t[1]}` };
      r.alti = x.set.filter((s) => sayi(s.t) < p.t[0]).length;
      const n = sonraki([...once, o], p, undefined, o.p);
      if (n) r.sonraki_oneri = n.kg ? `${agYaz(n.kg)}: ${n.neden}` : n.neden;
    }
    return r;
  });
  /* skipped: planned and not done, or skipped by hand (with the reason the lifter gave) */
  const neden = (h) => (o.atla || []).find((a) => a.h === h);
  const atlaAd = (h) => {
    const a = neden(h);
    return t(H[h]?.ad || h) + (a ? ` (${nedenAd(a.n)}${a.n === 'agri' ? ', ' + bolgeAd(a.b).toLocaleLowerCase(DIL) : ''})` : '');
  };
  const atlanan = [...new Set([...(plan?.har || []).filter((p) => !o.har.some((x) => x.h === p.h && x.set.length)).map((p) => p.h), ...(o.atla || []).map((a) => a.h)])]
    .filter((h) => neden(h)?.n !== 'agri') // skips for pain have their own list
    .map(atlaAd);
  const agrilar = (o.atla || []).filter((a) => a.n === 'agri').map((a) => ({ ad: t(H[a.h]?.ad || a.h), bolge: bolgeAd(a.b).toLocaleLowerCase(DIL) }));
  const eksikSet = (plan?.har || [])
    .map((p) => ({ p, x: o.har.find((x) => x.h === p.h) }))
    .filter(({ p, x }) => x && x.set.length < p.set && !neden(p.h))
    .map(({ p, x }) => ({ ad: t(H[p.h].ad), yapilan: x.set.length, plan: p.set }));
  const { grup } = yapilan([o], 0);
  const topG = Object.values(grup).reduce((a, b) => a + b, 0) || 1;
  const iki = yapilan([...once, o], o.t - 14 * GUN).grup;
  const ton = o.har.reduce((a, x) => a + x.set.reduce((b, s) => b + sayi(s.kg) * sayi(s.t), 0), 0);
  return {
    antrenman: gunAd(o.ad || ''),
    dakika: Math.max(1, Math.round((o.sn || 60) / 60)),
    set: o.har.reduce((a, x) => a + x.set.length, 0),
    toplam_yuk: Math.round(kgdan(ton)),
    birim: agB(),
    hareketler,
    rekorlar: (o.rekor || []).map((r) => `${t(H[r.h]?.ad || r.h)}: ${r.kg ? agYaz(r.kg) + ' × ' : ''}${r.t}`),
    atlanan_hareketler: atlanan,
    agri_ile_atlanan: agrilar,
    eksik_setler: eksikSet,
    kas_gruplari_yuzde: Object.fromEntries(Object.entries(grup).filter(([, v]) => v > 0).map(([g, v]) => [t(GRUP[g].ad), Math.round((v / topG) * 100)])),
    son_iki_hafta_haftalik_set: Object.fromEntries(Object.entries(iki).map(([g, v]) => [t(GRUP[g].ad), Math.round((v / 2) * 10) / 10])),
    ilk_antrenman: !once.length,
  };
}

/* a small stable hash of the workout, so the same workout always reads the same */
const tohum = (b) => [...`${b.set}|${b.dakika}|${b.hareketler[0]?.ad || ''}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/* the same debrief without AI, from the facts alone; each sentence has three wordings, one picked per workout */
export function kuralOzet(b) {
  const h = tohum(b);
  /* v: the wordings of one sentence kind, k tells the kinds apart so they do not all pick the same slot */
  const v = (k, l, p) => t(l[(h + k * 7) % 3], p);
  const iyi = [];
  const eksik = [];
  const ileri = [];
  if (b.rekorlar.length) iyi.push(b.rekorlar.length > 1 ? v(0, ['{n} yeni rekor: {l}.', 'Bugün {n} rekor kırdın: {l}.', '{n} rekor birden: {l}.'], { n: b.rekorlar.length, l: b.rekorlar.join(', ') }) : v(1, ['Yeni rekor: {l}.', 'Bugün bir rekor kırdın: {l}.', 'Rekor geldi: {l}.'], { l: b.rekorlar[0] }));
  const art = b.hareketler.filter((h) => h.degisim_yuzde > 0).sort((x, y) => y.degisim_yuzde - x.degisim_yuzde);
  if (art.length) iyi.push(v(2, ['{ad} geçen seferden yüzde {p} iyi.', '{ad} geçen seferin yüzde {p} üstünde.', 'Geçen sefere göre {ad} yüzde {p} ilerledi.'], { ad: art[0].ad, p: sy(art[0].degisim_yuzde) }));
  if (!b.atlanan_hareketler.length && !b.eksik_setler.length && b.hareketler.some((h) => h.plan)) iyi.push(v(3, ['Planın hepsini yaptın: {n} set.', 'Plandaki her şeyi bitirdin: {n} set.', '{n} setin hepsi tamam, plan eksiksiz.'], { n: b.set }));
  if (!iyi.length) iyi.push(b.ilk_antrenman
        ? v(4, ['İlk antrenmanın kayıtlı: {n} set, {d} dakika. Bundan sonrası buna göre ölçülecek.', 'İlk antrenmanını kaydettik: {n} set, {d} dakika. Sonrakiler buna bakılarak ölçülecek.', 'Başlangıç çizgin hazır: {n} set, {d} dakika. Bundan sonra kendinle kıyaslayacaksın.'], { n: b.set, d: b.dakika })
        : v(5, ['{n} set, {d} dakika: bir antrenman daha cebinde.', '{n} set, {d} dakika: bir gün daha tamam.', 'Bugünkü iş bitti: {n} set, {d} dakika.'], { n: b.set, d: b.dakika }));
  const dus = b.hareketler.filter((h) => h.degisim_yuzde < -3);
  if (dus.length) eksik.push(v(6, ['{ad} geçen seferin gerisinde kaldı. Uyku ve yemek yerinde mi?', '{ad} bu sefer geçen seferin altında kaldı. Uyku ve yemek nasıldı?', 'Geçen sefere göre {ad} biraz düştü. Dinlenme ve beslenme yerinde miydi?'], { ad: dus[0].ad }));
  for (const a of (b.agri_ile_atlanan || []).slice(0, 2)) eksik.push(v(7, ['{ad}: {b} ağrısı yüzünden atlandı. Sürerse bir doktora ya da fizyoterapiste görün.', '{ad}: {b} ağrısı yüzünden bu sefer atlandı. Sürerse bir doktora ya da fizyoterapiste görün.', '{ad} için {b} ağrısı çıktı, atlandı. Geçmezse bir doktora ya da fizyoterapiste görün.'], { ad: a.ad, b: a.bolge }));
  if (b.atlanan_hareketler.length) eksik.push(v(8, ['Atlanan: {l}.', 'Bu sefer atlanan: {l}.', 'Yapılmayanlar: {l}.'], { l: b.atlanan_hareketler.join(', ') }));
  for (const e of b.eksik_setler.slice(0, 2)) eksik.push(v(9, ['{ad}: {a} / {b} set.', '{ad}: {a} set yapıldı, plan {b} set.', '{ad}: {b} setin {a} tanesi tamam.'], { ad: e.ad, a: e.yapilan, b: e.plan }));
  const alti = b.hareketler.filter((h) => h.alti >= 2);
  if (alti.length) eksik.push(v(10, ['{ad}: iki set tekrar aralığının altında kaldı.', '{ad}: iki set hedef tekrarın altında bitti.', '{ad} için iki set tekrar aralığının altında kaldı.'], { ad: alti[0].ad }));
  for (const h of b.hareketler.filter((h) => h.sonraki_oneri).slice(0, 3)) ileri.push(`${h.ad}: ${h.sonraki_oneri}`);
  if (!ileri.length) ileri.push(v(11, ['Aynı kilolarla başla, her sete bir tekrar eklemeyi dene.', 'Aynı kilolarla yeniden başla; her sete bir tekrar eklemeyi dene.', 'Kiloları değiştirme, her sette bir tekrar fazlasını hedefle.']));
  const baslik = b.rekorlar.length
    ? v(12, ['Rekorlu bir gün', 'Rekor getiren bir antrenman', 'Bugün rekor kırdın'])
    : art.length
      ? v(13, ['İlerliyorsun', 'Adım adım ilerliyorsun', 'Geçen seferden daha iyi'])
      : eksik.length
        ? v(14, ['Tamamlandı, birkaç eksikle', 'Bitti, birkaç eksik var', 'Tamam, ufak eksiklerle'])
        : v(15, ['Antrenman tamam', 'Bugünlük bu kadar', 'Antrenman bitti']);
  return { baslik, iyi: iyi.slice(0, 3), eksik: eksik.slice(0, 3), sonraki: ileri.slice(0, 3) };
}

/* the coach's text from the server, or null (off, offline, the day's share used, an error) */
export async function yzOzet(b) {
  try {
    const r = await fetch(adres('/yz/ozet'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dil: DIL, bilgi: b }) });
    if (!r.ok) return null;
    const v = await r.json();
    return v.ozet?.iyi ? v.ozet : null;
  } catch {
    return null;
  }
}

const liste = (l, s) => (l.length ? `<ul class="yz-l ${s}">${l.map((x) => `<li>${kac(x)}</li>`).join('')}</ul>` : '');
export const ozetHtml = (oz, yzMi) =>
  `<div class="blok yz-ozet" id="yz-ozet" aria-live="polite"><div class="satir"><h2>${t('Antrenman özeti')}</h2>${yzMi ? `<span class="yz-rozet">${t('Yapay zeka')}</span>` : ''}</div>
  <p class="yz-bas"><b>${kac(oz.baslik)}</b></p>
  ${oz.iyi.length ? `<h3>${t('İyi giden')}</h3>${liste(oz.iyi, 'iyi')}` : ''}
  ${oz.eksik.length ? `<h3>${t('Eksik kalan')}</h3>${liste(oz.eksik, 'eksik')}` : ''}
  ${oz.sonraki.length ? `<h3>${t('Sonraki antrenmanda')}</h3>${liste(oz.sonraki, 'ileri')}` : ''}
  ${yzMi ? `<p class="kck sol">${t('Yapay zeka senin kayıtlarından yazdı; sağlık tavsiyesi değildir.')}</p>` : ''}</div>`;
