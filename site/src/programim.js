/* The welcome, the set-up one question at a time, the ready-made weeks, and the week itself with its editing. */
import { HAREKETLER as H, GRUP, ALET } from './veri.js';
import { programKur, hacim, secenekler, HAZIR, dakika, doz, hedefSet, yeterli, SURELER, gunAd } from './program.js';
import { t } from './dil.js';
import { afis, yolHtml } from './bugun.js';
import { eskiler, eskiAl } from './programyukle.js';
import { donguMu, donguMetin, siradaki, dizi as donguDizi } from './takvim.js';
/* the program's sets per week: a cycle of n days is scaled to seven */
const olc = (o, f) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v * f]));
const haftaHacim = (p) => {
  if (!donguMu(p)) return p.hacim;
  const f = 7 / donguDizi(p).length;
  return { k: olc(p.hacim.k, f), grup: olc(p.hacim.grup, f) };
};
import { davetHtml } from './hesap.js';
import { $, $$, ek, kac, D, G, S, sakla, sv, git, kapak, kucuk, dizi, bolumHtml, bolumKur, tkr, sahneKur, sahneHtml, aciHtml, aciKur, tabaka, hacimHtml, isik, GUNK, anaKas, TIK, OK } from './ortak.js';

/* ---------------------------------------------------------------- first open */
export function tanis() {
  ek.innerHTML = `<section class="tanis">
    <div class="tanis-ust"><h1>${t('Doğru öğren,<br>geliştiğini gör.')}</h1><p>${t('Hareketleri maskottan öğren, kendine uygun programı al, her setini kaydet.')}</p></div>
    <div class="tanis-iki">
      <button data-sec="boga"><img src="${kapak('durus', 'boga')}" alt="Boğaç" width="420" height="420"><span>${t('{ad} ile', { ad: 'Boğaç' })}</span></button>
      <button data-sec="kiz"><img src="${kapak('durus', 'kiz')}" alt="Selcen" width="420" height="420"><span>${t('{ad} ile', { ad: 'Selcen' })}</span></button>
    </div>
    <p class="kck">${t('Kiminle çalışmak istersin? Sonra değiştirebilirsin.')}</p>${davetHtml()}
  </section>`;
  $$('[data-sec]').forEach((b) => {
    b.onclick = () => {
      D.kim = b.dataset.sec;
      D.tanis = true;
      sakla();
      git('basla');
    };
  });
}
export function basla() {
  ek.innerHTML = `<section class="ekran dolu"><div class="hrk"><div class="yap">${sahneHtml('durus', afis(t('Başlayalım'), t('Programın')), 'tam afisli')}</div>
    <div class="ekran ustune">${yolHtml()}<a class="dug ikn" href="#ogren">${t('Önce hareketleri gezeyim')}</a>${davetHtml()}</div></div></section>`;
  sahneKur($('#sahne'), null, {});
}

/* ---------------------------------------------------------------- one question per screen */
const GUNSATIR = () => ({ 2: t('Her antrenman tüm vücut, uzun sürer'), 3: t('Her antrenman tüm vücut'), 4: t('Üst ve alt vücut günleri'), 5: t('Üst, alt, itiş, çekiş, bacak'), 6: t('İtiş, çekiş, bacak iki kez') });
const RESIM = { seviye: 'durus', hedef: 'press', gun: 'squat', yer: 'goblet', sure: 'curl', oncelik: 'press', agri: 'rdl', dur: 'durus' };
const MAKS = { oncelik: 2 }; // most picks of a multi question; a new pick drops the oldest
/* what a session length gives: the middle of the five main groups' weekly sets, and whether the line is met */
function sureSatir(c, sure) {
  const p = programKur({ ...c, agri: c.agri || [], dur: [], sure, ic: 1 });
  const v = ['gogus', 'sirt', 'omuz', 'kol', 'bacak'].map((g) => p.yeter.grup[g].v).sort((x, y) => x - y)[2];
  return p.yeter.alt.length ? t('Haftada kas başına {n} set · hedef {h}', { n: Math.round(v), h: p.yeter.hedef }) : t('Haftada kas başına {n} set · hedef tamam', { n: Math.round(v) });
}
const SOR = [
  ['seviye', t('Ne kadar deneyimlisin?'), t('Hareketleri ve anlatım dilini buna göre seçerim.'), [[1, t('Yeni başlıyorum'), t('6 aydan az ya da uzun ara')], [2, t('Düzenli çalışıyorum'), t('6 ay ile 2 yıl arası')], [3, t('İleri seviyeyim'), t('2 yıldan fazla')]]],
  ['hedef', t('Hedefin ne?'), '', [['kas', t('Kas yapmak'), t('6-15 tekrar, orta dinlenme')], ['guc', t('Güçlenmek'), t('Az tekrar, ağır kilo')], ['form', t('Forma girmek'), t('Daha çok tekrar, kısa dinlenme')]]],
  ['gun', t('Haftada kaç gün?'), t('Gerçekten gidebileceğin sayıyı seç.'), () => [2, 3, 4, 5, 6].map((x) => [x, t('{n} gün', { n: x }), GUNSATIR()[x]])],
  ['yer', t('Nerede çalışacaksın?'), '', [['salon', t('Salonda'), t('Makineler, bar, kablo')], ['ev', t('Evde'), t('Dambıl ve vücut ağırlığı')]]],
  ['sure', t('Bir antrenman ne kadar sürsün?'), t('Süre uzadıkça her kasa haftada daha çok set düşer.'), (c) => SURELER.map((x) => [x, t('{n} dakika', { n: x }), sureSatir(c, x)])],
  ['oncelik', t('Öne çıkarmak istediğin bölge var mı?'), t('En fazla iki bölge. Ona daha çok set ayırırım.'), [['gogus', t('Göğüs'), ''], ['sirt', t('Sırt'), ''], ['omuz', t('Omuz'), ''], ['kol', t('Kol'), ''], ['bacak', t('Bacak'), '']], 1],
  ['agri', t('Ağrıyan yerin var mı?'), t('O bölgeyi zorlayan hareketleri çıkarırım.'), [['bel', t('Bel'), ''], ['omuz', t('Omuz'), ''], ['diz', t('Diz'), '']], 1],
  ['dur', t('Bunlardan biri sende var mı?'), t('Güvenliğin için soruyorum, cevap bu cihazda kalır.'), [['yas', t('18 yaşından küçüğüm'), ''], ['gebe', t('Hamileyim'), ''], ['kalp', t('Kalp hastalığı ya da göğüs ağrısı'), ''], ['amel', t('Son 6 ayda ameliyat'), '']], 1],
];
let adim = 0;
let hazir = null; // a ready-made week being taken: only the health questions are asked
export const hazirSil = () => (hazir = null);
export function kur(bas = true) {
  const AGRI = SOR.findIndex((x) => x[0] === 'agri'); // a ready-made week only asks the health questions, they come last
  if (bas) adim = hazir ? AGRI : 0;
  const c = D.cevap;
  c.oncelik = c.oncelik || []; // an old save has no priority
  const [a, baslik, alt, ls, cok] = SOR[adim];
  const l = typeof ls === 'function' ? ls(c) : ls;
  const ilk = hazir ? AGRI : 0;
  ek.innerHTML = `<section class="sihir">
    <div class="sihir-ust"><button class="yuv" id="geri" aria-label="${t('Geri')}"><svg class="ik" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="ilerle" role="progressbar" aria-valuemin="1" aria-valuemax="${SOR.length - ilk}" aria-valuenow="${adim - ilk + 1}"><i style="width:${((adim - ilk + 1) / (SOR.length - ilk)) * 100}%"></i></div><span class="kck sol say">${adim - ilk + 1} / ${SOR.length - ilk}</span></div>
    <div class="sihir-ic"><div class="sihir-soru"><img src="${kapak(RESIM[a])}" alt="" width="420" height="420"><div><h1>${baslik}</h1>${alt ? `<p class="sol">${alt}</p>` : ''}</div></div>
    <div class="secenek" role="group" aria-label="${baslik}">${l.map(([v, x, y]) => `<button data-v="${v}" aria-pressed="${cok ? c[a].includes(v) : c[a] === v && D.prog !== null}"><span><b>${x}</b>${y ? `<small>${y}</small>` : ''}</span><i class="tk">${TIK}</i></button>`).join('')}</div>
    ${cok ? `<button class="dug" id="devam"></button>` : ''}<p class="not" id="uyari" role="status" hidden></p></div></section>`;
  $('#geri').onclick = () => {
    if (adim > ilk) {
      adim--;
      kur(false);
    } else {
      hazir = null;
      history.length > 1 ? history.back() : git('bugun');
    }
  };
  const devam = $('#devam');
  const yaz = () => devam && (devam.textContent = c[a].length ? t('Devam') : a === 'oncelik' ? t('Hayır, dengeli olsun') : t('Hayır, yok'));
  yaz();
  $$('[data-v]').forEach((b) => {
    b.onclick = () => {
      const v = l.find(([x]) => String(x) === b.dataset.v)[0];
      if (cok) {
        c[a] = c[a].includes(v) ? c[a].filter((x) => x !== v) : [...c[a], v].slice(-(MAKS[a] || 99));
        $$('[data-v]').forEach((x) => x.setAttribute('aria-pressed', c[a].includes(l.find(([y]) => String(y) === x.dataset.v)[0])));
        $('#uyari').hidden = true;
        yaz();
        return sakla();
      }
      c[a] = v;
      sakla();
      $$('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      setTimeout(ileri, 160);
    };
  });
  if (devam) devam.onclick = ileri;
  scrollTo(0, 0);
}
function ileri() {
  if (location.hash !== '#kur') return;
  if (adim < SOR.length - 1) {
    adim++;
    return kur(false);
  }
  const c = D.cevap;
  const p = programKur(hazir ? { ...hazir.a, agri: c.agri, dur: c.dur } : c);
  if (p.dur) {
    const u = $('#uyari');
    u.hidden = false;
    u.textContent = t('Bu durumda hazır program vermiyoruz. Önce doktorunla konuş, sonra bir antrenörle birebir çalış. Hareketleri Hareketler sayfasından inceleyebilirsin.');
    u.scrollIntoView({ block: 'nearest' });
    return;
  }
  if (hazir) Object.assign(c, { oncelik: [] }, hazir.a, { hafta: undefined });
  Object.assign(D, { prog: { ...p, ad: hazir?.ad || 'Sana kurulan program', yeni: true }, sira: 0, oturum: null });
  hazir = null;
  G.ornek = null;
  sakla();
  location.replace('#program');
}

/* ---------------------------------------------------------------- ready-made weeks */
const SEV = () => ['', t('Yeni başlayan'), t('Orta'), t('İleri')];
export function hazirlar() {
  ek.innerHTML = `<section class="ekran"><div class="blok"><h1>${t('Hazır programlar')}</h1><p class="sol">${t('Birini seç, sonra hareketlerini değiştirebilirsin.')}</p></div>
    <div class="hazirlar">${HAZIR.map((h, i) => {
      const p = programKur({ ...h.a, agri: [], dur: [] });
      return `<article class="hzr"><div><span class="kck sol">${t('{sev} · {n} gün · yaklaşık {dk} dk', { sev: SEV()[h.a.seviye], n: p.gunler.length, dk: Math.round(p.gunler.reduce((s, g) => s + dakika(g), 0) / p.gunler.length / 5) * 5 })}</span><h2>${t(h.ad)}</h2><p class="sol">${t(h.metin)}</p></div>
      <details class="aciklir"><summary>${t('Günleri gör')}</summary>${p.gunler.map((g) => `<p class="kck"><b>${gunAd(g.ad)}</b><br>${g.har.map((x) => `${t(H[x.h].ad)} ${x.set}×${tkr(x)}`).join(', ')}</p>`).join('')}</details>
      <button class="dug" data-hz="${i}">${t('Bu programı al')}</button></article>`;
    }).join('')}</div>
    <p class="kaynak">${t('Programlar kurallarla kurulur ve henüz antrenör denetiminden geçmedi.')}</p></section>`;
  $$('[data-hz]').forEach((b) => {
    b.onclick = () => {
      hazir = HAZIR[b.dataset.hz];
      git('kur');
    };
  });
}

/* ---------------------------------------------------------------- the calendar: weekdays, or a cycle with off days */
const yayGun = (n) => Array.from({ length: n }, (_, i) => Math.min(6, Math.round((i * 7) / n)));
function takvimCiz() {
  const p = D.prog;
  const k = $('#tkv');
  if (!k) return;
  const dg = donguMu(p);
  k.innerHTML = `<h2>${t('Takvim')}</h2><div class="ikili" role="group" aria-label="${t('Takvim')}"><button data-tk="hafta" aria-pressed="${!dg}">${t('Haftanın günleri')}</button><button data-tk="dongu" aria-pressed="${dg}">${t('Döngü')}</button></div>
    ${
      dg
        ? `<p class="kck sol">${t('{ozet}. Off günleri son antrenmanından sonra sayılır, bir gün kaçırırsan döngü bekler.', { ozet: donguMetin(p) })}</p>
      <ol class="dongu-l">${p.gunler.map((g, i) => `<li><b>${i + 1}. ${kac(gunAd(g.ad))}</b><span class="kck sol">${t('ardından off')}</span><div class="adim-k"><button class="yuv" data-off="${i}" data-y="-1" aria-label="${t('{ad} sonrası off azalt', { ad: kac(gunAd(g.ad)) })}">−</button><b class="say">${p.dongu.off[i] || 0}</b><button class="yuv" data-off="${i}" data-y="1" aria-label="${t('{ad} sonrası off artır', { ad: kac(gunAd(g.ad)) })}">+</button></div></li>`).join('')}</ol>`
        : `<p class="kck sol">${t("Her antrenman haftanın belli bir gününde. Günleri değiştirmek için bir günü aç, Düzenle'ye bas.")}</p>`
    }`;
  const kaydet = () => {
    if (D.oturum && !D.oturum.har.some((x) => x.set.length)) D.oturum = null;
    sakla();
    programim();
  };
  $$('[data-tk]', k).forEach((b) => {
    b.onclick = () => {
      if ((b.dataset.tk === 'dongu') === dg) return;
      if (b.dataset.tk === 'dongu') {
        p.dongu = { off: p.gunler.map((_, i) => (i === p.gunler.length - 1 ? 1 : 0)) };
        p.gunler.forEach((g) => (g.gun = null));
        /* the cycle goes on from the day that is next now */
        const s = (D.sira || 0) % p.gunler.length;
        D.dongu = s ? { gun: s - 1, t: Date.now() - 86400000 * 40 } : null;
      } else {
        delete p.dongu;
        const y = yayGun(p.gunler.length);
        p.gunler.forEach((g, i) => (g.gun = y[i]));
        delete D.dongu;
      }
      kaydet();
    };
  });
  $$('[data-off]', k).forEach((b) => {
    b.onclick = () => {
      const i = +b.dataset.off;
      p.dongu.off[i] = Math.max(0, Math.min(3, (p.dongu.off[i] || 0) + +b.dataset.y));
      kaydet();
    };
  });
}

/* ---------------------------------------------------------------- the week */
const acikGun = new Set();
let duzen = -1;
const kisa = (x, s) => (x.sure ? t('{set} × {t} sn', { set: x.set, t: tkr(x) }) : s > 1 && x.kal != null ? t('{set} × {t} · RIR {kal}', { set: x.set, t: tkr(x), kal: x.kal }) : `${x.set} × ${tkr(x)}`);
export function programim() {
  const p = D.prog;
  if (!p) return basla();
  const yaz = p.yeni;
  const ilkB = yaz && p.kendi ? 'kas' : 'gun'; // a program just loaded: first what it works
  if (p.yeni) {
    delete p.yeni;
    sakla();
  }
  ek.innerHTML = `<section class="ekran">
        <div class="blok">${yaz ? `<span class="hazirdir">${t('Programın hazır')}</span>` : ''}<h1>${kac(gunAd(p.ad || 'Programım'))}</h1><p class="sol">${p.kendi ? t('Senin programın') : `${SEV()[p.a.seviye]} · ${p.a.yer === 'ev' ? t('evde') : t('salonda')}`} · ${donguMu(p) ? donguMetin(p) : t('haftada {n} gün', { n: p.gunler.length })}</p></div>
    <div class="prg-sek">${bolumHtml(t('Programın bölümleri'), [['gun', t('Günler')], ['kas', t('Çalışan kaslar')]], ilkB)}</div>
    <div class="prg sekmeli" data-b="${ilkB}">
      <div class="ekran">
        ${p.not.map((n) => `<p class="not">${kac(t(n))}</p>`).join('')}
        ${p.notlar ? `<details class="aciklir kutu"><summary>${t('Programın notları')}</summary><p class="kck sol notlar">${kac(p.notlar)}</p></details>` : ''}
        ${sv() === 1 ? `<p class="not"><b>${t('Kiloyu nasıl seçerim?')}</b> ${t('Set bittiğinde 3 tekrar daha yapabilecek gibi olmalısın. Yapamıyorsan kilo ağır.')}</p>` : ''}
        <div class="blok" id="yeter"></div>
        <div class="kutu" id="tkv"></div>
        <div class="gunler" id="gunler"></div>
      </div>
      <div class="ekran prg-sag">
        <div class="blok"><h2>${t('Programın nereleri çalıştırıyor')}</h2>${sahneHtml('durus', `<div class="aci">${aciHtml}</div>`)}</div>
        <div class="kutu" id="hcm"></div>
      </div>
    </div>
    <div class="blok genis"><h2>${t('Başka bir program')}</h2>${yolHtml('')}${eskiler().length ? `<details class="aciklir"><summary>${t('Eski programların')}</summary><div class="secler">${eskiler().map((x) => `<button class="sec" data-eski="${x.i}"><span class="sec-say say">${x.gun}</span><span><b>${kac(gunAd(x.ad))}</b><small>${t('{gun} gün, {har} hareket', { gun: x.gun, har: x.har })}</small></span></button>`).join('')}</div></details>` : ''}</div>
    <p class="kaynak">${p.kendi ? t('Kas yükü kurallarla hesaplanır, yapay zeka kullanılmaz.') : t('Program kurallarla kurulur, yapay zeka kullanılmaz. Antrenör denetimi bekliyor.')}</p>
  </section>`;
  sahneKur($('#sahne'), null, isik(haftaHacim(p).k, 12), 1);
  aciKur();
  bolumKur((b) => ($('.prg').dataset.b = b));
  if (!acikGun.size && yaz) acikGun.add(0);
  $$('[data-eski]').forEach((b) => {
    b.onclick = () => {
      if (!eskiAl(+b.dataset.eski)) return;
      acikGun.clear();
      duzen = -1;
      programim();
      scrollTo(0, 0);
    };
  });
  gunlerCiz();
}
function gunlerCiz() {
  const p = D.prog;
  const s = p.a.seviye;
  const kutu = $('#gunler');
  kutu.innerHTML = p.gunler
    .map((g, i) => {
      const d = duzen === i;
      const gr = [...new Set(g.har.flatMap((x) => H[x.h].grup))].map((x) => t(GRUP[x].ad)).join(', ');
      return `<details class="gun${i === siradaki(p, D) ? ' sira' : ''}" data-g="${i}"${acikGun.has(i) || d ? ' open' : ''}><summary><span class="gun-gun">${donguMu(p) ? `${i + 1}.` : GUNK[g.gun]}</span><span class="gun-ad"><b>${kac(gunAd(g.ad))}</b><small>${t('{n} hareket · {set} set · {dk} dk', { n: g.har.length, set: g.har.reduce((a, x) => a + x.set, 0), dk: dakika(g) })}</small><small>${gr}</small>${g.not ? `<small>${kac(g.not)}</small>` : ''}</span>${OK}${dizi(g.har.map((x) => x.h), 7)}</summary>
      <ul>${g.har.map((x, j) => `<li><a href="#hareket-${x.h}" tabindex="${d ? -1 : 0}">${kucuk(x.h)}</a><div class="gun-h"><b>${kac(t(H[x.h].ad))}</b><small class="say">${kisa(x, s)}</small></div>${d ? `<div class="gun-d"><button class="yuv" data-set="-1" data-j="${j}" aria-label="${t('{ad}, set azalt', { ad: kac(t(H[x.h].ad)) })}">−</button><button class="yuv" data-set="1" data-j="${j}" aria-label="${t('{ad}, set artır', { ad: kac(t(H[x.h].ad)) })}">+</button><button class="cip" data-deg="${j}">${t('Değiştir')}</button></div>` : ''}</li>`).join('')}</ul>
      ${d && !donguMu(p) ? `<label class="sec-kutu"><span class="kck sol">${t('Haftanın günü')}</span><select data-gunsec>${GUNK.map((x, j) => `<option value="${j}"${j === g.gun ? ' selected' : ''}>${x}</option>`).join('')}</select></label>` : ''}
      <div class="kumanda">${d ? `<button class="dug ikn" data-ekle>${t('Hareket ekle')}</button><button class="dug" data-tamam>${t('Tamam')}</button>` : `<button class="dug" data-basla>${t('Bu günü yap')}</button><button class="dug ikn" data-duzen>${t('Düzenle')}</button>`}</div></details>`;
    })
    .join('');
  $('#hcm').innerHTML = `<h2>${t('Haftalık set')}</h2>${hacimHtml(haftaHacim(p).grup, hedefSet(p.a))}<p class="kck sol">${t('Çizgi, hedefin haftalık set sayısı: {n}.', { n: hedefSet(p.a) })}${donguMu(p) ? ' ' + t('Döngün {n} günde bir döndüğü için setler 7 güne çevrildi.', { n: donguDizi(p).length }) : ''}${(p.a.oncelik || []).length ? ' ' + t('Öne çıkardığın bölgede çizgi daha yüksek.') : ''} ${t('Yardımcı kas yarım set sayılır.')}</p>`;
  yeterCiz();
  takvimCiz();
  const yenile = () => {
    p.hacim = hacim(p.gunler);
    p.duzenli = true;
    if (D.oturum && !D.oturum.har.some((x) => x.set.length)) D.oturum = null;
    sakla();
    gunlerCiz();
    S?.yak(isik(haftaHacim(p).k, 12));
  };
  $$('.gun', kutu).forEach((k, i) => {
    const g = p.gunler[i];
    k.ontoggle = () => (k.open ? acikGun.add(i) : acikGun.delete(i));
    const bul = (q, f) => $$(q, k).forEach((b) => (b.onclick = () => f(b)));
    bul('[data-basla]', () => {
      D.sira = i;
      D.secGun = { i, t: Date.now() };
      if (D.oturum?.gun !== i) D.oturum = null;
      sakla();
      git('antrenman');
    });
    bul('[data-duzen]', () => {
      duzen = i;
      gunlerCiz();
      $(`.gun[data-g="${i}"] [data-tamam]`)?.focus({ preventScroll: true });
    });
    bul('[data-tamam]', () => {
      duzen = -1;
      gunlerCiz();
    });
    const gs = $('[data-gunsec]', k);
    if (gs)
      gs.onchange = () => {
        const w = +gs.value;
        const sd = p.gunler[D.sira];
        const od = D.oturum && p.gunler[D.oturum.gun];
        const diger = p.gunler.find((z) => z !== g && z.gun === w);
        if (diger) diger.gun = g.gun; // two days never share a weekday: they swap
        g.gun = w;
        p.gunler.sort((x, y) => x.gun - y.gun);
        if (sd) D.sira = p.gunler.indexOf(sd);
        if (od) D.oturum.gun = p.gunler.indexOf(od);
        duzen = p.gunler.indexOf(g);
        acikGun.clear();
        acikGun.add(duzen);
        yenile();
      };
    bul('[data-set]', (b) => {
      const x = g.har[b.dataset.j];
      x.set = Math.max(1, Math.min(6, x.set + +b.dataset.set));
      yenile();
      $(`.gun[data-g="${i}"] [data-set="${b.dataset.set}"][data-j="${b.dataset.j}"]`)?.focus({ preventScroll: true });
    });
    bul('[data-deg]', (b) => {
      const j = +b.dataset.deg;
      secTabaka(t('{ad} yerine', { ad: t(H[g.har[j].h].ad) }), secenekler(g.har[j].h, p.a, g.har.map((x) => x.h)), (id) => {
        g.har[j] = { h: id, ...doz(H[id], p.a, j), set: g.har[j].set };
        yenile();
      }, g.har.length > 1 ? () => {
        g.har.splice(j, 1);
        yenile();
      } : null);
    });
    bul('[data-ekle]', () => {
      const olan = g.har.map((x) => x.h);
      secTabaka(t('Hareket ekle'), Object.values(H).filter((h) => !olan.includes(h.id) && (p.a.yer === 'salon' || h.ev) && !(h.uzak || []).some((x) => p.a.agri.includes(x))).sort((x, y) => !!y.oku - !!x.oku), (id) => {
        g.har.push({ h: id, ...doz(H[id], p.a, g.har.length) });
        yenile();
      }, null, true);
    });
  });
}
/* the volume card over the days: read from the live week, so manual edits count */
function yeterCiz() {
  const p = D.prog;
  const kutu = $('#yeter');
  if (!kutu) return;
  const y = yeterli(haftaHacim(p).grup, p.a);
  if (p.kendi) {
    kutu.innerHTML = `<p class="${y.alt.length ? 'not' : 'onr art'}">${y.alt.length ? t('Haftalık hedef kas başına {n} set. Altında kalanlar: {l}.', { n: y.hedef, l: y.alt.map((g) => `${t(GRUP[g].ad)} ${Math.floor(y.grup[g].v)}`).join(', ') }) : t('Her ana kas haftada en az {n} set çalışıyor.', { n: y.hedef })}</p>`;
    return;
  }
  if (!y.alt.length) {
    kutu.innerHTML = `<p class="onr art">${t('Hacim yeterli: her ana kas haftada en az {n} set.', { n: Math.floor(Math.min(...Object.values(y.grup).map((x) => x.v))) })}</p>`;
    return;
  }
  const oneri = programKur({ ...p.a, agri: p.a.agri || [], dur: [] }).yeter?.oneri || [];
  const eksik = y.alt.map((g) => `${t(GRUP[g].ad)} ${Math.floor(y.grup[g].v)}${y.grup[g].hedef !== y.hedef ? ' ' + t('(hedef {n})', { n: y.grup[g].hedef }) : ''}`).join(', ');
  kutu.innerHTML = `<p class="not">${Math.min(...Object.values(y.grup).map((x) => x.v)) >= 4 ? t('Bu plan seni ilerletir ama vücut geliştirme hedefinin altında: {l} set.', { l: eksik }) : t('Bu plan vücut geliştirme için az: {l} set.', { l: eksik })} ${t('Hedef kas başına haftada {n} set.', { n: y.hedef })}</p>${oneri.length ? `<div class="kumanda">${oneri.map((o, i) => `<button class="dug ikn" data-oneri="${i}">${o.tur === 'sure' ? t('{n} dakika yap', { n: o.deger }) : t('{n} güne çıkar', { n: o.deger })}</button>`).join('')}</div>` : ''}`;
  $$('[data-oneri]', kutu).forEach((b) => {
    b.onclick = () => {
      const o = oneri[b.dataset.oneri];
      const yarim = D.oturum?.har.some((x) => x.set.length);
      tabaka(o.tur === 'sure' ? t('{n} dakikalık antrenman', { n: o.deger }) : t('Haftada {n} gün', { n: o.deger }), `<p>${t('Programı yeniden kurarım.')}${p.duzenli ? ' ' + t('Elle yaptığın değişiklikler silinir.') : ''}${yarim ? ' ' + t('Yarım kalan antrenman da silinir.') : ''}</p><div class="kumanda"><button class="dug" data-evet>${t('Yeniden kur')}</button><button class="dug ikn" data-vazgec>${t('Vazgeç')}</button></div>`, (d, kapat) => {
        $('[data-vazgec]', d).onclick = kapat;
        $('[data-evet]', d).onclick = () => {
          kapat();
          const c = { ...p.a, [o.tur === 'sure' ? 'sure' : 'gun']: o.deger };
          const q = programKur(c);
          if (q.dur) return;
          Object.assign(D.cevap, c, { hafta: undefined });
          Object.assign(D, { prog: { ...q, ad: p.ad }, sira: 0, oturum: null });
          G.ornek = null;
          acikGun.clear();
          duzen = -1;
          sakla();
          programim();
        };
      });
    };
  });
}
/* pick a move from a list, shared with the session */
export function secTabaka(baslik, l, sec, cikar, ara) {
  const satir = (h) => `<button class="sec" data-id="${h.id}">${kucuk(h.id)}<span><b>${kac(t(h.ad))}</b><small>${anaKas(h)} · ${t(ALET[h.alet])}</small></span></button>`;
  tabaka(baslik, `${ara ? `<label class="ara"><input type="search" placeholder="${t('Hareket ara')}" aria-label="${t('Hareket ara')}" autocomplete="off"></label>` : ''}<div class="secler">${l.length ? l.map(satir).join('') : `<p class="not">${t('Bu hareketin yerine geçecek başka hareket yok.')}</p>`}</div>${cikar ? `<button class="dug ikn tam" data-cikar>${t('Bu hareketi çıkar')}</button>` : ''}`, (d, kapat) => {
    const bagla = () => $$('[data-id]', d).forEach((b) => {
      b.onclick = () => {
        kapat();
        sec(b.dataset.id);
      };
    });
    bagla();
    if (cikar) $('[data-cikar]', d).onclick = () => {
      kapat();
      cikar();
    };
    const g = $('input', d);
    if (g) g.oninput = () => {
      const q = g.value.toLocaleLowerCase('tr').trim();
      $('.secler', d).innerHTML = l.filter((h) => (h.ad + ' ' + t(h.ad) + ' ' + h.en + ' ' + anaKas(h)).toLocaleLowerCase('tr').includes(q)).map(satir).join('') || `<p class="not">${t('Bulunamadı.')}</p>`;
      bagla();
    };
  });
}
