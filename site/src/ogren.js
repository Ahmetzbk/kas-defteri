/* Öğren: the library by muscle (tap the body), and a move's own page. */
import { HAREKETLER as H, KAS, GRUP, ALET } from './veri.js';
import { HAREKET, sure } from './hareket.js';
import { cizgi, bas, sayi } from './gelisim.js';
import { $, $$, ek, kac, D, G, S, sv, sakla, git, zorluk, kart, sahneKur, sahneHtml, aciHtml, aciKur, aciKas, ARKAK, anaKas, gecmis, grafik, bolumHtml, bolumKur } from './ortak.js';
import { t, DIL, sayi as sy, tarih as td } from './dil.js';
import { agYaz, agB, kgdan, kgGir, kgSakla } from './birim.js';

const tx = t; /* t is shadowed by a local in some functions below */
const yaz1 = (n) => sy(n, { maximumFractionDigits: 1 });
const tarih = (x, o = { day: 'numeric', month: 'long' }) => td(new Date(x), o);

const s = { grup: '', kas: 0, yer: '', ara: '' };
const ARKA = ['sirt'];
const sade = (x) => x.toLocaleLowerCase('tr').replace(/[ıi̇]/g, 'i');

export function ogren() {
  ek.innerHTML = `<section class="ekran dolu">
    <div class="kas-sec">
      ${sahneHtml('durus', `<div class="kas-et" id="kas-et" aria-live="polite"></div><div class="aci">${aciHtml}</div>`, 'tam')}
      <div class="ekran kas-liste ustune">
        <div class="blok" style="gap:4px"><h1>${t('Hareketler')}</h1><p class="sol">${t('{n} hareket', { n: Object.keys(H).length })}. ${t('Maskotta bir kasa dokun ya da buradan seç.')}</p></div>
        <div class="blok yapis" style="gap:8px">
          <label class="ara"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4"/></svg><input id="ara" type="search" placeholder="${t('Hareket ara')}" aria-label="${t('Hareket ara')}" autocomplete="off" value="${kac(s.ara)}"></label>
          <div class="cipler" role="group" aria-label="${t('Kas grubu')}" id="gruplar"></div>
          <div class="cipler ince" role="group" aria-label="${t('Kas')}" id="kaslar"></div>
        </div>
        <div class="cipler ince" role="group" aria-label="${t('Yer ve alet')}" id="yerler" style="margin-top:-18px"></div>
        <div class="ekran" id="sonuc"></div>
      </div>
    </div>
    <p class="kaynak">${t('Anlatımlar henüz antrenör denetiminden geçmedi. Vücut modeli: MakeHuman (CC0). Ağrın ya da bir hastalığın varsa önce doktoruna sor.')}</p>
  </section>`;
  const o = sahneKur($('#sahne'), null, {}, 1);
  aciKur();
  if (o) o.st.dokun = (k) => {
    s.kas = k && k !== s.kas ? k : 0;
    s.grup = s.kas ? Object.keys(GRUP).find((g) => GRUP[g].k.includes(s.kas)) || '' : '';
    tazele();
  };
  $('#ara').oninput = (e) => {
    s.ara = e.target.value;
    liste();
  };
  tazele();
}
function tazele(don) {
  const cip = (tp, v, x, sec) => `<button class="cip" data-t="${tp}" data-v="${v}" aria-pressed="${sec}">${x}</button>`;
  $('#gruplar').innerHTML = cip('grup', '', t('Tüm vücut'), !s.grup) + Object.entries(GRUP).map(([g, x]) => cip('grup', g, t(x.ad), s.grup === g)).join('');
  $('#kaslar').innerHTML = s.grup ? cip('kas', 0, t('Hepsi'), !s.kas) + GRUP[s.grup].k.map((k) => cip('kas', k, t(KAS[k]), s.kas === k)).join('') : '';
  $('#kaslar').hidden = !s.grup;
  $('#yerler').innerHTML = cip('yer', '', t('Her alet'), !s.yer) + cip('yer', 'ev', t('Evde'), s.yer === 'ev') + Object.entries(ALET).map(([k, x]) => cip('yer', k, t(x), s.yer === k)).join('');
  $$('[data-t]', ek).forEach((b) => {
    b.onclick = () => {
      const { t, v } = b.dataset;
      if (t === 'grup') Object.assign(s, { grup: v, kas: 0 });
      else if (t === 'kas') s.kas = +v;
      else s.yer = v;
      tazele(t !== 'yer');
      $(`[data-t="${t}"][data-v="${v}"]`)?.focus({ preventScroll: true });
    };
  });
  $$('.cipler .cip[aria-pressed="true"]', ek).forEach((b) => {
    const c = b.parentNode;
    c.scrollLeft = b.offsetLeft - c.offsetLeft - (c.clientWidth - b.offsetWidth) / 2;
  });
  const et = $('#kas-et');
  et.textContent = s.kas ? t(KAS[s.kas]) : s.grup ? t(GRUP[s.grup].ad) : t('Bir kasa dokun');
  if (S) {
    S.yak(Object.fromEntries((s.kas ? [s.kas] : s.grup ? GRUP[s.grup].k : []).map((k) => [k, 1])));
    if (don && s.grup) S.bak(s.kas ? (ARKAK.includes(s.kas) ? 2.75 : 0.35) : ARKA.includes(s.grup) ? 2.75 : 0.35);
  }
  liste();
}
function liste() {
  const a = sade(s.ara.trim());
  const gk = s.kas ? [s.kas] : s.grup ? GRUP[s.grup].k : null;
  const hep = Object.values(H)
    .filter((h) => (!gk || gk.some((k) => h.k[k] >= (s.kas ? 0.5 : 1))) && (!s.yer || (s.yer === 'ev' ? h.ev : h.alet === s.yer)) && (!a || sade(h.ad + ' ' + t(h.ad) + ' ' + h.en + ' ' + anaKas(h) + ' ' + t(anaKas(h))).includes(a)))
    .sort((x, y) => (s.kas ? (y.k[s.kas] || 0) - (x.k[s.kas] || 0) : 0) || !!y.pop - !!x.pop || !!y.oku - !!x.oku);
  if (!gk && !s.yer && !a) {
    /* nothing chosen: a shelf per group */
    $('#sonuc').innerHTML = Object.entries(GRUP)
      .map(([g, x]) => {
        const l = hep.filter((h) => h.grup.includes(g));
        return l.length ? `<div class="blok"><div class="satir"><h2>${t(x.ad)}</h2><button class="bag" data-hepsi="${g}">${t('{n} hareket', { n: l.length })}</button></div><div class="raf">${l.slice(0, 10).map(kart).join('')}</div></div>` : '';
      })
      .join('');
    $$('[data-hepsi]', ek).forEach((b) => {
      b.onclick = () => {
        Object.assign(s, { grup: b.dataset.hepsi, kas: 0 });
        tazele(true);
        $('.kas-liste').scrollIntoView({ block: 'start' });
      };
    });
    return;
  }
  $('#sonuc').innerHTML = hep.length ? `<div class="blok"><p class="sol kck">${t('{n} hareket', { n: hep.length })}</p><div class="kartlar">${hep.map(kart).join('')}</div></div>` : `<p class="not">${t('Bu seçimde hareket yok. Kası ya da aleti değiştir.')}</p>`;
}

/* ---------------------------------------------------------------- what one sees of a move: also in the session's sheet */
const PAY = { 1: 'Ana', 0.5: 'Yardımcı', 0.25: 'Destek' };
export const oranHtml = (h) => `<div class="oran">${Object.entries(h.k).sort((a, b) => b[1] - a[1]).map(([k, p]) => `<div class="${p === 1 ? 'ana' : ''}"><b>${t(KAS[k])}</b><span><i style="width:${p * 100}%"></i></span><span class="sol kck">${t(PAY[p])}</span></div>`).join('')}</div>`;
export const anlatim = (h) => `<div class="blok"><h2>${t('Nasıl yapılır')}</h2><ol class="adim">${h.metin.adim.map((a) => `<li><span>${t(a)}</span></li>`).join('')}</ol></div>
  <div class="blok"><h2>${t('Sık hatalar')}</h2><div class="hata">${h.metin.hata.map(([a, b]) => `<div><b>${t(a)}</b>${t(b)}</div>`).join('')}</div></div>
  <p class="not"><b>${t('Güvenlik.')}</b> ${t(h.metin.guven)}</p>`;

/* the points of a move's chart, as the level reads them */
export function nokta(l) {
  if (!l.some((x) => x.kgli)) return { n: l.map((x) => ({ t: x.t, v: x.v })), birim: t('tekrar'), ad: t('En iyi set') };
  const k = l.filter((x) => x.kgli && x.v > 0);
  const son = (x) => `${agYaz(x.iyi.kg)} × ${x.iyi.t}`;
  return sv() === 1 ? { n: k.map((x) => ({ t: x.t, v: kgdan(x.iyi.kg), ek: t('{n} tekrar', { n: x.iyi.t }) })), birim: agB(), ad: t('En iyi setin kilosu') } : { n: k.map((x) => ({ t: x.t, v: kgdan(x.v), ek: son(x) })), birim: agB(), ad: t('Tahmini 1 tekrar maksimum') };
}

let bolum = 'nasil';
let sonId = null;
export function hareket(id) {
  const h = H[id];
  if (!h) return git('ogren');
  if (id !== sonId) bolum = 'nasil';
  sonId = id;
  const o = h.oku; // has an animation
  const m = h.metin;
  const tp = o && HAREKET[id].tempo;
  ek.innerHTML = `<section class="ekran dolu">
    <div class="hrk">
      <div class="yap">
        ${sahneHtml(id, `<button class="yuv geri" aria-label="${t('Geri')}"><svg class="ik" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>${o ? `<div class="nfs" aria-hidden="true"></div><button class="kas-dug" id="kas-dug" aria-pressed="true"><i></i>${t('Kaslar')}</button>` : ''}`, 'tam')}
      </div>
      <div class="ekran ustune">
        <div class="surgu">${o ? `<div class="tempo" id="tempo" aria-label="${t('Tempo: {l}', { l: o.faz.map((f, i) => t(f) + ' ' + t('{n} saniye', { n: sy(tp[i]) })).join(', ') })}">${o.faz.map((f, i) => `<span style="flex:${gen1(tp[i])} 1 0"><b>${t(f)}</b><em>${t('{n} sn', { n: sy(tp[i]) })}</em></span>`).join('')}</div>` : ''}
        <div class="kumanda">${o ? `<button class="cip" id="oynat" data-oynat></button><button class="cip" id="yavas" aria-pressed="false">${t('Yavaş')}</button>` : ''}${aciHtml}</div></div>
        <p class="renk kck" aria-hidden="true"><span><i class="r-ana"></i>${t('Ana kas')}</span><span><i class="r-yar"></i>${t('Yardımcı kas')}</span></p>
        <div class="blok"><h1>${kac(t(h.ad))}</h1><p class="sol kck">${h.en && DIL !== 'en' ? h.en + ' · ' : ''}${t(ALET[h.alet])}${h.ev ? ' · ' + t('Evde yapılır') : ''}</p>${zorluk(h)}</div>
        ${bolumHtml(t('Hareketin bölümleri'), [['nasil', t('Nasıl yapılır')], ['kas', t('Kaslar')], ['kayit', t('Kaydım')]], bolum)}
        <div class="ekran" id="bolum"></div>
      </div>
    </div>
  </section>`;
  $('.geri').onclick = () => (history.length > 1 ? history.back() : git('ogren'));
  const yaz = (b) => {
    bolum = b;
    const k = $('#bolum');
    if (b === 'kayit') return kayit(k, h);
    const ucl = m ? `<div class="ucl"><div><small>${t('İlk denemen')}</small>${t(m.ilk)}</div><div><small>${t('Zor gelirse')}</small>${t(m.kolay)}</div><div><small>${t('Kolay gelirse')}</small>${t(m.zoru)}</div></div>` : '';
    k.innerHTML = b === 'kas'
      ? `<div class="blok"><h2>${t('Çalışan kaslar')}</h2>${oranHtml(h)}<p class="kck sol">${t('Ana kas işin çoğunu yapar. Yardımcı kas set sayımında yarım sayılır.')}</p></div>`
      : `${m ? `<p class="genis">${t(m.ozet)}</p>` : `<p class="not">${h.ozel ? t('Bu senin eklediğin hareket.') : t('Bu hareketin anlatımı hazırlanıyor.')}</p>`}${m && !o ? `<p class="kck sol">${t('Animasyonu hazırlanıyor. Çalışan kaslar maskotun üstünde yanıyor.')}</p>` : ''}${sv() === 1 ? ucl : ''}${m ? anlatim(h) : ''}${sv() === 1 ? '' : ucl}${m ? `<p class="kaynak">${t('Antrenör denetimi bekliyor.')}</p>` : ''}`;
  };
  bolumKur(yaz);
  yaz(bolum);
  const sn = sahneKur($('#sahne'), o ? id : null, h.k, o ? 0 : 1, true, 5);
  aciKur();
  if (o && sn) tempoKur(o, tp);
  else if (sn) acKas(h);
}
/* turn the standing figure to the muscle, once it stands */
export function acKas(h, n = 0) {
  const y = $('#sahne');
  if (!y || n > 60) return;
  if (y.classList.contains('hazir')) S.bak(aciKas(h));
  else setTimeout(() => acKas(h, n + 1), 120);
}
/* one's own log of a move, with a set written by hand (outside a program) */
function kayit(k, h) {
  const l = cizgi(gecmis(), h.id);
  const n = l.length ? nokta(l) : null;
  const son = l[l.length - 1];
  const kgli = h.alet !== 'vucut';
  const v = n?.n.map((x) => x.v) || [];
  const fark = v.length > 1 ? v[v.length - 1] - v[0] : 0;
  const yaz = (x) => x.set.map((y) => (sayi(y.kg) ? agYaz(y.kg) + ' × ' : '') + y.t + (h.sure ? ' ' + t('sn') : '')).join(', ');
  k.innerHTML = `${G.ornek ? `<p class="not">${t('Örnek kayıt açık. Kapatmak için Gelişim sayfasına git.')}</p>` : `<form class="kutu" id="hizli"><h2>${t('Bugün ne yaptın?')}</h2><div class="kiloyaz uclu"><label><span class="gizli">${t('Set sayısı')}</span><input name="set" inputmode="numeric" maxlength="2" value="${son ? son.set.length : 3}"><i>${t('set')}</i></label>${kgli ? `<label><span class="gizli">${t('Kilo')}</span><input name="kg" inputmode="decimal" maxlength="6" placeholder="0" value="${kac(kgGir(son?.set[0].kg))}"><i>${agB()}</i></label>` : ''}<label><span class="gizli">${h.sure ? t('Süre') : t('Tekrar')}</span><input name="t" inputmode="numeric" maxlength="3" placeholder="0" value="${son ? son.set[0].t : ''}"><i>${h.sure ? t('sn') : t('tkr')}</i></label><button class="dug tam">${t('Kaydet')}</button></div></form>`}
    ${v.length ? `<div class="kutular"><div><b class="say">${yaz1(v[v.length - 1])}</b><span>${t('son, {b}', { b: n.birim })}</span></div><div><b class="say">${yaz1(Math.max(...v))}</b><span>${t('en iyi, {b}', { b: n.birim })}</span></div><div><b class="say">${fark > 0 ? '+' : ''}${yaz1(fark)}</b><span>${t('ilk kayıttan beri')}</span></div></div>` : ''}
    ${v.length > 1 ? `<div class="blok"><h2>${n.ad}</h2><div class="grafik" id="gr"></div></div>` : ''}
    ${l.length ? `<div class="blok"><h2>${t('Kayıtlar')}</h2><div class="tablo-k"><table><tbody>${[...l].reverse().slice(0, 30).map((x) => `<tr><td>${tarih(x.t, { day: 'numeric', month: 'short' })}</td><td class="say">${yaz(x)}</td></tr>`).join('')}</tbody></table></div></div>` : `<p class="sol">${t('Henüz kayıt yok. Buradan ya da antrenmandan yazdığın her set burada birikir.')}</p>`}`;
  if (v.length > 1) grafik($('#gr'), n.n, n.birim);
  const f = $('#hizli');
  if (f) f.onsubmit = (e) => {
    e.preventDefault();
    const a = new FormData(f);
    const t = Math.round(sayi(a.get('t')));
    const kg = kgli ? kgSakla(a.get('kg')) : '';
    const adet = Math.max(1, Math.min(12, Math.round(sayi(a.get('set'))) || 1));
    if (!(t > 0)) return f.t.focus();
    const set = Array.from({ length: adet }, () => ({ kg, t: String(t), kal: null }));
    const simdi = Date.now();
    const bugun = D.gecmis.find((x) => x.serbest && bas(x.t) === bas(simdi));
    const var_ = bugun?.har.find((x) => x.h === h.id);
    if (var_) var_.set.push(...set);
    else if (bugun) bugun.har.push({ h: h.id, set });
    else D.gecmis.push({ t: simdi, sn: 0, ad: 'Serbest kayıt', gun: -1, not: '', har: [{ h: h.id, set }], rekor: [], serbest: true });
    sakla();
    kayit(k, h);
  };
}
const gen1 = (x) => Math.max(x, 0.95);

/* the tempo strip drives and follows the figure */
function tempoKur(o, t) {
  const top = sure(t);
  const nfs = $('.nfs');
  const tm = $('#tempo');
  const par = $$('span', tm);
  const gen = t.map(gen1);
  const gt = gen.reduce((a, b) => a + b, 0);
  const yere = (z) => {
    let i = 0;
    let onc = 0;
    while (i < 3 && z >= t[i]) {
      z -= t[i];
      onc += gen[i++];
    }
    return [i, (onc + Math.min(1, z / t[i]) * gen[i]) / gt];
  };
  let son = -1;
  S.st.olay = (d, z) => {
    const [i, n] = yere(z);
    tm.style.setProperty('--n', n.toFixed(4));
    if (i !== son) {
      son = i;
      par.forEach((p, k) => p.classList.toggle('var', k === i));
      nfs.innerHTML = `${tx(o.faz[i])}<small>${tx(o.nefes[i])}</small>`;
    }
  };
  const oynat = $('#oynat');
  const yaz = () => (oynat.textContent = S.st.dur ? tx('Oynat') : tx('Durdur'));
  yaz();
  oynat.onclick = () => {
    S.st.dur = !S.st.dur;
    yaz();
  };
  $('#yavas').onclick = (e) => {
    S.st.hiz = S.st.hiz === 1 ? 0.4 : 1;
    e.currentTarget.setAttribute('aria-pressed', S.st.hiz !== 1);
  };
  $('#kas-dug').onclick = (e) => {
    S.st.kas = !S.st.kas;
    e.currentTarget.setAttribute('aria-pressed', S.st.kas);
  };
  const surukle = (e) => {
    const r = tm.getBoundingClientRect();
    let x = Math.max(0, Math.min(0.9999, (e.clientX - r.left) / r.width)) * gt;
    let i = 0;
    let z = 0;
    while (i < 3 && x >= gen[i]) {
      x -= gen[i];
      z += t[i++];
    }
    S.st.t = Math.floor(S.st.t / top) * top + z + (x / gen[i]) * t[i];
  };
  let tuttu = false;
  tm.onpointerdown = (e) => {
    tm.setPointerCapture(e.pointerId);
    tuttu = true;
    S.st.dur = true;
    yaz();
    surukle(e);
  };
  tm.onpointermove = (e) => tuttu && surukle(e);
  tm.onpointerup = tm.onpointercancel = () => (tuttu = false);
}
