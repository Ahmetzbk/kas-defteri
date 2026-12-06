/* The person's own moves: the ones a loaded program has that the list does not.
   D.ozel = [{ id: 'oz_1', ad, alet, k: { muscleId: 1 | 0.5 }, sure? }]; ozelYukle() puts them into HAREKETLER. */
import { HAREKETLER as H, GRUP, KAS, ALET } from "./veri.js";
import { $, $$, D, kac, sakla, tabaka } from "./ortak.js";
import { t } from "./dil.js";

const EV = ["dambil", "vucut"];

/* the moves of D.ozel into HAREKETLER; safe to call again, and when D.ozel is missing */
export function ozelYukle() {
  if (!Array.isArray(D.ozel)) return;
  for (const o of D.ozel) {
    if (!o || typeof o.id !== "string" || !/^oz_\d+$/.test(o.id)) continue;
    const alet = ALET[o.alet] ? o.alet : "dambil";
    const k = {};
    for (const i in o.k || {})
      if (KAS[i] && (o.k[i] === 1 || o.k[i] === 0.5)) k[i] = o.k[i];
    const ana = Object.keys(GRUP).filter((g) =>
      GRUP[g].k.some((i) => k[i] === 1),
    );
    const hepsi = Object.keys(GRUP).filter((g) => GRUP[g].k.some((i) => k[i]));
    H[o.id] = {
      id: o.id,
      ad: String(o.ad || "Kendi hareketim").slice(0, 60),
      en: "",
      alet,
      zor: 1,
      desen: "ozel",
      k,
      ev: EV.includes(alet),
      grup: ana.length ? ana : hepsi,
      ozel: 1,
      ...(o.sure ? { sure: 1 } : {}),
    };
  }
}
/* a new one: data = { ad, alet, k, sure? } -> its id */
export function ozelEkle(data) {
  if (!Array.isArray(D.ozel)) D.ozel = [];
  const n =
    D.ozel.reduce((m, o) => Math.max(m, +String(o.id).slice(3) || 0), 0) + 1;
  const o = {
    id: "oz_" + n,
    ad:
      String(data.ad || "")
        .trim()
        .slice(0, 60) || "Kendi hareketim",
    alet: ALET[data.alet] ? data.alet : "dambil",
    k: { ...data.k },
  };
  if (data.sure) o.sure = 1;
  D.ozel.push(o);
  ozelYukle();
  sakla();
  return o.id;
}

/* the sheet that makes one: name, equipment, muscles (tap once main, twice helper, three times none), timed or not */
export function ozelTabaka(ad, cb) {
  const k = {};
  let alet = "dambil";
  let sure = false;
  const kasHtml = Object.entries(GRUP)
    .map(
      ([g, x]) =>
        `<div class="ty-grup"><p class="ty-bas">${t(x.ad)}</p><div class="ty-chips">${x.k.map((i) => `<button class="cip ty-kas" data-kas="${i}" data-d="0" aria-label="${t('{kas}, seçilmedi', { kas: kac(t(KAS[i])) })}">${kac(t(KAS[i]))}</button>`).join("")}</div></div>`,
    )
    .join("");
  tabaka(
    t("Kendi hareketim"),
    `<label class="ty-alan"><span class="kck sol">${t("Hareketin adı")}</span><input id="oz-ad" maxlength="60" autocomplete="off" value="${kac(ad || "")}"></label>
    <div class="ty-alan"><span class="kck sol">${t("Ne ile yapılır?")}</span><div class="ty-chips" role="group" aria-label="${t("Alet")}">${Object.entries(
      ALET,
    )
      .map(
        ([a, x]) =>
          `<button class="cip" data-alet="${a}" aria-pressed="${a === alet}">${t(x)}</button>`,
      )
      .join("")}</div></div>
    <div class="ty-alan"><span class="kck sol">${t("Hangi kasları çalıştırır?")}</span><p class="kck sol ty-not">${t("Bir kez dokun: ana kas. İki kez dokun: yardımcı kas. Üç kez dokun: kaldır.")}</p>${kasHtml}</div>
    <div class="ty-alan"><button class="cip" id="oz-sure" aria-pressed="false">${t("Süreyle sayılır (plank gibi)")}</button></div>
    <p class="not" id="oz-uyari" role="status" hidden></p>
    <button class="dug tam" id="oz-kaydet">${t("Kaydet")}</button>`,
    (d, kapat) => {
      $$("[data-alet]", d).forEach((b) => {
        b.onclick = () => {
          alet = b.dataset.alet;
          $$("[data-alet]", d).forEach((x) =>
            x.setAttribute("aria-pressed", x === b),
          );
        };
      });
      $$("[data-kas]", d).forEach((b) => {
        b.onclick = () => {
          const i = b.dataset.kas;
          const yeni = !k[i] ? 1 : k[i] === 1 ? 0.5 : 0;
          if (yeni) k[i] = yeni;
          else delete k[i];
          b.dataset.d = yeni;
          b.setAttribute(
            "aria-label",
            yeni === 1 ? t("{kas}, ana kas", { kas: t(KAS[i]) }) : yeni === 0.5 ? t("{kas}, yardımcı kas", { kas: t(KAS[i]) }) : t("{kas}, seçilmedi", { kas: t(KAS[i]) }),
          );
          b.textContent =
            (yeni === 1 ? "● " : yeni === 0.5 ? "◐ " : "") + t(KAS[i]);
          $("#oz-uyari", d).hidden = true;
        };
      });
      $("#oz-sure", d).onclick = (e) => {
        sure = !sure;
        e.currentTarget.setAttribute("aria-pressed", sure);
      };
      $("#oz-kaydet", d).onclick = () => {
        const u = $("#oz-uyari", d);
        const a = $("#oz-ad", d).value.trim();
        const sorun = !a
          ? t("Hareketin adını yaz.")
          : !Object.values(k).includes(1)
            ? t("En az bir ana kas seç.")
            : "";
        u.hidden = !sorun;
        u.textContent = sorun;
        if (sorun) return;
        const id = ozelEkle({ ad: a, alet, k, sure });
        kapat();
        cb?.(id);
      };
    },
  );
}
