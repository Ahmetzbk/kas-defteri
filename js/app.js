/* The screens. State lives in DEPO.d (kept) and U (this view only); every click goes through one
   delegated handler keyed by data-e. */
'use strict';
document.documentElement.lang = 'tr';

const $ = (s, k = document) => k.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const f1 = H.fmt;
const f0 = (x) => Math.round(x).toLocaleString('tr-TR');
const AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const GN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const tr = (s) => +s.slice(8) + ' ' + AY[+s.slice(5, 7) - 1];
const trg = (s) => tr(s) + ' ' + GN[new Date(s + 'T12:00').getDay()];
const IK = {
  analiz: '<path d="M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M5 10l5-1h4l5 1M10 9v6l-2 6M14 9v6l2 6M10 15h4"/>',
  antrenman: '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
  gelisim: '<path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-7"/>',
  program: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  olcu: '<path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/>',
  sol: '<path d="M15 5l-7 7 7 7"/>',
  sag: '<path d="M9 5l7 7-7 7"/>',
  kapa: '<path d="M6 6l12 12M18 6L6 18"/>',
  tik: '<path d="M5 13l5 5L20 7"/>',
  don: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
  arti: '<path d="M12 5v14M5 12h14"/>',
  eksi: '<path d="M5 12h14"/>',
  yuk: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  asg: '<path d="M12 5v14M6 13l6 6 6-6"/>',
};
const ik = (n) => '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>';
const bugun = () => H.iso(new Date());

const U = { sekme: 'analiz', aralik: 'hafta', kaynak: null, gorunum: 'hacim', planGun: null, tarih: null, seansId: null, secili: 0,
  yorumAcik: false, rng: 56, acik: 0, set: null, ops: false, duzen: false, listeHepsi: false };
let LISTE = [];
let P = PROGRAM;
let A = AYAR;
function tazele() {
  const a = DEPO.d.ayar;
  P = a.program && a.program.gunler ? a.program : PROGRAM;
  A = { ...AYAR, ...(a.genel || {}) };
  H.ozelKoy((a.ozel && a.ozel.har) || {});
  LISTE = Object.entries(DEPO.d.seans)
    .map(([id, s]) => ({ ...s, id }))
    .sort((x, y) => (x.tarih < y.tarih ? -1 : x.tarih > y.tarih ? 1 : (x.bas || 0) - (y.bas || 0)));
}
const biten = () => LISTE.filter((s) => s.bitti);
const aktif = () => LISTE.find((s) => !s.bitti);
const olcumler = () =>
  Object.values(DEPO.d.olcum)
    .filter((o) => o.tarih)
    .sort((x, y) => (x.tarih < y.tarih ? -1 : 1));
const hAd = (h) => {
  const x = H.har(h);
  return esc(x.ad) + (x.not ? ' <span class="mut kck">' + esc(x.not) + '</span>' : '');
};
const hAdD = (h) => {
  const x = H.har(h);
  return x.ad + (x.not ? ' (' + x.not + ')' : '');
};
const KR = (k) => KADEME[k].renk;
const programYaz = (fn) => {
  const p = DEPO.kopya(P);
  fn(p);
  delete p.g;
  DEPO.koy('ayar', 'program', p);
  tazele();
};

/* ------------------------------------------------------------------ analysis */
function kaynak() {
  if (U.kaynak) return U.kaynak;
  return H.aralik(biten(), H.gunEkle(bugun(), -6), bugun()).some((s) => H.setSay(s)) ? 'log' : 'plan';
}
function veri() {
  const t = bugun();
  const hafta = U.aralik === 'hafta';
  if (kaynak() === 'plan') {
    if (hafta) return { v: H.planHafta(P, U.ops), esik: A.esikH, ad: 'Plan · haftalık ortalama', bos: false };
    if (U.planGun === null) {
      const s = H.siradaki(P, biten(), t);
      U.planGun = s.gun >= 0 && !P.gunler[s.gun].off ? s.gun : Math.max(0, P.gunler.findIndex((g) => !g.off));
    }
    const g = P.gunler[U.planGun] || P.gunler[0];
    return { v: H.hacim(H.gunListe(g, U.ops)), esik: A.esikG, ad: g.ad, bos: false };
  }
  if (hafta) {
    const son = U.tarih || t;
    const l = H.aralik(LISTE, H.gunEkle(son, -6), son);
    return { v: H.hacimSeans(l), esik: A.esikH, l, ad: tr(H.gunEkle(son, -6)) + ' – ' + tr(son), son, bos: !l.some((s) => H.setSay(s)) };
  }
  const l = LISTE.filter((s) => H.setSay(s));
  const s = l.find((x) => x.id === U.seansId) || l[l.length - 1];
  return { v: s ? H.hacim(H.seansListe(s)) : {}, esik: A.esikG, s, l, ad: s ? trg(s.tarih) + (s.ad ? ' · ' + s.ad : '') : '', bos: !s };
}
const GEL = [
  [-100, '#e8695f', 'Düşüyor'],
  [-1.5, '#8b8590', 'Aynı'],
  [1.5, '#86c9a6', 'Artıyor'],
  [6, '#2fa36c', 'Belirgin artış'],
];
const gelRenk = (y) => GEL.filter((g) => y >= g[0]).pop();
const TOP = [
  [0, '#c4253a', 'Yorgun'],
  [50, '#f2a33a', 'Toparlanıyor'],
  [80, '#54b98a', 'Hazır'],
];
const topRenk = (y) => TOP.filter((g) => y >= g[0]).pop();
/* muscle id -> {renk, deger, etiket, bar} for the view on screen */
function harita() {
  const o = {};
  if (U.gorunum === 'topar') {
    const t = H.toparlanma(LISTE, Date.now());
    for (const k of KASLAR) {
      const y = t[k.id] ?? 100;
      const g = topRenk(y);
      o[k.id] = { renk: g[1], etiket: g[2], deger: '%' + y, bar: y / 100, sira: -y };
    }
    return o;
  }
  if (U.gorunum === 'gelisim') {
    const g = H.kasGelisim(biten(), U.rng ? H.gunEkle(bugun(), -U.rng) : '');
    for (const k of KASLAR) {
      const x = g[k.id];
      if (!x) {
        o[k.id] = { renk: KR(0), etiket: 'Veri yok', deger: '–', bar: 0, sira: -999 };
        continue;
      }
      const c = gelRenk(x.y);
      o[k.id] = { renk: c[1], etiket: c[2], deger: (x.y > 0 ? '+' : '') + f1(x.y) + '%', bar: Math.min(1, Math.abs(x.y) / 20), sira: x.y };
    }
    return o;
  }
  const { v, esik } = veri();
  const max = esik[4] * 1.15;
  for (const k of KASLAR) {
    const t = v[k.id] ? v[k.id].t : 0;
    const d = H.kademe(t, esik);
    o[k.id] = { renk: KR(d), etiket: KADEME[d].kisa, deger: f1(t), bar: Math.min(1, t / max), sira: t, kademe: d };
  }
  return o;
}
let govde = null;
function vucutCiz() {
  const h = harita();
  const r = {};
  for (const id in h) r[id] = h[id].renk;
  /* the untracked shin and sartorius stay bone-coloured */
  if (govde) govde.renk(r, U.secili);
}

function yorum(d) {
  const { v, esik } = d;
  const hafta = U.aralik === 'hafta';
  const plan = kaynak() === 'plan';
  const l = KASLAR.map((k) => ({ k, t: v[k.id] ? v[k.id].t : 0, d: v[k.id] ? v[k.id].d : 0 }));
  const sira = [...l].sort((a, b) => b.t - a.t);
  const kad = (x) => H.kademe(x.t, esik);
  const ad = (x) => x.k.ad;
  const liste = (a) => a.map(ad).join(', ').replace(/, ([^,]*)$/, ' ve $1');
  const m = [];
  if (hafta) {
    const asiri = l.filter((x) => kad(x) === 5);
    const dusuk = l.filter((x) => kad(x) <= 1 && !x.k.kucuk);
    const verimli = l.filter((x) => kad(x) >= 2 && kad(x) <= 4);
    let bas = (plan ? 'Programın ' : 'Bu 7 gün ') + verimli.length + ' kas bölgesini büyüme için yeterli dozda çalıştırıyor. En yüksek hacim ' + liste(sira.slice(0, 3)) + '.';
    if (dusuk.length) bas += ' Koruma dozunda ya da altında kalan: ' + liste(dusuk) + '.';
    if (asiri.length) m.push(liste(asiri) + ' aşırı yüklenme bölgesinde. Toparlanma ve güç düşüyorsa 2-3 set azalt.');
    for (const x of dusuk) {
      const gerek = Math.max(1, Math.ceil((esik[1] - x.t) / (plan ? 7 / P.gunler.length : 1)));
      const h = enIyi(x.k.id);
      m.push(x.k.ad + ': haftada ' + f1(x.t) + ' set' + (x.d < 0.5 ? ', doğrudan çalıştıran hareket yok' : '') + '. ' + (h ? 'Verimli bölgeye girmek için ' + (plan ? 'döngüye' : 'haftaya') + ' yaklaşık ' + gerek + ' set ' + HAREKETLER[h].ad + ' yeter.' : ''));
    }
    for (const b of H.denge(v)) if (b.iyi === false) m.push('Denge: ' + b.a + ' ' + f1(b.x) + ', ' + b.b + ' ' + f1(b.y) + ' set. ' + b.fazla + ' fazla, ' + b.az.toLocaleLowerCase('tr') + ' geride. ' + b.not);
    if (!m.length) m.push('Dağılım dengeli. Değişiklik yapmadan kilo ve tekrar artışına odaklan.');
    if (!plan) {
      const art = oneriler().filter((x) => x.o.tip === 'artir');
      if (art.length) m.unshift('Kilo artırmaya hazır: ' + art.map((x) => hAdD(x.h)).join(', ') + '.');
      const pl = oneriler().filter((x) => x.o.tip === 'plato');
      if (pl.length) m.push('Plato: ' + pl.map((x) => hAdD(x.h)).join(', ') + '.');
    }
    return { bas, m };
  }
  const calisan = sira.filter((x) => x.t >= esik[1]);
  const bas = calisan.length
    ? 'Bu seansta asıl uyarıyı alan bölgeler: ' + liste(calisan.slice(0, 5)) + '. En yüksek doz ' + ad(sira[0]) + ', ' + f1(sira[0].t) + ' set.'
    : 'Bu günde direnç antrenmanı yok.';
  const fazla = l.filter((x) => kad(x) === 5);
  if (fazla.length) m.push(liste(fazla) + ' tek seansta ' + f1(esik[4]) + ' setin üstünde. Araştırmalarda seans başı ek kazanç 11 set civarında duruyor; bir kısmını başka güne taşı.');
  else if (calisan.length) m.push('Hiçbir kas tek seansta aşırı doz almıyor (sınır ' + f1(esik[4]) + ' set).');
  return { bas, m };
}
/* the library's most specific exercise for a muscle, not yet in the program if possible */
function enIyi(id) {
  const ev = new Set(P.gunler.flatMap((g) => g.har.map((x) => x.h)));
  const a = Object.entries(HAREKETLER)
    .filter(([, x]) => x.k[id] === 1)
    .sort((x, y) => Object.keys(x[1].k).length - Object.keys(y[1].k).length || (ev.has(x[0]) ? -1 : 0) - (ev.has(y[0]) ? -1 : 0));
  const evde = a.find((x) => ev.has(x[0]));
  return (evde || a[0] || [null])[0];
}
/* the program's exercises with a record, each with its next step */
function oneriler() {
  const g = new Set();
  const o = [];
  for (const gun of P.gunler)
    for (const x of gun.har) {
      if (g.has(x.h)) continue;
      g.add(x.h);
      const sr = H.seri(biten(), x.h);
      if (sr.length) o.push({ h: x.h, p: x, sr, o: H.oneri(biten(), x.h, x) });
    }
  return o;
}
const seg = (e, a, sec, cls = '') =>
  '<div class="seg ' + cls + '">' + a.map(([k, t]) => '<button data-e="' + e + '" data-v="' + k + '" aria-pressed="' + (k === sec) + '">' + t + '</button>').join('') + '</div>';

function analizCiz() {
  const d = veri();
  const plan = kaynak() === 'plan';
  const hacim = U.gorunum === 'hacim';
  let ust = seg('gorunum', [['hacim', 'Hacim'], ['topar', 'Toparlanma'], ['gelisim', 'Gelişim']], U.gorunum);
  if (hacim) {
    ust += '<div class="sat" style="flex-wrap:wrap"><div class="b" style="min-width:150px">' + seg('aralik', [['hafta', 'Haftalık'], ['gun', 'Günlük']], U.aralik, 'ince') + '</div><div class="b" style="min-width:150px">' + seg('kaynak', [['plan', 'Plan'], ['log', 'Yapılan']], kaynak(), 'ince') + '</div></div>';
    if (plan && U.aralik === 'gun')
      ust += '<div class="kayan">' + P.gunler.map((g, i) => (g.off ? '' : '<button class="cip" data-e="planGun" data-v="' + i + '" aria-pressed="' + (i === U.planGun) + '">' + (i + 1) + ' · ' + esc(g.ad) + '</button>')).join('') + '</div>';
    if (!plan && U.aralik === 'hafta') {
      const son = d.son;
      ust += '<div class="gez"><button class="kare" data-e="hafta" data-v="-7" aria-label="Önceki 7 gün">' + ik('sol') + '</button><b>' + d.ad + '</b><button class="kare" data-e="hafta" data-v="7" aria-label="Sonraki 7 gün"' + (son >= bugun() ? ' disabled' : '') + '>' + ik('sag') + '</button></div>';
    }
    if (!plan && U.aralik === 'gun' && d.l.length) {
      const i = d.l.findIndex((x) => x.id === d.s.id);
      ust += '<div class="gez"><button class="kare" data-e="seansGez" data-v="' + (i > 0 ? d.l[i - 1].id : '') + '" aria-label="Önceki seans"' + (i > 0 ? '' : ' disabled') + '>' + ik('sol') + '</button><b>' + esc(d.ad) + '</b><button class="kare" data-e="seansGez" data-v="' + (i < d.l.length - 1 ? d.l[i + 1].id : '') + '" aria-label="Sonraki seans"' + (i < d.l.length - 1 ? '' : ' disabled') + '>' + ik('sag') + '</button></div>';
    }
  }
  if (U.gorunum === 'gelisim') ust += seg('rng', [['28', '4 hafta'], ['56', '8 hafta'], ['84', '12 hafta'], ['0', 'Tümü']], String(U.rng), 'ince');
  $('#a-ust').innerHTML = ust;
  const g = U.gorunum === 'hacim' ? KADEME.slice(1).map((k) => [k.renk, k.ad]) : U.gorunum === 'topar' ? TOP.map((x) => [x[1], x[2]]) : GEL.map((x) => [x[1], x[2]]);
  $('#a-goster').innerHTML = g.map(([r, a]) => '<span><i style="background:' + r + '"></i>' + a + '</span>').join('');

  const h = harita();
  let o = '';
  if (hacim && d.bos)
    o += '<div class="yorum"><h3>Bu aralıkta kayıt yok</h3><p>Antrenman bölümünden bir seans kaydedince kaslar burada renklenir. Programın hedef dağılımı için Plan’a geç.</p><button data-e="kaynak" data-v="plan">Plan’ı göster</button></div>';
  else if (hacim) {
    const y = yorum(d);
    o += '<div class="yorum ' + (U.yorumAcik ? '' : 'kisa') + '"><h3>' + (U.aralik === 'hafta' ? 'Haftalık analiz' : esc(d.ad)) + '</h3><p class="t">' + esc(y.bas) + '</p>' + (U.yorumAcik ? '<ul>' + y.m.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') + (y.m.length ? '<button data-e="yorum" aria-expanded="' + U.yorumAcik + '">' + (U.yorumAcik ? 'Daha az göster' : 'Daha fazla göster (' + y.m.length + ')') + '</button>' : '') + '</div>';
    o += ozetUc(d, plan);
  } else if (U.gorunum === 'topar') {
    const yrg = KASLAR.filter((k) => h[k.id].etiket === 'Yorgun');
    o += '<div class="yorum"><h3>Toparlanma tahmini</h3><p>' + (!LISTE.some((s) => H.setSay(s)) ? 'Henüz seans kaydı yok, bütün kaslar dinlenmiş görünüyor.' : yrg.length ? 'Henüz yorgun: ' + yrg.map((k) => k.ad).join(', ') + '.' : 'Bütün kaslar çalışmaya hazır ya da toparlanmak üzere.') + ' Set sayısı ve geçen saatten hesaplanan bir tahmindir; ağrı ve performansın önceliklidir.</p></div>';
  } else {
    const n = KASLAR.filter((k) => h[k.id].bar || h[k.id].sira > -900).length;
    o += '<div class="yorum"><h3>Kas gelişimi</h3><p>' + (n ? 'Her kas, onu doğrudan çalıştıran hareketlerdeki tahmini 1 tekrar maksimumunun değişimiyle renklenir.' : 'Gelişimi görmek için bir hareketi bu aralıkta en az iki ayrı seansta kaydet.') + ' Güç artışı kas büyümesinin dolaylı ölçüsüdür; mezura ölçülerinle birlikte oku.</p></div>';
  }
  for (const gr of GRUPLAR) {
    const ks = KASLAR.filter((k) => k.grup === gr);
    o += '<div class="grup"><h3>' + gr + '</h3>' + ks.map((k) => {
      const x = h[k.id];
      const e = hacim ? d.esik.slice(1).map((t) => '<u style="left:' + (t / (d.esik[4] * 1.15)) * 100 + '%"></u>').join('') : '';
      return '<button class="kas' + (U.secili === k.id ? ' sec' : '') + '" data-e="kas" data-v="' + k.id + '"><span class="ad">' + k.ad + '</span><span class="sy">' + x.deger + '</span><span class="kd"><i class="nokta" style="background:' + x.renk + '"></i>' + x.etiket + '</span><span class="br"><i style="width:' + x.bar * 100 + '%;background:' + x.renk + '"></i>' + e + '</span></button>';
    }).join('') + '</div>';
  }
  if (hacim && !d.bos) {
    if (U.aralik === 'hafta') o += dengeCiz(d.v);
    o += matris(plan, d);
  }
  o += '<p class="kunye">Set sayımı: hareketin ana kası 1, yardımcı kas 0,5, destek kası 0,25 set alır. Doz sınırları araştırma ortalamalarına yakın başlangıç değerleridir, Program bölümündeki ayarlardan değişir.<br>Kas modeli: <a href="https://www.z-anatomy.com/">Z-Anatomy</a> (CC BY-SA 4.0) ve <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/">BodyParts3D, © The Database Center for Life Science</a> (CC BY 4.0). Görüntüler bu modellerden üretildi ve CC BY-SA 4.0 ile paylaşılır.</p>';
  $('#a-alt').innerHTML = o;
  vucutCiz();
}
function ozetUc(d, plan) {
  let a;
  if (plan && U.aralik === 'hafta') {
    const c = 7 / P.gunler.length;
    const s = P.gunler.reduce((t, g) => t + H.gunSet(g, false) + (U.ops ? H.gunSet(g, true) : 0), 0);
    a = [[f0(s * c), 'set / hafta'], [f1(P.gunler.filter((g) => !g.off).length * c), 'seans / hafta'], [P.gunler.length + ' gün', 'döngü, ' + s + ' set']];
  } else if (plan) {
    const g = P.gunler[U.planGun];
    const t = g.har.filter((x) => U.ops || !x.o).reduce((q, x) => q + x.s * ((x.a + x.b) / 2), 0);
    const sn = g.har.filter((x) => U.ops || !x.o).reduce((q, x) => q + x.s * (45 + (x.ss ? 0 : H.har(x.h).tip === 'b' ? A.dinlenB : A.dinlenI)), 0);
    a = [[H.gunSet(g, false) + (U.ops ? H.gunSet(g, true) : 0), 'set'], [f0(t), 'tekrar'], ['~' + f0(sn / 60 + 8) + ' dk', 'süre']];
  } else if (U.aralik === 'hafta') {
    const k = d.l.reduce((t, s) => t + (s.kardiyo || 0), 0);
    a = [[d.l.reduce((t, s) => t + H.setSay(s), 0), 'set'], [f0(d.l.reduce((t, s) => t + tekrarSay(s), 0)), 'tekrar'], [k + ' / 150', 'kardiyo dk']];
  } else a = [[H.setSay(d.s), 'set'], [f0(tekrarSay(d.s)), 'tekrar'], [f0(H.tonaj(d.s)) + ' kg', 'tonaj']];
  const ops = plan && P.gunler.some((g) => g.har.some((x) => x.o)) ? '<button class="cip" data-e="ops" aria-pressed="' + U.ops + '">İsteğe bağlı hareketleri ' + (U.ops ? 'çıkar' : 'kat') + '</button>' : '';
  return '<div class="uc">' + a.map(([b, s]) => '<div><b>' + b + '</b><span>' + s + '</span></div>').join('') + '</div>' + (ops ? '<div>' + ops + '</div>' : '');
}
const tekrarSay = (s) => (s.har || []).reduce((t, x) => t + x.set.filter(H.gecerli).reduce((u, y) => u + y.rep, 0), 0);
function dengeCiz(v) {
  const l = H.denge(v).filter((x) => x.iyi !== null);
  return '<div><h2 style="margin-bottom:6px">Denge</h2>' + l.map((x) => {
    const t = x.x + x.y || 1;
    return '<div class="den"><div class="sat"><span class="b">' + x.a + ' <b class="say">' + f1(x.x) + '</b> <span class="mut">/</span> ' + x.b + ' <b class="say">' + f1(x.y) + '</b></span><span class="durum ' + (x.iyi ? 'iyi">Dengeli' : 'uya">' + x.fazla + ' fazla') + '</span></div><div class="cf"><i style="width:' + (x.x / t) * 100 + '%"></i><i style="width:' + (x.y / t) * 100 + '%"></i></div></div>';
  }).join('') + '</div>';
}
function matris(plan, d) {
  let kol;
  if (plan) kol = P.gunler.map((g, i) => [g.off ? '·' : String(i + 1), g.off ? 'OFF' : g.ad, H.hacim(H.gunListe(g, U.ops))]);
  else {
    const son = U.aralik === 'hafta' ? d.son : d.s.tarih;
    kol = [];
    for (let i = 6; i >= 0; i--) {
      const t = H.gunEkle(son, -i);
      kol.push([String(+t.slice(8)), GN[new Date(t + 'T12:00').getDay()], H.hacimSeans(LISTE.filter((s) => s.tarih === t))]);
    }
  }
  return '<div><h2 style="margin-bottom:8px">Hangi gün, hangi kas</h2><div class="tab"><table><thead><tr><th class="ilk">Kas</th>' + kol.map((k) => '<th>' + k[0] + '<br>' + esc(k[1]) + '</th>').join('') + '</tr></thead><tbody>' + KASLAR.map((m) => '<tr><td class="ilk">' + m.ad + '</td>' + kol.map((k) => {
    const t = k[2][m.id] ? k[2][m.id].t : 0;
    if (t < 0.2) return '<td style="background:var(--s1)"></td>';
    const c = H.kademe(t, A.esikG);
    return '<td class="h" style="background:' + KR(c) + ';' + (c === 1 || c === 2 || c === 3 ? 'color:#17130f' : '') + '">' + f1(t, 2) + '</td>';
  }).join('') + '</tr>').join('') + '</tbody></table></div></div>';
}

/* ------------------------------------------------------------------ one muscle */
function kasYaprak(id) {
  const k = KAS[id];
  const d = veri();
  const plan = kaynak() === 'plan';
  const hafta = U.aralik === 'hafta';
  const m = d.v[id] || { t: 0, d: 0, rep: 0, dag: [0, 0, 0, 0], parca: {} };
  const kd = H.kademe(m.t, d.esik);
  const max = d.esik[4] * 1.35;
  const sinir = [0, ...d.esik.slice(1), max];
  let o = '<div class="uc"><div><b>' + f1(m.t) + '</b><span>set / ' + (hafta ? 'hafta' : 'seans') + '</span></div><div><b>' + f1(m.d) + '</b><span>doğrudan set</span></div><div><b>' + f0(m.rep) + '</b><span>tekrar</span></div></div>';
  o += '<div class="olcek" role="img" aria-label="' + KADEME[kd].ad + '"><div class="z">' + [1, 2, 3, 4, 5].map((i) => '<i style="width:' + ((sinir[i] - sinir[i - 1]) / max) * 100 + '%;background:' + KR(i) + '"></i>').join('') + '</div><div class="im" style="left:' + Math.min(99, (m.t / max) * 100) + '%"></div>' + d.esik.slice(1).map((t) => '<span class="et" style="left:' + (t / max) * 100 + '%">' + f1(t) + '</span>').join('') + '</div>';
  o += '<p class="ink2">' + esc(tavsiye(id, m, d.esik, plan, hafta)) + '</p>';
  /* by day */
  let kol;
  if (plan) kol = P.gunler.map((g, i) => [g.off ? 'OFF' : g.ad, H.hacim(H.gunListe(g, U.ops))[id], i]);
  else {
    kol = [];
    const son = hafta ? d.son : d.s ? d.s.tarih : bugun();
    for (let i = 6; i >= 0; i--) {
      const t = H.gunEkle(son, -i);
      kol.push([GN[new Date(t + 'T12:00').getDay()] + ' ' + +t.slice(8), H.hacimSeans(LISTE.filter((s) => s.tarih === t))[id]]);
    }
  }
  const mx = Math.max(3, ...kol.map((x) => (x[1] ? x[1].t : 0)));
  o += '<div><h3 style="margin-bottom:8px">Güne göre set</h3><div class="sut">' + kol.map(([a, x]) => {
    const t = x ? x.t : 0;
    return '<div>' + (t ? '<b>' + f1(t, 2) + '</b><i style="height:' + (t / mx) * 62 + '%;background:' + KR(H.kademe(t, A.esikG)) + '"></i>' : '<i style="height:2px;background:var(--cz)"></i>') + '<span>' + esc(a) + '</span></div>';
  }).join('') + '</div></div>';
  const ps = Object.entries(m.parca).sort((x, y) => y[1].n * y[1].w - x[1].n * x[1].w);
  if (ps.length)
    o += '<div><h3 style="margin-bottom:4px">Hangi hareketten geliyor</h3>' + ps.map(([h, x]) => '<div class="pay"><span>' + hAd(h) + '</span><span class="mut kck">' + (x.w >= 1 ? 'ana kas' : x.w >= 0.5 ? 'yardımcı' : 'destek') + '</span><b class="sayi">' + f1(x.n * x.w, 2) + '</b></div>').join('') + '</div>';
  const td = m.dag.reduce((t, x) => t + x, 0);
  if (td) {
    const rk = ['#8f7bd8', '#4f9dd6', '#3aa98a', '#c9a04a'];
    const ra = ['1-5', '6-8', '9-12', '13+'];
    o += '<div><h3 style="margin-bottom:8px">Tekrar dağılımı</h3><div class="dag">' + m.dag.map((x, i) => (x ? '<i style="width:' + (x / td) * 100 + '%;background:' + rk[i] + '"></i>' : '')).join('') + '</div><div class="goster" style="justify-content:flex-start;margin-top:8px">' + m.dag.map((x, i) => (x ? '<span><i style="background:' + rk[i] + '"></i>' + ra[i] + ' tekrar, %' + f0((x / td) * 100) + '</span>' : '')).join('') + '</div></div>';
  }
  /* eight weeks */
  const hf = [];
  for (let i = 7; i >= 0; i--) {
    const son = H.gunEkle(bugun(), -7 * i);
    const l = H.aralik(biten(), H.gunEkle(son, -6), son);
    const x = H.hacimSeans(l)[id];
    hf.push({ t: son, y: x ? x.t : 0, n: l.length });
  }
  if (hf.filter((x) => x.n).length >= 2)
    o += '<div><h3 style="margin-bottom:8px">Son 8 hafta, haftalık set</h3><div class="sut">' + hf.map((x) => '<div>' + (x.y ? '<b>' + f1(x.y) + '</b><i style="height:' + (x.y / Math.max(3, ...hf.map((q) => q.y))) * 62 + '%;background:' + KR(H.kademe(x.y, A.esikH)) + '"></i>' : '<i style="height:2px;background:var(--cz)"></i>') + '<span>' + tr(x.t) + '</span></div>').join('') + '</div></div>';
  const g = H.kasGelisim(biten(), H.gunEkle(bugun(), -84))[id];
  o += '<div><h3 style="margin-bottom:4px">Güç gelişimi, 12 hafta</h3>' + (g ? '<p class="ink2" style="margin-bottom:6px">Ortalama <b>' + (g.y > 0 ? '+' : '') + f1(g.y) + '%</b></p>' + g.har.map((x) => '<button class="pay" style="width:100%;grid-template-columns:minmax(0,1fr) auto" data-e="har" data-v="' + esc(x.h) + '"><span>' + hAd(x.h) + '</span><b class="sayi">' + (x.d > 0 ? '+' : '') + f1(x.d) + '%</b></button>').join('') : '<p class="bos">Bu kası doğrudan çalıştıran bir hareket en az iki seansta kaydedilince burada görünür.</p>') + '</div>';
  yaprak(k.ad, '<span class="mut">' + k.lat + '</span> · <i class="nokta" style="background:' + KR(kd) + '"></i> <b>' + KADEME[kd].ad + '</b>', o, 'kas');
  U.secili = id;
  analizCiz();
}
function tavsiye(id, m, esik, plan, hafta) {
  const c = plan ? 7 / P.gunler.length : 1;
  if (!hafta) {
    if (m.t < 0.25) return 'Bu seansta çalışmıyor.';
    if (m.t >= esik[4]) return 'Tek seans için yüksek. Bir kısmını başka güne taşımak daha verimli olur.';
    return m.d < 0.5 ? 'Bu seansta yalnız yardımcı kas olarak çalışıyor.' : 'Seans dozu uygun.';
  }
  const kd = H.kademe(m.t, esik);
  const h = enIyi(+id);
  const ha = h ? HAREKETLER[h].ad : '';
  if (kd <= 1) return 'Bu hacim var olan kası korur, büyütmek için az. ' + (ha ? 'Verimli bölge için ' + (plan ? 'döngüye' : 'haftaya') + ' yaklaşık ' + Math.max(1, Math.ceil((esik[1] - m.t) / c)) + ' set ' + ha + ' ekle.' : '') + (KAS[id].kucuk ? ' Küçük ya da destek kası olduğu için çoğu zaman özel çalışma gerekmez.' : '');
  if (kd === 2) return 'Set başına kazancın en yüksek olduğu bölge. Bu kas önceliğinse ' + (ha ? 'birkaç set ' + ha + ' ekleyerek ' : '') + 'haftada ' + f1(esik[2]) + '+ sete çıkabilirsin.';
  if (kd === 3) return 'Büyüme için güçlü doz. Set eklemeden kilo ve tekrar artışını takip et.';
  if (kd === 4) return 'Yüksek doz. Toparlanabiliyor ve güçleniyorsan koru; ilerleme durduysa önce burayı azalt.';
  return 'Çoğu kişi için toparlanma sınırının üstünde. 2-4 set azaltmak ilerlemeyi hızlandırabilir.';
}

/* ------------------------------------------------------------------ training */
function oncekiSet(h, haric) {
  for (let i = LISTE.length - 1; i >= 0; i--) {
    const s = LISTE[i];
    if (s.id === haric || !s.bitti) continue;
    const x = (s.har || []).find((y) => y.h === h && y.set.some(H.gecerli));
    if (x) return { tarih: s.tarih, set: x.set.filter(H.gecerli) };
  }
  return null;
}
const rirSayi = (t) => (t === 'F' ? 0 : t === 'RIR2' ? 2 : t === 'RIR3' ? 3 : t === '' ? 2 : 1);
function seansKur(gi, tarih) {
  const g = P.gunler[gi];
  const md = H.mod(P, biten(), tarih);
  const har = g.har.map((p) => {
    const n = H.setSayi(p, md);
    const on = H.oneri(biten(), p.h, p);
    const eski = oncekiSet(p.h);
    const set = [];
    for (let i = 0; i < n; i++) {
      const e = eski && (eski.set[i] || eski.set[eski.set.length - 1]);
      let kg = on.tip === 'ilk' ? (e ? e.kg : 0) : on.yeniKg;
      if (md === 'deload' && e) kg = e.kg;
      set.push({ kg: kg || 0, rep: 0, rir: rirSayi(H.setHedef(p, i, n, md)), ok: false });
    }
    const o = { h: p.h, a: p.a, b: p.b, r: p.r, s: n, set };
    if (p.ss) o.ss = true;
    if (p.o) o.o = true;
    return o;
  });
  const id = 's' + Date.now().toString(36);
  DEPO.koy('seans', id, { tarih, bas: Date.now(), gun: gi, ad: g.ad, mod: md, bitti: false, kardiyo: 0, not: '', har });
  tazele();
  U.acik = 0;
  U.set = null;
  yukaridan();
}
const seansYaz = (s) => {
  const { id, ...x } = s;
  delete x.g;
  DEPO.koy('seans', id, DEPO.kopya(x));
  tazele();
};
function antrenmanCiz() {
  const k = $('#s-antrenman');
  const s = aktif();
  if (s) {
    k.innerHTML = seansCiz(s);
    return;
  }
  const t = bugun();
  const sr = H.siradaki(P, biten(), t);
  const g = P.gunler[sr.gun];
  const md = H.mod(P, biten(), t);
  let o = '';
  if (md === 'deload') o += '<div class="yorum"><h3>Deload haftası</h3><p>Set sayısı yarıya iner, her set RIR3, failure yok. Başlattığın seans buna göre hazırlanır.</p></div>';
  if (md === 'donus') o += '<div class="yorum"><h3>Aradan dönüş</h3><p>Son antrenmandan sonra uzun bir ara var. İlk 2 seans RIR2, failure yok.</p></div>';
  if (DEPO.oku) o += '<div class="yorum"><h3>Yalnız görüntüleme</h3><p>Bu defter sana paylaşıldı. Kayıtları görebilir, değiştiremezsin.</p></div>';
  o += '<div class="kart acik"><div><span class="mut kck">' + (sr.bitti ? 'Bugün tamamlandı' : sr.ilk ? 'Başlangıç' : 'Sırada, gün ' + (sr.gun + 1)) + '</span><h2>' + esc(g.ad) + '</h2><p class="ink2">' + esc(g.odak || '') + (g.off ? '' : ' · ' + H.gunSet(g, false) + ' set') + '</p></div>';
  if (!g.off && !sr.bitti) o += '<button class="dug tam" data-e="basla" data-v="' + sr.gun + '"' + (DEPO.oku ? ' disabled' : '') + '>Seansı başlat</button>';
  if (g.off) o += '<button class="dug ik2 tam" data-e="yuruyus"' + (DEPO.oku ? ' disabled' : '') + '>Yürüyüş kaydet</button>';
  if (sr.bitti) o += '<p class="ink2">Sonraki: ' + esc(P.gunler[(sr.gun + 1) % P.gunler.length].ad) + '</p>';
  o += '</div>';
  if (!DEPO.oku) {
    o += '<div><h3 style="margin-bottom:8px">Başka bir gün seç</h3><div class="izg" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px">' + P.gunler.map((x, i) => (x.off ? '' : '<button class="cip" style="width:100%;min-height:52px" data-e="basla" data-v="' + i + '">' + (i + 1) + ' · ' + esc(x.ad) + '</button>')).join('') + '</div></div>';
    o += '<div class="sat" style="flex-wrap:wrap"><button class="metin" data-e="gecmisGun">Geçmiş bir günü kaydet</button><button class="metin" data-e="yuruyus">Yürüyüş / kardiyo ekle</button></div>';
  }
  const son = biten().slice(-8).reverse();
  o += '<div><h2 style="margin-bottom:6px">Son seanslar</h2>' + (son.length ? son.map(seansSatir).join('') + (biten().length > 8 ? '<button class="metin" data-e="tumSeans">Tümünü göster (' + biten().length + ')</button>' : '') : '<p class="bos">Henüz kayıt yok. Seansı başlatınca setlerin, kilolar ve tekrarlar burada birikir.</p>') + '</div>';
  k.innerHTML = o;
}
const seansSatir = (s) =>
  '<button class="pay" style="width:100%;grid-template-columns:minmax(0,1fr) auto;min-height:56px" data-e="seansAc" data-v="' + esc(s.id) + '"><span><b>' + esc(s.ad || 'Seans') + '</b><br><span class="mut kck">' + trg(s.tarih) + (s.mod === 'deload' ? ' · deload' : '') + '</span></span><span class="sayi" style="font-size:16px">' + (H.setSay(s) ? H.setSay(s) + ' set · ' + f0(H.tonaj(s)) + ' kg' : (s.kardiyo || 0) + ' dk') + '</span></button>';

function seansCiz(s) {
  const hepsi = s.har.reduce((t, x) => t + (x.atla ? 0 : x.set.length), 0);
  const tam = s.har.reduce((t, x) => t + (x.atla ? 0 : x.set.filter((y) => y.ok).length), 0);
  let o = '<div class="kart"><div class="sat"><div class="b"><h2>' + esc(s.ad) + '</h2><span class="mut kck">' + trg(s.tarih) + (s.mod === 'deload' ? ' · deload, RIR3' : s.mod === 'donus' ? ' · aradan dönüş, RIR2' : '') + '</span></div><span class="sayi">' + tam + ' / ' + hepsi + ' set</span></div><div class="ilr"><i style="width:' + (hepsi ? (tam / hepsi) * 100 : 0) + '%"></i></div></div>';
  let ilkB = true;
  s.har.forEach((x, i) => {
    const h = H.har(x.h);
    const n = x.set.filter((y) => y.ok).length;
    const bit = x.atla || n === x.set.length;
    const acik = U.acik === i;
    const isin = ilkB && h.tip === 'b' && !x.ss;
    if (isin) ilkB = false;
    o += '<div class="kart ' + (acik ? 'acik' : '') + '" id="hk' + i + '"><button class="hbas" data-e="hAc" data-v="' + i + '" aria-expanded="' + acik + '"><span class="tik" style="' + (bit && !x.atla ? 'background:var(--iyi);border-color:var(--iyi);color:#0d1c14' : '') + '">' + (bit && !x.atla ? '<svg class="ik" style="width:15px;height:15px;stroke-width:3.2" viewBox="0 0 24 24">' + IK.tik + '</svg>' : '') + '</span><span class="b"><b>' + hAd(x.h) + '</b><span>' + (x.atla ? 'Atlandı' : x.set.length + ' × ' + x.a + '-' + x.b + (x.ss ? ' · süperset' : '') + (x.o ? ' · isteğe bağlı' : '')) + '</span></span><span class="sayi">' + n + '/' + x.set.length + '</span></button>';
    if (acik) o += hareketCiz(s, x, i, isin);
    o += '</div>';
  });
  o += '<div class="sat" style="flex-wrap:wrap"><button class="cip" data-e="hEkle">' + ik('arti') + 'Hareket ekle</button></div>';
  o += '<div class="izg"><div class="alan"><label for="kardiyo">Kardiyo (dk)</label><input id="kardiyo" inputmode="numeric" data-i="kardiyo" value="' + (s.kardiyo || '') + '" placeholder="0"></div><div class="alan"><label for="starih">Tarih</label><input id="starih" type="date" data-i="starih" value="' + s.tarih + '" max="' + bugun() + '"></div></div><div class="alan"><label for="snot">Not</label><textarea id="snot" data-i="snot" placeholder="Uyku, ağrı, his">' + esc(s.not || '') + '</textarea></div>';
  o += '<button class="dug tam" data-e="bitir"' + (tam || s.kardiyo ? '' : ' disabled') + '>Seansı bitir</button><button class="metin" style="align-self:center" data-e="seansSil" data-v="' + s.id + '">Seansı sil</button>';
  return o;
}
function hareketCiz(s, x, i, isin) {
  const h = H.har(x.h);
  const once = oncekiSet(x.h, s.id);
  const on = H.oneri(biten().filter((q) => q.id !== s.id), x.h, { a: x.a, b: x.b, s: x.s, r: x.r });
  const et = { ilk: 'İlk kayıt', artir: 'Kilo artır', geri: 'Kilo düş', koru: 'Kiloda kal', tekrar: 'Tekrar artır', plato: 'Plato' }[on.tip];
  let o = '';
  if (s.mod === '') o += '<div class="oner"><span class="ok ' + on.tip + '">' + et + '</span><span>' + esc(on.metin) + '</span></div>';
  if (once) o += '<p class="mut kck">Geçen (' + tr(once.tarih) + '): ' + once.set.map((y) => f1(y.kg, 2) + '×' + y.rep).join(', ') + '</p>';
  if (h.uyari) o += '<p class="mut kck">' + esc(h.uyari) + '</p>';
  const ck = (x.set.find((y) => !y.ok) || x.set[0] || {}).kg || 0;
  if (isin && ck > 0 && !x.set.some((y) => y.ok)) {
    const yv = (v) => Math.round(v / 2.5) * 2.5;
    o += '<p class="mut kck">Isınma: ' + f1(yv(ck * 0.5)) + ' kg × 10, ' + f1(yv(ck * 0.75)) + ' kg × 5</p>';
  }
  const ac = U.set !== null && U.set < x.set.length ? U.set : x.set.findIndex((y) => !y.ok);
  o += '<div class="setl">';
  x.set.forEach((y, j) => {
    const hd = H.setHedef(x, j, x.set.length, s.mod);
    const rt = y.rir === 0 ? 'F' : 'RIR' + (y.rir >= 4 ? '4+' : y.rir);
    const alt = y.ok ? H.tekRep(x.h, y.rep) : 0;
    o += '<button class="sett ' + (y.ok ? 'tam' : 'bos') + '" data-e="setAc" data-v="' + j + '" aria-expanded="' + (j === ac) + '"><span class="n">' + (j + 1) + '</span><span class="d">' + (y.ok ? f1(y.kg, 2) + ' kg × ' + y.rep + (alt < x.a ? ' <span class="mut kck" style="font-family:var(--f)">hedef altı</span>' : alt >= x.b ? ' <span class="kck" style="font-family:var(--f);color:var(--iyi)">üst sınır</span>' : '') : (y.kg ? f1(y.kg, 2) + ' kg × ' : '') + x.a + '-' + x.b) + '</span><span class="r ' + ((y.ok ? rt : hd) === 'F' ? 'F' : '') + '">' + (y.ok ? rt : hd || '') + '</span><span class="tik"><svg class="ik" viewBox="0 0 24 24">' + IK.tik + '</svg></span></button>';
    if (j === ac) o += girisCiz(x, i, j, h, once);
  });
  o += '</div><div class="sat" style="flex-wrap:wrap;gap:8px"><button class="cip" data-e="setEk" data-v="1">Set ekle</button>' + (x.set.length > 1 ? '<button class="cip" data-e="setEk" data-v="-1">Set çıkar</button>' : '') + '<button class="cip" data-e="alet">Alet değiştir</button><button class="cip" data-e="atla">' + (x.atla ? 'Geri al' : 'Atla') + '</button></div>';
  return o;
}
function girisCiz(x, i, j, h, once) {
  const y = x.set[j];
  const e = once && (once.set[j] || once.set[once.set.length - 1]);
  const ph = e ? e.rep : x.cift ? x.a * 2 : x.a;
  const rep = y.rep || '';
  return '<div class="giris"><div class="ikili"><div class="adm"><label for="gkg">Kilo (kg)</label><div class="k"><button data-e="kg" data-v="-1" aria-label="Kiloyu azalt">−</button><input id="gkg" data-i="kg" inputmode="decimal" autocomplete="off" value="' + (y.kg ? f1(y.kg, 2) : '') + '" placeholder="0"><button data-e="kg" data-v="1" aria-label="Kiloyu artır">+</button></div></div><div class="adm"><label for="grep">Tekrar' + (h.cift ? ' (iki kol toplam)' : '') + '</label><div class="k"><button data-e="rep" data-v="-1" aria-label="Tekrarı azalt">−</button><input id="grep" data-i="rep" inputmode="numeric" autocomplete="off" value="' + rep + '" placeholder="' + ph + '"><button data-e="rep" data-v="1" aria-label="Tekrarı artır">+</button></div></div></div>' + (h.plaka && y.kg ? plaka(y.kg) : '') + '<div class="rir" role="group" aria-label="Yedek tekrar">' + [0, 1, 2, 3, 4].map((r) => '<button data-e="rir" data-v="' + r + '" aria-pressed="' + (y.rir === r) + '">' + (r ? 'RIR' + r + (r === 4 ? '+' : '') : 'F') + '</button>').join('') + '</div><div class="sat">' + (y.ok ? '<button class="dug ik2" data-e="setGeri">Geri al</button>' : '') + '<button class="dug b" data-e="setOk">' + (y.ok ? 'Güncelle' : 'Seti kaydet') + '</button></div></div>';
}
/* plates per side, in competition colours */
function plaka(kg) {
  let k = kg / 2;
  const c = [[25, '#c8352d'], [20, '#2f6fc4'], [15, '#c99a1d'], [10, '#2f8f57'], [5, '#8d8791'], [2.5, '#55505a'], [1.25, '#55505a']];
  let o = '';
  for (const [p, r] of c)
    while (k >= p - 0.001) {
      o += '<i style="background:' + r + '">' + f1(p, 2) + '</i>';
      k -= p;
    }
  return '<div class="plk"><span>Taraf başı ' + f1(kg / 2, 2) + ' kg</span>' + o + (k > 0.05 ? '<span>+ ' + f1(k, 2) + '</span>' : '') + '</div>';
}
const sayiOku = (v) => {
  const x = parseFloat(String(v).replace(',', '.'));
  return isFinite(x) && x >= 0 ? x : 0;
};
function aktifSet() {
  const s = aktif();
  if (!s) return {};
  const x = s.har[U.acik];
  if (!x) return { s };
  let j = U.set !== null && U.set < x.set.length ? U.set : x.set.findIndex((y) => !y.ok);
  return { s, x, j, y: x.set[j] };
}
function yenile(k) {
  antrenmanCiz();
  navCiz();
  if (k) {
    const e = $('#hk' + k);
    if (e) e.scrollIntoView({ block: 'nearest' });
  }
}
function setKaydet() {
  const { s, x, j, y } = aktifSet();
  if (!y) return;
  const kgE = $('#gkg');
  const rE = $('#grep');
  if (kgE && kgE.value !== '') y.kg = sayiOku(kgE.value);
  let rep = rE && rE.value !== '' ? Math.round(sayiOku(rE.value)) : 0;
  if (!rep && rE) rep = Math.round(sayiOku(rE.placeholder));
  if (!rep) return tost('Tekrar sayısını yaz');
  const ilk = !y.ok;
  y.rep = rep;
  y.ok = true;
  if (ilk) for (let q = j + 1; q < x.set.length; q++) if (!x.set[q].ok) x.set[q].kg = y.kg;
  U.set = null;
  x.atla = false;
  const i = U.acik;
  if (x.set.every((q) => q.ok)) {
    const n = s.har.findIndex((q, w) => w > i && !q.atla && q.set.some((e) => !e.ok));
    U.acik = n >= 0 ? n : s.har.findIndex((q) => !q.atla && q.set.some((e) => !e.ok));
  } else if (s.har[i + 1] && s.har[i + 1].ss && s.har[i + 1].set.some((e) => !e.ok)) U.acik = i + 1;
  else if (x.ss && s.har[i - 1] && s.har[i - 1].set.some((e) => !e.ok)) U.acik = i - 1;
  seansYaz(s);
  yenile(U.acik >= 0 && U.acik !== i ? U.acik : null);
  const h = H.har(x.h);
  const ssSonra = s.har[i + 1] && s.har[i + 1].ss && s.har[i + 1].set.filter((e) => e.ok).length < x.set.filter((e) => e.ok).length;
  if (ilk && !ssSonra && s.har.some((q) => !q.atla && q.set.some((e) => !e.ok))) sureBas(h.tip === 'b' ? A.dinlenB : A.dinlenI, hAdD(x.h));
}
/* rest timer */
let SURE = null;
let sureInt = 0;
let ses = null;
function sureBas(sn, ad) {
  SURE = { son: Date.now() + sn * 1000, top: sn, ad };
  try {
    ses = ses || new (window.AudioContext || window.webkitAudioContext)();
    ses.resume();
  } catch (e) {}
  clearInterval(sureInt);
  sureInt = setInterval(sureCiz, 250);
  sureCiz(true);
}
function sureCiz(tam) {
  const k = $('#sure');
  if (!SURE) {
    k.hidden = true;
    document.body.classList.remove('sureli');
    clearInterval(sureInt);
    return;
  }
  const r = Math.ceil((SURE.son - Date.now()) / 1000);
  if (r <= 0 && !SURE.bitti) {
    SURE.bitti = true;
    tam = true;
    try {
      navigator.vibrate && navigator.vibrate([180, 90, 180]);
    } catch (e) {}
    if (A.ses && ses)
      try {
        [0, 0.22].forEach((g) => {
          const o = ses.createOscillator();
          const v = ses.createGain();
          o.frequency.value = 880;
          v.gain.setValueAtTime(0.18, ses.currentTime + g);
          v.gain.exponentialRampToValueAtTime(0.001, ses.currentTime + g + 0.18);
          o.connect(v).connect(ses.destination);
          o.start(ses.currentTime + g);
          o.stop(ses.currentTime + g + 0.2);
        });
      } catch (e) {}
  }
  if (tam === true || k.hidden) {
    k.hidden = false;
    document.body.classList.add('sureli');
    k.innerHTML = '<div class="gen"><b id="sureS"></b><span class="b">' + (SURE.bitti ? 'Dinlenme bitti, sıradaki sete geç' : 'Dinlenme') + '</span>' + (SURE.bitti ? '' : '<button class="kare" data-e="sureEk" data-v="-15" style="text-align:center" aria-label="15 saniye azalt">−15</button><button class="kare" data-e="sureEk" data-v="15" style="text-align:center" aria-label="15 saniye ekle">+15</button>') + '<button class="kare" data-e="sureKap" aria-label="Sayacı kapat">' + ik('kapa') + '</button></div>';
  }
  const a = Math.abs(r);
  $('#sureS').textContent = (r < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
}
function bitir() {
  const s = aktif();
  s.bitti = true;
  if (s.tarih === bugun()) s.son = Date.now();
  else s.son = new Date(s.tarih + 'T18:00').getTime();
  for (const x of s.har) x.set = x.set.filter((y) => y.ok);
  s.har = s.har.filter((x) => x.set.length);
  const onceL = biten().filter((q) => q.id !== s.id);
  const pr = [];
  for (const x of s.har) {
    const e = H.seri(onceL, x.h);
    const b = H.seri([s], x.h)[0];
    if (e.length && b && b.e > Math.max(...e.map((q) => q.e)) * 1.0001) pr.push([x.h, b.e, Math.max(...e.map((q) => q.e))]);
  }
  seansYaz(s);
  SURE = null;
  sureCiz();
  U.kaynak = null;
  ciz();
  const v = H.hacim(H.seansListe(s));
  const sr = Object.entries(v).filter(([id]) => KAS[id]).sort((a, b) => b[1].t - a[1].t).slice(0, 6);
  const dk = s.tarih === bugun() && s.bas ? Math.round((s.son - s.bas) / 6e4) : 0;
  yaprak('Seans tamam', esc(s.ad) + ' · ' + trg(s.tarih), '<div class="uc"><div><b>' + H.setSay(s) + '</b><span>set</span></div><div><b>' + f0(tekrarSay(s)) + '</b><span>tekrar</span></div><div><b>' + (dk && dk < 300 ? dk + ' dk' : f0(H.tonaj(s)) + ' kg') + '</b><span>' + (dk && dk < 300 ? 'süre' : 'tonaj') + '</span></div></div>' + (pr.length ? '<div><h3 style="margin-bottom:4px">Yeni rekor (tahmini 1TM)</h3>' + pr.map(([h, y, e]) => '<div class="pay" style="grid-template-columns:minmax(0,1fr) auto"><span>' + hAd(h) + '</span><b class="sayi">' + f1(e) + ' → ' + f1(y) + '</b></div>').join('') + '</div>' : '') + '<div><h3 style="margin-bottom:4px">En çok çalışan</h3>' + sr.map(([id, m]) => '<div class="pay" style="grid-template-columns:auto minmax(0,1fr) auto"><i class="nokta" style="background:' + KR(H.kademe(m.t, A.esikG)) + '"></i><span>' + KAS[id].ad + '</span><b class="sayi">' + f1(m.t) + ' set</b></div>').join('') + '</div><p class="ink2">5 dakika esneme: kalça önü, göğüs, hamstring.</p><button class="dug tam" data-e="kapat">Tamam</button>');
}

/* ------------------------------------------------------------------ progress */
const ROZ = { artir: ['iyi', 'Kilo artır'], tekrar: ['', 'Tekrar artır'], koru: ['uya', 'Kiloda kal'], geri: ['kot', 'Kilo düş'], plato: ['kot', 'Plato'] };
function gelisimCiz() {
  const l = oneriler();
  const hepsi = new Set(biten().flatMap((s) => (s.har || []).map((x) => x.h)));
  l.forEach((x) => hepsi.delete(x.h));
  let o = '';
  if (!biten().some((s) => H.setSay(s)))
    o += '<div class="yorum"><h3>Gelişim kayıtla başlar</h3><p>İlk seansından sonra her hareketin son setleri, hedefe kalan tekrar ve bir sonraki adım (kilo artır, tekrar artır, kilo düş) burada görünür. İki seanstan sonra güç grafikleri açılır.</p><button data-e="sekme" data-v="antrenman">Antrenmana git</button></div>';
  /* this week */
  const t = bugun();
  const hf = [];
  for (let i = 7; i >= 0; i--) {
    const son = H.gunEkle(t, -7 * i);
    const w = H.aralik(biten(), H.gunEkle(son, -6), son);
    hf.push({ t: son, set: w.reduce((q, s) => q + H.setSay(s), 0), ton: w.reduce((q, s) => q + H.tonaj(s), 0), rep: w.reduce((q, s) => q + tekrarSay(s), 0), k: w.reduce((q, s) => q + (s.kardiyo || 0), 0) });
  }
  const b = hf[7];
  if (hf.some((x) => x.set)) {
    const ks = (x, y) => (y ? (x >= y ? '+' : '') + f0((x / y - 1) * 100) + '% önceki haftaya göre' : '');
    o += '<div class="uc"><div><b>' + b.set + '</b><span>set, 7 gün</span></div><div><b>' + f0(b.rep) + '</b><span>tekrar</span></div><div><b>' + f0(b.ton / 1000) + ' t</b><span>tonaj</span></div></div>';
    if (hf[6].set) o += '<p class="mut kck">Tonaj ' + ks(b.ton, hf[6].ton) + '. Kardiyo ' + b.k + ' / 150 dk.</p>';
    o += '<div><h3 style="margin-bottom:8px">Haftalık set</h3><div class="sut">' + hf.map((x) => '<div>' + (x.set ? '<b>' + x.set + '</b><i style="height:' + (x.set / Math.max(...hf.map((q) => q.set))) * 62 + '%;background:var(--tebesir)"></i>' : '<i style="height:2px;background:var(--cz)"></i>') + '<span>' + tr(x.t) + '</span></div>').join('') + '</div></div>';
  }
  if (l.length) {
    const oz = { artir: 0, plato: 0, geri: 0 };
    l.forEach((x) => (oz[x.o.tip] = (oz[x.o.tip] || 0) + 1));
    o += '<div><h2 style="margin-bottom:2px">Hareketler ve tekrar takibi</h2><p class="mut kck" style="margin-bottom:8px">' + (oz.artir || 0) + ' harekette kilo artırma zamanı' + (oz.plato ? ', ' + oz.plato + ' harekette plato' : '') + (oz.geri ? ', ' + oz.geri + ' harekette kilo düş' : '') + '.</p>';
    const sr = { artir: 0, geri: 1, plato: 2, tekrar: 3, koru: 4, ilk: 5 };
    for (const x of [...l].sort((p, q) => sr[p.o.tip] - sr[q.o.tip])) {
      const son = x.sr[x.sr.length - 1];
      const z = ROZ[x.o.tip] || ['', 'Yeni'];
      const or = x.o.hedef ? Math.min(1, x.o.toplam / x.o.hedef) : 0;
      o += '<button class="den" style="width:100%" data-e="har" data-v="' + esc(x.h) + '"><span class="sat"><span class="b">' + hAd(x.h) + '</span><span class="durum ' + z[0] + '">' + z[1] + '</span></span><span class="sat"><span class="b sayi">' + f1(son.kg, 2) + ' kg × ' + son.set.map((y) => y.rep).join(' · ') + '</span><span class="mut kck say">' + f0(x.o.toplam || 0) + ' / ' + (x.o.hedef || '–') + ' tekrar</span></span><span class="ilr"><i style="width:' + or * 100 + '%"></i></span></button>';
    }
    o += '</div>';
  }
  if (hepsi.size)
    o += '<div><h3 style="margin-bottom:4px">Programda olmayan kayıtlar</h3>' + [...hepsi].map((h) => '<button class="pay" style="width:100%;grid-template-columns:minmax(0,1fr) auto;min-height:48px" data-e="har" data-v="' + esc(h) + '"><span>' + hAd(h) + '</span>' + ik('sag') + '</button>').join('') + '</div>';
  const pl = H.planHafta(P, false);
  const ger = H.hacimSeans(H.aralik(biten(), H.gunEkle(t, -6), t));
  if (b.set) {
    o += '<div><h2 style="margin-bottom:6px">Plan ve gerçekleşen, son 7 gün</h2><div class="tab"><table class="duz"><thead><tr><th>Kas</th><th>Plan</th><th>Yapılan</th><th>Fark</th></tr></thead><tbody>' + KASLAR.filter((k) => !k.kucuk).map((k) => {
      const a = pl[k.id] ? pl[k.id].t : 0;
      const c = ger[k.id] ? ger[k.id].t : 0;
      return '<tr><td>' + k.ad + '</td><td>' + f1(a) + '</td><td>' + f1(c) + '</td><td>' + (c - a >= 0 ? '+' : '−') + f1(Math.abs(c - a)) + '</td></tr>';
    }).join('') + '</tbody></table></div></div>';
  }
  o += '<div class="sat" style="flex-wrap:wrap"><button class="metin" data-e="tumSeans">Bütün seanslar</button><button class="metin" data-e="csv">CSV indir</button></div>';
  $('#s-gelisim').innerHTML = o;
}
function harYaprak(h) {
  const sr = H.seri(biten(), h);
  const x = H.har(h);
  const p = P.gunler.flatMap((g) => g.har).find((q) => q.h === h) || { h, s: 3, a: 8, b: 12, r: '1' };
  const on = H.oneri(biten(), h, p);
  const d = H.degisim(sr);
  let o = '';
  if (sr.length) {
    const en = sr.reduce((m, q) => (q.e > m.e ? q : m), sr[0]);
    o += '<div class="uc"><div><b>' + f1(sr[sr.length - 1].e) + '</b><span>tahmini 1TM, kg</span></div><div><b>' + (d === null ? '–' : (d > 0 ? '+' : '') + f1(d) + '%') + '</b><span>ilk kayda göre</span></div><div><b>' + f1(en.e) + '</b><span>rekor, ' + tr(en.tarih) + '</span></div></div>';
    o += '<div class="oner"><span class="ok ' + on.tip + '">' + ({ artir: 'Kilo artır', geri: 'Kilo düş', koru: 'Kiloda kal', tekrar: 'Tekrar artır', plato: 'Plato', ilk: 'İlk' })[on.tip] + '</span><span>' + esc(on.metin) + '</span></div>';
    if (sr.length > 1) {
      o += grafik('Tahmini 1 tekrar maksimumu (kg)', sr.map((q) => ({ t: q.tarih, y: q.e, i: tr(q.tarih) + ': ' + f1(q.e) + ' kg' })));
      o += grafik('Seans başına toplam tekrar', sr.map((q) => ({ t: q.tarih, y: q.set.reduce((t, y) => t + y.rep, 0), i: tr(q.tarih) + ': ' + q.set.map((y) => y.rep).join(' · ') })), { tam: true });
    }
    o += '<div class="tab"><table class="duz"><thead><tr><th>Tarih</th><th>Setler</th><th>1TM</th><th>Tonaj</th></tr></thead><tbody>' + [...sr].reverse().slice(0, 20).map((q) => '<tr><td>' + tr(q.tarih) + (q.mod ? ' <span class="etk">' + (q.mod === 'deload' ? 'deload' : 'dönüş') + '</span>' : '') + '</td><td>' + q.set.map((y) => f1(y.kg, 2) + '×' + y.rep + (y.rir === 0 ? '<span style="color:#ff8d83">F</span>' : '')).join(', ') + '</td><td>' + f1(q.e) + '</td><td>' + f0(q.ton) + '</td></tr>').join('') + '</tbody></table></div>';
  } else o += '<p class="bos">Bu hareket için kayıt yok.</p>';
  o += '<div><h3 style="margin-bottom:4px">Çalıştırdığı kaslar</h3>' + Object.entries(x.k).filter(([id]) => KAS[id]).sort((a, b) => b[1] - a[1]).map(([id, w]) => '<div class="pay" style="grid-template-columns:minmax(0,1fr) auto"><span>' + KAS[id].ad + '</span><span class="mut kck">' + (w >= 1 ? 'ana kas, 1 set' : w >= 0.5 ? 'yardımcı, 0,5 set' : 'destek, 0,25 set') + '</span></div>').join('') + '</div>';
  yaprak(x.ad, esc([x.not, x.tip === 'b' ? 'Bileşik' : 'İzolasyon', x.uyari].filter(Boolean).join(' · ')), o);
}
/* one line over time, with a tap or hover tooltip */
function grafik(ad, n, opt = {}) {
  const W = 340;
  const HG = 150;
  const L = 34;
  const R = 14;
  const T = 14;
  const B = 24;
  const xs = n.map((q) => H.gunNo(q.t));
  let lo = Math.min(...n.map((q) => q.y), ...(opt.hedef ? [opt.hedef] : []));
  let hi = Math.max(...n.map((q) => q.y), ...(opt.hedef ? [opt.hedef] : []));
  const pad = Math.max((hi - lo) * 0.15, opt.tam ? 1 : hi * 0.01, 0.2);
  lo = Math.max(0, lo - pad);
  hi += pad;
  const st = adimBul((hi - lo) / 3);
  const X = (v) => (xs[xs.length - 1] === xs[0] ? (L + W - R) / 2 : L + ((v - xs[0]) / (xs[xs.length - 1] - xs[0])) * (W - L - R));
  const Y = (v) => T + (1 - (v - lo) / (hi - lo)) * (HG - T - B);
  let o = '';
  for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--s2)"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + f1(v) + '</text>';
  if (opt.hedef) o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(opt.hedef) + '" y2="' + Y(opt.hedef) + '" stroke="var(--iyi)" stroke-width="1.5"/><text x="' + (W - R) + '" y="' + (Y(opt.hedef) - 5) + '" text-anchor="end">hedef ' + f1(opt.hedef) + '</text>';
  const pt = n.map((q, i) => f2(X(xs[i])) + ',' + f2(Y(q.y)));
  if (n.length > 1) o += '<path d="M' + pt[0] + ' L' + pt.join(' L') + ' L' + f2(X(xs[xs.length - 1])) + ',' + (HG - B) + ' L' + f2(X(xs[0])) + ',' + (HG - B) + 'Z" fill="var(--tebesir)" opacity=".08"/><polyline points="' + pt.join(' ') + '" fill="none" stroke="var(--tebesir)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  n.forEach((q, i) => {
    if (n.length < 16 || i === n.length - 1) o += '<circle cx="' + f2(X(xs[i])) + '" cy="' + f2(Y(q.y)) + '" r="' + (i === n.length - 1 ? 4.5 : 3) + '" fill="var(--tebesir)" stroke="var(--s1)" stroke-width="2"/>';
  });
  o += '<text x="' + L + '" y="' + (HG - 6) + '">' + tr(n[0].t) + '</text>' + (n.length > 1 ? '<text x="' + (W - R) + '" y="' + (HG - 6) + '" text-anchor="end">' + tr(n[n.length - 1].t) + '</text>' : '');
  const dt = JSON.stringify(n.map((q, i) => [X(xs[i]) / W, Y(q.y) / HG, q.i]));
  return '<div class="gr" data-g="' + esc(dt) + '"><h3>' + esc(ad) + '</h3><svg viewBox="0 0 ' + W + ' ' + HG + '" role="img" aria-label="' + esc(ad) + '">' + o + '</svg></div>';
}
const f2 = (x) => Math.round(x * 100) / 100;
function adimBul(x) {
  const p = 10 ** Math.floor(Math.log10(x));
  const m = x / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

/* ------------------------------------------------------------------ program */
function programCiz() {
  const t = bugun();
  const hn = H.haftaNo(P, t);
  let o = '<div class="sat"><div class="b"><h2>' + esc(P.ad || 'Program') + '</h2><span class="mut kck">' + P.gunler.length + ' günlük döngü · ' + hn + '. hafta · ' + (H.deloadMi(P, t) ? 'deload haftası' : 'deload’a ' + H.deloadKalan(P, t) + ' hafta') + '</span></div>' + (DEPO.oku ? '' : '<button class="cip" data-e="duzen" aria-pressed="' + U.duzen + '">' + (U.duzen ? 'Bitti' : 'Düzenle') + '</button>') + '</div>';
  P.gunler.forEach((g, i) => {
    const ops = H.gunSet(g, true);
    o += '<div><div class="sat" style="min-height:44px"><h3 class="b">' + (i + 1) + ' · ' + esc(g.ad) + '</h3><span class="mut kck">' + (g.off ? '' : H.gunSet(g, false) + ' set' + (ops ? ' + ' + ops + ' ops.' : '')) + '</span>' + (U.duzen ? '<button class="cip" data-e="gunDuz" data-v="' + i + '">Gün</button>' : '') + '</div><p class="mut kck" style="margin-bottom:4px">' + esc(g.odak || '') + '</p>';
    if (!g.off)
      o += g.har.map((x, j) => '<button class="psat" data-e="' + (U.duzen ? 'satirDuz' : 'har') + '" data-v="' + (U.duzen ? i + '.' + j : esc(x.h)) + '"><span>' + (x.ss ? '<span class="mut">+ </span>' : '') + hAd(x.h) + (x.y ? ' <span class="etk y">YENİ</span>' : '') + (x.o ? ' <span class="etk">İSTEĞE BAĞLI</span>' : '') + '</span><span class="s">' + x.s + ' × ' + x.a + '-' + x.b + '</span><span class="hed ' + (x.r === 'F' ? 'F' : '') + '">' + ({ F: 'F', 12: 'RIR1-2', 1: 'RIR1', 2: 'RIR2', 3: 'RIR3' }[x.r] || '–') + '</span></button>').join('');
    if (U.duzen && !g.off) o += '<button class="metin" data-e="satirEkle" data-v="' + i + '">Hareket ekle</button>';
    o += '</div>';
  });
  if (U.duzen) o += '<div class="sat" style="flex-wrap:wrap"><button class="dug ik2" data-e="gunEkle">Gün ekle</button><button class="dug kot" data-e="pSifir">Aralık programına dön</button></div>';
  o += '<div><h2 style="margin-bottom:6px">Kurallar</h2>' + KURALLAR.map(([b, l]) => '<details><summary>' + b + '</summary><ul>' + l.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></details>').join('') + '</div>';
  o += '<div><h2 style="margin-bottom:6px">Ayarlar</h2><details><summary>Doz sınırları (haftalık set)</summary><p class="ink2" style="margin-bottom:10px">Her kademenin başladığı set sayısı.</p><div class="izg" style="margin-bottom:16px">' + [1, 2, 3, 4].map((i) => '<div class="alan"><label for="eh' + i + '">' + KADEME[i + 1].ad + '</label><input id="eh' + i + '" inputmode="decimal" data-i="esikH" data-v="' + i + '" value="' + f1(A.esikH[i]) + '"></div>').join('') + '</div></details><details><summary>Doz sınırları (tek seans)</summary><div class="izg" style="margin-bottom:16px">' + [1, 2, 3, 4].map((i) => '<div class="alan"><label for="eg' + i + '">' + KADEME[i + 1].ad + '</label><input id="eg' + i + '" inputmode="decimal" data-i="esikG" data-v="' + i + '" value="' + f1(A.esikG[i]) + '"></div>').join('') + '</div></details><details><summary>Dinlenme ve takvim</summary><div class="izg" style="margin-bottom:16px"><div class="alan"><label for="db">Bileşik dinlenme (sn)</label><input id="db" inputmode="numeric" data-i="dinlenB" value="' + A.dinlenB + '"></div><div class="alan"><label for="di">İzolasyon dinlenme (sn)</label><input id="di" inputmode="numeric" data-i="dinlenI" value="' + A.dinlenI + '"></div><div class="alan"><label for="pb">1. haftanın başı</label><input id="pb" type="date" data-i="baslangic" value="' + P.baslangic + '"></div><div class="alan"><label for="se">Süre bitince ses</label><select id="se" data-i="ses"><option value="1"' + (A.ses ? ' selected' : '') + '>Açık</option><option value=""' + (A.ses ? '' : ' selected') + '>Kapalı</option></select></div></div></details><details><summary>Yedek</summary><div class="sat" style="flex-wrap:wrap;margin-bottom:16px"><button class="dug ik2" data-e="yedek">Yedek indir</button><button class="dug ik2" data-e="yedekYukle">Yedekten yükle</button><input type="file" id="yedekDosya" accept=".json,application/json" hidden></div></details></div>';
  const ds = { yerel: 'Kayıtlar yalnız bu cihazda tutuluyor.', bulut: 'Kayıtlar hesabınla eşitlendi.', bekliyor: 'Kayıtlar bu cihazda, eşitleme bekliyor.', dolu: 'Depo dolu: eski seansları indirip sil.' }[DEPO.durum];
  o += '<p class="kunye">' + ds + ' Genel bilgi amaçlıdır; ağrı, sakatlık ya da sağlık sorununda uzmana danış.</p>';
  /* keep the open panels open */
  const acik = [...document.querySelectorAll('#s-program details')].map((x) => x.open);
  $('#s-program').innerHTML = o;
  [...document.querySelectorAll('#s-program details')].forEach((x, i) => (x.open = !!acik[i]));
}
function satirYaprak(i, j) {
  const x = P.gunler[i].har[j];
  const st = (k, ad, v) => '<div class="adm"><label>' + ad + '</label><div class="k"><button data-e="sAdim" data-k="' + k + '" data-v="-1" data-y="' + i + '.' + j + '" aria-label="' + ad + ' azalt">−</button><input readonly tabindex="-1" aria-label="' + ad + '" value="' + v + '"><button data-e="sAdim" data-k="' + k + '" data-v="1" data-y="' + i + '.' + j + '" aria-label="' + ad + ' artır">+</button></div></div>';
  const bt = (e, t, c = '') => '<button class="cip ' + c + '" data-e="' + e + '" data-y="' + i + '.' + j + '">' + t + '</button>';
  yaprak(H.har(x.h).ad, 'Gün ' + (i + 1) + ' · ' + esc(P.gunler[i].ad), st('s', 'Set', x.s) + '<div class="ikili">' + st('a', 'Alt tekrar', x.a) + st('b', 'Üst tekrar', x.b) + '</div><div class="alan"><span>Bitiş hedefi</span><div class="kayan">' + [['1', 'RIR1'], ['2', 'RIR2'], ['12', 'RIR1-2'], ['F', 'Son set F'], ['', 'Yok']].map(([k, t]) => '<button class="cip" data-e="sR" data-k="' + k + '" data-y="' + i + '.' + j + '" aria-pressed="' + (x.r === k) + '">' + t + '</button>').join('') + '</div></div><div class="sat" style="flex-wrap:wrap;gap:8px">' + bt('sOps', x.o ? 'Zorunlu yap' : 'İsteğe bağlı yap') + (j ? bt('sSs', x.ss ? 'Süperseti ayır' : 'Öncekiyle süperset') : '') + bt('sYuk', ik('yuk') + 'Yukarı') + bt('sAsg', ik('asg') + 'Aşağı') + bt('sDegis', 'Hareketi değiştir') + '</div><button class="dug kot tam" data-e="sSil" data-y="' + i + '.' + j + '">Programdan çıkar</button>');
}
let secCb = null;
function kutuphane(baslik, cb, oncelik) {
  secCb = cb;
  const hepsi = { ...HAREKETLER, ...((DEPO.d.ayar.ozel && DEPO.d.ayar.ozel.har) || {}) };
  const ben = oncelik ? Object.keys(H.har(oncelik).k).filter((k) => H.har(oncelik).k[k] >= 1) : [];
  const puan = (x) => ben.reduce((t, k) => t + (x.k[k] || 0), 0);
  const l = Object.entries(hepsi).sort((a, b) => puan(b[1]) - puan(a[1]) || a[1].ad.localeCompare(b[1].ad, 'tr'));
  yaprak(baslik, '', '<div class="alan"><label for="ara">Ara</label><input id="ara" data-i="ara" autocomplete="off" placeholder="Hareket ya da kas adı"></div><div id="kutl">' + l.map(([id, x]) => {
    const ana = Object.entries(x.k).filter(([, w]) => w >= 1).map(([k]) => (KAS[k] || {}).ad).filter(Boolean).join(', ');
    return '<button class="pay" style="width:100%;grid-template-columns:minmax(0,1fr) auto;min-height:52px" data-e="sec" data-v="' + esc(id) + '" data-ara="' + esc((x.ad + ' ' + (x.not || '') + ' ' + ana).toLocaleLowerCase('tr')) + '"><span>' + esc(x.ad) + (x.not ? ' <span class="mut kck">' + esc(x.not) + '</span>' : '') + '<br><span class="mut kck">' + ana + '</span></span>' + ik('arti') + '</button>';
  }).join('') + '</div><button class="dug ik2 tam" data-e="yeniHar">Yeni hareket oluştur</button>');
}
let YENI = null;
function yeniHar() {
  YENI = YENI || { ad: '', tip: 'i', adim: 2.5, k: {} };
  yaprak('Yeni hareket', 'Kasa her dokunuş: ana 1, yardımcı 0,5, destek 0,25, yok', '<div class="alan"><label for="yad">Adı</label><input id="yad" data-i="yad" value="' + esc(YENI.ad) + '" autocomplete="off"></div><div class="ikili"><div class="alan"><label for="ytip">Tür</label><select id="ytip" data-i="ytip"><option value="i"' + (YENI.tip === 'i' ? ' selected' : '') + '>İzolasyon</option><option value="b"' + (YENI.tip === 'b' ? ' selected' : '') + '>Bileşik</option></select></div><div class="alan"><label for="yadim">Kilo adımı (kg)</label><input id="yadim" inputmode="decimal" data-i="yadim" value="' + f1(YENI.adim, 2) + '"></div></div><div style="display:flex;flex-wrap:wrap;gap:8px">' + KASLAR.map((k) => '<button class="cip" data-e="yKas" data-v="' + k.id + '" aria-pressed="' + !!YENI.k[k.id] + '">' + k.ad + (YENI.k[k.id] ? ' ' + f1(YENI.k[k.id], 2) : '') + '</button>').join('') + '</div><button class="dug tam" data-e="yKaydet">Hareketi kaydet</button>');
}

/* ------------------------------------------------------------------ measurements */
function olcuCiz() {
  const o = olcumler();
  const t = bugun();
  const kh = H.kiloHiz(o, t);
  let s = '';
  if (!DEPO.oku) s += '<div class="sat" style="flex-wrap:wrap"><button class="dug" data-e="olcuEkle" data-v="kilo">Kilo gir</button><button class="dug ik2" data-e="olcuEkle" data-v="hepsi">Mezura ölçüsü gir</button></div>';
  if (kh.ort !== null) {
    let y = '';
    let c = '';
    if (kh.hiz === undefined) y = 'Haftalık değişim için geçen haftadan da tartı gerekli.';
    else if (kh.hiz2 !== undefined && Math.abs(kh.hiz2) < 0.1 && Math.abs(kh.hiz) < 0.15) [y, c] = ['2 haftadır değişmiyor. Kaloriyi 150-200 kcal azalt.', 'uya'];
    else if (kh.hiz <= -0.3 && kh.hiz >= -0.5) [y, c] = ['Hedef aralıkta (haftada 0,3-0,5 kg düşüş).', 'iyi'];
    else if (kh.hiz < -0.5) [y, c] = ['Hızlı düşüyor. Kas kaybetmemek için kaloriyi biraz artır, proteini 150-160 g tut.', 'uya'];
    else if (kh.hiz < 0) [y, c] = ['Yavaş düşüyor. Bir hafta daha izle.', ''];
    else [y, c] = ['Artıyor ya da sabit. Bir hafta daha izle.', ''];
    s += '<div class="uc"><div><b>' + f1(kh.ort) + '</b><span>kg, 7 gün ort.</span></div><div><b>' + (kh.hiz === undefined ? '–' : (kh.hiz > 0 ? '+' : '') + f1(kh.hiz, 2)) + '</b><span>kg / hafta</span></div><div><b>' + kh.n + ' / 3-4</b><span>tartı, 7 gün</span></div></div><p class="durum ' + c + '" style="white-space:normal">' + y + '</p>';
  } else s += '<p class="bos">Haftada 3-4 sabah aç karnına tartıl. Haftalık ortalama ve hız burada hesaplanır.</p>';
  for (const [k, ad, br] of OLCULER) {
    const n = o.filter((x) => x[k] > 0);
    if (!n.length) continue;
    const son = n[n.length - 1];
    const ilk = n[0];
    const hd = k === 'bel' ? A.belHedef : 0;
    s += '<div>' + grafik(ad + ' (' + br + ')', n.map((x) => ({ t: x.tarih, y: x[k], i: tr(x.tarih) + ': ' + f1(x[k]) + ' ' + br })), hd ? { hedef: hd } : {}) + '<p class="ink2 kck">Son: <b>' + f1(son[k]) + ' ' + br + '</b>, ' + tr(son.tarih) + (n.length > 1 ? ' · ' + (son[k] - ilk[k] > 0 ? '+' : '') + f1(son[k] - ilk[k]) + ' ' + br + ', ' + tr(ilk.tarih) + ' tarihinden beri' : '') + (hd && son[k] > hd ? ' · hedefe ' + f1(son[k] - hd) + ' cm' : hd ? ' · hedefin altında' : '') + '</p></div>';
  }
  if (o.length) s += '<div><h3 style="margin-bottom:4px">Kayıtlar</h3>' + [...o].reverse().slice(0, 30).map((x) => '<button class="pay" style="width:100%;grid-template-columns:auto minmax(0,1fr);min-height:48px" data-e="olcuDuz" data-v="' + x.tarih + '"><b>' + tr(x.tarih) + '</b><span class="ink2" style="text-align:right">' + OLCULER.filter(([k]) => x[k] > 0).map(([k, ad, br]) => ad + ' ' + f1(x[k]) + ' ' + br).join(', ') + '</span></button>').join('') + '</div>';
  $('#s-olcu').innerHTML = s;
}
function olcuYaprak(tarih, hepsi) {
  const x = DEPO.d.olcum[tarih] || {};
  yaprak('Ölçü', 'Sabah, aç karnına, aynı noktadan', '<div class="alan"><label for="otarih">Tarih</label><input id="otarih" type="date" value="' + tarih + '" max="' + bugun() + '"></div><div class="izg">' + OLCULER.filter(([k]) => hepsi || k === 'kilo').map(([k, ad, br]) => '<div class="alan"><label for="o_' + k + '">' + ad + ' (' + br + ')</label><input id="o_' + k + '" inputmode="decimal" autocomplete="off" value="' + (x[k] ? f1(x[k]) : '') + '"></div>').join('') + '</div><button class="dug tam" data-e="olcuKaydet">Kaydet</button>' + (DEPO.d.olcum[tarih] ? '<button class="metin" style="align-self:center" data-e="olcuSil" data-v="' + tarih + '">Bu kaydı sil</button>' : ''));
}

/* ------------------------------------------------------------------ shell */
const BAS = { analiz: 'Analiz', antrenman: 'Antrenman', gelisim: 'Gelişim', program: 'Program', olcu: 'Ölçü' };
function navCiz() {
  $('#nav').innerHTML = Object.entries(BAS).map(([k, a]) => '<button data-e="sekme" data-v="' + k + '"' + (U.sekme === k ? ' aria-current="page"' : '') + ' class="' + (k === 'antrenman' && aktif() ? 'canli' : '') + '">' + ik(k) + a + '</button>').join('');
  $('#baslik').textContent = BAS[U.sekme];
  const t = bugun();
  const z = $('#haftaRozet');
  const dl = H.deloadMi(P, t);
  z.textContent = dl ? 'Deload haftası' : H.haftaNo(P, t) + '. hafta';
  z.classList.toggle('u', dl);
}
const CIZ = { analiz: analizCiz, antrenman: antrenmanCiz, gelisim: gelisimCiz, program: programCiz, olcu: olcuCiz };
function ciz() {
  for (const k in BAS) $('#s-' + k).hidden = k !== U.sekme;
  navCiz();
  CIZ[U.sekme]();
}
const yukaridan = () => window.scrollTo(0, 0);
let odakGeri = null;
function yaprak(ad, alt, ic, tur) {
  const y = $('#yaprakYer');
  if (!y.firstChild) odakGeri = document.activeElement;
  const kay = y.querySelector('.ic');
  const ayni = y.dataset.ad === ad && kay ? kay.scrollTop : 0;
  y.dataset.ad = ad;
  y.dataset.tur = tur || '';
  y.innerHTML = '<div class="perde" data-e="perde"><div class="yaprak" role="dialog" aria-modal="true" aria-label="' + esc(ad) + '"><div class="bas"><div class="b"><h2>' + esc(ad) + '</h2><div class="kck ink2" style="margin-top:3px">' + alt + '</div></div><button class="kare" data-e="kapat" aria-label="Kapat">' + ik('kapa') + '</button></div><div class="ic">' + ic + '</div></div></div>';
  y.querySelector('.ic').scrollTop = ayni;
  document.body.style.overflow = 'hidden';
}
function kapat() {
  const y = $('#yaprakYer');
  const t = y.dataset.tur;
  y.innerHTML = '';
  document.body.style.overflow = '';
  if (t === 'kas') {
    U.secili = 0;
    if (U.sekme === 'analiz') analizCiz();
  }
  try {
    odakGeri && odakGeri.isConnected && odakGeri.focus({ preventScroll: true });
  } catch (e) {}
}
let tostZ = 0;
function tost(m) {
  $('#tostYer').innerHTML = '<div class="tost">' + esc(m) + '</div>';
  clearTimeout(tostZ);
  tostZ = setTimeout(() => ($('#tostYer').innerHTML = ''), 2600);
}
function onay(baslik, metin, dugme, f) {
  yaprak(baslik, '', '<p class="ink2">' + esc(metin) + '</p><button class="dug kot tam" data-e="onayEvet">' + esc(dugme) + '</button><button class="dug ik2 tam" data-e="kapat">Vazgeç</button>');
  onayF = f;
}
let onayF = null;
const ij = (e) => e.dataset.y.split('.').map(Number);
const satir = (e, fn) => {
  const [i, j] = ij(e);
  programYaz((p) => fn(p.gunler[i].har, j, i));
  programCiz();
};
async function indir(ad, veri) {
  let dl = null;
  try {
    dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
  } catch (e) {}
  if (!dl) return tost('İndirme bu görünümde açık değil');
  try {
    await dl.save({ filename: ad, data: veri });
    tost('Dosya hazır');
  } catch (e) {
    if (e.code !== 'declined') tost('Dosya kaydedilemedi');
  }
}

const E = {
  sekme(e) {
    U.sekme = e.dataset.v;
    kapat();
    ciz();
    yukaridan();
  },
  gorunum(e) { U.gorunum = e.dataset.v; analizCiz(); },
  aralik(e) { U.aralik = e.dataset.v; analizCiz(); },
  kaynak(e) { U.kaynak = e.dataset.v; analizCiz(); },
  rng(e) { U.rng = +e.dataset.v; analizCiz(); },
  ops() { U.ops = !U.ops; analizCiz(); },
  planGun(e) { U.planGun = +e.dataset.v; analizCiz(); },
  hafta(e) {
    const n = H.gunEkle(U.tarih || bugun(), +e.dataset.v);
    U.tarih = n >= bugun() ? null : n;
    analizCiz();
  },
  seansGez(e) { U.seansId = e.dataset.v; analizCiz(); },
  yorum() { U.yorumAcik = !U.yorumAcik; analizCiz(); },
  kas(e) { kasYaprak(+e.dataset.v); },
  har(e) { harYaprak(e.dataset.v); },
  kapat,
  perde(e, ev) { if (ev.target.classList.contains('perde')) kapat(); },
  /* training */
  basla(e) {
    const i = +e.dataset.v;
    const t = U.gecmis || bugun();
    U.gecmis = null;
    kapat();
    seansKur(i, t);
    ciz();
  },
  gecmisGun() {
    U.gecmis = H.gunEkle(bugun(), -1);
    yaprak('Geçmiş bir gün', 'Tarihi ve günü seç', '<div class="alan"><label for="gtarih">Tarih</label><input id="gtarih" type="date" data-i="gecmis" max="' + bugun() + '" value="' + U.gecmis + '"></div><div style="display:flex;flex-direction:column;gap:8px">' + P.gunler.map((x, i) => (x.off ? '' : '<button class="cip" style="min-height:52px" data-e="basla" data-v="' + i + '">' + (i + 1) + ' · ' + esc(x.ad) + '</button>')).join('') + '</div>', 'gecmis');
  },
  yuruyus() {
    yaprak('Yürüyüş / kardiyo', '', '<div class="ikili"><div class="alan"><label for="yt">Tarih</label><input id="yt" type="date" max="' + bugun() + '" value="' + bugun() + '"></div><div class="alan"><label for="yd">Süre (dk)</label><input id="yd" inputmode="numeric" value="25"></div></div><button class="dug tam" data-e="yurKaydet">Kaydet</button>');
  },
  yurKaydet() {
    const dk = Math.round(sayiOku($('#yd').value));
    if (!dk) return tost('Süreyi yaz');
    const id = 's' + Date.now().toString(36);
    DEPO.koy('seans', id, { tarih: $('#yt').value || bugun(), bas: Date.now(), ad: 'Yürüyüş', mod: '', bitti: true, kardiyo: dk, not: '', har: [] });
    tazele();
    kapat();
    ciz();
    tost(dk + ' dk kaydedildi');
  },
  hAc(e) {
    const i = +e.dataset.v;
    U.acik = U.acik === i ? -1 : i;
    U.set = null;
    yenile(U.acik >= 0 ? U.acik : null);
  },
  setAc(e) {
    const j = +e.dataset.v;
    girisSakla();
    U.set = j;
    yenile();
  },
  kg(e) {
    const { s, x, y } = aktifSet();
    const k = sayiOku($('#gkg').value);
    y.kg = Math.max(0, H.yuv(k + +e.dataset.v * (H.har(x.h).adim || 2.5), 2));
    girisSakla('kg');
    seansYaz(s);
    yenile();
  },
  rep(e) {
    const { s, y } = aktifSet();
    const k = sayiOku($('#grep').value || $('#grep').placeholder);
    y.rep = Math.max(0, Math.round(k) + +e.dataset.v);
    girisSakla('rep');
    seansYaz(s);
    yenile();
  },
  rir(e) {
    const { s, y } = aktifSet();
    girisSakla();
    y.rir = +e.dataset.v;
    seansYaz(s);
    yenile();
  },
  setOk: setKaydet,
  setGeri() {
    const { s, y } = aktifSet();
    y.ok = false;
    seansYaz(s);
    yenile();
  },
  setEk(e) {
    const { s, x } = aktifSet();
    girisSakla();
    if (+e.dataset.v > 0) x.set.push({ ...x.set[x.set.length - 1], rep: 0, ok: false });
    else x.set.pop();
    U.set = null;
    seansYaz(s);
    yenile();
  },
  atla() {
    const { s, x } = aktifSet();
    x.atla = !x.atla;
    if (x.atla) U.acik = s.har.findIndex((q, w) => w > U.acik && !q.atla && q.set.some((z) => !z.ok));
    U.set = null;
    seansYaz(s);
    yenile();
  },
  alet() {
    const { x } = aktifSet();
    kutuphane('Alet değiştir', (h) => {
      const { s, x: z } = aktifSet();
      const e = oncekiSet(h, s.id);
      z.h = h;
      z.set.forEach((q, i) => {
        if (!q.ok) q.kg = e ? (e.set[i] || e.set[0]).kg : 0;
      });
      seansYaz(s);
      kapat();
      yenile();
    }, x.h);
  },
  hEkle() {
    kutuphane('Hareket ekle', (h) => {
      const s = aktif();
      const e = oncekiSet(h, s.id);
      const b = H.har(h).tip === 'b';
      const n = s.mod === 'deload' ? 1 : 2;
      s.har.push({ h, a: b ? 6 : 10, b: b ? 8 : 12, r: b ? '1' : 'F', s: n, set: Array.from({ length: n }, (_, i) => ({ kg: e ? (e.set[i] || e.set[0]).kg : 0, rep: 0, rir: s.mod === 'deload' ? 3 : b ? 1 : i === n - 1 ? 0 : 1, ok: false })) });
      U.acik = s.har.length - 1;
      U.set = null;
      seansYaz(s);
      kapat();
      yenile(U.acik);
    });
  },
  bitir() {
    girisSakla();
    const s = aktif();
    const kalan = s.har.reduce((t, x) => t + (x.atla || x.o ? 0 : x.set.filter((y) => !y.ok).length), 0);
    if (kalan) onay('Seansı bitir', kalan + ' set kaydedilmedi. Kaydedilmeyen setler seansa yazılmaz.', 'Yine de bitir', bitir);
    else bitir();
  },
  seansSil(e) {
    const id = e.dataset.v;
    onay('Seansı sil', 'Bu seansın bütün setleri silinir, geri alınamaz.', 'Seansı sil', () => {
      DEPO.sil('seans', id);
      SURE = null;
      sureCiz();
      tazele();
      kapat();
      ciz();
      tost('Seans silindi');
    });
  },
  seansAc(e) {
    const s = LISTE.find((x) => x.id === e.dataset.v);
    if (!s) return;
    yaprak(s.ad || 'Seans', trg(s.tarih) + (s.kardiyo ? ' · kardiyo ' + s.kardiyo + ' dk' : ''), (s.har || []).map((x) => '<div class="pay" style="grid-template-columns:minmax(0,1fr)"><span>' + hAd(x.h) + '</span><span class="sayi" style="white-space:normal">' + x.set.filter(H.gecerli).map((y) => f1(y.kg, 2) + '×' + y.rep + (y.rir === 0 ? ' F' : '')).join(' · ') + '</span></div>').join('') + (s.not ? '<p class="ink2">' + esc(s.not) + '</p>' : '') + (DEPO.oku ? '' : '<div class="sat" style="flex-wrap:wrap">' + (H.setSay(s) ? '<button class="dug ik2" data-e="seansDuz" data-v="' + s.id + '"' + (aktif() ? ' disabled' : '') + '>Düzenle</button>' : '') + '<button class="dug kot" data-e="seansSil" data-v="' + s.id + '">Sil</button></div>' + (aktif() && H.setSay(s) ? '<p class="mut kck">Düzenlemek için önce açık seansı bitir.</p>' : '')) + (H.setSay(s) ? '<button class="metin" data-e="seansKas" data-v="' + s.id + '">Kas haritasında göster</button>' : ''));
  },
  seansDuz(e) {
    const s = LISTE.find((x) => x.id === e.dataset.v);
    s.bitti = false;
    seansYaz(s);
    U.sekme = 'antrenman';
    U.acik = 0;
    U.set = 0;
    kapat();
    ciz();
    yukaridan();
  },
  seansKas(e) {
    Object.assign(U, { sekme: 'analiz', gorunum: 'hacim', aralik: 'gun', kaynak: 'log', seansId: e.dataset.v });
    kapat();
    ciz();
    yukaridan();
  },
  tumSeans() {
    const l = [...biten()].reverse();
    yaprak('Bütün seanslar', l.length + ' kayıt', l.length ? '<div>' + l.map(seansSatir).join('') + '</div>' : '<p class="bos">Henüz kayıt yok.</p>');
  },
  sureEk(e) {
    if (SURE) SURE.son += +e.dataset.v * 1000;
    sureCiz(true);
  },
  sureKap() {
    SURE = null;
    sureCiz();
  },
  onayEvet() {
    const f = onayF;
    onayF = null;
    kapat();
    f && f();
  },
  /* program */
  duzen() { U.duzen = !U.duzen; programCiz(); },
  satirDuz(e) { satirYaprak(...e.dataset.v.split('.').map(Number)); },
  sAdim(e) {
    const k = e.dataset.k;
    satir(e, (h, j) => {
      const x = h[j];
      x[k] = Math.max(1, x[k] + +e.dataset.v);
      if (k === 'a' && x.b < x.a) x.b = x.a;
      if (k === 'b' && x.a > x.b) x.a = x.b;
    });
    satirYaprak(...ij(e));
  },
  sR(e) { satir(e, (h, j) => (h[j].r = e.dataset.k)); satirYaprak(...ij(e)); },
  sOps(e) { satir(e, (h, j) => (h[j].o = !h[j].o)); satirYaprak(...ij(e)); },
  sSs(e) { satir(e, (h, j) => (h[j].ss = !h[j].ss)); satirYaprak(...ij(e)); },
  sYuk(e) { tasi(e, -1); },
  sAsg(e) { tasi(e, 1); },
  sSil(e) { satir(e, (h, j) => h.splice(j, 1)); kapat(); tost('Programdan çıkarıldı'); },
  sDegis(e) {
    const [i, j] = ij(e);
    kutuphane('Hareketi değiştir', (h) => {
      programYaz((p) => (p.gunler[i].har[j].h = h));
      programCiz();
      satirYaprak(i, j);
    }, P.gunler[i].har[j].h);
  },
  satirEkle(e) {
    const i = +e.dataset.v;
    kutuphane('Hareket ekle', (h) => {
      const b = H.har(h).tip === 'b';
      programYaz((p) => p.gunler[i].har.push({ h, s: 3, a: b ? 6 : 10, b: b ? 8 : 12, r: b ? '1' : 'F' }));
      programCiz();
      satirYaprak(i, P.gunler[i].har.length - 1);
    });
  },
  sec(e) { secCb && secCb(e.dataset.v); },
  yeniHar() { YENI = null; yeniHar(); },
  yKas(e) {
    const k = e.dataset.v;
    const w = YENI.k[k] || 0;
    const n = { 0: 1, 1: 0.5, 0.5: 0.25, 0.25: 0 }[w];
    if (n) YENI.k[k] = n;
    else delete YENI.k[k];
    yeniHar();
  },
  yKaydet() {
    if (!YENI.ad.trim()) return tost('Harekete ad ver');
    if (!Object.values(YENI.k).includes(1)) return tost('En az bir ana kas seç');
    const id = 'o' + Date.now().toString(36);
    const har = { ...((DEPO.d.ayar.ozel && DEPO.d.ayar.ozel.har) || {}), [id]: { ...YENI, ad: YENI.ad.trim(), not: '' } };
    DEPO.koy('ayar', 'ozel', { har });
    tazele();
    YENI = null;
    secCb && secCb(id);
  },
  gunDuz(e) {
    const i = +e.dataset.v;
    const g = P.gunler[i];
    yaprak('Gün ' + (i + 1), '', '<div class="alan"><label for="gad">Adı</label><input id="gad" value="' + esc(g.ad) + '"></div><div class="alan"><label for="god">Odak / açıklama</label><input id="god" value="' + esc(g.odak || '') + '"></div><div class="alan"><label for="gof">Tür</label><select id="gof"><option value="">Antrenman</option><option value="1"' + (g.off ? ' selected' : '') + '>OFF</option></select></div><button class="dug tam" data-e="gunKaydet" data-v="' + i + '">Kaydet</button><button class="dug kot tam" data-e="gunSil" data-v="' + i + '"' + (P.gunler.length < 2 ? ' disabled' : '') + '>Günü sil</button>');
  },
  gunKaydet(e) {
    const i = +e.dataset.v;
    const [ad, odak, off] = [$('#gad').value.trim(), $('#god').value.trim(), !!$('#gof').value];
    programYaz((p) => Object.assign(p.gunler[i], { ad: ad || 'Gün ' + (i + 1), odak, off }));
    kapat();
    programCiz();
  },
  gunSil(e) {
    const i = +e.dataset.v;
    onay('Günü sil', P.gunler[i].ad + ' programdan silinir. Kayıtlı seanslar kalır.', 'Günü sil', () => {
      programYaz((p) => p.gunler.splice(i, 1));
      U.planGun = null;
      programCiz();
    });
  },
  gunEkle() {
    programYaz((p) => p.gunler.push({ ad: 'Yeni gün', odak: '', har: [] }));
    programCiz();
    tost('Gün eklendi');
  },
  pSifir() {
    onay('Aralık programına dön', 'Programda yaptığın bütün değişiklikler silinir. Seans kayıtların kalır.', 'Programı geri yükle', () => {
      DEPO.koy('ayar', 'program', DEPO.kopya(PROGRAM));
      tazele();
      U.planGun = null;
      ciz();
    });
  },
  /* measurements */
  olcuEkle(e) { olcuYaprak(bugun(), e.dataset.v === 'hepsi'); },
  olcuDuz(e) { if (!DEPO.oku) olcuYaprak(e.dataset.v, true); },
  olcuKaydet() {
    const t = $('#otarih').value || bugun();
    const x = { ...(DEPO.d.olcum[t] || {}), tarih: t };
    for (const [k] of OLCULER) {
      const i = $('#o_' + k);
      if (!i) continue;
      const v = sayiOku(i.value);
      if (v) x[k] = v;
      else delete x[k];
    }
    if (!OLCULER.some(([k]) => x[k])) return tost('En az bir ölçü yaz');
    DEPO.koy('olcum', t, x);
    kapat();
    ciz();
    tost('Kaydedildi');
  },
  olcuSil(e) { DEPO.sil('olcum', e.dataset.v); kapat(); ciz(); tost('Silindi'); },
  /* files */
  csv() {
    const r = [['tarih', 'gun', 'hareket', 'set', 'kg', 'tekrar', 'rir', 'not']];
    for (const s of biten()) for (const x of s.har || []) x.set.filter(H.gecerli).forEach((y, i) => r.push([s.tarih, s.ad, hAdD(x.h), i + 1, y.kg, y.rep, y.rir, i ? '' : s.not || '']));
    if (r.length < 2) return tost('Henüz kayıt yok');
    indir('kas-defteri-' + bugun() + '.csv', '﻿' + r.map((l) => l.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(';')).join('\r\n'));
  },
  yedek() { indir('kas-defteri-yedek-' + bugun() + '.json', JSON.stringify(DEPO.d)); },
  yedekYukle() { $('#yedekDosya').click(); },
};
function tasi(e, d) {
  const [i, j] = ij(e);
  const n = j + d;
  if (n < 0 || n >= P.gunler[i].har.length) return;
  programYaz((p) => {
    const h = p.gunler[i].har;
    [h[j], h[n]] = [h[n], h[j]];
    if (h[0]) delete h[0].ss;
  });
  programCiz();
  satirYaprak(i, n);
}
/* what is typed in the open set is kept before the screen is drawn again */
function girisSakla(haric) {
  const { s, y } = aktifSet();
  if (!y) return;
  const k = $('#gkg');
  const r = $('#grep');
  if (k && haric !== 'kg' && k.value !== '') y.kg = sayiOku(k.value);
  if (r && haric !== 'rep' && r.value !== '') y.rep = Math.round(sayiOku(r.value));
  return s;
}
document.addEventListener('click', (ev) => {
  const e = ev.target.closest('[data-e]');
  if (!e || e.disabled) return;
  const f = E[e.dataset.e];
  if (f) f(e, ev);
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && $('#yaprakYer').firstChild) kapat();
  if (ev.key === 'Enter' && (ev.target.id === 'gkg' || ev.target.id === 'grep')) {
    ev.preventDefault();
    setKaydet();
  }
  if (ev.key === 'Tab' && $('#yaprakYer').firstChild) {
    const l = [...$('#yaprakYer').querySelectorAll('button,input,select,textarea')].filter((x) => !x.disabled && x.offsetParent);
    if (!l.length) return;
    const i = l.indexOf(document.activeElement);
    if (i < 0 || (ev.shiftKey && i === 0) || (!ev.shiftKey && i === l.length - 1)) {
      ev.preventDefault();
      l[ev.shiftKey ? l.length - 1 : 0].focus();
    }
  }
});
let gecZ = 0;
document.addEventListener('input', (ev) => {
  const i = ev.target.dataset.i;
  if (!i) return;
  const v = ev.target.value;
  if (i === 'ara') {
    const q = v.toLocaleLowerCase('tr').trim();
    for (const b of document.querySelectorAll('#kutl button')) b.hidden = !!q && !b.dataset.ara.includes(q);
  }
  if (i === 'yad') YENI.ad = v;
  if (i === 'yadim') YENI.adim = sayiOku(v) || 2.5;
  if (i === 'gecmis') U.gecmis = v;
  if (i === 'snot' || i === 'kardiyo') {
    clearTimeout(gecZ);
    const s = aktif();
    if (!s) return;
    if (i === 'snot') s.not = v;
    else s.kardiyo = Math.round(sayiOku(v));
    const yz = () => {
      const a = aktif();
      if (!a || a.id !== s.id) return;
      a.not = $('#snot') ? $('#snot').value : s.not;
      a.kardiyo = $('#kardiyo') ? Math.round(sayiOku($('#kardiyo').value)) : s.kardiyo;
      seansYaz(a);
    };
    gecZ = setTimeout(yz, 500);
    const b = $('[data-e="bitir"]');
    if (b && s.kardiyo) b.disabled = false;
  }
});
document.addEventListener('change', (ev) => {
  const i = ev.target.dataset.i;
  const v = ev.target.value;
  const genel = (o) => {
    const g = { ...(DEPO.d.ayar.genel || {}), ...o };
    DEPO.koy('ayar', 'genel', g);
    tazele();
    ciz();
    tost('Kaydedildi');
  };
  if (ev.target.id === 'yedekDosya' && ev.target.files[0]) {
    ev.target.files[0].text().then((m) => {
      let y = null;
      try {
        y = JSON.parse(m);
      } catch (e) {}
      if (!y || typeof y.seans !== 'object') return tost('Bu dosya bir Kas Defteri yedeği değil');
      onay('Yedekten yükle', Object.keys(y.seans).length + ' seans ve ' + Object.keys(y.olcum || {}).length + ' ölçü eklenir. Aynı kayıtların üstüne yazılır.', 'Yükle', () => {
        for (const c of ['ayar', 'seans', 'olcum']) for (const id in y[c] || {}) if (/^[\w.-]{1,60}$/.test(id)) DEPO.koy(c, id, y[c][id]);
        tazele();
        ciz();
        tost('Yedek yüklendi');
      });
    });
    ev.target.value = '';
  }
  if (i === 'ytip') YENI.tip = v;
  if (i === 'starih' && v) {
    const s = aktif();
    s.tarih = v;
    seansYaz(s);
    yenile();
  }
  if (i === 'esikH' || i === 'esikG') {
    const a = [...A[i]];
    a[+ev.target.dataset.v] = sayiOku(v);
    if (a.some((x, q) => q && x <= a[q - 1])) {
      tost('Her sınır bir öncekinden büyük olmalı');
      return programCiz();
    }
    genel({ [i]: a });
  }
  if (i === 'dinlenB' || i === 'dinlenI') genel({ [i]: Math.min(600, Math.max(15, Math.round(sayiOku(v)))) });
  if (i === 'ses') genel({ ses: !!v });
  if (i === 'baslangic' && v) {
    programYaz((p) => (p.baslangic = v));
    ciz();
  }
  if (i === 'kg' || i === 'rep') {
    const s = girisSakla();
    if (s) seansYaz(s);
  }
});
/* chart tooltips */
document.addEventListener('pointermove', ipucu);
document.addEventListener('pointerdown', ipucu);
function ipucu(ev) {
  const g = ev.target.closest ? ev.target.closest('.gr') : null;
  document.querySelectorAll('.ipu').forEach((x) => (!g || !g.contains(x)) && x.remove());
  if (!g) return;
  const sv = g.querySelector('svg').getBoundingClientRect();
  const gb = g.getBoundingClientRect();
  const x = (ev.clientX - sv.left) / sv.width;
  if (ev.clientY < sv.top) return;
  const n = JSON.parse(g.dataset.g);
  const b = n.reduce((m, q) => (Math.abs(q[0] - x) < Math.abs(m[0] - x) ? q : m), n[0]);
  let t = g.querySelector('.ipu');
  if (!t) {
    t = document.createElement('div');
    t.className = 'ipu';
    g.appendChild(t);
  }
  t.textContent = b[2];
  const w = t.offsetWidth / 2;
  t.style.left = Math.max(w, Math.min(gb.width - w, b[0] * sv.width)) + 'px';
  t.style.top = sv.top - gb.top + b[1] * sv.height - 10 + 'px';
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && U.sekme === 'analiz' && !$('#yaprakYer').firstChild) analizCiz();
});

tazele();
govde = GOVDE.kur($('#vucut'), (id) => {
  if (id) kasYaprak(id);
  else if (U.secili) {
    U.secili = 0;
    analizCiz();
  }
});
if (aktif()) U.sekme = 'antrenman';
ciz();
DEPO.bagla((ne) => {
  tazele();
  const a = document.activeElement;
  const yazi = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName);
  if (ne === 'veri' && !yazi && !$('#yaprakYer').firstChild) ciz();
  else if (ne === 'durum' && U.sekme === 'program' && !yazi) {
    const k = $('#s-program .kunye');
    if (k && !U.duzen) programCiz();
  }
});
