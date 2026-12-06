# Beslenme (calories) — spec

The user's words: "kalori hesaplama kısmı yapar mısın? 1 muz yazıp eklesinler mesela" and "beden ölçü ve kilo var mı, insanlar onu da görsünler".

## Food data: src/besin-veri.js (one file, data only)
```js
/* per 100 g (or 100 ml for drinks, ml: 1); ol = portions [name, grams], the first is the default ("1 muz" = 1 adet) */
export const BESINLER = [
  { id: 'muz', ad: 'Muz', es: ['banana'], kat: 'meyve', k: 89, p: 1.1, c: 22.8, y: 0.3, lif: 2.6, ol: [['adet', 118], ['küçük', 90], ['büyük', 136]], kay: 'usda' },
  { id: 'ayran', ad: 'Ayran', es: [], kat: 'icecek', ml: 1, k: 38, p: 1.7, c: 2.5, y: 2.1, ol: [['bardak', 200], ['kutu', 250]], kay: 'tarif' },
];
```
- k = kcal, p = protein g, c = carbohydrate g, y = fat g, lif = fibre g, all per 100 g (100 ml when ml: 1).
- kat: one of meyve, sebze, tahil (bread, rice, pasta, bulgur, oats...), baklagil, et, tavuk, balik, yumurta, sut (milk, yoghurt, cheese), yag (oils, butter, nuts, seeds), tatli, icecek, yemek (Turkish dishes), fastfood, atistirmalik, takviye (whey etc.), sos.
- kay: 'usda' when the numbers come from USDA FoodData Central (public domain) or the like for a plain food; 'tarif' when it is an estimate for a typical home recipe of a dish. Never copy text from any site; names and portions are ours.
- ~300 foods a Turkish gym-goer eats: fruit, vegetables, breads (beyaz/tam buğday ekmek, lavaş, simit, poğaça, bazlama), rice/bulgur pilavı, makarna, yulaf, eggs, chicken (göğüs, but), red meat (kıyma, biftek), köfte, sucuk, pastırma, fish (somon, ton balığı konserve, levrek, hamsi), dairy (süt, yoğurt, süzme yoğurt, ayran, kefir, beyaz peynir, kaşar, lor, labne), olive oil, butter, nuts (ceviz, badem, fındık, fıstık ezmesi), legumes (mercimek, nohut, kuru fasulye), Turkish dishes (mercimek çorbası, ezogelin, kuru fasulye yemeği, nohut yemeği, karnıyarık, imam bayıldı, taze fasulye, menemen, mantı, lahmacun, pide, döner (et/tavuk) dürüm, iskender, kebaplar, sarma, dolma, börek, gözleme, kumpir, çiğ köfte, tavuk sote, pilav üstü), sweets (baklava, sütlaç, künefe, çikolata, dondurma), drinks (çay şekersiz, kahve, Türk kahvesi, kola, meyve suyu, enerji içeceği, protein shake), fast food (hamburger, pizza dilim, patates kızartması), supplements (whey 1 ölçek ~30 g), sauces (ketçap, mayonez), sugar, honey, jam, tahin, pekmez.
- es: other names people type (English, short forms, plural-less, common misspellings).
- Portions: realistic grams for each (1 dilim ekmek 25-30 g, 1 kase çorba 250 ml, 1 porsiyon pilav 150 g, 1 yumurta 50 g, 1 ölçek whey 30 g...).

## Reading what people type: src/yemek.js (pure)
`yemekCoz(metin, besinler, kendi) -> [{ ham, besin (id|null), adaylar, miktar, birim, g, k, p, c, y }]`
- Several items in one line: split by comma, " ve ", " + ", newline.
- Amounts: digits ("2", "1,5", "1.5", "½"), words (bir, iki, üç... on, yarım, çeyrek, buçuk: "bir buçuk"), none = 1 default portion.
- Units: g/gr/gram, kg, ml, l/lt/litre, and portion words: adet/tane, dilim, kase, bardak/su bardağı (200 ml), çay bardağı (100 ml), fincan (70 ml), yemek kaşığı (15 g), tatlı kaşığı (10 g), çay kaşığı (5 g), porsiyon, tabak, avuç (30 g), kepçe, ölçek, kutu, paket. A food's own `ol` wins over the general table.
- Matching: Turkish folding (ı→i, ş→s...), plurals/suffixes ("muzlar", "yumurtalı" is not "yumurta"), es aliases, small typos. Unknown -> besin null with candidates.
- Tests in test/yemek.test.mjs: "1 muz", "muz", "2 yumurta", "yarım ekmek", "2 dilim tam buğday ekmeği", "100 g tavuk göğsü", "1 kase mercimek çorbası", "200 ml süt", "1 bardak ayran", "bir buçuk porsiyon pilav", "1 ölçek whey", "2 yemek kaşığı zeytinyağı", "1 avuç badem", "3 yumurta, 1 dilim peynir ve çay", "lahmacun", "1 tavuk dürüm", "200gr yoğurt", "çeyrek ekmek".

## Targets (src/yemek.js, pure)
- Inputs (D.beden): boy cm, yas, cins ('e'|'k'), aktivite (1.2 masa başı, 1.375 haftada 1-3, 1.55 haftada 3-5, 1.725 her gün ağır), hedef ('ver'|'koru'|'al'); kilo = the last of D.kilo (or asked).
- BMR Mifflin-St Jeor; TDEE = BMR × aktivite; ver = TDEE − 400 (never under BMR, never under 1500 for e / 1200 for k), koru = TDEE, al = TDEE + 250.
- Protein 1.8 g/kg (2.0 when ver); fat 25% of kcal; carbohydrate the rest. Round kcal to 10, grams to 5.
- Always "tahmini"; a line: genel bilgi; hamilelik, emzirme, bir hastalık ya da yeme bozukluğu geçmişi varsa bir diyetisyene danış.
- Tone: neutral. Over the target is not red, no "fazla yedin", no streaks for eating less.

## Data in D (synced with the account like the rest)
- D.yemek = { 'YYYY-MM-DD': [{ t, ogun: 'kahvalti'|'ogle'|'aksam'|'ara', ad, besin, miktar, birim, g, k, p, c, y }] } (keep the last 400 days)
- D.kendiBesin = { id: {...food shape} } (own foods, 'ozel-<n>')
- D.beden = { boy, yas, cins, aktivite, hedef, t }
- src/hesap.js merge: D.yemek by day, entries joined by t (a deleted entry is tracked like deleted workouts); kendiBesin by key; beden: the newer by t.

## Screens
- #beslenme: the day (‹ dün / bugün ›), a ring or bar for kcal eaten / target, P / K / Y bars, the input "Ne yedin? Örn. 1 muz, 2 yumurta" + Ekle; a preview of what was read (each item: name, amount ±, kcal) before adding, unknown ones with candidates or "kendi besinini ekle" (name + kcal + protein per portion); meals grouped (Kahvaltı / Öğle / Akşam / Ara, chosen by the hour, changeable); each entry deletable and its amount editable; quick-add chips of the foods eaten most in 14 days; "Hedefim" sheet (boy, yaş, cinsiyet, aktivite, hedef, kilo) with the numbers explained in one line each.
- Bugün: a small card "Beslenme · 1.240 / 2.300 kcal · protein 80 / 150 g" with the same quick input, adds without leaving; a link to #beslenme.
- Gelişim: a new section "Vücut" next to Özet/Kaslar/Güç/Kayıtlar: body weight (form + chart with the 7-day average and the weekly trend, moved here from Özet), body measures (moved here from Özet), and Beslenme: average kcal and protein per day for the last 4 weeks as bars with the target line (src/grafik.js). Özet keeps one line pointing to Vücut.
- Reachable: the profile sheet and the Bugün card link #beslenme. The thumb bar stays as it is.

## Fewer taps (plan 3, step 3)
- Yesterday's meal again: on today, a meal that is empty while yesterday's same meal had foods shows "Dünkü kahvaltıyı
  ekle" with yesterday's kcal. On any other day each meal has "Bugüne ekle" (into today's same meal). The copies get new
  `t` (yeniT) and today's date; the message has "Geri al".
- Öğünlerim (saved meals): "Öğünlerime kaydet" under each meal saves its foods under a name (default "Kahvaltı 3 Ara");
  they show as chips after "Sık yediklerin" and one tap adds all of them into the meal of the hour (with "Geri al").
  "Düzenle" opens a sheet to rename (kept on leaving the box or closing) and delete (with "Geri al"). At most 30.
- Water: a row on the day's card, "Su 1,2 L / 2,5 L" with a thin bar to 2,5 L, "+1 bardak" (food 'su', 1 bardak =
  200 ml, meal by the hour) and "−" (removes the day's last water entry, with "Geri al"). Water is the sum of `g` of the
  entries whose besin is 'su' (ml: 1, so g is ml); "2 bardak su" typed counts too. Water entries are not listed in the
  meals (0 kcal, so the sums do not change), not copied or saved with a meal, and not among the quick chips.
- Barcode: "Barkod" beside the input's hint opens a sheet. With `BarcodeDetector` and a camera (Chrome on Android) the
  rear camera reads EAN-13/EAN-8/UPC every 250 ms; the number can always be typed. The product is asked from
  `https://world.openfoodfacts.org/api/v2/product/<code>.json?fields=...` (a plain GET, no headers) and becomes an own
  food (src/barkod.js `offBesin`): id 'off-<code>', name product_name_tr || product_name, the first brand in brackets,
  per 100 g k/p/c/y/lif (kcal from energy-kcal_100g, else kJ / 4.184), `ol` [['porsiyon', serving_quantity]] or
  [['paket', 100]], `ml: 1` when the serving is in ml, kay 'off', kod. "1 <name>" goes into the input and the preview
  shows; Ekle adds it. A code seen before (an 'off-' food, or an own food with `kod`) needs no connection. Not found,
  no kcal, 429/503 or no connection: a message and "Kendi besinin olarak ekle" (the own food keeps the code in `kod`).
  The sheet credits "Ürün bilgisi: Open Food Facts (ODbL)". The camera stops when the sheet closes. Product names are
  text (escaped; brackets, commas, plus signs and joining words are taken out so the line reads as one food).

## New data in D
- D.ogunlerim = { id: { ad, l: [{ ad, besin, miktar, birim, g, k, p, c, y }], t } }; a deleted one stays as
  { sil: 1, t } so a merge does not bring it back. Merge (yemek.js `ogunlerimBirlestir`): by key, the newer `t` wins
  (renaming and deleting set `t`); then the 30 newest saved meals and the 60 newest deletions are kept.
- D.kendiBesin gets products from Open Food Facts ('off-<code>', kay 'off', kod) and, after a failed scan, own foods
  with `kod`; merged by key as before.
- Water needs no field: entries of the food 'su' in D.yemek.
