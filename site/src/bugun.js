/* Bugün: the home. What is next, how the week goes, one piece of advice. */
import { HAREKETLER as H, GRUP } from './veri.js';
import { dakika } from './program.js';
import { pzt, bas, seri, oneriler, yorgunluk, toparlanma } from './gelisim.js';
import { yedekGerek, yedekKur } from './yedek.js';
import { bugunku, vakitHtml, vakitKur } from './vakit.js';
import { donguMu, durum, plan, siradaki, haftalik, donguMetin } from './takvim.js';
import { $, ek, kac, D, G, gecmis, sahneKur, sahneHtml, aciHtml, aciKur, GUNK, kucuk, tkr, TIK } from './ortak.js';

export const onrHtml = (o) => `<div class="onr ${o.tip === 'iyi' ? 'art' : ''}"><b>${o.ad}</b>${o.metin}${o.id ? ` <a href="#hareket-${o.id}">Harekete bak</a>` : ''}</div>`;
export const afis = (ust, ad) => `<div class="afis"><small>${ust}</small><h1>${ad}</h1></div>`;

/* the three ways to a program: shared by the first screens and the program page */
const IK = {
  yukle: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
  kur: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M16 4v4M8 10v4M14 16v4"/></svg>',
  hazir: '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z"/></svg>',
};
export const yolHtml = (one = 'kur') => `<div class="secenek">
  <a href="#kur"${one === 'kur' ? ' class="one"' : ''}>${IK.kur}<span><b>Bana program kur</b><small>Birkaç soru, bir dakika</small></span></a>
  <a href="#yukle"${one === 'yukle' ? ' class="one"' : ''}>${IK.yukle}<span><b>Kendi programımı ekle</b><small>Yapıştır, dosya seç ya da elle yaz</small></span></a>
  <a href="#hazir">${IK.hazir}<span><b>Hazır program seç</b><small>Seviyene göre hazır haftalar</small></span></a></div>`;

export function bugun() {
  const simdi = Date.now();
  const p = D.prog;
  if (!p) {
    ek.innerHTML = `<section class="ekran dolu"><div class="hrk ev"><div class="yap">${sahneHtml('durus', afis('Hoş geldin', 'Hazır mısın?'), 'tam afisli')}</div><div class="ekran ustune">${yolHtml()}<a class="dug ikn" href="#ogren">Önce hareketleri gezeyim</a></div></div></section>`;
    sahneKur($('#sahne'), null, {});
    return;
  }
  const i = D.oturum?.har?.[0]?.x && D.oturum.gun < p.gunler.length ? D.oturum.gun : siradaki(p, D, simdi);
  const acik = D.oturum?.gun === i && D.oturum.har.some((x) => x.set.length);
  const g = acik ? p.gunler[i] : bugunku(i);
  const dd = donguMu(p) ? durum(p, D.dongu, simdi) : null;
  const off = !!dd?.off && !acik;
  const h0 = pzt(simdi);
  const l = gecmis();
  const bu = l.filter((o) => o.t >= h0);
  const gunler = Array.from({ length: 7 }, (_, d) => {
    const t = new Date(h0);
    t.setDate(t.getDate() + d);
    const yap = bu.some((o) => bas(o.t) === t.getTime());
    const bg = t.getTime() === bas(simdi);
    const plan = p.gunler.some((x) => x.gun === d);
    return `<li class="${yap ? 'yap' : plan ? 'plan' : ''}${bg ? ' bg' : ''}"><small>${GUNK[d]}</small><i>${yap ? TIK : t.getDate()}</i><span class="gizli">${yap ? 'antrenman yapıldı' : plan ? 'antrenman günü' : 'dinlenme'}</span></li>`;
  }).join('');
  const s = seri(l, simdi);
  const on = oneriler(l, p, simdi)[0];
  const ilk = g.har.find((x) => H[x.h].oku);
  const gr = [...new Set(g.har.flatMap((x) => H[x.h].grup))].map((x) => GRUP[x].ad).join(', ');
  const setler = g.har.reduce((a, x) => a + x.set, 0);
  ek.innerHTML = `<section class="ekran dolu"><div class="hrk ev">
    <div class="yap">${sahneHtml(off ? 'durus' : ilk ? ilk.h : 'durus', off ? afis('Bugün off', 'Dinlen') : afis(acik ? 'Yarım kalan antrenman' : 'Sıradaki antrenman', g.ad), 'tam afisli')}</div>
    <div class="ekran ustune">
      ${off ? `<div class="siradaki"><p class="sol">Kasların bugün toparlanıyor. Yürüyüş ya da esneme iyi gelir.</p><p>Sıradaki: <b>${kac(g.ad)}</b>, ${dd.kalan === 1 ? 'yarın' : `${dd.kalan} gün sonra`}.</p><a class="dug ikn tam" href="#antrenman">Yine de antrenman yap</a></div>` : ''}
      <div class="siradaki"${off ? ' hidden' : ''}><div class="bilgiler"><span>${g.har.length} hareket</span><span>${setler} set</span><span>yaklaşık ${dakika(g)} dk</span></div>${acik ? '' : vakitHtml(i)}<p class="sol">${gr}</p><a class="dug tam" href="#antrenman">${acik ? 'Devam et' : 'Antrenmana başla'}</a></div>
      ${donguMu(p) ? takvimHtml(p, l, simdi, h0, bu) : `<div class="kutu"><div class="satir"><h2>Bu hafta</h2><span class="sol say">${bu.filter((o) => !o.serbest).length} / ${p.gunler.length} antrenman</span></div><ol class="hafta">${gunler}</ol>${s > 1 ? `<p class="kck sol">${s} haftadır ara vermeden çalışıyorsun.</p>` : ''}</div>`}
      ${!G.ornek && yedekGerek() ? `<div class="onr" id="yedek-hatir"><b>Kayıtlarını yedekle</b>${D.gecmis.length} antrenman yalnız bu tarayıcıda duruyor. Bir dosyaya al, telefon değişse de kaybolmasın. <button class="cip" data-yedek-al>Yedeğini indir</button></div>` : ''}
      ${toparHtml(l, simdi)}
      ${on ? `<div class="blok"><div class="satir"><h2>Öneri</h2><a href="#gelisim">Hepsi</a></div>${onrHtml(on)}</div>` : ''}
      <div class="blok"><h2>Bugünün hareketleri</h2><div class="gun-sira">${g.har.map((x) => `<a href="#hareket-${x.h}">${kucuk(x.h)}<b>${H[x.h].ad}</b><span class="sol kck say">${x.set} × ${tkr(x)}${x.sure ? ' sn' : ''}</span></a>`).join('')}</div></div>
      <p class="kaynak">Demo: kayıtların yalnız bu tarayıcıda durur.</p>
    </div></div></section>`;
  const sk = () => (off ? sahneKur($('#sahne'), null, {}) : sahneKur($('#sahne'), ilk ? ilk.h : null, ilk ? H[ilk.h].k : {}, 0, true));
  sk();
  yedekKur(ek);
  vakitKur(ek, i, bugun);
  toparKur(l, simdi, sk, off ? 'Bugün off' : acik ? 'Yarım kalan antrenman' : 'Sıradaki antrenman', off ? 'Dinlen' : g.ad);
}

/* a cycle's two weeks from this Monday: done, planned days with their names, off days */
const kisaAd = (g, i) => {
  const a = String(g.ad || '').replace(/^(gün|gun|day)\s*\d+\s*[-:–.]?\s*/i, '').trim();
  return a ? a.split(/[\s/,+&-]+/)[0].slice(0, 6) : `${i + 1}.`;
};
function takvimHtml(p, l, simdi, h0, bu) {
  const pl = plan(p, D, simdi, h0, 14);
  const bg = bas(simdi);
  const li = pl
    .map((x, d) => {
      const yap = l.some((o) => !o.serbest && bas(o.t) === x.t);
      const cls = yap ? 'yap' : x.tip === 'gun' ? 'plan' : x.tip === 'off' ? 'off' : '';
      const et = yap ? 'yapıldı' : x.tip === 'gun' ? kisaAd(p.gunler[x.i], x.i) : x.tip === 'off' ? 'off' : '';
      return `<li class="${cls}${x.t === bg ? ' bg' : ''}"><small>${GUNK[d % 7]}</small><i>${yap ? TIK : new Date(x.t).getDate()}</i><em>${et}</em><span class="gizli">${yap ? 'antrenman yapıldı' : x.tip === 'gun' ? kac(p.gunler[x.i].ad) : x.tip === 'off' ? 'off gün' : ''}</span></li>`;
    })
    .join('');
  return `<div class="kutu"><div class="satir"><h2>Takvim</h2><span class="sol say">bu hafta ${bu.filter((o) => !o.serbest).length} / ${haftalik(p)}</span></div><ol class="hafta takvim2">${li}</ol><p class="kck sol">${donguMetin(p)}. Bir gün kaçırırsan döngü bekler, kaldığın yerden devam eder.</p></div>`;
}

/* the muscles' rest: each group's freshness, and the figure with the tired ones lit (red tired, orange on the mend) */
function toparHtml(l, simdi) {
  if (!l.length) return '';
  const t = toparlanma(l, simdi);
  const dinc = t.filter((x) => x.dinc >= 80).map((x) => x.ad);
  return `<div class="kutu" id="topar"><div class="satir"><h2>Kasların</h2><button class="cip" id="topar-gor" aria-pressed="false">Maskotta gör</button></div>
    <ul class="topar">${t
      .map((x) => `<li><b>${x.ad}</b><span class="topar-c" aria-hidden="true"><i class="${x.dinc < 45 ? 'yor' : x.dinc < 80 ? 'yar' : ''}" style="width:${Math.max(4, x.dinc)}%"></i></span><small class="say">${x.dinc >= 80 ? 'Dinç' : `%${x.dinc} · ${x.saat} saate dinç`}</small></li>`)
      .join('')}</ul>
    <p class="kck sol">${dinc.length === t.length ? 'Bütün kasların dinlenmiş.' : dinc.length ? `Bugün en dinç: ${dinc.join(', ')}.` : 'Kasların yorgun, hafif bir gün ya da dinlenme iyi gelir.'}</p></div>`;
}
function toparKur(l, simdi, geri, ust, ad) {
  const b = $('#topar-gor');
  if (!b) return;
  b.onclick = () => {
    const ac = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', ac);
    b.textContent = ac ? 'Antrenmana dön' : 'Maskotta gör';
    const yer = $('#sahne');
    $('.afis small', yer).textContent = ac ? 'Kasların ne durumda' : ust;
    $('.afis h1', yer).textContent = ac ? 'Toparlanma' : ad;
    $('.aci', yer)?.remove();
    if (ac) {
      const k = yorgunluk(l, simdi);
      const pay = {};
      for (const id in k) if (k[id] >= 0.2) pay[id] = k[id] >= 0.5 ? 1 : 0.5;
      yer.insertAdjacentHTML('beforeend', `<div class="aci">${aciHtml}</div><p class="renk topar-renk kck" aria-hidden="true"><span><i class="r-ana"></i>Yorgun</span><span><i class="r-yar"></i>Toparlanıyor</span></p>`);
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
