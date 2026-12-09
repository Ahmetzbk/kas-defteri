/* Load the program the person already has: paste it, pick a file, or build it by hand; fix the draft; get a program to log on.
   Screens: yukleEkran (#yukle) and duzenEkran (#taslak). The draft lives in D.taslak until it is made into D.prog. */
import { HAREKETLER as H, GRUP } from "./veri.js";
import { hacim, doz, yeterli, dakika, SURELER, gunAd } from "./program.js";
import { t as T } from "./dil.js";
import { kgGir, kgya, agB } from "./birim.js";
import {
  $,
  $$,
  ek,
  D,
  G,
  S,
  sakla,
  sv,
  git,
  kac,
  kucuk,
  sahneKur,
  sahneHtml,
  aciHtml,
  aciKur,
  tabaka,
  hacimHtml,
  isik,
  yaz1,
  GUNAD,
  OK,
} from "./ortak.js";
import { secTabaka } from "./programim.js";
import { coz, ozetSatir } from "./yukle.js";
import { oku } from "./dosya.js";
import { ozelYukle, ozelTabaka } from "./ozel.js";
import { bul } from "./isim.js";

const sinir = (n, a, b) => Math.max(a, Math.min(b, n));
const YAYILIM = {
  1: [0],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
  7: [0, 1, 2, 3, 4, 5, 6],
};
/* the example is read by the parser as it is: other languages show it with the English words it knows */
const ORNEK = () =>
  T(
    "Pazartesi\nBench press 4x8-10\nLat pulldown 3x12\n\nÇarşamba\nSquat 4x6-8\nLeg curl 3x12",
  );
const tanimli = (h) => !!(h.id && H[h.id]);
const hAd = (h) => T(tanimli(h) ? H[h.id].ad : h.ad || "Hareket");

/* ---------------------------------------------------------------- the draft */
export function bosProgram(n = 3) {
  n = sinir(Math.round(+n) || 3, 1, 7);
  return {
    ad: "Programım",
    takvim: "hafta",
    gunler: YAYILIM[n].map((g, i) => ({
      gun: g,
      ad: `Gün ${i + 1}`,
      har: [],
      not: "",
    })),
    uyari: [],
  };
}
/* weekdays: the given ones stay (a repeat is moved), the missing ones are spread over the week */
function gunAta(gl) {
  const kul = new Set();
  const ilk = gl.map((g) => {
    if (
      Number.isInteger(g.gun) &&
      g.gun >= 0 &&
      g.gun <= 6 &&
      !kul.has(g.gun)
    ) {
      kul.add(g.gun);
      return g.gun;
    }
    return null;
  });
  const sira = [...(YAYILIM[gl.length] || []), 0, 1, 2, 3, 4, 5, 6];
  return ilk.map((x) => {
    if (x != null) return x;
    const d = sira.find((y) => !kul.has(y)) ?? 6;
    kul.add(d);
    return d;
  });
}
function taslakYap(sonuc) {
  D.taslak = {
    ad: sonuc.ad || "Programım",
    takvim: sonuc.takvim === "dongu" ? "dongu" : "hafta",
    not: String(sonuc.not || "").slice(0, 4000),
    gunler: sonuc.gunler.map((g) => ({
      gun: g.gun,
      off: sinir(Math.round(+g.off) || 0, 0, 3),
      offNot: g.offNot || "",
      ad: g.ad,
      not: g.not || "",
      har: g.har.map((h) => ({ ...h })),
    })),
    uyari: sonuc.uyari || [],
  };
  sakla();
}
function metindenTaslak(metin) {
  const r = coz(metin, bul);
  if (!r.gunler.length) return T(r.uyari[0] || "Hiç hareket bulamadım.");
  taslakYap(r);
  git("taslak");
  return "";
}

/* ---------------------------------------------------------------- the old programs */
export function eskiler() {
  return (D.eskiProg || []).map((p, i) => ({
    i,
    ad: p.ad || "Program",
    gun: p.gunler.length,
    har: p.gunler.reduce((s, g) => s + g.har.length, 0),
    t: p.kaydedildi || 0,
  }));
}
export function eskiAl(i) {
  const p = (D.eskiProg || [])[i];
  if (!p) return false;
  const simdi = D.prog;
  D.eskiProg.splice(i, 1);
  if (simdi) D.eskiProg.unshift({ ...simdi, kaydedildi: Date.now() });
  D.eskiProg = D.eskiProg.slice(0, 5);
  const { kaydedildi, ...yeni } = p;
  void kaydedildi;
  Object.assign(D, { prog: yeni, sira: 0, oturum: null });
  G.ornek = null;
  sakla();
  return true;
}

/* ---------------------------------------------------------------- screen 1: how to load */
export function yukleEkran() {
  ozelYukle();
  const t = D.taslak;
  ek.innerHTML = `<section class="ekran">
    <div class="blok"><h1>${T("Kendi programını ekle")}</h1><p class="sol">${T("Elindeki programı yükle, hangi kasları çalıştırdığını gör, sonra antrenmanlarını üstüne kaydet.")}</p></div>
    <div class="secenek">
      ${t ? `<button data-yol="taslak"><span><b>${T("Yarım kalan taslağa devam et")}</b><small>${kac(ozetSatir(t.gunler, tanimli))}</small></span>${OK}</button>` : ""}
      <button data-yol="yapistir"><span><b>${T("Yazıyı yapıştır")}</b><small>${T("WhatsApp, not defteri, e-posta")}</small></span>${OK}</button>
      <button data-yol="dosya"><span><b>${T("Dosya seç")}</b><small>${T("PDF, Excel, CSV ya da yazı dosyası")}</small></span>${OK}</button>
      <button data-yol="elle"><span><b>${T("Elle oluştur")}</b><small>${T("Boş günlerle başla, hareketleri sen ekle")}</small></span>${OK}</button>
    </div>
    <input type="file" class="ty-gizli" id="ty-dosya" accept=".pdf,.xlsx,.xlsm,.csv,.tsv,.txt,.md,.docx,application/pdf,text/*" tabindex="-1" aria-hidden="true">
    <p class="kck sol">${T("Dosya bu cihazdan çıkmaz.")}</p>
    <p class="not" id="ty-hata" role="status" hidden></p></section>`;
  const hata = (x) => {
    const p = $("#ty-hata");
    p.hidden = !x;
    p.textContent = x || "";
  };
  const girdi = $("#ty-dosya");
  $$("[data-yol]").forEach((b) => {
    b.onclick = () => {
      const y = b.dataset.yol;
      hata("");
      if (y === "taslak") git("taslak");
      else if (y === "yapistir") yapistirTabaka();
      else if (y === "dosya") {
        girdi.value = "";
        girdi.click();
      } else gunSayisiTabaka();
    };
  });
  girdi.onchange = async () => {
    const f = girdi.files?.[0];
    if (!f) return;
    hata(T("Dosya okunuyor…"));
    try {
      const metin = await oku(f);
      hata(metindenTaslak(metin));
    } catch (e) {
      hata(e?.message || T("Dosya okunamadı. Yazıyı yapıştırmayı dene."));
    }
  };
}
function yapistirTabaka() {
  const pano = !!navigator.clipboard?.readText;
  tabaka(
    T("Yazıyı yapıştır"),
    `<p class="kck sol">${T("Programını buraya yapıştır. Her satıra bir hareket yaz. Günlerin başlığı olsun.")}</p>
    <div class="ty-ornek"><b class="kck">${T("Örnek")}</b><pre>${kac(ORNEK())}</pre></div>
    <textarea id="ty-yazi" rows="9" aria-label="${T("Program yazısı")}" placeholder="${T("Programını buraya yapıştır")}" maxlength="60000"></textarea>
    <p class="not" id="ty-uyari" role="status" hidden></p>
    <div class="kumanda">${pano ? '<button class="dug ikn" id="ty-pano">' + T("Panodan yapıştır") + '</button>' : ""}<button class="dug" id="ty-devam">${T("Devam")}</button></div>`,
    (d, kapat) => {
      const y = $("#ty-yazi", d);
      const u = $("#ty-uyari", d);
      if (pano)
        $("#ty-pano", d).onclick = async () => {
          try {
            y.value = await navigator.clipboard.readText();
            u.hidden = true;
          } catch {
            u.hidden = false;
            u.textContent = T(
              "Panoya erişemedim. Yazı alanına dokunup uzun basarak yapıştır.",
            );
          }
        };
      $("#ty-devam", d).onclick = () => {
        if (!y.value.trim()) {
          u.hidden = false;
          u.textContent = T("Önce programını yapıştır.");
          return;
        }
        const s = metindenTaslak(y.value);
        if (s) {
          u.hidden = false;
          u.textContent = s;
        } else kapat();
      };
      y.oninput = () => (u.hidden = true);
    },
  );
}
function gunSayisiTabaka() {
  tabaka(
    T("Haftada kaç gün?"),
    `<p class="kck sol">${T("Boş günler açarım, hareketleri sonra eklersin.")}</p><div class="ty-chips">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<button class="cip" data-n="${n}">${T("{n} gün", { n })}</button>`).join("")}</div>`,
    (d, kapat) => {
      $$("[data-n]", d).forEach((b) => {
        b.onclick = () => {
          D.taslak = bosProgram(+b.dataset.n);
          sakla();
          kapat();
          git("taslak");
        };
      });
    },
  );
}

/* ---------------------------------------------------------------- screen 2: the draft */
let engelKutu = null;
export function duzenEkran() {
  ozelYukle();
  if (!D.taslak) return git("yukle");
  const t = D.taslak;
  ek.innerHTML = `<section class="ekran">
    <div class="prg">
      <div class="ekran">
        <div class="blok"><h1>${T("Kontrol et")}</h1><p class="sol" id="ty-satir"></p>
          <label class="ty-alan"><span class="kck sol">${T("Programın adı")}</span><input id="ty-ad" maxlength="50" autocomplete="off" value="${kac(gunAd(t.ad || ""))}"></label>
          ${(t.uyari || []).map((u) => `<p class="not">${kac(T(u))}</p>`).join("")}
          ${t.not ? `<details class="aciklir"><summary>${T("Programın notları da alındı")}</summary><p class="kck sol notlar">${kac(t.not)}</p></details>` : ""}
        </div>
        <div class="blok" id="ty-takvim"></div>
        <div id="ty-tanin"></div>
        <div class="ty-gunler" id="ty-gunler"></div>
        <button class="dug ikn tam" id="ty-gunekle">${T("Gün ekle")}</button>
      </div>
      <div class="ekran prg-sag">
        <div class="blok"><h2>${T("Haftada çalışan kaslar")}</h2>${sahneHtml("durus", `<div class="aci">${aciHtml}</div>`)}</div>
        <div class="blok" id="ty-ozet"></div>
        <div class="blok">
          <p class="not" id="ty-engel" role="status" hidden></p>
          <div class="kumanda"><button class="dug" id="ty-kaydet">${T("Programım yap")}</button><button class="dug ikn" id="ty-vazgec">${T("Taslağı sil")}</button></div>
          <p class="kck sol">${T("Kilo yazarsan antrenmanda ilk öneri o olur. Boş bırakabilirsin.")}</p>
        </div>
      </div>
    </div></section>`;
  engelKutu = $("#ty-engel");
  const sahne = $("#sahne");
  sahneKur(sahne, null, {}, 1);
  aciKur();
  $("#ty-ad").oninput = (e) => {
    t.ad = e.target.value;
    sakla();
  };
  $("#ty-gunekle").onclick = () => {
    if (t.gunler.length >= 7)
      return engel(
        t.takvim === "dongu"
          ? T("Döngüde en çok 7 antrenman günü olur.")
          : T("Haftada en çok 7 gün olur."),
      );
    t.gunler.push({
      gun: null,
      off: 0,
      ad: `Gün ${t.gunler.length + 1}`, // stored in Turkish, shown by gunAd
      har: [],
      not: "",
    });
    sakla();
    gunlerCiz();
    $$(".ty-gun").pop()?.scrollIntoView({ block: "center" });
  };
  $("#ty-kaydet").onclick = () => kaydet(false);
  $("#ty-vazgec").onclick = () =>
    tabaka(
      T("Taslak silinsin mi?"),
      `<p>${T("Yüklediğin program silinir. Şimdiki programın ve kayıtların durur.")}</p><div class="kumanda"><button class="dug" data-evet>${T("Sil")}</button><button class="dug ikn" data-vazgec>${T("Vazgeç")}</button></div>`,
      (d, kapat) => {
        $("[data-vazgec]", d).onclick = kapat;
        $("[data-evet]", d).onclick = () => {
          kapat();
          D.taslak = null;
          sakla();
          git("yukle");
        };
      },
    );
  takvimCiz();
  gunlerCiz();
  scrollTo(0, 0);
}
/* week or cycle: a cycle's days have no weekday, each says how many rest days follow it */
const donguOff = (t) => t.gunler.reduce((a, g) => a + (g.off || 0), 0);
function takvimCiz() {
  const t = D.taslak;
  const kutu = $("#ty-takvim");
  if (!kutu) return;
  const dongu = t.takvim === "dongu";
  const n = t.gunler.length;
  const off = donguOff(t);
  kutu.innerHTML = `<h2>${T("Takvim")}</h2>
    <div class="ikili" role="group" aria-label="${T("Takvim")}"><button data-takvim="hafta" aria-pressed="${!dongu}">${T("Haftanın günleri")}</button><button data-takvim="dongu" aria-pressed="${dongu}">${T("Döngü")}</button></div>
    <p class="kck sol" id="ty-takvim-satir">${dongu ? "" : T("Her gün haftanın bir gününe oturur.")}</p>`;
  $$("[data-takvim]", kutu).forEach((b) => {
    b.onclick = () => {
      const yeni = b.dataset.takvim;
      if (yeni === t.takvim) return;
      t.takvim = yeni;
      for (const g of t.gunler) g.off = sinir(Math.round(+g.off) || 0, 0, 3);
      sakla();
      takvimCiz();
      gunlerCiz();
    };
  });
  takvimSatir(n, off);
}
function takvimSatir(n, off) {
  const sat = $("#ty-satir");
  if (sat) sat.textContent = ozetSatir(D.taslak.gunler, tanimli);
  const p = $("#ty-takvim-satir");
  if (!p || D.taslak?.takvim !== "dongu") return;
  p.textContent = off
    ? T("{n} gün antrenman, {off} gün off · {k} günde bir döner", { n, off, k: n + off })
    : T("{n} gün antrenman · {k} günde bir döner", { n, k: n + off });
}
function engel(metin, dugme) {
  if (!engelKutu) return;
  engelKutu.hidden = !metin;
  engelKutu.textContent = metin || "";
  if (metin && dugme) {
    const b = document.createElement("button");
    b.className = "dug ikn tam ty-engel-dug";
    b.textContent = dugme[0];
    b.onclick = dugme[1];
    engelKutu.append(b);
  }
  if (metin) engelKutu.scrollIntoView({ block: "nearest" });
}

/* one move row */
function harHtml(h, j) {
  const m = tanimli(h) ? H[h.id] : null;
  const yok = !m;
  const sure = m ? !!m.sure : !!h.sure;
  const kgOk = !m || (m.alet !== "vucut" && !m.sure);
  const adaylar = yok
    ? (h.adaylar || []).filter((a) => H[a.id]).slice(0, 2)
    : [];
  return `<div class="ty-har${yok ? " not" : ""}" data-j="${j}">
    <div class="ty-har-ust">${m ? kucuk(h.id) : '<span class="kcr yok ty-bil" aria-hidden="true">?</span>'}
      <div class="ty-ad-kutu"><b>${kac(hAd(h))}</b>${h.ham ? `<small class="ty-ham">${kac(h.ham)}</small>` : ""}</div>
      <button class="yuv" data-menu aria-label="${T("{ad}, seçenekler", { ad: kac(hAd(h)) })}"><svg class="ik" viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/></svg></button></div>
    ${yok ? `<p class="kck">${T("Bu hareketi tanıyamadım.")}${adaylar.length ? " " + T("Bunu mu demek istedin?") : ""}</p><div class="ty-chips">${adaylar.map((a) => `<button class="cip" data-aday="${a.id}">${kac(T(H[a.id].ad))}</button>`).join("")}<button class="cip" data-degis>${T("Listeden seç")}</button></div>` : ""}
    <div class="ty-ayar">
      <div class="ty-sset" role="group" aria-label="${T("Set sayısı")}"><button class="yuv" data-set="-1" aria-label="${T("Set azalt")}">−</button><output class="say ty-sayi">${T("{n} set", { n: h.set })}</output><button class="yuv" data-set="1" aria-label="${T("Set artır")}">+</button></div>
      <div class="ty-tek"><input class="ty-sy say" inputmode="numeric" data-t="0" value="${h.t[0]}" aria-label="${sure ? T("En az saniye") : T("En az tekrar")}"><span aria-hidden="true">–</span><input class="ty-sy say" inputmode="numeric" data-t="1" value="${h.t[1]}" aria-label="${sure ? T("En çok saniye") : T("En çok tekrar")}"><span class="ty-etk">${sure ? T("sn") : T("tekrar")}</span></div>
      ${kgOk ? `<label class="ty-kgk"><input class="ty-sy ty-kg say" inputmode="decimal" data-kg value="${h.kg ? kgGir(h.kg) : ""}" placeholder="${agB()}" aria-label="${T("Başlangıç kilosu, isteğe bağlı")}"><span class="ty-etk">${agB()}</span></label>` : ""}
    </div></div>`;
}
const varsayilanHar = (id, gun) => {
  const d = doz(
    H[id],
    { seviye: sv(), hedef: "kas", sure: 60 },
    gun.har.length,
  );
  return {
    ham: "",
    id,
    guven: 1,
    adaylar: [],
    ad: H[id].ad,
    set: d.set,
    t: d.t,
    kg: null,
    rir: null,
    din: null,
    sure: !!H[id].sure,
    not: "",
  };
};
const tumHareketler = () =>
  Object.values(H).sort(
    (x, y) => !!y.oku - !!x.oku || x.ad.localeCompare(y.ad, "tr"),
  );
const adayliListe = (h) => {
  const ilk = (h.adaylar || []).map((a) => H[a.id]).filter(Boolean);
  const ids = new Set(ilk.map((x) => x.id));
  return [...ilk, ...tumHareketler().filter((x) => !ids.has(x.id))];
};

function gunlerCiz() {
  const t = D.taslak;
  const kutu = $("#ty-gunler");
  if (!kutu) return;
  const y = scrollY;
  kutu.innerHTML = t.gunler
    .map(
      (
        g,
        i,
      ) => `<section class="ty-gun" data-g="${i}" aria-label="${kac(gunAd(g.ad))}">
      <div class="ty-gun-ust">
        <label class="ty-alan"><span class="kck sol">${T("Günün adı")}</span><input data-gunad maxlength="40" autocomplete="off" value="${kac(gunAd(g.ad))}"></label>
        ${
          t.takvim === "dongu"
            ? `<div class="sec-kutu"><span class="kck sol">${T("Ardından off günü")}</span><div class="ty-sset" role="group" aria-label="${T("Ardından off günü")}"><button class="yuv" style="background:var(--yuz2)" data-off="-1" aria-label="${T("Off azalt")}">−</button><output class="say ty-sayi" data-offsay>${g.off || 0}</output><button class="yuv" style="background:var(--yuz2)" data-off="1" aria-label="${T("Off artır")}">+</button></div></div>`
            : `<label class="sec-kutu"><span class="kck sol">${T("Haftanın günü")}</span><select data-gunsec><option value="">${T("Seçilmedi")}</option>${GUNAD.map((x, j) => `<option value="${j}"${g.gun === j ? " selected" : ""}>${x}</option>`).join("")}</select></label>`
        }
      </div>
      ${g.not ? `<p class="kck sol ty-gnot">${kac(g.not)}</p>` : ""}
      ${t.takvim === "dongu" && g.off && g.offNot ? `<p class="kck sol ty-gnot">${T("Off günü: {not}", { not: kac(g.offNot) })}</p>` : ""}
      <div class="ty-liste">${g.har.length ? g.har.map((h, j) => harHtml(h, j)).join("") : `<p class="kck sol">${T("Bu günde hareket yok.")}</p>`}</div>
      <div class="kumanda"><button class="dug ikn" data-ekle>${T("Hareket ekle")}</button><button class="dug ikn" data-gunsil>${T("Günü sil")}</button></div></section>`,
    )
    .join("");
  $$(".ty-gun", kutu).forEach((k) => gunBagla(k, t.gunler[+k.dataset.g]));
  tanininCiz();
  ozetCiz();
  takvimSatir(t.gunler.length, donguOff(t));
  scrollTo(0, y);
}
const yeniden = () => {
  sakla();
  gunlerCiz();
};

function gunBagla(k, g) {
  const t = D.taslak;
  $("[data-gunad]", k).oninput = (e) => {
    g.ad = e.target.value;
    sakla();
  };
  const sec = $("[data-gunsec]", k);
  if (sec)
    sec.onchange = (e) => {
      g.gun = e.target.value === "" ? null : +e.target.value;
      sakla();
    };
  $$("[data-off]", k).forEach((b) => {
    b.onclick = () => {
      g.off = sinir((g.off || 0) + +b.dataset.off, 0, 3);
      $("[data-offsay]", k).textContent = g.off;
      sakla();
      takvimSatir(t.gunler.length, donguOff(t));
    };
  });
  $("[data-gunsil]", k).onclick = () => {
    const sil = () => {
      t.gunler.splice(t.gunler.indexOf(g), 1);
      yeniden();
    };
    if (!g.har.length) return sil();
    tabaka(
      T("{ad} silinsin mi?", { ad: gunAd(g.ad) }),
      `<p>${T("Bu günün {n} hareketi de gider.", { n: g.har.length })}</p><div class="kumanda"><button class="dug" data-evet>${T("Sil")}</button><button class="dug ikn" data-vazgec>${T("Vazgeç")}</button></div>`,
      (d, kapat) => {
        $("[data-vazgec]", d).onclick = kapat;
        $("[data-evet]", d).onclick = () => (kapat(), sil());
      },
    );
  };
  $("[data-ekle]", k).onclick = () =>
    secTabaka(
      T("Hareket ekle"),
      tumHareketler(),
      (id) => {
        g.har.push(varsayilanHar(id, g));
        yeniden();
      },
      null,
      true,
    );
  $$(".ty-har", k).forEach((r) => harBagla(r, g, g.har[+r.dataset.j]));
}

function harBagla(r, g, h) {
  const t = D.taslak;
  const j = g.har.indexOf(h);
  const degis = () =>
    secTabaka(
      T("{ad} yerine", { ad: hAd(h) }),
      adayliListe(h),
      (id) => {
        h.id = id;
        h.guven = 1;
        if (H[id].sure && !h.sure)
          h.t = doz(H[id], { seviye: sv(), hedef: "kas", sure: 60 }, 0).t;
        h.sure = !!H[id].sure;
        yeniden();
      },
      () => {
        g.har.splice(j, 1);
        yeniden();
      },
      true,
    );
  $$("[data-aday]", r).forEach((b) => {
    b.onclick = () => {
      h.id = b.dataset.aday;
      h.guven = 1;
      h.sure = !!H[h.id].sure;
      yeniden();
    };
  });
  const dg = $("[data-degis]", r);
  if (dg) dg.onclick = degis;
  $$("[data-set]", r).forEach((b) => {
    b.onclick = () => {
      h.set = sinir(h.set + +b.dataset.set, 1, 10);
      $(".ty-sayi", r).textContent = `${h.set} set`;
      sakla();
      ozetCiz();
    };
  });
  $$("[data-t]", r).forEach((i) => {
    i.onchange = () => {
      const n = sinir(
        Math.round(+String(i.value).replace(",", ".")) || h.t[+i.dataset.t],
        1,
        h.sure ? 3600 : 100,
      );
      h.t[+i.dataset.t] = n;
      if (h.t[0] > h.t[1]) h.t[+i.dataset.t === 0 ? 1 : 0] = n;
      $$("[data-t]", r).forEach((x) => (x.value = h.t[+x.dataset.t]));
      sakla();
    };
  });
  const kg = $("[data-kg]", r);
  if (kg)
    kg.onchange = () => {
      const n = kgya(kg.value); // typed in the person's unit, kept in kg
      h.kg = Number.isFinite(n) && n > 0 ? Math.min(600, n) : null;
      kg.value = h.kg ? kgGir(h.kg) : "";
      sakla();
    };
  $("[data-menu]", r).onclick = () =>
    tabaka(
      hAd(h),
      `<div class="ty-menu">
        <button class="dug ikn tam" data-m="degis">${T("Değiştir")}</button>
        <button class="dug ikn tam" data-m="ozel">${T("Kendi hareketim olarak ekle")}</button>
        <button class="dug ikn tam" data-m="yukari"${j === 0 ? " disabled" : ""}>${T("Yukarı taşı")}</button>
        <button class="dug ikn tam" data-m="asagi"${j === g.har.length - 1 ? " disabled" : ""}>${T("Aşağı taşı")}</button>
        <button class="dug ikn tam" data-m="sil">${T("Sil")}</button></div>`,
      (d, kapat) => {
        const yap = {
          degis,
          ozel: () =>
            ozelTabaka(h.ad || hAd(h), (id) => {
              h.id = id;
              h.guven = 1;
              h.sure = !!H[id].sure;
              yeniden();
            }),
          yukari: () => {
            [g.har[j - 1], g.har[j]] = [g.har[j], g.har[j - 1]];
            yeniden();
          },
          asagi: () => {
            [g.har[j + 1], g.har[j]] = [g.har[j], g.har[j + 1]];
            yeniden();
          },
          sil: () => {
            g.har.splice(j, 1);
            yeniden();
          },
        };
        $$("[data-m]", d).forEach((b) => {
          b.onclick = () => {
            kapat();
            yap[b.dataset.m]();
          };
        });
      },
    );
  void t;
}

/* the rows we could not match, listed first with a way to fix each */
function tanininCiz() {
  const t = D.taslak;
  const yok = t.gunler.flatMap((g) =>
    g.har.filter((h) => !tanimli(h)).map((h) => ({ g, h })),
  );
  const kutu = $("#ty-tanin");
  if (kutu)
    kutu.innerHTML = yok.length
      ? `<div class="not ty-tanin"><b>${T("Tanınmayanlar ({n})", { n: yok.length })}</b><div class="ty-liste">${yok.map((x, i) => `<div class="ty-tsat"><span>${kac(x.h.ad || x.h.ham)}</span><button class="cip" data-tdeg="${i}">${T("Düzelt")}</button></div>`).join("")}</div></div>`
      : "";
  $$("[data-tdeg]", kutu || document).forEach((b) => {
    b.onclick = () => {
      const x = yok[+b.dataset.tdeg];
      const satir =
        $$(".ty-gun")[t.gunler.indexOf(x.g)]?.querySelectorAll(".ty-har")[
          x.g.har.indexOf(x.h)
        ];
      satir?.scrollIntoView({ block: "center" });
      $("[data-degis]", satir || document)?.click();
    };
  });
  const s = $("#ty-satir");
  if (s) s.textContent = ozetSatir(t.gunler, tanimli);
}

/* what the draft works, live */
function ozetCiz() {
  const t = D.taslak;
  const kutu = $("#ty-ozet");
  if (!kutu) return;
  const s = $("#ty-satir");
  if (s) s.textContent = ozetSatir(t.gunler, tanimli);
  const v = hacim(
    t.gunler.map((g) => ({
      har: g.har.filter(tanimli).map((h) => ({ h: h.id, set: h.set })),
    })),
  );
  const a = { seviye: sv(), hedef: "kas" };
  const y = yeterli(v.grup, a);
  const top = Object.values(v.grup).reduce((p, x) => p + x, 0);
  S?.yak(isik(v.k, 12));
  if (!top) {
    kutu.innerHTML =
      `<p class="sol">${T("Hareketler tanınınca hangi kasları çalıştırdığın burada görünür.")}</p>`;
    return;
  }
  const en = Object.keys(GRUP)
    .filter((g) => g !== "karin" && v.grup[g] > 0)
    .sort((x, z) => v.grup[z] - v.grup[x])
    .slice(0, 2);
  kutu.innerHTML = `${hacimHtml(v.grup, y.hedef)}
    <p>${en.length ? T("En çok çalışan: {l}.", { l: en.map((g) => T("{g} haftada {n} set", { g: T(GRUP[g].ad), n: yaz1(v.grup[g]) })).join(", ") }) : ""}</p>
    <p>${y.alt.length ? T("Hedef çizgisinin altında: {l}.", { l: y.alt.map((g) => T("{g} haftada {n} set, hedef {h}", { g: T(GRUP[g].ad), n: Math.floor(v.grup[g]), h: y.grup[g].hedef })).join("; ") }) : T("Her ana kas hedef çizgisinde.")}</p>
    <p class="kck sol">${T("Çizgi, bir kasın haftalık hedef set sayısı: {n}. Yardımcı kas yarım set sayılır. Programı buna uydurmak zorunda değilsin.", { n: y.hedef })}</p>`;
}

/* ---------------------------------------------------------------- the draft becomes the program */
function kaydet(onayli) {
  const t = D.taslak;
  engel("");
  const dolu = t.gunler.filter((g) => g.har.length);
  if (!dolu.length)
    return engel(T("Programda hareket yok. Bir güne hareket ekle."));
  const dongu = t.takvim === "dongu";
  if (dolu.length > 7)
    return engel(
      dongu
        ? T("Döngüde en çok 7 antrenman günü olur. Fazla günleri sil.")
        : T("Haftada en çok 7 gün olur. Fazla günleri sil."),
    );
  const yok = dolu.flatMap((g) => g.har).filter((h) => !tanimli(h));
  if (yok.length)
    return engel(
      T("{n} hareketi tanıyamadım. Değiştir, kendi hareketim olarak ekle ya da çıkar.", { n: yok.length }),
      [
        T("Tanınmayanları çıkar"),
        () => {
          for (const g of t.gunler) g.har = g.har.filter(tanimli);
          yeniden();
          kaydet(onayli);
        },
      ],
    );
  if (D.prog && !onayli) {
    return tabaka(
      T("Programın değişsin mi?"),
      `<p>${T('Şimdiki programın "{ad}" yerine bu program gelir. Antrenman kayıtların silinmez. Eski program son 5 programın arasında kalır.', { ad: kac(gunAd(D.prog.ad || "Programım")) })}</p><div class="kumanda"><button class="dug" data-evet>${T("Değiştir")}</button><button class="dug ikn" data-vazgec>${T("Vazgeç")}</button></div>`,
      (d, kapat) => {
        $("[data-vazgec]", d).onclick = kapat;
        $("[data-evet]", d).onclick = () => (kapat(), kaydet(true));
      },
    );
  }
  const seviye = D.cevap.seviye || 1;
  const a0 = { seviye, hedef: "kas", sure: 60 };
  const guns = dongu ? null : gunAta(dolu);
  const gunler = dolu
    .map((g, gi) => ({
      gun: dongu ? null : guns[gi],
      ad: String(g.ad || "").trim() || `Gün ${gi + 1}`,
      har: g.har.map((h, j) => {
        const m = H[h.id];
        const d = doz(m, a0, j);
        const sure = !!m.sure;
        const gec = sure === !!h.sure && Array.isArray(h.t) && h.t[0] >= 1;
        const lo = gec ? Math.round(h.t[0]) : d.t[0];
        const hi = gec ? Math.max(lo, Math.round(h.t[1])) : d.t[1];
        return {
          h: h.id,
          set: sinir(Math.round(h.set) || 3, 1, 10),
          t: [lo, hi],
          kal: h.rir != null ? h.rir : d.kal,
          din: h.din || d.din,
          sure,
          ...(h.not ? { not: String(h.not).slice(0, 200) } : {}),
        };
      }),
      ...(g.not ? { not: String(g.not).slice(0, 200) } : {}),
    }));
  if (!dongu) gunler.sort((x, y) => x.gun - y.gun); // a cycle keeps its order
  const ort = gunler.reduce((s, g) => s + dakika(g), 0) / gunler.length;
  const sure = SURELER.reduce(
    (p, x) => (Math.abs(x - ort) < Math.abs(p - ort) ? x : p),
    SURELER[0],
  );
  const a = {
    ...D.cevap,
    seviye,
    hedef: "kas",
    gun: sinir(gunler.length, 2, 6),
    sure,
    oncelik: [],
    agri: [],
    dur: [],
  };
  if (D.prog)
    D.eskiProg = [
      { ...D.prog, kaydedildi: Date.now() },
      ...(D.eskiProg || []),
    ].slice(0, 5);
  D.ilkKg ||= {};
  for (const g of dolu)
    for (const h of g.har) if (h.kg > 0) D.ilkKg[h.id] = h.kg;
  Object.assign(D, {
    prog: {
      gunler,
      not: [],
      hacim: hacim(gunler),
      a,
      ad: String(t.ad || "").trim() || "Kendi programım",
      ...(t.not ? { notlar: String(t.not).slice(0, 4000) } : {}),
      kendi: true,
      yeni: true,
      ...(dongu
        ? {
            dongu: {
              off: dolu.map((g) => sinir(Math.round(+g.off) || 0, 0, 3)),
              not: dolu.map((g) => String(g.offNot || "").slice(0, 200)),
            },
          }
        : {}),
    },
    sira: 0,
    oturum: null,
    taslak: null,
  });
  G.ornek = null;
  sakla();
  location.replace("#program");
}
