/* The session: one move at a time, one set at a time, the rest clock, and the summary. */
import { HAREKETLER as H, KAS } from './veri.js';
import { dil, secenekler, gunAd, doz, uygun } from './program.js';
import { sonraki, birTM, cizgi, sayi, yapilan, setRekorMu, progGecmis } from './gelisim.js';
import { kimlikVer } from './programlar.js';
import { $, $$, ek, kac, D, G, S, kapak, tkr, sakla, sv, git, sahneKur, sahneHtml, aciHtml, aciKur, tabaka, isik, yaz1, TIK, tarih } from './ortak.js';
import { anlatim, oranHtml, acKas } from './ogren.js';
import { secTabaka } from './programim.js';
import { afis } from './bugun.js';
import { sesHazirla, zil } from './uygulama.js';
import { plakaMetin, isinmaHtml } from './isinma.js';
import { bugunku, secilenDk } from './vakit.js';
import { HAREKET } from './hareket.js';
import { bilgi, kuralOzet, yzOzet, yzAcik, ozetHtml } from './yz.js';
import { ritimKur, ritimDur, ritimDegis } from './ritim.js';
import { siradaki, bitti as gunBitti } from './takvim.js';
import { analiz, analizHtml } from './analiz.js';
import { kartCiz, kartPaylas, KALIPLAR, kalipAd } from './kart.js';
import { t, sayi as sayiYaz, DIL } from './dil.js';
import { kgGir, kgSakla, agSayi, agYaz, agB, adimB, yukYaz, kgMetin } from './birim.js';
import { NEDEN, BOLGE, nedenAd, bolgeAd } from './atla.js';
import { titre, dinlenmeKur, dinlenmeIptal, bildirimIzni, yerli } from './yerli.js';
import { AppReview } from '@capawesome/capacitor-app-review';
import { gorusAc } from './yasal.js';

const yz = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const sn = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
let ot = null;
let sayac = 0;
let giris = null; // what the steppers hold now
const pid = () => ot?.p || D.prog?.id; // the program this workout belongs to

export function oturumBasla() {
  if (!D.prog) return git('basla');
  if (!D.prog.id) kimlikVer(D); // a program come from the server before its first save here
  const gun = siradaki(D.prog, D);
  const g = bugunku(gun);
  const dk = secilenDk(gun);
  const bos = !D.oturum?.har?.some((x) => x.set.length);
  if (!D.oturum?.har?.[0]?.x || D.oturum.gun !== gun || (bos && (D.oturum.dk || 0) !== dk)) {
    D.oturum = { gun, dk, ad: g.ad, p: D.prog.id, bas: Date.now(), i: 0, din: 0, sor: null, har: g.har.map((x) => ({ x: { ...x }, set: [] })) };
    G.ornek = null;
    sakla();
  }
  ot = D.oturum;
  bildirimIzni();
  ek.innerHTML = `<section class="otr">
    <div class="otr-ust"><a class="yuv" href="#bugun" aria-label="${t('Antrenmandan çık, kayıt durur')}"><svg class="ik" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a><div class="otr-cubuk" id="cubuk"></div><button class="yuv" id="liste" aria-label="${t('Hareket listesi')}"><svg class="ik" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button></div>
    <div class="hrk"><div class="yap">${sahneHtml('durus', `<span class="otr-sure say" id="sure"></span><button class="yuv buyut" id="buyut" aria-label="${t('Büyüt')}" aria-pressed="false"><svg class="ik" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button><span class="cevir-ipucu" id="ipucu" hidden>${t('Çevirmek için parmağınla kaydır')}</span>`, 'tam alcak')}</div><div class="otr-govde" id="govde"></div></div>
    <div class="otr-alt" id="alt"></div></section>`;
  aciKur();
  sahneBuyut();
  $('#liste').onclick = listeAc;
  uyanik();
  clearInterval(sayac);
  sayac = setInterval(tik, 250);
  harekete(Math.min(ot.i, ot.har.length - 1));
}
export function oturumDur() {
  dinlenmeIptal();
  ritimDur();
  clearInterval(sayac);
  rekorKapat();
  birak();
  ot = null;
}
/* the screen stays on during a workout; the browser drops the lock when the page is hidden */
let kilit = null;
async function uyanik() {
  try {
    if (kilit && !kilit.released) return;
    kilit = (await navigator.wakeLock?.request('screen')) || null;
  } catch {
    kilit = null;
  }
}
function birak() {
  const k = kilit;
  kilit = null;
  try {
    k?.release?.()?.catch?.(() => {});
  } catch {}
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && ot) uyanik();
});
/* the record banner: shown once per move, gone after a few seconds */
let rekorYazi = null;
let rekorZ = 0;
function rekorKapat() {
  clearTimeout(rekorZ);
  rekorYazi = null;
  $('#rekor')?.remove();
}
/* the stage at full screen: turned every way, pinched closer; a hint to turn it until the first touch */
let buyukKapat = null;
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('sahne-buyuk')) buyukKapat?.();
});
function sahneBuyut() {
  const yer = $('#sahne');
  const dug = $('#buyut');
  const ip = $('#ipucu');
  let gordu = false;
  try {
    gordu = !!localStorage.getItem('kd-cevir');
  } catch {}
  ip.hidden = gordu;
  yer.addEventListener('pointerdown', (e) => {
    if (gordu || e.target.closest('button')) return;
    gordu = true;
    ip.hidden = true;
    try {
      localStorage.setItem('kd-cevir', '1');
    } catch {}
  });
  const kur = (acik) => {
    document.body.classList.toggle('sahne-buyuk', acik);
    dug.setAttribute('aria-pressed', acik);
    dug.setAttribute('aria-label', acik ? t('Küçült') : t('Büyüt'));
    $('path', dug).setAttribute('d', acik ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
    if (!S) return;
    const cv = $('canvas', yer);
    if (cv) cv.style.touchAction = acik ? 'none' : 'pan-y';
    S.orb.enableZoom = acik;
    if (!acik) requestAnimationFrame(() => S.bak()); // back to the move's own view
  };
  dug.onclick = () => kur(!document.body.classList.contains('sahne-buyuk'));
  buyukKapat = () => kur(false);
  kur(false);
}
const su = () => ot.har[ot.i];
/* a move skipped today: {h, n, b} in ot.atla (kept apart from the move, so a swap keeps the skipped move's reason) */
const atlandi = (x) => (ot.atla || []).find((a) => a.h === x.x.h);
const bitti = (x) => !!atlandi(x) || x.set.length >= x.x.set;

function harekete(i) {
  rekorKapat();
  if (ot.i !== i) ot.sor = null; // the reps-left question belongs to the move it was asked on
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
  tabaka(gunAd(ot.ad), `<div class="secler">${ot.har.map((x, i) => `<button class="sec" data-i="${i}"${i === ot.i ? ' aria-current="true"' : ''}><span class="sec-say say">${atlandi(x) ? '–' : bitti(x) ? TIK : `${x.set.length}/${x.x.set}`}</span><span><b>${t(H[x.x.h].ad)}</b><small>${atlandi(x) ? t('Atlandı: {n}', { n: nedenAd(atlandi(x).n) }) : `${tkr(x.x)} ${x.x.sure ? t('sn') : t('tekrar')}`}${x.x.ek ? ' · ' + t('Bugünlük') : ''}</small></span></button>`).join('')}</div><button class="dug ikn tam" data-ekle>${t('Bugünlük hareket ekle')}</button><button class="dug ikn tam" data-bitir>${t('Antrenmanı bitir')}</button>`, (d, kapat) => {
    $$('[data-i]', d).forEach((b) => (b.onclick = () => (kapat(), harekete(+b.dataset.i))));
    $('[data-ekle]', d).onclick = () => {
      kapat();
      hareketEkle();
    };
    $('[data-bitir]', d).onclick = () => {
      kapat();
      bitir();
    };
  });
}
/* a move that comes (back) into the workout is not skipped */
const temizle = (id) => ot.atla && (ot.atla = ot.atla.filter((a) => a.h !== id));
/* a move for today only: the program stays as it is */
function hareketEkle() {
  const a = D.prog.a;
  const l = Object.values(H)
    .filter((h) => uygun(h, a) && !ot.har.some((y) => y.x.h === h.id))
    .sort((x, y) => !!y.oku - !!x.oku || t(x.ad).localeCompare(t(y.ad), DIL));
  secTabaka(t('Bugünlük hareket ekle'), l, (id) => {
    temizle(id);
    ot.har.push({ x: { h: id, ...doz(H[id], a, 1), ek: true }, set: [] });
    harekete(ot.har.length - 1);
  }, null, true);
}
/* skip a move: ask why; for pain, where, and offer a move that spares it; for busy equipment or doubt, another move */
function atlaSor() {
  const x = su();
  const h = H[x.x.h];
  const yaz = (n, b) => {
    ot.atla = [...(ot.atla || []).filter((a) => a.h !== x.x.h), { h: x.x.h, n, ...(b ? { b } : {}) }];
    ot.din = 0;
    dinlenmeIptal();
    ot.sor = null;
    sakla();
  };
  const sonra = () => {
    const bir = ot.har.findIndex((y) => !bitti(y));
    if (bir < 0) {
      ciz(); // the skip shows even if the finish sheet is closed
      return bitir();
    }
    harekete(bir);
  };
  tabaka(t('{ad} neden atlanıyor?', { ad: t(h.ad) }), `<div class="secler atla-l">${NEDEN.map(([k, ad]) => `<button class="sec" data-n="${k}"><span><b>${t(ad)}</b>${k === 'agri' ? `<small>${t('Normal kas yorgunluğu ya da hamlık için değil.')}</small>` : ''}</span></button>`).join('')}</div><p class="kck sol">${t('Nedeni, sonraki antrenmanların kilo önerisinde ve analizde kullanılır.')}</p>`, (d, kapat) => {
    const yerine = (n, b) => {
      const l = x.set.length ? [] : secenekler(x.x.h, D.prog.a, ot.har.map((y) => y.x.h)).filter((y) => !b || !(y.uzak || []).includes(b));
      const govde = $('.tbk-ic', d);
      const ust = n === 'agri' ? `<p class="onr"><b>${t('Dikkat')}</b>${t('Keskin, yayılan ya da artan ağrıda, uyuşma ya da şişlikte o bölgeyi zorlama. Ağrı bir haftadan uzun sürerse bir doktora ya da fizyoterapiste görün.')}</p>` : '';
      $('.secler', govde).outerHTML = `${ust}<div class="kumanda dikey">${l.length ? `<button class="dug tam" data-yerine>${n === 'agri' ? t('Bölgeyi zorlamayan bir hareket seç') : t('Yerine başka hareket seç')}</button>` : ''}<button class="dug ikn tam" data-sadece>${t('Sadece atla')}</button></div>`;
      ($('[data-yerine]', d) || $('[data-sadece]', d)).focus();
      $('[data-sadece]', d).onclick = () => {
        yaz(n, b);
        kapat();
        sonra();
      };
      if (l.length)
        $('[data-yerine]', d).onclick = () => {
          kapat();
          secTabaka(t('{ad} yerine', { ad: t(h.ad) }), l, (id) => {
            yaz(n, b);
            temizle(id);
            su().x = { ...x.x, h: id };
            harekete(ot.i);
          });
        };
    };
    $$('[data-n]', d).forEach((b) => {
      b.onclick = () => {
        const n = b.dataset.n;
        if (n === 'agri') {
          $('.secler', d).innerHTML = BOLGE.map(([k, ad]) => `<button class="sec" data-b="${k}"><span><b>${t(ad)}</b></span></button>`).join('');
          $('.tbk-ust h2', d).textContent = t('Nerende ağrı var?');
          $$('[data-b]', d).forEach((c) => (c.onclick = () => yerine('agri', c.dataset.b)));
          $('[data-b]', d).focus();
          return;
        }
        if (n === 'alet' || n === 'bilmiyorum') return yerine(n);
        yaz(n);
        kapat();
        sonra();
      };
    });
  });
}
/* what the next set starts from */
function onerisi() {
  const { x, set } = su();
  const h = H[x.h];
  if (giris) return giris;
  const o = sonraki(D.gecmis, x, ot.bas, pid());
  const once = set[set.length - 1];
  return (giris = { kg: kgGir(once ? once.kg : o ? o.kg : D.ilkKg?.[x.h] ?? ''), t: once ? once.t : String(x.t[1]), o, kgli: h.alet !== 'vucut' });
}
function ciz() {
  const { x, set } = su();
  const h = H[x.h];
  const s = sv();
  const g = onerisi();
  const l = cizgi(progGecmis(D.gecmis, x.h, pid()), x.h); // this program's last session of the move, else any
  const son = l[l.length - 1];
  const hep = cizgi(D.gecmis, x.h);
  const baska = son && hep[hep.length - 1].t > son.t; // done since in another program
  const o = sonraki(D.gecmis, x, ot.bas, pid());
  const atl = atlandi(su());
  $('#cubuk').innerHTML = ot.har.map((y, i) => `<button data-i="${i}" aria-label="${t('{n}. hareket, {ad}', { n: i + 1, ad: t(H[y.x.h].ad) })}${atlandi(y) ? ', ' + t('Atlandı') : ''}" ${i === ot.i ? 'aria-current="step"' : ''}${atlandi(y) ? ' class="atl"' : ''}><i style="--d:${Math.min(1, y.set.length / y.x.set)}"></i></button>`).join('');
  $$('#cubuk button').forEach((b) => (b.onclick = () => harekete(+b.dataset.i)));
  const not = D.hnot[x.h];
  $('#govde').innerHTML = `
    <div class="blok" style="gap:4px"><h1>${t(h.ad)}${x.ek ? ` <span class="yz-rozet">${t('Bugünlük')}</span>` : ''}</h1><p class="sol">${dil(x, s)}</p></div>
    ${atl ? `<p class="onr atl-not"><b>${t('Atlandı')}</b>${nedenAd(atl.n)}${atl.b ? ', ' + bolgeAd(atl.b).toLocaleLowerCase(DIL) : ''}. <button class="cip" id="atla-geri" aria-label="${t('Atlamayı geri al')}">${t('Geri al')}</button></p>` : ''}
    ${rekorYazi ? `<p class="rekor" id="rekor" role="status">${rekorYazi}</p>` : ''}
    <div class="otr-set"><div class="otr-bas" aria-hidden="true"><span>${t('Set')}</span><span>${t('Geçen')}</span><span>${t('Bugün')}</span><span></span></div>${Array.from({ length: Math.max(x.set, set.length) }, (_, j) => {
      const y = set[j];
      const onc = son?.set[j];
      const ge = onc ? `${sayi(onc.kg) ? agSayi(onc.kg) + ' × ' : ''}${onc.t}` : '-';
      return y
        ? `<button class="ost dolu" data-geri="${j}" aria-label="${t('{n}. seti düzelt', { n: j + 1 })}"><b class="say">${j + 1}</b><span class="say">${ge}</span><span class="ost-d say">${sayi(y.kg) ? agYaz(y.kg) + ' × ' : ''}${y.t}${y.kal != null ? ` <small>${s === 3 ? 'RIR ' + y.kal : t('{n} kaldı', { n: y.kal })}</small>` : ''}</span><i>${TIK}</i></button>`
        : `<div class="ost${j === set.length ? ' su' : ''}"><b class="say">${j + 1}</b><span class="say">${ge}</span><span class="say">${j === set.length ? t('sırada') : ''}</span><i></i></div>`;
    }).join('')}</div>
    ${baska ? `<p class="kck sol">${t('Geçen: bu programdaki son antrenmanın, {g}.', { g: tarih(son.t, { day: 'numeric', month: 'short' }) })}</p>` : ''}
    ${o ? `<p class="onr${o.yon > 0 ? ' art' : ''}"><b>${o.kg ? agYaz(o.kg) : t('Bugün')}</b>${o.neden}</p>` : h.metin ? `<p class="onr"><b>${t('İlk deneme')}</b>${t(h.metin.ilk)}. ${t('Hafif başla.')}</p>` : ''}
    ${!set.length ? isinmaHtml(x.h, (o?.kg && kgGir(o.kg)) || g.kg) : ''}
    ${x.not ? `<p class="onr"><b>${t('Programdaki not')}</b>${kac(t(x.not))}</p>` : ''}
    ${not ? `<p class="onr"><b>${t('Notun')}</b>${kac(not)}</p>` : ''}
    <div class="kumanda"><button class="cip" id="nasil">${h.metin ? t('Nasıl yapılır') : t('Kaslar')}</button><button class="cip" id="degis"${set.length ? ' disabled' : ''}>${t('Değiştir')}</button>${!bitti(su()) ? `<button class="cip" id="atla">${t('Atla')}</button>` : ''}<button class="cip" id="not">${not ? t('Notu düzenle') : t('Not ekle')}</button>${h.oku && HAREKET[h.id]?.tempo ? `<button class="cip" id="ritim" aria-pressed="${!!D.ritim}">${t('Sesli ritim')}</button>` : ''}${bitti(su()) && !atl ? `<button class="cip" id="fazla">${t('Bir set daha')}</button>` : ''}</div>`;
  $$('[data-geri]').forEach((b) => {
    b.onclick = () => {
      const [y] = set.splice(+b.dataset.geri, 1);
      giris = { ...onerisi(), kg: kgGir(y.kg), t: y.t };
      ot.din = 0;
      dinlenmeIptal();
      ot.sor = null;
      sakla();
      ciz();
    };
  });
  $('#nasil').onclick = () => tabaka(t(h.ad), `<div class="ekran">${oranHtml(h)}${h.metin ? anlatim(h) : ''}</div>`);
  /* a move added for today can also be taken out again */
  const cikar =
    x.ek && ot.har.length > 1
      ? () => {
          temizle(x.h);
          ot.har.splice(ot.i, 1);
          harekete(Math.min(ot.i, ot.har.length - 1));
        }
      : null;
  $('#degis').onclick = () => secTabaka(t('{ad} yerine', { ad: t(h.ad) }), secenekler(x.h, D.prog.a, ot.har.map((y) => y.x.h)), (id) => {
    temizle(id);
    su().x = { ...x, h: id };
    harekete(ot.i);
  }, cikar);
  const at = $('#atla');
  if (at) at.onclick = atlaSor;
  const ag = $('#atla-geri');
  if (ag)
    ag.onclick = () => {
      ot.atla = ot.atla.filter((a) => a.h !== x.h);
      sakla();
      ciz();
      ($('#atla') || $('#bit'))?.focus();
    };
  $('#not').onclick = () => tabaka(t('Bu hareket için not'), `<textarea id="nt" rows="3" maxlength="200" placeholder="${t('Koltuk 4. delik, dar tutuş')}">${kac(not || '')}</textarea><button class="dug tam" data-k>${t('Kaydet')}</button><p class="kck sol">${t('Her antrenmanda bu harekette görünür.')}</p>`, (d, kapat) => {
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
    dinlenmeIptal();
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
    const soru = ot.sor && !x.sure && set.length;
    const ileri = !bitti(su()) ? t('Sıradaki set') : bir < 0 ? t('Antrenmanı bitir') : t('Sıradaki: {ad}', { ad: t(H[ot.har[bir].x.h].ad) });
    alt.innerHTML = `${soru ? `<div class="kal" role="group" aria-label="${t('Kaç tekrar daha yapabilirdin?')}"><span>${sv() === 3 ? 'RIR' : t('Kaç tekrar daha yapabilirdin?')}</span><div>${[0, 1, 2, 3, 4].map((n) => `<button data-kal="${n}" aria-pressed="${set[set.length - 1]?.kal === n}">${n === 4 ? '4+' : n}</button>`).join('')}</div></div>` : ''}
      ${ot.din ? `<div class="dinlen"><b class="say" id="din"></b><span class="dinlen-cubuk"><i id="din-c"></i></span><button class="cip" id="art">${t('+30 sn')}</button></div>` : ''}
      <button class="dug tam" id="ileri">${ileri}</button>`;
    $$('[data-kal]').forEach((b) => {
      b.onclick = () => {
        set[set.length - 1].kal = +b.dataset.kal;
        sakla();
        ciz();
      };
    });
    if (ot.din) $('#art').onclick = () => ((ot.din += 30000), (ot.dinT += 30), dinlenmeBildir(), sakla(), tik());
    $('#ileri').onclick = () => {
      rekorKapat();
      ot.din = 0;
      dinlenmeIptal();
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
  const adim = (a, ad, birim, mod) => `<div class="adimla"><span>${ad}</span><div><button data-ad="${a}" data-y="-1" aria-label="${t('{ad} azalt', { ad })}">−</button><label><input id="g-${a}" inputmode="${mod}" autocomplete="off" value="${kac(g[a])}" placeholder="0" aria-label="${ad}"><i>${birim}</i></label><button data-ad="${a}" data-y="1" aria-label="${t('{ad} artır', { ad })}">+</button></div></div>`;
  alt.innerHTML = `<div class="adimlar">${g.kgli ? adim('kg', t('Kilo'), agB(), 'decimal') : ''}${adim('t', x.sure ? t('Süre') : t('Tekrar'), x.sure ? t('sn') : '', 'numeric')}</div>${h.alet === 'bar' ? `<p class="plk-h" id="plk" aria-live="polite">${plakaMetin(g.kg)}</p>` : ''}<button class="dug tam" id="bit">${t('{n}. seti bitir', { n: set.length + 1 })}</button>`;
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
      const k = a === 'kg' ? adimB(h.alet, sayi(g.kg)) : x.sure ? 5 : 1;
      g[a] = yz(Math.max(0, sayi(g[a]) + k * +b.dataset.y));
      $('#g-' + a).value = g[a];
      if (a === 'kg' && $('#plk')) $('#plk').innerHTML = plakaMetin(g.kg);
    };
  });
  $('#bit').onclick = () => {
    al('kg');
    al('t');
    if (!sayi(g.t)) return $('#g-t').focus();
    const yeni = { kg: g.kgli && sayi(g.kg) ? kgSakla(g.kg) : '', t: String(sayi(g.t)), kal: null };
    ot.rekor ||= {};
    let rek = false;
    if (!ot.rekor[x.h] && setRekorMu(D.gecmis, x.h, yeni)) {
      ot.rekor[x.h] = true;
      rekorYazi = t('Yeni rekor! {v}', { v: `${yeni.kg ? agYaz(yeni.kg) + ' × ' : ''}${yeni.t}` });
      navigator.vibrate?.([40, 60, 40]);
      rek = true;
      titre('rekor');
      clearTimeout(rekorZ);
      rekorZ = setTimeout(rekorKapat, 4000);
    }
    set.push(yeni);
    giris = { ...g };
    const hepsi = ot.har.every(bitti);
    sesHazirla();
    ot.din = hepsi ? 0 : Date.now() + x.din * 1000;
    ot.dinT = x.din;
    ot.sor = true;
    navigator.vibrate?.(30);
    if (!rek) titre('set');
    dinlenmeBildir();
    sakla();
    ciz();
    $('#ileri')?.focus({ preventScroll: true });
  };
}
/* the rest's end as a phone notification, for when the app is in the background (the next move if this one is done) */
function dinlenmeBildir() {
  if (!ot?.din) return dinlenmeIptal();
  const bir = ot.har.findIndex((y, i) => !bitti(y) && i !== ot.i);
  const sx = !bitti(su()) ? su() : bir >= 0 ? ot.har[bir] : su();
  dinlenmeKur(ot.din - Date.now(), t('Dinlenme bitti'), t('Sıradaki set: {ad}', { ad: t(H[sx.x.h].ad) }));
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
    titre('hafif');
    dinlenmeIptal();
    sakla();
    return bitti(su()) ? altCiz() : ciz();
  }
  d.textContent = sn(k);
  $('#din-c').style.width = Math.min(100, (k / ot.dinT) * 100) + '%';
}

function bitir() {
  const har = ot.har.filter((x) => x.set.length).map((x) => ({ h: x.x.h, set: x.set, ...(x.x.ek ? { ek: true } : {}) }));
  if (!har.length) {
    tabaka(t('Henüz set yok'), `<p>${t('Antrenmanı kaydetmek için en az bir set bitir. Vazgeçtiysen çıkabilirsin.')}</p><button class="dug tam" data-c>${t('Antrenmandan vazgeç')}</button>`, (d, kapat) => {
      $('[data-c]', d).onclick = () => {
        D.oturum = null;
        sakla();
        kapat();
        git('bugun');
      };
    });
    return;
  }
  const kayit = { t: ot.bas, sn: Math.min(4 * 3600, Math.round((Date.now() - ot.bas) / 1000)), ad: ot.ad, gun: ot.gun, ...(pid() ? { p: pid() } : {}), not: '', har };
  if (ot.atla?.length) kayit.atla = ot.atla;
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
  dinlenmeIptal();
  rekorKapat();
  birak();
  gunBitti(D.prog, D, ot.gun);
  D.oturum = null;
  sakla();
  location.replace('#ozet');
}

/* the rating card: app only, after the 3rd finished workout and once more after the 15th if never answered.
   kd-puan (outside D): 'a' answered, '1'/'2' times shown. */
const PUAN = 'kd-puan';
function puanGoster(n) {
  if (!yerli()) return false;
  try {
    const v = localStorage.getItem(PUAN);
    if (v === 'a' || v === '2') return false;
    if (v === '1' ? n < 15 : n < 3) return false;
    localStorage.setItem(PUAN, v === '1' ? '2' : '1');
    return true;
  } catch {
    return false;
  }
}
const puanHtml = () => `<div class="blok" id="puan"><div class="satir"><h2>${t('{ad} işine yarıyor mu?', { ad: t('Kas Defteri') })}</h2><button class="yuv" data-puan="k" aria-label="${t('Kapat')}"><svg class="ik" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="kumanda"><button class="dug" data-puan="e">${t('Evet')}</button><button class="dug ikn" data-puan="h">${t('Pek değil')}</button></div></div>`;

export function ozet() {
  const o = D.gecmis[D.gecmis.length - 1];
  if (!o) return git('bugun');
  const { k } = yapilan([o], 0);
  const en = Math.max(...Object.values(k), 1);
  const bilgiO = bilgi(o, D.gecmis, D.prog);
  const puan = puanGoster(D.gecmis.length);
  const l = Object.entries(k).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const sets = o.har.reduce((a, x) => a + x.set.length, 0);
  const ton = o.har.reduce((a, x) => a + x.set.reduce((b, y) => b + sayi(y.kg) * sayi(y.t), 0), 0);
  ek.innerHTML = `<section class="ekran dolu"><div class="hrk">
    <div class="yap">${sahneHtml('durus', `${afis(t('Kaydedildi'), t('{ad} tamam', { ad: kac(gunAd(o.ad)) }))}<div class="aci">${aciHtml}</div>`, 'tam afisli')}</div>
    <div class="ekran ustune"><div class="blok"><p class="sol">${t('Sıradaki antrenman: {ad}.', { ad: kac(gunAd(D.prog.gunler[D.sira % D.prog.gunler.length].ad)) })}</p></div>
      <div class="kutular"><div><b class="say">${sets}</b><span>${t('set')}</span></div><div><b class="say">${Math.max(1, Math.round((o.sn || 60) / 60))}</b><span>${t('dakika')}</span></div>${ton ? `<div><b class="say">${agSayi(ton, { maximumFractionDigits: 0, grup: true })}</b><span>${kgMetin(t('kg toplam yük'))}</span></div>` : ''}</div>
      ${o.rekor?.length ? `<div class="blok"><h2>${t('Yeni rekor')}</h2>${o.rekor.map((r) => `<p class="onr art"><b>${t(H[r.h].ad)}</b><span class="say">${r.kg ? agYaz(r.kg) + ' × ' : ''}${r.t}</span></p>`).join('')}</div>` : ''}
      ${ozetHtml(o.yz || kuralOzet(bilgiO), !!o.yz)}
      ${puan ? puanHtml() : ''}
      ${analizHtml(analiz(o, D.gecmis, D.prog))}
      <div class="blok"><h2>${t('Bugün çalışan kaslar')}</h2><div class="oran">${l.map(([i, v]) => `<div class="${v === en ? 'ana' : ''}"><b>${t(KAS[i])}</b><span><i style="width:${(v / en) * 100}%"></i></span><span class="sol kck say">${t('{n} set', { n: yaz1(v) })}</span></div>`).join('')}</div></div>
      <label class="blok"><h2>${t('Not')}</h2><textarea id="onot" rows="3" maxlength="400" placeholder="${t('Nasıl geçti? Uyku, ağrı, enerji')}">${kac(o.not)}</textarea></label>
      <div class="kumanda"><button class="dug" id="paylas">${t('Kartını paylaş')}</button><a class="dug ikn" href="#gelisim">${t('Gelişimi gör')}</a><a class="dug ikn" href="#bugun">${t('Bitti')}</a></div></div></div></section>`;
  sahneKur($('#sahne'), null, isik(k, en), 1);
  aciKur();
  $$('[data-puan]').forEach((b) => {
    b.onclick = () => {
      const c = b.dataset.puan;
      if (c !== 'k') {
        try {
          localStorage.setItem(PUAN, 'a');
        } catch {}
      }
      $('#puan')?.remove();
      if (c === 'e') AppReview.requestReview().catch(() => {});
      if (c === 'h') gorusAc();
    };
  });
  if (!o.yz && !o.yzYok)
    yzAcik().then(async (acik) => {
      if (!acik) return;
      const oz = await yzOzet(bilgiO);
      if (!oz) return;
      o.yz = oz;
      sakla();
      $('#yz-ozet')?.replaceWith(Object.assign(document.createElement('div'), { innerHTML: ozetHtml(oz, true) }).firstElementChild);
    });
  $('#onot').oninput = (e) => {
    o.not = e.target.value;
    sakla();
  };
  $('#paylas').onclick = async () => {
    /* the figure from the front, then from behind for the muscle map, then the camera back where it was */
    const on = S?.foto?.();
    let arka = null;
    if (S?.bak) {
      S.bak(Math.PI);
      arka = S.foto();
      S.bak();
    }
    const cvs = await Promise.all(KALIPLAR.map((x) => kartCiz(o, k, { on, arka }, x)));
    let sec = Math.max(0, KALIPLAR.indexOf(D.kartKalip));
    tabaka(
      t('Bugünün kartı'),
      `<div class="kart-sec" aria-label="${t('Kartın görünüşü')}">${cvs.map((cv, i) => `<img class="kart-on" data-i="${i}" src="${cv.toDataURL('image/png')}" alt="${t('Bugünün antrenman kartı')}: ${kalipAd(KALIPLAR[i])}" width="1080" height="1920">`).join('')}</div>
      <div class="kart-nok">${KALIPLAR.map((x, i) => `<button class="cip" data-k="${i}" aria-pressed="${i === sec}">${kalipAd(x)}</button>`).join('')}</div>
      <button class="dug tam" data-p>${matchMedia('(pointer: coarse)').matches ? t('Paylaş') : t('İndir')}</button>`,
      (d, kapat) => {
        const serit = $('.kart-sec', d);
        const goster = (i, kay = true) => {
          sec = i;
          $$('[data-k]', d).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k === i)));
          if (kay) serit.scrollTo({ left: serit.children[i].offsetLeft - (serit.clientWidth - serit.children[i].clientWidth) / 2, behavior: 'smooth' });
        };
        requestAnimationFrame(() => (serit.scrollLeft = serit.children[sec].offsetLeft - (serit.clientWidth - serit.children[sec].clientWidth) / 2));
        $$('[data-k]', d).forEach((b) => (b.onclick = () => goster(+b.dataset.k)));
        serit.onscroll = () => {
          const orta = serit.scrollLeft + serit.clientWidth / 2;
          const i = [...serit.children].findIndex((x) => x.offsetLeft <= orta && x.offsetLeft + x.clientWidth >= orta);
          if (i >= 0 && i !== sec) goster(i, false);
        };
        $('[data-p]', d).onclick = async () => {
          D.kartKalip = KALIPLAR[sec];
          sakla();
          if (await kartPaylas(cvs[sec], t('{ad} tamam', { ad: gunAd(o.ad) }))) kapat();
        };
      },
    );
  };
}
