/* The session: one move at a time, one set at a time, the rest clock, and the summary. */
import { HAREKETLER as H, KAS } from './veri.js';
import { dil, secenekler } from './program.js';
import { sonraki, birTM, cizgi, sayi, yapilan } from './gelisim.js';
import { $, $$, ek, kac, D, G, S, kapak, tkr, sakla, sv, git, sahneKur, sahneHtml, aciHtml, aciKur, tabaka, isik, yaz1, TIK } from './ortak.js';
import { anlatim, oranHtml, acKas } from './ogren.js';
import { secTabaka } from './programim.js';
import { afis } from './bugun.js';
import { sesHazirla, zil } from './uygulama.js';
import { plakaMetin, isinmaHtml } from './isinma.js';
import { bugunku, secilenDk } from './vakit.js';
import { HAREKET } from './hareket.js';
import { ritimKur, ritimDur, ritimDegis } from './ritim.js';
import { siradaki, bitti as gunBitti } from './takvim.js';
import { kartCiz, kartPaylas } from './kart.js';

const ADIM = { bar: 2.5, dambil: 1, makine: 5, kablo: 2.5, vucut: 0, kettlebell: 2, bant: 1 };
const yz = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const sn = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
let ot = null;
let sayac = 0;
let giris = null; // what the steppers hold now

export function oturumBasla() {
  if (!D.prog) return git('basla');
  const gun = siradaki(D.prog, D);
  const g = bugunku(gun);
  const dk = secilenDk(gun);
  const bos = !D.oturum?.har?.some((x) => x.set.length);
  if (!D.oturum?.har?.[0]?.x || D.oturum.gun !== gun || (bos && (D.oturum.dk || 0) !== dk)) {
    D.oturum = { gun, dk, ad: g.ad, bas: Date.now(), i: 0, din: 0, sor: null, har: g.har.map((x) => ({ x: { ...x }, set: [] })) };
    G.ornek = null;
    sakla();
  }
  ot = D.oturum;
  ek.innerHTML = `<section class="otr">
    <div class="otr-ust"><a class="yuv" href="#bugun" aria-label="Antrenmandan çık, kayıt durur"><svg class="ik" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a><div class="otr-cubuk" id="cubuk"></div><button class="yuv" id="liste" aria-label="Hareket listesi"><svg class="ik" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button></div>
    <div class="hrk"><div class="yap">${sahneHtml('durus', `<span class="otr-sure say" id="sure"></span><div class="aci">${aciHtml}</div>`, 'tam alcak')}</div><div class="otr-govde" id="govde"></div></div>
    <div class="otr-alt" id="alt"></div></section>`;
  aciKur();
  $('#liste').onclick = listeAc;
  uyanik();
  clearInterval(sayac);
  sayac = setInterval(tik, 250);
  harekete(Math.min(ot.i, ot.har.length - 1));
}
export function oturumDur() {
  ritimDur();
  clearInterval(sayac);
  kilit?.release?.().catch(() => {});
  kilit = null;
  ot = null;
}
let kilit = null;
async function uyanik() {
  try {
    kilit = await navigator.wakeLock.request('screen');
  } catch {}
}
const su = () => ot.har[ot.i];
const bitti = (x) => x.set.length >= x.x.set;

function harekete(i) {
  ot.i = i;
  giris = null;
  sakla();
  const h = H[su().x.h];
  $('#sahne img').src = kapak(h.id);
  sahneKur($('#sahne'), h.oku ? h.id : null, h.k, h.oku ? 0 : 1, true, 3);
  if (!h.oku) acKas(h);
  ritimDur();
  ritimKur(h, () => !!ot && !ot.din && !bitti(su()));
  ciz();
  if (innerWidth < 860) scrollTo(0, 0);
}
function listeAc() {
  tabaka(ot.ad, `<div class="secler">${ot.har.map((x, i) => `<button class="sec" data-i="${i}"${i === ot.i ? ' aria-current="true"' : ''}><span class="sec-say say">${bitti(x) ? TIK : `${x.set.length}/${x.x.set}`}</span><span><b>${H[x.x.h].ad}</b><small>${tkr(x.x)} ${x.x.sure ? 'sn' : 'tekrar'}</small></span></button>`).join('')}</div><button class="dug ikn tam" data-bitir>Antrenmanı bitir</button>`, (d, kapat) => {
    $$('[data-i]', d).forEach((b) => (b.onclick = () => (kapat(), harekete(+b.dataset.i))));
    $('[data-bitir]', d).onclick = () => {
      kapat();
      bitir();
    };
  });
}
/* what the next set starts from */
function onerisi() {
  const { x, set } = su();
  const h = H[x.h];
  if (giris) return giris;
  const o = sonraki(D.gecmis, x);
  const once = set[set.length - 1];
  return (giris = { kg: once ? once.kg : o ? o.kg : D.ilkKg?.[x.h] ?? '', t: once ? once.t : String(x.t[1]), o, kgli: h.alet !== 'vucut' });
}
function ciz() {
  const { x, set } = su();
  const h = H[x.h];
  const s = sv();
  const g = onerisi();
  const l = cizgi(D.gecmis, x.h);
  const son = l[l.length - 1];
  const o = sonraki(D.gecmis, x);
  $('#cubuk').innerHTML = ot.har.map((y, i) => `<button data-i="${i}" aria-label="${i + 1}. hareket, ${H[y.x.h].ad}" ${i === ot.i ? 'aria-current="step"' : ''}><i style="--d:${Math.min(1, y.set.length / y.x.set)}"></i></button>`).join('');
  $$('#cubuk button').forEach((b) => (b.onclick = () => harekete(+b.dataset.i)));
  const not = D.hnot[x.h];
  $('#govde').innerHTML = `
    <div class="blok" style="gap:4px"><h1>${h.ad}</h1><p class="sol">${dil(x, s)}</p></div>
    <div class="otr-set"><div class="otr-bas" aria-hidden="true"><span>Set</span><span>Geçen</span><span>Bugün</span><span></span></div>${Array.from({ length: Math.max(x.set, set.length) }, (_, j) => {
      const y = set[j];
      const onc = son?.set[j];
      const ge = onc ? `${onc.kg ? onc.kg + ' × ' : ''}${onc.t}` : '-';
      return y
        ? `<button class="ost dolu" data-geri="${j}" aria-label="${j + 1}. seti düzelt"><b class="say">${j + 1}</b><span class="say">${ge}</span><span class="ost-d say">${y.kg ? y.kg + ' kg × ' : ''}${y.t}${y.kal != null ? ` <small>${s === 3 ? 'RIR ' + y.kal : y.kal + ' kaldı'}</small>` : ''}</span><i>${TIK}</i></button>`
        : `<div class="ost${j === set.length ? ' su' : ''}"><b class="say">${j + 1}</b><span class="say">${ge}</span><span class="say">${j === set.length ? 'sırada' : ''}</span><i></i></div>`;
    }).join('')}</div>
    ${o ? `<p class="onr${o.yon > 0 ? ' art' : ''}"><b>${o.kg ? o.kg + ' kg' : 'Bugün'}</b>${o.neden}</p>` : h.metin ? `<p class="onr"><b>İlk deneme</b>${h.metin.ilk}. Hafif başla.</p>` : ''}
    ${!set.length ? isinmaHtml(x.h, o?.kg || g.kg) : ''}
    ${x.not ? `<p class="onr"><b>Programdaki not</b>${kac(x.not)}</p>` : ''}
    ${not ? `<p class="onr"><b>Notun</b>${kac(not)}</p>` : ''}
    <div class="kumanda"><button class="cip" id="nasil">${h.metin ? 'Nasıl yapılır' : 'Kaslar'}</button><button class="cip" id="degis"${set.length ? ' disabled' : ''}>Değiştir</button><button class="cip" id="not">${not ? 'Notu düzenle' : 'Not ekle'}</button>${h.oku && HAREKET[h.id]?.tempo ? `<button class="cip" id="ritim" aria-pressed="${!!D.ritim}">Sesli ritim</button>` : ''}${bitti(su()) ? '<button class="cip" id="fazla">Bir set daha</button>' : ''}</div>`;
  $$('[data-geri]').forEach((b) => {
    b.onclick = () => {
      const [y] = set.splice(+b.dataset.geri, 1);
      giris = { ...onerisi(), kg: y.kg, t: y.t };
      ot.din = 0;
      ot.sor = null;
      sakla();
      ciz();
    };
  });
  $('#nasil').onclick = () => tabaka(h.ad, `<div class="ekran">${oranHtml(h)}${h.metin ? anlatim(h) : ''}</div>`);
  $('#degis').onclick = () => secTabaka(`${h.ad} yerine`, secenekler(x.h, D.prog.a, ot.har.map((y) => y.x.h)), (id) => {
    su().x = { ...x, h: id };
    harekete(ot.i);
  });
  $('#not').onclick = () => tabaka('Bu hareket için not', `<textarea id="nt" rows="3" maxlength="200" placeholder="Koltuk 4. delik, dar tutuş">${kac(not || '')}</textarea><button class="dug tam" data-k>Kaydet</button><p class="kck sol">Her antrenmanda bu harekette görünür.</p>`, (d, kapat) => {
    $('[data-k]', d).onclick = () => {
      D.hnot[x.h] = $('#nt', d).value.trim();
      if (!D.hnot[x.h]) delete D.hnot[x.h];
      sakla();
      kapat();
      ciz();
    };
  });
  const rt = $('#ritim');
  if (rt) rt.onclick = () => rt.setAttribute('aria-pressed', ritimDegis());
  const fz = $('#fazla');
  if (fz) fz.onclick = () => {
    x.set++;
    ot.din = 0;
    ot.sor = null;
    sakla();
    ciz();
  };
  altCiz();
}
function altCiz() {
  const { x, set } = su();
  const h = H[x.h];
  const alt = $('#alt');
  const son = ot.i === ot.har.length - 1;
  const bir = ot.har.findIndex((y, i) => !bitti(y) && i !== ot.i);
  if (ot.din || bitti(su())) {
    const soru = ot.sor && !x.sure;
    const ileri = !bitti(su()) ? 'Sıradaki set' : bir < 0 ? 'Antrenmanı bitir' : `Sıradaki: ${H[ot.har[bir].x.h].ad}`;
    alt.innerHTML = `${soru ? `<div class="kal" role="group" aria-label="Kaç tekrar daha yapabilirdin?"><span>${sv() === 3 ? 'RIR' : 'Kaç tekrar daha yapabilirdin?'}</span><div>${[0, 1, 2, 3, 4].map((n) => `<button data-kal="${n}" aria-pressed="${set[set.length - 1]?.kal === n}">${n === 4 ? '4+' : n}</button>`).join('')}</div></div>` : ''}
      ${ot.din ? `<div class="dinlen"><b class="say" id="din"></b><span class="dinlen-cubuk"><i id="din-c"></i></span><button class="cip" id="art">+30 sn</button></div>` : ''}
      <button class="dug tam" id="ileri">${ileri}</button>`;
    $$('[data-kal]').forEach((b) => {
      b.onclick = () => {
        set[set.length - 1].kal = +b.dataset.kal;
        sakla();
        ciz();
      };
    });
    if (ot.din) $('#art').onclick = () => ((ot.din += 30000), (ot.dinT += 30), sakla(), tik());
    $('#ileri').onclick = () => {
      ot.din = 0;
      ot.sor = null;
      sakla();
      if (!bitti(su())) ciz();
      else if (bir < 0) bitir();
      else harekete(bir > ot.i || son ? bir : ot.har.findIndex((y, i) => i > ot.i && !bitti(y)) >= 0 ? ot.har.findIndex((y, i) => i > ot.i && !bitti(y)) : bir);
    };
    tik();
    return;
  }
  const g = onerisi();
  const adim = (a, ad, birim, mod) => `<div class="adimla"><span>${ad}</span><div><button data-ad="${a}" data-y="-1" aria-label="${ad} azalt">−</button><label><input id="g-${a}" inputmode="${mod}" autocomplete="off" value="${kac(g[a])}" placeholder="0" aria-label="${ad}"><i>${birim}</i></label><button data-ad="${a}" data-y="1" aria-label="${ad} artır">+</button></div></div>`;
  alt.innerHTML = `<div class="adimlar">${g.kgli ? adim('kg', 'Kilo', 'kg', 'decimal') : ''}${adim('t', x.sure ? 'Süre' : 'Tekrar', x.sure ? 'sn' : '', 'numeric')}</div>${h.alet === 'bar' ? `<p class="plk-h" id="plk" aria-live="polite">${plakaMetin(g.kg)}</p>` : ''}<button class="dug tam" id="bit">${set.length + 1}. seti bitir</button>`;
  const al = (a) => {
    const i = $('#g-' + a);
    if (i) g[a] = i.value.replace(a === 'kg' ? /[^\d.,]/g : /\D/g, '').slice(0, a === 'kg' ? 6 : 3);
    const p = $('#plk');
    if (p && a === 'kg') p.innerHTML = plakaMetin(g.kg);
  };
  for (const a of ['kg', 't']) {
    const i = $('#g-' + a);
    if (!i) continue;
    i.oninput = () => al(a);
    i.onfocus = () => i.select();
  }
  $$('[data-ad]').forEach((b) => {
    b.onclick = () => {
      const a = b.dataset.ad;
      al(a);
      const k = a === 'kg' ? ADIM[h.alet] || 2.5 : x.sure ? 5 : 1;
      g[a] = yz(Math.max(0, sayi(g[a]) + k * +b.dataset.y));
      $('#g-' + a).value = g[a];
      if (a === 'kg' && $('#plk')) $('#plk').innerHTML = plakaMetin(g.kg);
    };
  });
  $('#bit').onclick = () => {
    al('kg');
    al('t');
    if (!sayi(g.t)) return $('#g-t').focus();
    set.push({ kg: g.kgli && sayi(g.kg) ? g.kg : '', t: String(sayi(g.t)), kal: null });
    giris = { ...g };
    const hepsi = ot.har.every(bitti);
    sesHazirla();
    ot.din = hepsi ? 0 : Date.now() + x.din * 1000;
    ot.dinT = x.din;
    ot.sor = true;
    navigator.vibrate?.(30);
    sakla();
    ciz();
    $('#ileri')?.focus({ preventScroll: true });
  };
}
function tik() {
  if (!ot) return;
  const s = $('#sure');
  if (s) s.textContent = sn((Date.now() - ot.bas) / 1000);
  const d = $('#din');
  if (!d || !ot.din) return;
  const k = Math.ceil((ot.din - Date.now()) / 1000);
  if (k <= 0) {
    ot.din = 0;
    navigator.vibrate?.([120, 80, 120]);
    zil();
    sakla();
    return bitti(su()) ? altCiz() : ciz();
  }
  d.textContent = sn(k);
  $('#din-c').style.width = Math.min(100, (k / ot.dinT) * 100) + '%';
}

function bitir() {
  const har = ot.har.filter((x) => x.set.length).map((x) => ({ h: x.x.h, set: x.set }));
  if (!har.length) {
    tabaka('Henüz set yok', '<p>Antrenmanı kaydetmek için en az bir set bitir. Vazgeçtiysen çıkabilirsin.</p><button class="dug tam" data-c>Antrenmandan vazgeç</button>', (d, kapat) => {
      $('[data-c]', d).onclick = () => {
        D.oturum = null;
        sakla();
        kapat();
        git('bugun');
      };
    });
    return;
  }
  const kayit = { t: ot.bas, sn: Math.min(4 * 3600, Math.round((Date.now() - ot.bas) / 1000)), ad: ot.ad, gun: ot.gun, not: '', har };
  kayit.rekor = har
    .map((x) => {
      const l = cizgi(D.gecmis, x.h);
      if (!l.length) return null;
      const once = Math.max(...l.map((p) => p.v));
      const [p] = cizgi([kayit], x.h);
      return p.v > once * 1.001 && p.kgli === l[l.length - 1].kgli ? { h: x.h, kg: p.iyi.kg, t: p.iyi.t } : null;
    })
    .filter(Boolean);
  D.gecmis.push(kayit);
  gunBitti(D.prog, D, ot.gun);
  D.oturum = null;
  sakla();
  location.replace('#ozet');
}

export function ozet() {
  const o = D.gecmis[D.gecmis.length - 1];
  if (!o) return git('bugun');
  const { k } = yapilan([o], 0);
  const en = Math.max(...Object.values(k), 1);
  const l = Object.entries(k).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const sets = o.har.reduce((a, x) => a + x.set.length, 0);
  const ton = o.har.reduce((a, x) => a + x.set.reduce((b, y) => b + sayi(y.kg) * sayi(y.t), 0), 0);
  ek.innerHTML = `<section class="ekran dolu"><div class="hrk">
    <div class="yap">${sahneHtml('durus', `${afis('Kaydedildi', `${kac(o.ad)} tamam`)}<div class="aci">${aciHtml}</div>`, 'tam afisli')}</div>
    <div class="ekran ustune"><div class="blok"><p class="sol">Sıradaki antrenman: ${kac(D.prog.gunler[D.sira % D.prog.gunler.length].ad)}.</p></div>
      <div class="kutular"><div><b class="say">${sets}</b><span>set</span></div><div><b class="say">${Math.max(1, Math.round((o.sn || 60) / 60))}</b><span>dakika</span></div>${ton ? `<div><b class="say">${Math.round(ton).toLocaleString('tr')}</b><span>kg toplam yük</span></div>` : ''}</div>
      ${o.rekor?.length ? `<div class="blok"><h2>Yeni rekor</h2>${o.rekor.map((r) => `<p class="onr art"><b>${H[r.h].ad}</b><span class="say">${r.kg ? r.kg + ' kg × ' : ''}${r.t}</span></p>`).join('')}</div>` : ''}
      <div class="blok"><h2>Bugün çalışan kaslar</h2><div class="oran">${l.map(([i, v]) => `<div class="${v === en ? 'ana' : ''}"><b>${KAS[i]}</b><span><i style="width:${(v / en) * 100}%"></i></span><span class="sol kck say">${yaz1(v)} set</span></div>`).join('')}</div></div>
      <label class="blok"><h2>Not</h2><textarea id="onot" rows="3" maxlength="400" placeholder="Nasıl geçti? Uyku, ağrı, enerji">${kac(o.not)}</textarea></label>
      <div class="kumanda"><button class="dug" id="paylas">Kartını paylaş</button><a class="dug ikn" href="#gelisim">Gelişimi gör</a><a class="dug ikn" href="#bugun">Bitti</a></div></div></div></section>`;
  sahneKur($('#sahne'), null, isik(k, en), 1);
  aciKur();
  $('#onot').oninput = (e) => {
    o.not = e.target.value;
    sakla();
  };
  $('#paylas').onclick = async () => {
    const cv = await kartCiz(o, k, S?.foto?.());
    const url = cv.toDataURL('image/png');
    tabaka('Bugünün kartı', `<img class="kart-on" src="${url}" alt="Bugünün antrenman kartı" width="1080" height="1920"><button class="dug tam" data-p>${matchMedia('(pointer: coarse)').matches ? 'Paylaş' : 'İndir'}</button>`, (d, kapat) => {
      $('[data-p]', d).onclick = async () => {
        if (await kartPaylas(cv, `${o.ad} tamam`)) kapat();
      };
    });
  };
}
