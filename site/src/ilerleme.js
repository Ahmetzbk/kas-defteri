/* Gelişim: muscles against their line, strength over time, advice, the calendar, body weight, the log with its notes. */
import { HAREKETLER as H, KAS, GRUP } from './veri.js';
import { ALT, hedefSet, programKur } from './program.js';
import { yapilan, cizgi, seri, oneriler, ornek, pzt, bas, GUN, sayi, plato } from './gelisim.js';
import { $, $$, ek, kac, D, G, S, sakla, sv, gecmis, sahneKur, sahneHtml, aciHtml, aciKur, hacimHtml, isik, grafik, yaz1, tarih, tabaka, GUNAD, bolumHtml, bolumKur } from './ortak.js';
import { nokta } from './ogren.js';
import { onrHtml, afis } from './bugun.js';
import { haftalik } from './takvim.js';

let ara = null;
let secili = null;
let bolum = 'ozet';
/* body measures, cm: which one the graph shows */
const OLCU = [['bel', 'Bel'], ['gogus', 'Göğüs'], ['kol', 'Kol'], ['kalca', 'Kalça'], ['bacak', 'Bacak']];
let olcuSec = 'bel';
function olcuHtml() {
  const o = D.olcu || {};
  const l = o[olcuSec] || [];
  const ozet = OLCU.filter(([k]) => o[k]?.length).map(([k, ad]) => {
    const x = o[k];
    const f = x[x.length - 1].v - x[0].v;
    return `<li><b>${ad}</b><span class="say">${yaz1(x[x.length - 1].v)} cm</span><small class="say ${f < 0 ? 'eksi' : f > 0 ? 'arti' : ''}">${x.length > 1 ? (f > 0 ? '+' : f < 0 ? '−' : '') + yaz1(Math.abs(f)) : 'ilk ölçüm'}</small></li>`;
  });
  return `<div class="kutu"><h2>Vücut ölçüleri</h2>
    <div class="ikili olcu-sec" role="group" aria-label="Ölçü">${OLCU.map(([k, ad]) => `<button data-olcu="${k}" aria-pressed="${k === olcuSec}">${ad}</button>`).join('')}</div>
    <form class="kiloyaz" id="olcu"><label><span class="gizli">${OLCU.find(([k]) => k === olcuSec)[1]}, cm</span><input inputmode="decimal" placeholder="${{ bel: '82', gogus: '100', kol: '35', kalca: '98', bacak: '58' }[olcuSec]}" maxlength="5" autocomplete="off"><i>cm</i></label><button class="dug">Kaydet</button></form>
    ${l.length > 1 ? '<div class="grafik" id="ogr"></div>' : `<p class="kck sol">Mezurayla, sabah, aynı yerden ölç. ${l.length ? 'İkinci ölçümden sonra çizgi görünür.' : 'Ayda bir yeter.'}</p>`}
    ${ozet.length ? `<ul class="olcu-l">${ozet.join('')}</ul>` : ''}</div>`;
}
function olcuKur(yenile) {
  $$('[data-olcu]').forEach((b) => (b.onclick = () => ((olcuSec = b.dataset.olcu), yenile())));
  const l = D.olcu?.[olcuSec] || [];
  if (l.length > 1) grafik($('#ogr'), l.map((x) => ({ t: x.t, v: x.v })), 'cm');
  const f = $('#olcu');
  if (f)
    f.onsubmit = (e) => {
      e.preventDefault();
      const n = sayi($('input', f).value);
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
  if (!l.length) {
    ek.innerHTML = `<section class="ekran dolu"><div class="hrk"><div class="yap">${sahneHtml('durus', afis('Kayıtların burada birikecek', 'Gelişim'), 'tam afisli')}</div><div class="ekran ustune"><div class="blok"><p class="sol">İlk antrenmanını kaydedince kasların haftalık çalışması, kiloların ve öneriler burada görünür.</p></div>
      <div class="kumanda"><a class="dug" href="#bugun">Antrenmana başla</a><button class="dug ikn" id="ornek">Örnek kayıtlarla gör</button></div></div></div></section>`;
    sahneKur($('#sahne'), null, {});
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
    <h1>Gelişim</h1>
    ${G.ornek ? '<p class="ornek">Örnek kayıt, senin verin değil. <button id="ornek-kapat">Kapat</button></p>' : ''}
    ${bolumHtml('Gelişimin bölümleri', [['ozet', 'Özet'], ['kas', 'Kaslar'], ['guc', s === 1 ? 'Kilolar' : 'Güç'], ['kayit', 'Kayıtlar']], bolum)}
    <div class="ekran" id="bolum"></div>
  </section>`;
  const k = $('#ornek-kapat');
  if (k) k.onclick = () => {
    G.ornek = null;
    ilerleme();
  };
  const KAYNAK = `<p class="kaynak">Öneriler kurallarla çıkar, yapay zeka kullanılmaz. Antrenör denetimi bekliyor. ${G.ornek ? '' : 'Kayıtların yalnız bu tarayıcıda durur.'}</p>`;
  const BOLUM = {
    ozet() {
      $('#bolum').innerHTML = `<div class="kutular"><div><b class="say">${buS}<small> / ${hedefGun}</small></b><span>bu hafta antrenman</span></div><div><b class="say">${bu.set}</b><span>bu hafta set${gec.set ? `, geçen ${gec.set}` : ''}</span></div><div><b class="say">${seri(l, simdi)}</b><span>hafta üst üste</span></div></div>
        ${on.length ? `<div class="blok"><h2>Öneriler</h2><div class="onrler">${on.map(onrHtml).join('')}</div></div>` : ''}
        <div class="iki2"><div class="kutu"><h2>Son 12 hafta</h2><div class="takvim" id="takvim"></div></div>
        ${G.ornek ? '' : `<div class="kutu"><h2>Vücut ağırlığı</h2><form class="kiloyaz" id="kilo"><label><span class="gizli">Vücut ağırlığı, kg</span><input inputmode="decimal" placeholder="72,5" maxlength="5" autocomplete="off"><i>kg</i></label><button class="dug">Kaydet</button></form>${kilo.length > 1 ? '<div class="grafik" id="kgr"></div>' : kilo.length ? `<p class="sol say">${tarih(kilo[0].t)}: ${yaz1(kilo[0].kg)} kg. İkinci ölçümden sonra çizgi görünür.</p>` : ''}</div>`}</div>${G.ornek ? '' : olcuHtml()}${KAYNAK}`;
      takvim(l, h0, simdi);
      if (kilo.length > 1) grafik($('#kgr'), kilo.map((x) => ({ t: x.t, v: x.kg })), 'kg');
      if (!G.ornek)
        olcuKur(() => {
          const y = scrollY;
          ilerleme();
          scrollTo(0, y);
        });
      const f = $('#kilo');
      if (f) f.onsubmit = (e) => {
        e.preventDefault();
        const n = sayi($('input', f).value);
        if (n < 25 || n > 300) return $('input', f).focus();
        D.kilo = D.kilo.filter((x) => bas(x.t) !== bas(Date.now())).concat({ t: bas(Date.now()), kg: n });
        sakla();
        const y = scrollY;
        ilerleme();
        scrollTo(0, y);
      };
    },
    kas() {
      $('#bolum').innerHTML = `<div class="iki2"><div class="blok">${sahneHtml('durus', `<div class="aci">${aciHtml}</div>`)}<div class="ikili" role="group" aria-label="Süre"><button data-ara="hafta">Bu hafta</button><button data-ara="dort">4 hafta</button></div></div><div class="kutu" id="kaslar"></div></div>`;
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
        return `<tr><td>${H[id].ad}</td><td>${yaz1(v[0])}</td><td>${yaz1(v[v.length - 1])}</td><td>${yaz1(Math.max(...v))}</td><td>${v.length < 2 ? '-' : `${d > 0 ? '+' : ''}${yaz1(d)}%${plato(c) ? ' · duruyor' : ''}`}</td></tr>`;
      }).join('');
      $('#bolum').innerHTML = `<div class="blok"><label class="sec-kutu"><span class="gizli">Hareket</span><select id="har">${hep.map((x) => `<option value="${x.id}"${x.id === secili ? ' selected' : ''}>${H[x.id].ad}</option>`).join('')}</select></label><div id="guc" class="blok"></div></div>
        ${s > 1 ? `<div class="kutu"><h2>Bütün hareketler</h2><div class="tablo-k"><table><thead><tr><th>Hareket</th><th>İlk</th><th>Son</th><th>En iyi</th><th>Değişim</th></tr></thead><tbody>${satir}</tbody></table></div><p class="kck sol">Ağırlıklı hareketlerde tahmini 1 tekrar maksimum (kg, Epley), kilosuzlarda tekrar.</p></div>` : ''}`;
      $('#har').onchange = (e) => {
        secili = e.target.value;
        guc(l);
      };
      guc(l);
    },
    kayit() {
      $('#bolum').innerHTML = `<div class="kayitlar">${[...l].sort((a, b) => b.t - a.t).slice(0, 60).map((o, i) => `<details${i > 9 ? ' hidden' : ''}><summary><span><b>${kac(o.ad)}</b><small>${tarih(o.t, { weekday: 'long', day: 'numeric', month: 'long' })}${o.sn ? ` · ${Math.max(1, Math.round(o.sn / 60))} dk` : ''}</small></span><span class="sol say">${o.har.reduce((a, x) => a + x.set.length, 0)} set</span></summary>${o.har.map((x) => `<p class="kck"><b>${H[x.h]?.ad || x.h}</b> <span class="say">${x.set.map((y) => (y.kg ? y.kg + '×' : '') + y.t + (s === 3 && y.kal != null ? ` (${y.kal})` : '')).join(', ')}</span></p>`).join('')}${o.not ? `<p class="onr"><b>Not</b>${kac(o.not)}</p>` : ''}${G.ornek ? '' : `<button class="cip" data-sil="${o.t}">Kaydı sil</button>`}</details>`).join('')}</div>${l.length > 10 ? `<button class="dug ikn" id="hepsi">Hepsini göster (${l.length})</button>` : ''}`;
      const hp = $('#hepsi');
      if (hp) hp.onclick = () => {
        $$('.kayitlar details').forEach((d) => (d.hidden = false));
        hp.remove();
      };
      $$('[data-sil]').forEach((b) => {
        b.onclick = () => tabaka('Kayıt silinsin mi?', '<p>Bu antrenmanın setleri ve notu geri gelmez.</p><button class="dug tam" data-e>Sil</button>', (d, kapat) => {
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
  $('#kaslar').innerHTML = `<h3>${dort ? `Haftalık ortalama, son ${n} hafta` : 'Bu haftaki setler'}</h3>${hacimHtml(y.grup, hdf)}<p class="kck sol">Çizgi hedef: haftada ${hdf} set. ${sv() === 1 ? 'Maskotta ne kadar kırmızıysa o kadar çok çalıştı.' : 'Yardımcı kas yarım set sayılır.'}</p>
    ${sv() > 1 ? `<details class="aciklir"><summary>Kas kas gör</summary><div class="tablo-k"><table><tbody>${Object.keys(KAS).map((i) => `<tr><td>${KAS[i]}</td><td>${yaz1(y.k[i] || 0)} set</td></tr>`).join('')}</tbody></table></div></details>` : liste.length ? `<p class="kck">En çok: ${liste.slice(0, 3).map(([i]) => KAS[i]).join(', ')}.</p>` : ''}`;
  const p = isik(y.k, hdf * 1.3);
  S?.yak(p);
}
function guc(l) {
  const c = cizgi(l, secili);
  const n = nokta(c);
  const y = $('#guc');
  if (!n.n.length) return (y.innerHTML = '<p class="sol">Bu harekette kilo yazılmamış.</p>');
  const v = n.n.map((x) => x.v);
  const eni = n.n.find((x) => x.v === Math.max(...v));
  const fark = v[v.length - 1] - v[0];
  y.innerHTML = `<p class="sol kck">${n.ad}${v.length > 1 ? ` · başlangıçtan beri <b class="say">${fark > 0 ? '+' : ''}${yaz1(fark)} ${n.birim}</b>` : ''} · en iyi <b class="say">${yaz1(eni.v)} ${n.birim}</b>${eni.ek ? ` (${kac(eni.ek)})` : ''}</p>
    <div class="grafik" id="gr"></div>
    <details class="aciklir"><summary>Tekrar kayıtları</summary><div class="tablo-k"><table><thead><tr><th>Gün</th><th>Setler</th></tr></thead><tbody>${[...c].reverse().map((x) => `<tr><td>${tarih(x.t, { day: 'numeric', month: 'short' })}</td><td class="say">${x.set.map((s) => (s.kg ? s.kg + '×' : '') + s.t).join(', ')}</td></tr>`).join('')}</tbody></table></div></details>`;
  grafik($('#gr'), n.n, n.birim);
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
      const t = new Date(p);
      t.setDate(t.getDate() + d);
      const n = gun.get(t.getTime());
      h += `<i class="${n ? 'var' : ''}${t.getTime() > simdi ? ' gel' : ''}${t.getTime() === bas(simdi) ? ' bg' : ''}" title="${tarih(t)}${n ? `: ${n} set` : ''}"></i>`;
    }
    h += '</div>';
  }
  const top = l.filter((o) => o.t >= h0 - 11 * 7 * GUN).length;
  $('#takvim').innerHTML = `<div class="tk-gun" aria-hidden="true">${GUNAD.map((g) => `<span>${g[0]}</span>`).join('')}</div><div class="tk-iz" role="img" aria-label="Son 12 haftada ${top} antrenman">${h}</div><p class="kck sol say">${top} antrenman</p>`;
}
