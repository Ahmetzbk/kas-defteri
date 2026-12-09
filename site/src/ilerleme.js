/* Gelişim: muscles against their line, strength over time, advice, the calendar, the log with its notes, and the body
   (Vücut: body weight, measures, the last four weeks of eating against the target). */
import { HAREKETLER as H, KAS, GRUP } from './veri.js';
import { yerli } from './yerli.js';
import { ALT, hedefSet, programKur } from './program.js';
import { yapilan, cizgi, seri, oneriler, ornek, pzt, bas, GUN, sayi, plato, haftaKova, hareketliOrt, egim, rekorNoktalari, degisim, rekorListesi } from './gelisim.js';
import { cizgiGrafik, cubukGrafik, kucukCizgiler, mikro } from './grafik.js';
import { $, $$, ek, kac, D, G, S, sakla, sv, gecmis, sahneKur, sahneHtml, aciHtml, aciKur, hacimHtml, isik, tabaka, bolumHtml, bolumKur } from './ortak.js';
import { t, DIL, sayi as sy, tarih as td } from './dil.js';
import { nokta } from './ogren.js';
import { agYaz, agSayi, agB, kgdan, kgya, kgMetin, yukYaz, lbMi, cmden, cmye, uzB } from './birim.js';
import { onrHtml, afis } from './bugun.js';
import { haftalik } from './takvim.js';
import { haftaOrt, hedefHesap } from './yemek.js';
import { harcamaTahmin } from './harcama.js';

const yaz1 = (n) => sy(n, { maximumFractionDigits: 1 });
const tarih = (x, o = { day: 'numeric', month: 'long' }) => td(new Date(x), o);
/* the measures' names: the muscle tables use the same Turkish words for other things, so they get their own keys */
const olcuAd = (ad) => (DIL === 'tr' ? ad : t('ölçü: ' + ad));

let ara = null;
let secili = null;
let bolum = 'ozet';
/* body measures, cm: which one the graph shows */
const OLCU = [['bel', 'Bel'], ['gogus', 'Göğüs'], ['kol', 'Kol'], ['kalca', 'Kalça'], ['bacak', 'Bacak']];
let olcuSec = 'bel';
function olcuHtml() {
  const o = D.olcu || {};
  const l = o[olcuSec] || [];
  /* the ones with a single entry are listed; the others get a small chart */
  const ozet = OLCU.filter(([k]) => o[k]?.length === 1).map(([k, ad]) => {
    const x = o[k];
    const f = x[x.length - 1].v - x[0].v;
    return `<li><b>${olcuAd(ad)}</b><span class="say">${yaz1(cmden(x[x.length - 1].v))} ${uzB()}</span><small class="say ${f < 0 ? 'eksi' : f > 0 ? 'arti' : ''}">${x.length > 1 ? (f > 0 ? '+' : f < 0 ? '−' : '') + yaz1(cmden(Math.abs(f))) : t('ilk ölçüm')}</small></li>`;
  });
  return `<div class="kutu"><h2>${t('Vücut ölçüleri')}</h2>
    <div class="ikili olcu-sec" role="group" aria-label="${t('Ölçü')}">${OLCU.map(([k, ad]) => `<button data-olcu="${k}" aria-pressed="${k === olcuSec}">${olcuAd(ad)}</button>`).join('')}</div>
    <form class="kiloyaz" id="olcu"><label><span class="gizli">${olcuAd(OLCU.find(([k]) => k === olcuSec)[1])}, ${uzB()}</span><input inputmode="decimal" placeholder="${yaz1(cmden({ bel: 82, gogus: 100, kol: 35, kalca: 98, bacak: 58 }[olcuSec]))}" maxlength="5" autocomplete="off"><i>${uzB()}</i></label><button class="dug">${t('Kaydet')}</button></form>
    ${OLCU.some(([k]) => o[k]?.length > 1) ? '<div id="olcugr"></div>' : `<p class="kck sol">${t('Mezurayla, sabah, aynı yerden ölç.')} ${l.length ? t('İkinci ölçümden sonra küçük grafik görünür.') : t('Ayda bir yeter.')}</p>`}
    ${ozet.length ? `<ul class="olcu-l">${ozet.join('')}</ul>` : ''}</div>`;
}
function olcuKur(yenile) {
  $$('[data-olcu]').forEach((b) => (b.onclick = () => ((olcuSec = b.dataset.olcu), yenile())));
  const og = $('#olcugr');
  if (og) kucukCizgiler(og, OLCU.filter(([k]) => D.olcu?.[k]?.length > 1).map(([k, ad]) => ({ ad: olcuAd(ad), birim: uzB(), ondalik: 1, pts: [...D.olcu[k]].sort((a, b) => a.t - b.t).map((x) => ({ t: x.t, v: cmden(x.v) })) })));
  const f = $('#olcu');
  if (f)
    f.onsubmit = (e) => {
      e.preventDefault();
      const n = cmye($('input', f).value);
      if (n < 10 || n > 250) return $('input', f).focus();
      D.olcu ||= {};
      D.olcu[olcuSec] = (D.olcu[olcuSec] || []).filter((x) => bas(x.t) !== bas(Date.now())).concat({ t: bas(Date.now()), v: n });
      sakla();
      yenile();
    };
}

export function ilerleme() {
  const l = gecmis();
  const simdi = Date.now();
  /* no workouts yet: the body's section still opens on its own */
  if (!l.length && bolum === 'vucut' && !G.ornek) {
    ek.innerHTML = `<section class="ekran"><h1>${t('Gelişim')}</h1><button class="cip vucut-geri" id="vucut-geri">${t('Antrenman kayıtları')}</button><div class="ekran" id="bolum"></div></section>`;
    $('#vucut-geri').onclick = () => {
      bolum = 'ozet';
      ilerleme();
    };
    vucut();
    return;
  }
  if (!l.length) {
    ek.innerHTML = `<section class="ekran dolu"><div class="hrk"><div class="yap">${sahneHtml('durus', afis(t('Kayıtların burada birikecek'), t('Gelişim')), 'tam afisli')}</div><div class="ekran ustune"><div class="blok"><p class="sol">${t('İlk antrenmanını kaydedince kasların haftalık çalışması, kiloların ve öneriler burada görünür.')}</p></div>
      <div class="kumanda"><a class="dug" href="#bugun">${t('Antrenmana başla')}</a><button class="dug ikn" id="ornek">${t('Örnek kayıtlarla gör')}</button></div>
      <button class="dug ikn" id="vucut-bos">${t('Kilo, ölçüler ve beslenme')}</button></div></div></section>`;
    sahneKur($('#sahne'), null, {});
    $('#vucut-bos').onclick = () => {
      bolum = 'vucut';
      ilerleme();
      scrollTo(0, 0);
    };
    $('#ornek').onclick = () => {
      G.ornek = ornek(D.prog || programKur({ ...D.cevap, agri: [], dur: [] }), Date.now());
      ilerleme();
      scrollTo(0, 0);
    };
    return;
  }
  const s = sv();
  const h0 = pzt(simdi);
  const bu = yapilan(l, h0);
  const gec = yapilan(l, pzt(h0 - GUN), h0);
  const hedefGun = haftalik(D.prog);
  const buS = l.filter((o) => o.t >= h0 && !o.serbest).length;
  const on = oneriler(l, D.prog, simdi);
  const hep = [...new Set(l.flatMap((o) => o.har.map((x) => x.h)))].map((id) => ({ id, l: cizgi(l, id) })).filter((x) => x.l.length).sort((a, b) => b.l.length - a.l.length);
  if (!hep.some((x) => x.id === secili)) secili = (hep.find((x) => H[x.id].b && x.l[0].kgli) || hep[0]).id;
  const kilo = G.ornek ? [] : D.kilo;
  if (!ara || (ara === 'hafta' && !bu.set)) ara = bu.set ? 'hafta' : 'dort';
  ek.innerHTML = `<section class="ekran">
    <h1>${t('Gelişim')}</h1>
    ${G.ornek ? `<p class="ornek">${t('Örnek kayıt, senin verin değil.')} <button id="ornek-kapat">${t('Kapat')}</button></p>` : ''}
    ${bolumHtml(t('Gelişimin bölümleri'), [['ozet', t('Özet')], ['kas', t('Kaslar')], ['guc', s === 1 ? t('Kilolar') : t('Güç')], ['kayit', t('Kayıtlar')], ['vucut', t('Vücut')]], bolum)}
    <div class="ekran" id="bolum"></div>
  </section>`;
  const k = $('#ornek-kapat');
  if (k) k.onclick = () => {
    G.ornek = null;
    ilerleme();
  };
  const KAYNAK = `<p class="kaynak">${t('Öneriler kurallarla çıkar, yapay zeka kullanılmaz. Antrenör denetimi bekliyor.')} ${G.ornek ? '' : t(yerli() ? 'Kayıtların yalnız bu telefonda durur.' : 'Kayıtların yalnız bu tarayıcıda durur.')}</p>`;
  const BOLUM = {
    ozet() {
      const hf = haftaKova(l, 12, simdi);
      /* this week so far against last week up to the same day and hour: a Tuesday is not compared with a whole week */
      const bh = hf[11];
      const gh = haftaKova(l.filter((o) => o.t <= simdi - 7 * GUN), 12, simdi - 7 * GUN)[11];
      const sat = (ad, b, g, f) => {
        const d = g ? ((b - g) / g) * 100 : null;
        const ok = b > g ? '▲' : b < g ? '▼' : '=';
        return `<div class="hf-sat"><span>${ad}</span><b class="say">${f(b)}</b><small class="say">${t('geçen hafta bu zamana kadar {n}', { n: f(g) })}${g && b !== g ? ` · ${ok} ${d > 0 ? '+' : '−'}${t('%{n}', { n: Math.round(Math.abs(d)) })}` : b === g ? ' · ' + t('aynı') : g ? '' : ' · ' + t('yeni')}</small></div>`;
      };
      const ton = (x) => yukYaz(x, (n) => t('{n} ton', { n: yaz1(n) })); 
      const hdfSet = planSet();
      const hbar = (f) => hf.map((x) => ({ etiket: tarih(x.t, { day: 'numeric', month: 'short' }), uzun: t('{d} haftası', { d: tarih(x.t, { day: 'numeric', month: 'long' }) }), seri: [f(x)] }));
      const sonKg = [...kilo].sort((a, b) => a.t - b.t).pop();
      $('#bolum').innerHTML = `<div class="kutu hf-kart"><h2>${t('Bu hafta / geçen hafta')}</h2>${sat(t('Antrenman'), bh.antr, gh.antr, String)}${sat(t('Set'), bh.set, gh.set, String)}${sat(t('Tonaj'), bh.ton, gh.ton, ton)}<p class="kck sol say">${t('{n} hafta üst üste antrenman.', { n: seri(l, simdi) })} ${t('Bu hafta, geçen haftanın aynı gününe ve saatine kadar olanla kıyaslanır.')}</p></div>
        ${on.length ? `<div class="blok"><h2>${t('Öneriler')}</h2><div class="onrler">${on.map(onrHtml).join('')}</div></div>` : ''}
        <div class="kutu"><h2>${t('Haftalık set, son 12 hafta')}</h2><div id="hset"></div></div>
        <div class="kutu"><h2>${t('Haftalık antrenman, son 12 hafta')}</h2><div id="hantr"></div></div>
        <div class="iki2"><div class="kutu"><h2>${t('Son 12 hafta')}</h2><div class="takvim" id="takvim"></div></div>
        ${G.ornek ? '' : `<div class="kutu vucut-bag"><h2>${t('Vücut')}</h2><p class="sol">${sonKg ? t('Son kilon {k}.', { k: `<b class="say">${agYaz(sonKg.kg)}</b>` }) + ' ' : ''}${t('Kilo, ölçüler ve beslenme Vücut bölümünde.')}</p><button class="dug ikn" id="vucut-git">${t("Vücut'a git")}</button></div>`}</div>${KAYNAK}`;
      cubukGrafik($('#hset'), { bars: hbar((x) => x.set), seriler: [{ ad: t('Set') }], birim: t('set'), ad: t('Haftalık set'), hedef: hdfSet ? { v: hdfSet, ad: t('Hedef') } : null, sonKismi: true, bos: t('İlk antrenmandan sonra haftalık set çubukları burada görünür.') });
      cubukGrafik($('#hantr'), { bars: hbar((x) => x.antr), seriler: [{ ad: t('Antrenman') }], birim: t('antrenman'), ad: t('Haftalık antrenman'), hedef: { v: hedefGun, ad: t('Hedef') }, sonKismi: true });
      takvim(l, h0, simdi);
      const vg = $('#vucut-git');
      if (vg) vg.onclick = () => $('[data-bolum="vucut"]').click();
    },
    vucut,
    kas() {
      $('#bolum').innerHTML = `<div class="iki2"><div class="blok">${sahneHtml('durus', `<div class="aci">${aciHtml}</div>`)}<div class="ikili" role="group" aria-label="${t('Süre')}"><button data-ara="hafta">${t('Bu hafta')}</button><button data-ara="dort">${t('4 hafta')}</button></div></div><div class="kutu" id="kaslar"></div></div><div class="kutu"><h2>${t('Son 8 hafta, kas grubuna göre')}</h2><div id="kasgr"></div><p class="kck sol">${t('Çizgi: karın hariç beş grubun haftalık hedefinin toplamı. Yardımcı kas yarım set sayılır.')}</p></div>`;
      kasGrafik(l, simdi);
      sahneKur($('#sahne'), null, {}, 1);
      aciKur();
      $$('[data-ara]').forEach((b) => {
        b.onclick = () => {
          ara = b.dataset.ara;
          kaslar(l, h0);
        };
      });
      kaslar(l, h0);
    },
    guc() {
      const satir = hep.map(({ id, l: c }) => {
        const n = nokta(c);
        const v = n.n.map((x) => x.v);
        if (!v.length) return '';
        const d = (v[v.length - 1] / v[0] - 1) * 100;
        return `<tr><td>${t(H[id].ad)}</td><td>${yaz1(v[0])}</td><td>${yaz1(v[v.length - 1])}</td><td>${yaz1(Math.max(...v))}</td><td>${v.length < 2 ? '-' : `${d > 0 ? '+' : ''}${yaz1(d)}%${plato(c) ? ' · ' + t('duruyor') : ''}`}</td><td class="gc-mk">${mikro(n.n)}</td></tr>`;
      }).join('');
      const rek = rekorListesi(l).filter((x) => H[x.id]);
      const tg = (t) => tarih(t, { day: 'numeric', month: 'short' });
      const rsat = (x) => `<li><b>${t(H[x.id].ad)}</b>${x.kgli ? `<span class="say">${s === 1 ? t('En iyi set') : t('En iyi tahmin')} <b>${agYaz(x.v)}</b> · ${tg(x.gun)}</span>${x.agir ? `<span class="say">${t('En ağır set')} ${agYaz(x.agir.kg)} × ${x.agir.t} · ${tg(x.agir.gun)}</span>` : ''}` : `<span class="say">${t('En çok {n}', { n: `<b>${t('{n} tekrar', { n: yaz1(x.v) })}</b>` })} · ${tg(x.gun)}</span>`}</li>`;
      $('#bolum').innerHTML = `<div class="blok"><label class="sec-kutu"><span class="gizli">${t('Hareket')}</span><select id="har">${hep.map((x) => `<option value="${x.id}"${x.id === secili ? ' selected' : ''}>${t(H[x.id].ad)}</option>`).join('')}</select></label><div id="guc" class="blok"></div></div>
        ${rek.length ? `<div class="kutu"><h2>${t('Rekorlar')}</h2><ul class="gc-rek">${rek.slice(0, 8).map(rsat).join('')}</ul>${rek.length > 8 ? `<details class="aciklir"><summary>${t('Diğer {n} hareket', { n: rek.length - 8 })}</summary><ul class="gc-rek">${rek.slice(8).map(rsat).join('')}</ul></details>` : ''}<p class="kck sol">${t('En yeni rekor en üstte.')}</p></div>` : ''}
        ${s > 1 ? `<div class="kutu"><h2>${t('Bütün hareketler')}</h2><div class="tablo-k"><table class="hep-t"><thead><tr><th>${t('Hareket')}</th><th>${t('İlk')}</th><th>${t('Son')}</th><th>${t('En iyi')}</th><th>${t('Değişim')}</th><th>${t('Gidişat')}</th></tr></thead><tbody>${satir}</tbody></table></div><p class="kck sol">${kgMetin(t('Ağırlıklı hareketlerde tahmini 1 tekrar maksimum (kg, Epley), kilosuzlarda tekrar.'))}</p></div>` : ''}`;
      $('#har').onchange = (e) => {
        secili = e.target.value;
        guc(l);
      };
      guc(l);
    },
    kayit() {
      $('#bolum').innerHTML = `<div class="kayitlar">${[...l].sort((a, b) => b.t - a.t).slice(0, 60).map((o, i) => `<details${i > 9 ? ' hidden' : ''}><summary><span><b>${kac(t(o.ad))}</b><small>${tarih(o.t, { weekday: 'long', day: 'numeric', month: 'long' })}${o.sn ? ` · ${t('{n} dk', { n: Math.max(1, Math.round(o.sn / 60)) })}` : ''}</small></span><span class="sol say">${t('{n} set', { n: o.har.reduce((a, x) => a + x.set.length, 0) })}</span></summary>${o.har.map((x) => `<p class="kck"><b>${H[x.h] ? t(H[x.h].ad) : x.h}</b> <span class="say">${x.set.map((y) => (sayi(y.kg) ? agSayi(y.kg) + '×' : '') + y.t + (s === 3 && y.kal != null ? ` (${y.kal})` : '')).join(', ')}</span></p>`).join('')}${o.not ? `<p class="onr"><b>${t('Not')}</b>${kac(o.not)}</p>` : ''}${G.ornek ? '' : `<button class="cip" data-sil="${o.t}">${t('Kaydı sil')}</button>`}</details>`).join('')}</div>${l.length > 10 ? `<button class="dug ikn" id="hepsi">${t('Hepsini göster ({n})', { n: l.length })}</button>` : ''}`;
      const hp = $('#hepsi');
      if (hp) hp.onclick = () => {
        $$('.kayitlar details').forEach((d) => (d.hidden = false));
        hp.remove();
      };
      $$('[data-sil]').forEach((b) => {
        b.onclick = () => tabaka(t('Kayıt silinsin mi?'), `<p>${t('Bu antrenmanın setleri ve notu geri gelmez.')}</p><button class="dug tam" data-e>${t('Sil')}</button>`, (d, kapat) => {
          $('[data-e]', d).onclick = () => {
            D.gecmis = D.gecmis.filter((o) => String(o.t) !== b.dataset.sil);
            sakla();
            kapat();
            ilerleme();
          };
        });
      });
    },
  };
  bolumKur((b) => {
    bolum = b;
    BOLUM[b]();
  });
  BOLUM[bolum]();
}
/* Vücut: body weight (the chart with its 7-day average and the 4-week trend), body measures, and eating over 4 weeks */
function vucut() {
  const yer = $('#bolum');
  if (G.ornek) {
    yer.innerHTML = `<div class="kutu"><p class="sol">${t('Örnek kayıtlarda vücut bilgisi yok. Örneği kapatınca kendi kilonu, ölçülerini ve beslenmeni burada görürsün.')}</p></div>`;
    return;
  }
  const simdi = Date.now();
  const yenile = () => {
    const y = scrollY;
    ilerleme();
    scrollTo(0, y);
  };
  const kg = [...(D.kilo || [])].sort((a, b) => a.t - b.t).map((x) => ({ t: x.t, v: x.kg }));
  const kgU = kg.map((x) => ({ t: x.t, v: kgdan(x.v) })); // the chart and the slope in the person's unit
  const eg = egim(kgU, 28, simdi);
  const hdf = hedefHesap(D.beden, kg.length ? kg[kg.length - 1].v : null);
  const hf = haftaOrt(D.yemek, simdi, 4);
  const olc = harcamaTahmin(D.yemek, D.kilo, simdi);
  const yazilan = hf.some((x) => x.gun);
  yer.innerHTML = `<div class="iki2"><div class="kutu"><h2>${t('Vücut ağırlığı')}</h2><form class="kiloyaz" id="kilo"><label><span class="gizli">${kgMetin(t('Vücut ağırlığı, kg'))}</span><input inputmode="decimal" placeholder="${lbMi() ? '160' : sy(72.5)}" maxlength="5" autocomplete="off"><i>${agB()}</i></label><button class="dug">${t('Kaydet')}</button></form><div id="kgr"></div>${eg != null ? `<p class="sol say gc-trend">${Math.abs(eg) < 0.05 ? t('Son 4 haftada ağırlığın değişmedi.') : kgMetin(t('Son 4 haftada haftada {n} kg', { n: (eg < 0 ? '−' : '+') + yaz1(Math.abs(eg)) }))}</p>` : ''}</div>
    ${olcuHtml()}</div>
    <div class="kutu vucut-bsl"><div class="satir"><h2>${t('Beslenme')}</h2><a href="#beslenme">${t('Yediklerin')}</a></div>
      ${yazilan ? `<div class="vucut-bsl-iki"><div class="blok"><h3>${t('Son 4 hafta, günlük ortalama kalori')}</h3><div id="bsl-kgr"></div></div><div class="blok"><h3>${t('Son 4 hafta, günlük ortalama protein')}</h3><div id="bsl-pgr"></div></div></div><p class="kck sol">${t('Yalnız yemek yazdığın günler ortalamaya girer.')} ${hdf ? t('Kesik çizgi tahmini hedefin.') : t('Hedefini Beslenme ekranında hesaplayınca çizgisi de görünür.')}</p>${olc.kcal ? `<p class="sol say">${hdf && !hdf.olcum ? t('Kayıtlarına göre gerçek harcaman yaklaşık {k} kcal; formül {f} diyor. Hedefim\'den hedefini buna göre kurabilirsin.', { k: `<b>${sy(olc.kcal)} kcal</b>`, f: sy(hdf.formul) }) : t('Kayıtlarına göre gerçek harcaman yaklaşık {k} kcal.', { k: `<b>${sy(olc.kcal)} kcal</b>` })}</p>` : ''}` : `<p class="sol">${t('Yediklerini Beslenme ekranında yazınca haftalık ortalaman burada görünür.')}</p>`}</div>`;
  cizgiGrafik($('#kgr'), { pts: kgU, ma: hareketliOrt(kgU, 7), maAd: t('7 günlük ortalama'), birim: agB(), ad: t('Vücut ağırlığı'), ondalik: 1, bos: kg.length ? kgMetin(t('{d}: {n} kg. İkinci ölçümden sonra çizgi görünür.', { d: tarih(kg[0].t), n: yaz1(kgU[0].v) })) : t('Kilonu yazınca çizgi ve 7 günlük ortalama burada görünür.') });
  if (yazilan) {
    const bar = (f) => hf.map((x) => ({ etiket: tarih(x.t, { day: 'numeric', month: 'short' }), uzun: t('{d} haftası · {n} gün yazıldı', { d: tarih(x.t, { day: 'numeric', month: 'long' }), n: x.gun }), seri: [f(x)] }));
    cubukGrafik($('#bsl-kgr'), { bars: bar((x) => x.k), seriler: [{ ad: t('Kalori') }], birim: 'kcal', ad: t('Günlük ortalama kalori'), ondalik: 0, renk: 'var(--iyi)', hedef: hdf ? { v: hdf.kcal, ad: t('Hedef') } : null, sonKismi: true });
    cubukGrafik($('#bsl-pgr'), { bars: bar((x) => x.p), seriler: [{ ad: t('Protein') }], birim: 'g', ad: t('Günlük ortalama protein'), ondalik: 0, renk: 'var(--gr-3)', hedef: hdf ? { v: hdf.p, ad: t('Hedef') } : null, sonKismi: true });
  }
  olcuKur(yenile);
  const f = $('#kilo');
  f.onsubmit = (e) => {
    e.preventDefault();
    const n = Math.round(kgya($('input', f).value) * 10) / 10;
    if (n < 25 || n > 300) return $('input', f).focus();
    D.kilo = (D.kilo || []).filter((x) => bas(x.t) !== bas(Date.now())).concat({ t: bas(Date.now()), kg: n });
    sakla();
    yenile();
  };
}
function kaslar(l, h0) {
  const hdf = D.prog ? hedefSet(D.prog.a) : ALT[sv()];
  const dort = ara === 'dort';
  /* four full weeks before this one, or what there is of them */
  const ilk = Math.min(...l.map((o) => pzt(o.t)));
  const den = dort ? Math.max(ilk, pzt(h0 - 28 * GUN + GUN * 0.5)) : h0;
  const n = dort ? Math.max(1, Math.round((h0 - den) / (7 * GUN))) : 1;
  const y = yapilan(l, dort && den < h0 ? den : h0, dort && den < h0 ? h0 : Infinity);
  for (const o of [y.k, y.grup]) for (const i in o) o[i] /= n;
  $$('[data-ara]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ara === ara));
  const liste = Object.entries(y.k).sort((a, b) => b[1] - a[1]);
  $('#kaslar').innerHTML = `<h3>${dort ? t('Haftalık ortalama, son {n} hafta', { n }) : t('Bu haftaki setler')}</h3>${hacimHtml(y.grup, hdf)}<p class="kck sol">${t('Çizgi hedef: haftada {n} set.', { n: hdf })} ${sv() === 1 ? t('Maskotta ne kadar kırmızıysa o kadar çok çalıştı.') : t('Yardımcı kas yarım set sayılır.')}</p>
    ${sv() > 1 ? `<details class="aciklir"><summary>${t('Kas kas gör')}</summary><div class="tablo-k"><table><tbody>${Object.keys(KAS).map((i) => `<tr><td>${t(KAS[i])}</td><td>${t('{n} set', { n: yaz1(y.k[i] || 0) })}</td></tr>`).join('')}</tbody></table></div></details>` : liste.length ? `<p class="kck">${t('En çok: {l}.', { l: liste.slice(0, 3).map(([i]) => t(KAS[i])).join(', ') })}</p>` : ''}`;
  const p = isik(y.k, hdf * 1.3);
  S?.yak(p);
}
let aralik = 'on2';
const ARALIK = { dort: ['4 hafta', 28], on2: ['12 hafta', 84], hepsi: ['Hepsi', Infinity] }; /* the labels go through t() where shown */
function guc(l) {
  const c = cizgi(l, secili);
  const n = nokta(c);
  const y = $('#guc');
  if (!n.n.length) return (y.innerHTML = `<p class="sol">${t('Bu harekette kilo yazılmamış.')}</p>`);
  const simdi = Date.now();
  const tum = n.n;
  const v = tum.map((x) => x.v);
  const eni = tum.find((x) => x.v === Math.max(...v));
  const dg = degisim(tum, 28, simdi);
  const bas0 = tum.findIndex((x) => x.t >= simdi - ARALIK[aralik][1] * GUN);
  const ilk = bas0 < 0 ? tum.length : bas0;
  const pts = tum.slice(ilk);
  const rk = new Set(rekorNoktalari(tum).filter((i) => i >= ilk).map((i) => i - ilk));
  const bir = n.birim;
  y.innerHTML = `<p class="sol kck">${n.ad}</p>
    <div class="gc-ist"><div><span>${t('En iyi set')}</span><b class="say">${yaz1(eni.v)} ${bir}</b><small>${eni.ek ? `${kac(eni.ek)} · ` : ''}${tarih(eni.t, { day: 'numeric', month: 'short' })}</small></div><div><span>${t('Son 4 hafta değişim')}</span><b class="say">${dg ? `${dg.fark > 0 ? '+' : dg.fark < 0 ? '−' : ''}${yaz1(Math.abs(dg.fark))} ${bir}` : '-'}</b><small class="say">${dg ? `${dg.yuzde > 0 ? '+' : dg.yuzde < 0 ? '−' : ''}${t('%{n}', { n: yaz1(Math.abs(dg.yuzde)) })}` : t('Yeterli kayıt yok')}</small></div></div>
    <div class="ikili" role="group" aria-label="${t('Aralık')}">${Object.entries(ARALIK).map(([k, [ad]]) => `<button data-aralik="${k}" aria-pressed="${k === aralik}">${t(ad)}</button>`).join('')}</div>
    <div class="kutu gc-kutu"><div id="gr"></div></div>
    <details class="aciklir"><summary>${t('Tekrar kayıtları')}</summary><div class="tablo-k"><table><thead><tr><th>${t('Gün')}</th><th>${t('Setler')}</th></tr></thead><tbody>${[...c].reverse().map((x) => `<tr><td>${tarih(x.t, { day: 'numeric', month: 'short' })}</td><td class="say">${x.set.map((s) => (sayi(s.kg) ? agSayi(s.kg) + '×' : '') + s.t).join(', ')}</td></tr>`).join('')}</tbody></table></div></details>`;
  $$('[data-aralik]', y).forEach((b) => (b.onclick = () => ((aralik = b.dataset.aralik), guc(l))));
  cizgiGrafik($('#gr'), { pts, birim: bir, ad: n.ad, rekor: rk, ondalik: 1, bos: t('Bu aralıkta en az iki kayıt olunca çizgi görünür. Daha geniş bir aralık dene.') });
}
/* the program's planned sets over a week (0 when there is no program) */
function planSet() {
  const p = D.prog;
  if (!p?.gunler?.length) return 0;
  const t = p.gunler.reduce((a, d) => a + d.har.reduce((b, x) => b + (x.set || 0), 0), 0);
  return Math.round((t * haftalik(p)) / p.gunler.length);
}
function kasGrafik(l, simdi) {
  const hdf = D.prog ? hedefSet(D.prog.a) : ALT[sv()];
  const hf = haftaKova(l, 8, simdi);
  const gr = Object.keys(GRUP);
  cubukGrafik($('#kasgr'), {
    bars: hf.map((x) => ({ etiket: tarih(x.t, { day: 'numeric', month: 'short' }), uzun: t('{d} haftası', { d: tarih(x.t, { day: 'numeric', month: 'long' }) }), seri: gr.map((g) => Math.round((x.grup[g] || 0) * 10) / 10) })),
    seriler: gr.map((g) => ({ ad: t(GRUP[g].ad) })),
    birim: t('set'),
    ad: t('Kas grubuna göre haftalık set'),
    ondalik: 1,
    hedef: { v: hdf * 5, ad: t('Hedef') },
    sonKismi: true,
  });
}
function takvim(l, h0, simdi) {
  const gun = new Map();
  for (const o of l) gun.set(bas(o.t), (gun.get(bas(o.t)) || 0) + o.har.reduce((a, x) => a + x.set.length, 0));
  let h = '';
  for (let w = 11; w >= 0; w--) {
    const p = new Date(h0);
    p.setDate(p.getDate() - w * 7);
    h += '<div>';
    for (let d = 0; d < 7; d++) {
      const dt = new Date(p);
      dt.setDate(dt.getDate() + d);
      const n = gun.get(dt.getTime());
      h += `<i class="${n ? 'var' : ''}${dt.getTime() > simdi ? ' gel' : ''}${dt.getTime() === bas(simdi) ? ' bg' : ''}" title="${tarih(dt)}${n ? `: ${t('{n} set', { n })}` : ''}"></i>`;
    }
    h += '</div>';
  }
  const top = l.filter((o) => o.t >= h0 - 11 * 7 * GUN).length;
  $('#takvim').innerHTML = `<div class="tk-gun" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map((g) => `<span>${tarih(new Date(2024, 0, 1 + g), { weekday: 'narrow' })}</span>`).join('')}</div><div class="tk-iz" role="img" aria-label="${t('Son 12 haftada {n} antrenman', { n: top })}">${h}</div><p class="kck sol say">${t('{n} antrenman', { n: top })}</p>`;
}
