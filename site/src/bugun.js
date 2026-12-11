/* Bugün: the home. What is next, how the week goes, one piece of advice. */
import { HAREKETLER as H, GRUP } from './veri.js';
import { yerli } from './yerli.js';
import { dakika, gunAd } from './program.js';
import { pzt, bas, seri, oneriler, yorgunluk, toparlanma, sonraki, tonaj } from './gelisim.js';
import { yedekGerek, yedekKur } from './yedek.js';
import { davetHtml } from './hesap.js';
import { bugunku, vakitHtml, vakitKur } from './vakit.js';
import { donguMu, plan, siradaki, haftalik, donguMetin, bugunNe, elGun, elKoy } from './takvim.js';
import { kartHtml as beslenmeKart, kartKur as beslenmeKur } from './beslenme.js';
import { t, tarih, YER, sayi as sayiYaz } from './dil.js';
import { agYaz, kgMetin, kgdan } from './birim.js';
import { $, $$, ek, kac, D, G, gecmis, sahneKur, sahneHtml, aciHtml, aciKur, GUNK, kucuk, tkr, TIK, sakla, tabaka } from './ortak.js';

export const onrHtml = (o) => `<div class="onr ${o.tip === 'iyi' ? 'art' : ''}"><b>${o.ad}</b>${o.metin}${o.id ? ` <a href="#hareket-${o.id}">${t('Harekete bak')}</a>` : ''}</div>`;
export const afis = (ust, ad) => `<div class="afis"><small>${ust}</small><h1>${ad}</h1></div>`;

/* the three ways to a program: shared by the first screens and the program page */
const IK = {
  yukle: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
  kur: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M16 4v4M8 10v4M14 16v4"/></svg>',
  hazir: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z"/></svg>',
};
export const yolHtml = (one = 'kur') => `<div class="secenek">
  <a href="#kur"${one === 'kur' ? ' class="one"' : ''}>${IK.kur}<span><b>${t('Bana program kur')}</b><small>${t('Birkaç soru, bir dakika')}</small></span></a>
  <a href="#yukle"${one === 'yukle' ? ' class="one"' : ''}>${IK.yukle}<span><b>${t('Kendi programımı ekle')}</b><small>${t('Yapıştır, dosya seç ya da elle yaz')}</small></span></a>
  <a href="#hazir">${IK.hazir}<span><b>${t('Hazır program seç')}</b><small>${t('Seviyene göre hazır haftalar')}</small></span></a></div>`;

export function bugun() {
  const simdi = Date.now();
  const p = D.prog;
  if (!p) {
    ek.innerHTML = `<section class="ekran dolu"><div class="hrk ev"><div class="yap">${sahneHtml('durus', afis(t('Hoş geldin'), t('Hazır mısın?')), 'tam afisli')}</div><div class="ekran ustune">${yolHtml()}<a class="dug ikn" href="#ogren">${t('Önce hareketleri gezeyim')}</a>${beslenmeKart()}${davetHtml()}</div></div></section>`;
    sahneKur($('#sahne'), null, {});
    beslenmeKur();
    return;
  }
  const i = D.oturum?.har?.[0]?.x && D.oturum.gun < p.gunler.length ? D.oturum.gun : siradaki(p, D, simdi);
  const acik = D.oturum?.gun === i && D.oturum.har.some((x) => x.set.length);
  const g = acik ? p.gunler[i] : bugunku(i);
  const dd = bugunNe(p, D, simdi);
  const off = !acik && dd.off && (donguMu(p) || dd.el);
  const sonra = p.gunler[dd.i] || g;
  const h0 = pzt(simdi);
  const l = gecmis();
  const bu = l.filter((o) => o.t >= h0);
  const hp = plan(p, D, simdi, h0, 7);
  const gunler = Array.from({ length: 7 }, (_, d) => {
    const dt = new Date(h0);
    dt.setDate(dt.getDate() + d);
    const yap = bu.some((o) => bas(o.t) === dt.getTime());
    const bg = dt.getTime() === bas(simdi);
    const x = hp[d];
    const plan = x.tip ? x.tip === 'gun' : p.gunler.some((y) => y.gun === d);
    const ic = `<small>${tarih(dt, { weekday: 'short' })}</small><i>${yap ? TIK : dt.getDate()}</i><span class="gizli">${yap ? t('antrenman yapıldı') : plan ? `${t('antrenman günü')}${x.tip === 'gun' ? ', ' + kac(gunAd(p.gunler[x.i].ad)) : ''}` : t('dinlenme')}${x.el ? ', ' + t('elle değiştirildi') : ''}</span>`;
    return `<li class="${yap ? 'yap' : plan ? 'plan' : ''}${bg ? ' bg' : ''}${x.el ? ' el' : ''}">${x.tip && !yap ? `<button class="tk-g" data-tk="${x.t}">${ic}</button>` : ic}</li>`;
  }).join('');
  const s = seri(l, simdi);
  const on = oneriler(l, p, simdi)[0];
  const ilk = g.har.find((x) => H[x.h].oku);
  const gr = [...new Set(g.har.flatMap((x) => H[x.h].grup))].map((x) => t(GRUP[x].ad)).join(', ');
  const setler = g.har.reduce((a, x) => a + x.set, 0);
  /* the weight each move starts from today, worked out from the log (the same rule the workout screen uses) */
  const kgOn = (x) => {
    const o = sonraki(l, x, simdi, p.id);
    if (!o?.kg) return '';
    return ` · <b class="${o.yon > 0 ? 'yuk' : o.yon < 0 ? 'dus' : ''}">${agYaz(o.kg)}${o.yon > 0 ? ' ↑' : o.yon < 0 ? ' ↓' : ''}</b>`;
  };
  /* the last time this same day was trained */
  const gecen = !acik && !off ? [...l].reverse().find((o) => o.gun === i && !o.serbest && (!o.p || o.p === p.id)) : null;
  const gecenMetin = (o) => {
    const v = { g: tarih(new Date(o.t), { day: 'numeric', month: 'short' }), s: o.har.reduce((a, x) => a + x.set.length, 0), k: sayiYaz(Math.round(kgdan(tonaj(o)))) };
    return Math.round(tonaj(o)) ? kgMetin(t('Geçen sefer ({g}): {s} set, {k} kg toplam yük.', v)) : t('Geçen sefer ({g}): {s} set.', v);
  };
  const afUst = off ? t('Bugün off') : acik ? t('Yarım kalan antrenman') : t('Sıradaki antrenman');
  const afAd = off ? t('Dinlen') : gunAd(g.ad);
  ek.innerHTML = `<section class="ekran dolu"><div class="hrk ev">
    <div class="yap">${sahneHtml(off ? 'durus' : ilk ? ilk.h : 'durus', afis(afUst, afAd), 'tam afisli')}</div>
    <div class="ekran ustune">
      ${off ? `<div class="siradaki"><p class="sol">${dd.el ? t('Bugünü takvimden off yaptın.') : t('Kasların bugün toparlanıyor.')} ${!dd.el && p.dongu?.not?.[D.dongu?.gun] ? t('Programına göre: {x}', { x: `<b>${kac(t(p.dongu.not[D.dongu.gun]))}</b>` }) : t('Yürüyüş ya da esneme iyi gelir.')}</p><p>${dd.kalan === 1 ? t('Sıradaki: {ad}, yarın.', { ad: `<b>${kac(gunAd(sonra.ad))}</b>` }) : t('Sıradaki: {ad}, {n} gün sonra.', { ad: `<b>${kac(gunAd(sonra.ad))}</b>`, n: dd.kalan })}</p><a class="dug ikn tam" href="#antrenman">${t('Yine de antrenman yap')}</a></div>` : ''}
      <div class="siradaki"${off ? ' hidden' : ''}><div class="bilgiler"><span>${t('{n} hareket', { n: g.har.length })}</span><span>${t('{n} set', { n: setler })}</span><span>${t('yaklaşık {n} dk', { n: dakika(g) })}</span></div>${acik ? '' : vakitHtml(i)}<p class="sol">${gr}</p>${gecen ? `<p class="kck sol">${gecenMetin(gecen)}</p>` : ''}<a class="dug tam" href="#antrenman">${acik ? t('Devam et') : t('Antrenmana başla')}</a></div>
      ${donguMu(p) ? takvimHtml(p, l, simdi, h0, bu) : `<div class="kutu"><div class="satir"><h2>${t('Bu hafta')}</h2><span class="sol say">${t('{a} / {b} antrenman', { a: bu.filter((o) => !o.serbest).length, b: p.gunler.length })}</span></div><ol class="hafta">${gunler}</ol><p class="kck sol">${s > 1 ? t('{n} haftadır ara vermeden çalışıyorsun.', { n: s }) + ' ' : ''}${t('Bir güne dokunup değiştirebilirsin.')}</p></div>`}
      ${beslenmeKart()}
      ${!G.ornek && yedekGerek() ? `<div class="onr" id="yedek-hatir"><b>${t('Kayıtlarını yedekle')}</b>${t(yerli() ? '{n} antrenman yalnız bu telefonda duruyor. Bir dosyaya al, telefon değişse de kaybolmasın.' : '{n} antrenman yalnız bu tarayıcıda duruyor. Bir dosyaya al, telefon değişse de kaybolmasın.', { n: D.gecmis.length })} <button class="cip" data-yedek-al>${t('Yedeğini indir')}</button></div>` : ''}
      ${toparHtml(l, simdi)}
      ${on ? `<div class="blok"><div class="satir"><h2>${t('Öneri')}</h2><a href="#gelisim">${t('Hepsi')}</a></div>${onrHtml(on)}</div>` : ''}
      <div class="blok"><h2>${t('Bugünün hareketleri')}</h2><div class="gun-sira">${g.har.map((x) => `<a href="#hareket-${x.h}">${kucuk(x.h)}<b>${t(H[x.h].ad)}</b><span class="sol kck say">${x.set} × ${tkr(x)}${x.sure ? ' ' + t('sn') : ''}${kgOn(x)}</span></a>`).join('')}</div>${g.har.some((x) => sonraki(l, x, simdi, p.id)?.kg) ? `<p class="kck sol">${t('Kilolar, bu hareketlerdeki son antrenmanlarına göre önerildi. Antrenmanda nedenini görürsün.')}</p>` : ''}</div>
      <p class="kaynak">${t(yerli() ? 'Kayıtların yalnız bu telefonda durur.' : 'Demo: kayıtların yalnız bu tarayıcıda durur.')}</p>
    </div></div></section>`;
  const sk = () => (off ? sahneKur($('#sahne'), null, {}) : sahneKur($('#sahne'), ilk ? ilk.h : null, ilk ? H[ilk.h].k : {}, 0, true));
  sk();
  beslenmeKur();
  yedekKur(ek);
  vakitKur(ek, i, bugun);
  toparKur(l, simdi, sk, afUst, afAd);
  $$('[data-tk]', ek).forEach((b) => (b.onclick = () => gunDegis(p, +b.dataset.tk)));
}

/* a day of the calendar changed by hand: another training day, off, or back to the program */
function gunDegis(p, tm) {
  const simdi = Date.now();
  const x = plan(p, D, simdi, tm, 1)[0];
  const e = elGun(p, D, tm);
  const ad = tarih(new Date(tm), { weekday: 'long', day: 'numeric', month: 'long' });
  const sec = (k, b, alt) => `<button type="button" data-sec="${k}" aria-pressed="${k === (x.tip === 'off' ? 'off' : String(x.i))}"><span><b>${b}</b><small>${alt}</small></span><i class="tk" aria-hidden="true">${TIK}</i></button>`;
  tabaka(
    ad[0].toLocaleUpperCase(YER) + ad.slice(1),
    `<div class="blok">
      <div class="secenek tk-sec" role="group" aria-label="${t('Bu gün ne yapacaksın?')}">${p.gunler.map((g, i) => sec(String(i), kac(gunAd(g.ad)), t('{n} hareket', { n: g.har.length }))).join('')}${sec('off', t('Off'), t('Dinlenme günü'))}</div>
      <p class="kck sol">${donguMu(p) ? t('Off yaparsan döngü bekler, sonraki günler bir gün kayar. Başka bir gün seçersen döngü o günden devam eder.') : t('Yalnız bu tarih değişir; haftanın geri kalanı programındaki gibi.')}</p>
      ${e ? `<button type="button" class="dug ikn tam" data-geri-al>${t('Programa bırak')}</button>` : ''}</div>`,
    (d, kapat) => {
      const bitir = (y) => {
        elKoy(p, D, tm, y, simdi);
        sakla();
        kapat();
        bugun();
      };
      $$('[data-sec]', d).forEach((b) => (b.onclick = () => bitir(b.dataset.sec === 'off' ? { off: true } : { i: +b.dataset.sec })));
      const g = $('[data-geri-al]', d);
      if (g) g.onclick = () => bitir(null);
    },
  );
}

/* a cycle's two weeks from this Monday: done, planned days with their names, off days */
const kisaAd = (g, i) => {
  const a = String(gunAd(g.ad) || '').replace(/^(gün|gun|day)\s*\d+\s*[-:–.]?\s*/i, '').trim();
  return a ? a.split(/[\s/,+&-]+/)[0].slice(0, 6) : `${i + 1}.`;
};
function takvimHtml(p, l, simdi, h0, bu) {
  const pl = plan(p, D, simdi, h0, 14);
  const bg = bas(simdi);
  const li = pl
    .map((x, d) => {
      const yap = l.some((o) => !o.serbest && bas(o.t) === x.t);
      const cls = yap ? 'yap' : x.tip === 'gun' ? 'plan' : x.tip === 'off' ? 'off' : '';
      const et = yap ? t('yapıldı') : x.tip === 'gun' ? kisaAd(p.gunler[x.i], x.i) : x.tip === 'off' ? t('off') : '';
      const ic = `<small>${tarih(new Date(x.t), { weekday: 'short' })}</small><i>${yap ? TIK : new Date(x.t).getDate()}</i><em>${et}</em><span class="gizli">${yap ? t('antrenman yapıldı') : x.tip === 'gun' ? kac(gunAd(p.gunler[x.i].ad)) : x.tip === 'off' ? t('off gün') : ''}${x.el ? ', ' + t('elle değiştirildi') : ''}</span>`;
      return `<li class="${cls}${x.t === bg ? ' bg' : ''}${x.el ? ' el' : ''}">${x.tip && !yap ? `<button class="tk-g" data-tk="${x.t}">${ic}</button>` : ic}</li>`;
    })
    .join('');
  return `<div class="kutu"><div class="satir"><h2>${t('Takvim')}</h2><span class="sol say">${t('bu hafta {a} / {b}', { a: bu.filter((o) => !o.serbest).length, b: haftalik(p) })}</span></div><ol class="hafta takvim2">${li}</ol><p class="kck sol">${donguMetin(p)}. ${t('Bir gün kaçırırsan döngü bekler, kaldığın yerden devam eder. Bir güne dokunup değiştirebilirsin.')}</p></div>`;
}

/* the muscles' rest: each group's freshness, and the figure with the tired ones lit (red tired, orange on the mend) */
function toparHtml(l, simdi) {
  if (!l.length) return '';
  const tp = toparlanma(l, simdi);
  const dinc = tp.filter((x) => x.dinc >= 80).map((x) => t(x.ad));
  return `<div class="kutu" id="topar"><div class="satir"><h2>${t('Kasların')}</h2><button class="cip" id="topar-gor" aria-pressed="false">${t('Maskotta gör')}</button></div>
    <ul class="topar">${tp
      .map((x) => `<li><b>${t(x.ad)}</b><span class="topar-c" aria-hidden="true"><i class="${x.dinc < 45 ? 'yor' : x.dinc < 80 ? 'yar' : ''}" style="width:${Math.max(4, x.dinc)}%"></i></span><small class="say">${x.dinc >= 80 ? t('Dinç') : t('%{n} · {s} saate dinç', { n: x.dinc, s: x.saat })}</small></li>`)
      .join('')}</ul>
    <p class="kck sol">${dinc.length === tp.length ? t('Bütün kasların dinlenmiş.') : dinc.length ? t('Bugün en dinç: {l}.', { l: dinc.join(', ') }) : t('Kasların yorgun, hafif bir gün ya da dinlenme iyi gelir.')}</p></div>`;
}
function toparKur(l, simdi, geri, ust, ad) {
  const b = $('#topar-gor');
  if (!b) return;
  b.onclick = () => {
    const ac = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', ac);
    b.textContent = ac ? t('Antrenmana dön') : t('Maskotta gör');
    const yer = $('#sahne');
    $('.afis small', yer).textContent = ac ? t('Kasların ne durumda') : ust;
    $('.afis h1', yer).textContent = ac ? t('Toparlanma') : ad;
    $('.aci', yer)?.remove();
    if (ac) {
      const k = yorgunluk(l, simdi);
      const pay = {};
      for (const id in k) if (k[id] >= 0.2) pay[id] = k[id] >= 0.5 ? 1 : 0.5;
      yer.insertAdjacentHTML('beforeend', `<div class="aci">${aciHtml}</div><p class="renk topar-renk kck" aria-hidden="true"><span><i class="r-ana"></i>${t('Yorgun')}</span><span><i class="r-yar"></i>${t('Toparlanıyor')}</span></p>`);
      aciKur(yer);
      sahneKur(yer, null, pay, 0.9, true, 4);
      scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      $('.topar-renk', yer)?.remove();
      yer.querySelectorAll('.etk, .etk-c').forEach((x) => x.remove());
      geri();
    }
  };
}
