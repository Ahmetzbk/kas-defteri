/* The detailed analysis of one finished workout: this against the last of the same day, each move's best set against
   its last time, the week's sets per muscle group, the effort. analiz() is plain data, analizHtml() one block of HTML. */
import { HAREKETLER as H, GRUP } from './veri.js';
import { hacim } from './program.js';
import { cizgi, yapilan, sayi, pzt, sonraki, progGecmis } from './gelisim.js';
import { nedenAd, bolgeAd } from './atla.js';
import { t, sayi as sayiYaz } from './dil.js';
import { setYaz as setB, agYaz, kgMetin, kgdan } from './birim.js';
/* HTML escape (the same as ortak.js's kac, which needs the DOM and so cannot load in node) */
const kac = (x) => String(x).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

const yuv1 = (x) => Math.round(x * 10) / 10;
const toplam = (o) => o.har.reduce((a, x) => a + x.set.reduce((b, s) => b + sayi(s.kg) * sayi(s.t), 0), 0);
const setSay = (o) => o.har.reduce((a, x) => a + x.set.length, 0);
const dkOf = (o) => Math.max(1, Math.round((o.sn || 0) / 60));
const en = (g) => ({ kg: String(g.kg ?? ''), t: String(g.t ?? '') });

export function analiz(o, gecmis, prog) {
  gecmis = gecmis || [];
  const gunlu = !o.serbest && o.gun != null; // a free workout or an old record has no day of the plan
  const plan = gunlu ? prog?.gunler?.[o.gun] || null : null;
  const onceki = gunlu ? gecmis.filter((x) => x !== o && !x.serbest && x.t < o.t && x.gun === o.gun && (!o.p || !x.p || x.p === o.p)).sort((a, b) => b.t - a.t)[0] || null : null;
  const ton = toplam(o);
  const karsi = {
    onceki: onceki ? { t: onceki.t, set: setSay(onceki), ton: toplam(onceki), dk: dkOf(onceki) } : null,
    set: setSay(o),
    ton,
    dk: dkOf(o),
  };

  const once = gecmis.filter((x) => x !== o && x.t < o.t);
  const atla = o.atla || [];
  const satir = (id, p) => {
    const hr = H[id];
    if (!hr) return null;
    const x = o.har.find((y) => y.h === id);
    const sets = x ? x.set : [];
    const [bp] = sets.length ? cizgi([{ t: o.t, har: [{ h: id, set: sets }] }], id) : [];
    const l = cizgi(progGecmis(once, id, o.p), id);
    const gp = l[l.length - 1] || null;
    const a = atla.find((y) => y.h === id);
    let degisim = null;
    if (bp && gp && bp.kgli === gp.kgli && gp.v > 0) degisim = yuv1((bp.v / gp.v - 1) * 100);
    let durum = 'ayni';
    if (!sets.length) durum = 'atlandi';
    else if (a) durum = 'yarida'; // a set or two, then skipped
    else if (!gp) durum = 'yeni';
    else if (degisim !== null) durum = degisim > 1 ? 'ileri' : degisim < -1 ? 'geri' : 'ayni';
    const kalli = sets.filter((s) => s.kal != null);
    const aralikta = p && !p.sure && !hr.sure ? sets.filter((s) => sayi(s.t) >= p.t[0]).length : null; // in the range or above it (above is ready for more weight)
    const sn = p ? sonraki([...once, o], p, undefined, o.p) : null;
    return {
      h: id,
      ad: t(hr.ad),
      ek: !!x?.ek, // added for today (a swapped-in move is not in the plan either, but is no extra)
      durum,
      bugun: bp ? en(bp.iyi) : null,
      gecen: gp ? en(gp.iyi) : null,
      degisim,
      setler: sets.length,
      plan: p ? p.set : null,
      aralikta,
      rir: kalli.length ? yuv1(kalli.reduce((s, y) => s + y.kal, 0) / kalli.length) : null,
      sonra: sn?.kg ? { kg: sn.kg, yon: sn.yon || 0 } : null, // the weight for next time
      neden: a ? a.n : null,
      bolge: a ? a.b || null : null,
    };
  };
  const hareketler = [];
  const gorulen = new Set();
  for (const p of plan?.har || []) {
    gorulen.add(p.h);
    const r = satir(p.h, p);
    if (r) hareketler.push(r);
  }
  // moves done (or skipped) that were not in the plan: added for today, or swapped in
  for (const h of [...o.har.filter((x) => x.set.length).map((x) => x.h), ...atla.map((x) => x.h)]) {
    if (gorulen.has(h)) continue;
    gorulen.add(h);
    hareketler.push(satir(h, null));
  }
  const hr = hareketler.filter(Boolean);

  const yap = yapilan(gecmis, pzt(o.t), o.t + 1).grup;
  const hed = prog?.gunler ? hacim(prog.gunler).grup : {};
  const hafta = Object.keys(GRUP)
    .map((g) => ({ g, ad: t(GRUP[g].ad), yapilan: yuv1(yap[g] || 0), hedef: yuv1(hed[g] || 0) }))
    .filter((x) => x.hedef > 0 || x.yapilan > 0)
    .sort((a, b) => b.hedef - a.hedef);

  const kalSet = o.har.flatMap((x) => x.set).filter((s) => s.kal != null);
  const efor = kalSet.length ? { rir: yuv1(kalSet.reduce((s, y) => s + y.kal, 0) / kalSet.length), n: kalSet.length, sifir: kalSet.filter((s) => s.kal === 0).length } : null;
  /* where the week stands: the sessions so far against the plan's, so a Monday is not read as behind */
  const kacinci = gecmis.filter((x) => x.t >= pzt(o.t) && x.t <= o.t && !x.serbest).length + (gecmis.includes(o) ? 0 : 1);
  return { karsi, hareketler: hr, hafta, haftaSira: { a: kacinci, b: prog?.gunler?.length || 0 }, efor, yogunluk: ton > 0 ? Math.round(ton / karsi.dk) : 0 };
}

const say = (n) => sayiYaz(n, { maximumFractionDigits: 1 });
const isaret = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + say(Math.abs(n));
const setMetin = (s) => setB(s);
const setYaz = (s) => kac(setB(s));
const DURUM = { yarida: () => t('Yarıda bırakıldı'), ileri: () => t('İlerledi'), ayni: () => t('Aynı'), geri: () => t('Geriledi'), yeni: () => t('İlk kez'), atlandi: () => t('Atlandı') };

export function analizHtml(a) {
  let s = `<div class="blok analiz" id="analiz"><h2>${kac(t('Detaylı analiz'))}</h2>`;
  const k = a.karsi;
  if (k.onceki) {
    const p = k.onceki;
    s += `<p class="an-k">${kac(kgMetin(t('Geçen seferle: {set} set ({fs}), {ton} kg ({ft}), {dk} dk ({fd}).', { set: say(k.set), fs: isaret(k.set - p.set), ton: say(Math.round(kgdan(k.ton))), ft: isaret(Math.round(kgdan(k.ton)) - Math.round(kgdan(p.ton))), dk: say(k.dk), fd: isaret(k.dk - p.dk) })))}</p>`;
  } else s += `<p class="an-k">${kac(t('Bu antrenmanın ilk kaydı. Sonraki sefer bununla karşılaştırılacak.'))}</p>`;
  s += '<ul class="an-l">';
  for (const h of a.hareketler) {
    let r = `<li class="an-${h.durum}"><b>${kac(h.ad)}</b>`;
    if (h.bugun) r += ` <span class="bg">${setYaz(h.bugun)}</span>`;
    if (h.gecen) r += ` <span class="gc">${kac(t('geçen: {x}', { x: setMetin(h.gecen) }))}</span>`;
    if (h.degisim !== null) r += ` <span class="dg">${kac(isaret(h.degisim) + '%')}</span>`;
    if (h.plan !== null) r += ` <span class="st">${kac(h.setler + '/' + h.plan)}</span>`;
    if (h.aralikta !== null && h.setler) r += ` <span class="ar">${kac(t('{a}/{b} set hedef tekrarda', { a: h.aralikta, b: h.setler }))}</span>`;
    if (h.rir !== null) r += ` <span class="rir">${kac(t('ort. {n} tekrar kala', { n: say(h.rir) }))}</span>`;
    r += ` <em class="du">${kac(DURUM[h.durum]())}</em>`;
    if (h.ek) r += ` <i class="ek">${kac(t('Bugünlük'))}</i>`;
    if (h.sonra) r += ` <span class="sn">${kac(t('sonraki: {x}', { x: agYaz(h.sonra.kg) + (h.sonra.yon > 0 ? ' ↑' : h.sonra.yon < 0 ? ' ↓' : '') }))}</span>`;
    if (h.neden) r += ` <span class="nd">${kac(nedenAd(h.neden))}${h.neden === 'agri' && h.bolge ? ' · ' + kac(bolgeAd(h.bolge)) : ''}</span>`;
    s += r + '</li>';
  }
  s += '</ul>';
  if (a.hafta.length) {
    s += `<h3>${kac(t('Bu hafta kas grupları'))}</h3>`;
    if (a.haftaSira?.b) s += `<p class="kck sol">${kac(t('Haftanın {a}. antrenmanı; planda haftada {b} var. Çubuklar haftanın sonunda dolar.', a.haftaSira))}</p>`;
    for (const g of a.hafta) {
      const w = g.hedef > 0 ? Math.min(100, (g.yapilan / g.hedef) * 100) : 100;
      s += `<div class="an-g${g.hedef > 0 && g.yapilan >= g.hedef ? ' tam' : ''}"><b>${kac(g.ad)}</b><span class="an-bar"><i style="width:${Math.round(w)}%"></i></span><span class="say">${kac(t('{a} / {b} set', { a: say(g.yapilan), b: say(g.hedef) }))}</span></div>`;
    }
  }
  if (a.efor) {
    const n = say(a.efor.rir);
    const m =
      a.efor.rir < 1
        ? t('Setleri ortalama {n} tekrar kala bitirdin: tükenmeye çok yakın. Her sette 1-2 tekrar saklamak toparlanmayı kolaylaştırır.', { n })
        : a.efor.rir <= 3
          ? t('Setleri ortalama {n} tekrar kala bitirdin: kas gelişimi için iyi aralık.', { n })
          : t('Setleri ortalama {n} tekrar kala bitirdin: biraz kolay. Kiloyu artırabilirsin.', { n });
    s += `<p class="an-e">${kac(m)}${a.efor.sifir ? ' ' + kac(t('{n} set tükenene kadar gitti.', { n: a.efor.sifir })) : ''}</p>`;
  }
  return s + '</div>';
}
