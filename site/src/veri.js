/* The moves of the site: what they work (muscle ids of ../../js/veri.js, share 1 / 0.5 / 0.25), what they need, how hard
   the technique is (1-3), which pattern they fill in a program. The ones with `oku` have an animation and a page. */
export const KAS = {
  1: 'Üst göğüs', 2: 'Göğüs', 3: 'Ön omuz', 4: 'Yan omuz', 5: 'Arka omuz', 6: 'Biceps', 7: 'Brakialis', 8: 'Triceps, uzun baş', 9: 'Triceps, dış baş',
  10: 'Ön kol, iç', 11: 'Ön kol, dış', 12: 'Üst trapez', 13: 'Orta sırt', 14: 'Kanat', 15: 'Rotator manşet', 16: 'Bel', 17: 'Karın', 18: 'Oblik', 19: 'Serratus',
  20: 'Kalça', 21: 'Yan kalça', 22: 'Ön bacak, düz kas', 23: 'Ön bacak', 24: 'Arka bacak', 25: 'İç bacak', 26: 'Baldır', 27: 'Baldır, derin',
};
/* the groups of the filter and of the weekly count */
export const GRUP = {
  gogus: { ad: 'Göğüs', k: [1, 2] },
  sirt: { ad: 'Sırt', k: [12, 13, 14, 16] },
  omuz: { ad: 'Omuz', k: [3, 4, 5, 15] },
  kol: { ad: 'Kol', k: [6, 7, 8, 9, 10, 11] },
  bacak: { ad: 'Bacak', k: [20, 21, 22, 23, 24, 25, 26, 27] },
  karin: { ad: 'Karın', k: [17, 18, 19] },
};
export const ALET = { bar: 'Bar', dambil: 'Dambıl', makine: 'Makine', kablo: 'Kablo', vucut: 'Vücut ağırlığı' };
import { EK, POP, EKO } from './veri-ek.js';
const EV = ['dambil', 'vucut'];

const H = {
  /* legs */
  squat: { ad: 'Squat', en: 'Barbell back squat', alet: 'bar', zor: 3, desen: 'squat', b: 1, k: { 23: 1, 20: 1, 25: 0.5, 16: 0.5, 22: 0.25 }, uzak: ['bel', 'diz'] },
  goblet: { ad: 'Goblet squat', en: 'Goblet squat', alet: 'dambil', zor: 1, desen: 'squat', b: 1, k: { 23: 1, 20: 0.5, 25: 0.5, 22: 0.25 }, uzak: ['diz'] },
  leg_press: { ad: 'Leg press', en: 'Leg press', alet: 'makine', zor: 1, desen: 'squat', b: 1, k: { 23: 1, 20: 0.5, 25: 0.5, 22: 0.25 }, uzak: ['diz'] },
  bulgar: { ad: 'Bulgar squat', en: 'Bulgarian split squat', alet: 'dambil', zor: 2, desen: 'squat', b: 1, k: { 23: 1, 20: 1, 25: 0.5, 21: 0.5 }, uzak: ['diz'] },
  rdl: { ad: 'Romen deadlift', en: 'Romanian deadlift', alet: 'bar', zor: 2, desen: 'kalca', b: 1, k: { 24: 1, 20: 1, 16: 0.5, 25: 0.25, 10: 0.25 }, uzak: ['bel'] },
  rdl_db: { ad: 'Dambıl Romen deadlift', en: 'Dumbbell RDL', alet: 'dambil', zor: 2, desen: 'kalca', b: 1, k: { 24: 1, 20: 1, 16: 0.5, 10: 0.25 }, uzak: ['bel'] },
  hip_thrust: { ad: 'Hip thrust', en: 'Hip thrust', alet: 'bar', zor: 2, desen: 'kalca', b: 1, k: { 20: 1, 24: 0.5, 21: 0.25 } },
  kopru: { ad: 'Kalça köprüsü', en: 'Glute bridge', alet: 'vucut', zor: 1, desen: 'kalca', b: 1, k: { 20: 1, 24: 0.5 } },
  leg_curl: { ad: 'Leg curl', en: 'Seated leg curl', alet: 'makine', zor: 1, desen: 'arkabacak', k: { 24: 1, 26: 0.25 } },
  leg_ext: { ad: 'Leg extension', en: 'Leg extension', alet: 'makine', zor: 1, desen: 'onbacak', k: { 23: 1, 22: 1 }, uzak: ['diz'] },
  calf_m: { ad: 'Makinede baldır', en: 'Calf raise machine', alet: 'makine', zor: 1, desen: 'baldir', k: { 26: 1, 27: 0.5 } },
  calf_db: { ad: 'Dambılla baldır', en: 'Standing calf raise', alet: 'dambil', zor: 1, desen: 'baldir', k: { 26: 1, 27: 0.5 } },
  /* push */
  bench_bb: { ad: 'Bench press', en: 'Barbell bench press', alet: 'bar', zor: 2, desen: 'itis', b: 1, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25 }, uzak: ['omuz'] },
  bench_db: { ad: 'Dambıl bench press', en: 'Dumbbell bench press', alet: 'dambil', zor: 2, desen: 'itis', b: 1, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25 }, salon: 1 },
  chest_press: { ad: 'Chest press', en: 'Chest press machine', alet: 'makine', zor: 1, desen: 'itis', b: 1, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25 } },
  incline_m: { ad: 'Eğimli chest press', en: 'Incline chest press', alet: 'makine', zor: 1, desen: 'itis', b: 1, k: { 1: 1, 2: 0.5, 3: 0.5, 9: 0.5 } },
  sinav: { ad: 'Şınav', en: 'Push-up', alet: 'vucut', zor: 2, desen: 'itis', b: 1, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 19: 0.5 } },
  sinav_diz: { ad: 'Diz üstü şınav', en: 'Knee push-up', alet: 'vucut', zor: 1, desen: 'itis', b: 1, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5 } },
  yer_press: { ad: 'Yerde dambıl press', en: 'Floor press', alet: 'dambil', zor: 1, desen: 'itis', b: 1, k: { 2: 1, 9: 0.5, 3: 0.25 } },
  press: { ad: 'Dambıl omuz press', en: 'Dumbbell shoulder press', alet: 'dambil', zor: 2, desen: 'ustitis', b: 1, k: { 3: 1, 4: 0.5, 9: 0.5, 8: 0.25, 12: 0.25 }, uzak: ['omuz'] },
  omuz_m: { ad: 'Omuz press makinesi', en: 'Shoulder press machine', alet: 'makine', zor: 1, desen: 'ustitis', b: 1, k: { 3: 1, 4: 0.5, 9: 0.5, 8: 0.25 }, uzak: ['omuz'] },
  lateral: { ad: 'Lateral raise', en: 'Dumbbell lateral raise', alet: 'dambil', zor: 1, desen: 'yan', k: { 4: 1, 12: 0.25, 15: 0.25 } },
  pushdown: { ad: 'Triceps pushdown', en: 'Triceps pushdown', alet: 'kablo', zor: 1, desen: 'triceps', k: { 9: 1, 8: 0.5 } },
  oh_db: { ad: 'Baş üstü triceps', en: 'Overhead extension', alet: 'dambil', zor: 2, desen: 'triceps', k: { 8: 1, 9: 1 } },
  /* pull */
  pulldown: { ad: 'Lat pulldown', en: 'Lat pulldown', alet: 'kablo', zor: 1, desen: 'ustcekis', b: 1, k: { 14: 1, 13: 0.5, 6: 0.5, 7: 0.5, 5: 0.25, 11: 0.25 } },
  barfiks: { ad: 'Barfiks', en: 'Pull-up', alet: 'vucut', zor: 3, desen: 'ustcekis', b: 1, k: { 14: 1, 13: 0.5, 6: 0.5, 7: 0.5, 5: 0.25 }, salon: 1 },
  pullover: { ad: 'Dambıl pullover', en: 'Dumbbell pullover', alet: 'dambil', zor: 2, desen: 'ustcekis', k: { 14: 1, 8: 0.25, 2: 0.25 }, uzak: ['omuz'] },
  row_m: { ad: 'Göğüs destekli row', en: 'Chest supported row', alet: 'makine', zor: 1, desen: 'cekis', b: 1, k: { 13: 1, 14: 1, 5: 0.5, 6: 0.5, 7: 0.5 } },
  cable_row: { ad: 'Kablo row', en: 'Seated cable row', alet: 'kablo', zor: 1, desen: 'cekis', b: 1, k: { 14: 1, 13: 1, 5: 0.5, 6: 0.5, 16: 0.25 } },
  row_db: { ad: 'Tek kol dambıl row', en: 'One-arm row', alet: 'dambil', zor: 1, desen: 'cekis', b: 1, k: { 14: 1, 13: 0.5, 5: 0.5, 6: 0.5, 7: 0.5 } },
  face_pull: { ad: 'Face pull', en: 'Face pull', alet: 'kablo', zor: 2, desen: 'arkaomuz', k: { 5: 1, 13: 0.5, 15: 0.5 } },
  ters_fly: { ad: 'Dambıl ters fly', en: 'Rear delt fly', alet: 'dambil', zor: 2, desen: 'arkaomuz', k: { 5: 1, 13: 0.5 } },
  curl: { ad: 'Dambıl curl', en: 'Dumbbell curl', alet: 'dambil', zor: 1, desen: 'curl', k: { 6: 1, 7: 0.5, 11: 0.25, 10: 0.25 } },
  cable_curl: { ad: 'Kablo curl', en: 'Cable curl', alet: 'kablo', zor: 1, desen: 'curl', k: { 6: 1, 7: 0.5, 10: 0.25 } },
  /* core */
  plank: { ad: 'Plank', en: 'Plank', alet: 'vucut', zor: 1, desen: 'karin', k: { 17: 1, 18: 0.5 }, sure: 1 },
  deadbug: { ad: 'Dead bug', en: 'Dead bug', alet: 'vucut', zor: 1, desen: 'karin', k: { 17: 1, 18: 0.5 } },
  crunch: { ad: 'Kablo crunch', en: 'Cable crunch', alet: 'kablo', zor: 2, desen: 'karin', k: { 17: 1, 18: 0.5 }, uzak: ['bel'] },
};
/* the other moves of the library, and which are popular (veri-ek.js) */
Object.assign(H, EK);
for (const id of POP) H[id].pop = 1;
for (const [id, h] of Object.entries(H)) {
  h.id = id;
  h.ev = EV.includes(h.alet) && !h.salon;
  h.grup = Object.keys(GRUP).filter((g) => GRUP[g].k.some((k) => h.k[k] === 1));
}

const O = {
  squat: {
    ozet: 'Bacağın ve kalçanın ana hareketi. Barla yapmadan önce dambılla (goblet squat) alış.',
    faz: ['İniş', 'Dip', 'Kalkış', 'Üstte'],
    nefes: ['Nefes al, karnını sık', 'Nefesi tut', 'Kalkarken ver', 'Yeni nefes'],
    adim: [
      'Barı sehpada omuz hizanın biraz altına ayarla. Bar boynuna değil, sırtının üstündeki kas yastığına otursun.',
      'Ayaklar omuz genişliğinde ya da biraz geniş, parmak uçları hafif dışa dönük.',
      'Derin nefes al, karnını sık. Kalçan ve dizlerin aynı anda bükülsün.',
      'Dizler ayak parmaklarının baktığı yöne açılsın, topuk yerden kalkmasın.',
      'Uyluğun yere paralel olana kadar in. Belin yuvarlanmaya başlıyorsa orada dur.',
      'Yeri ayağınla iterek kalk. Göğsün ve kalçan birlikte yükselsin.',
    ],
    hata: [
      ['Dizler içe kaçıyor', 'Ağırlığı azalt, dizlerini dışa iterek kalk.'],
      ['Topuk kalkıyor', 'Ayağı biraz daha aç, gerekirse topuğun altına ince plaka koy.'],
      ['Bel yuvarlanıyor', 'O kadar derine inme, karnını bırakma.'],
      ['Önce kalça kalkıyor', 'Göğsünü barla birlikte yukarı taşı, ağırlığı düşür.'],
    ],
    guven: 'Sehpanın güvenlik kollarını dip noktanın hemen altına kur. Tek başınaysan kolsuz yapma.',
    kolay: 'Goblet squat', zoru: 'Duraklamalı squat', ilk: 'Boş bar, 2 set 8 tekrar',
  },
  pulldown: {
    ozet: 'Barfiks çekemeyen herkes için sırt genişliği hareketi. Ağırlığı sen seçersin.',
    faz: ['Çekiş', 'Sık', 'Bırakış', 'Uzan'],
    nefes: ['Çekerken ver', 'Kısa dur', 'Bırakırken al', 'Kanadın esnesin'],
    adim: [
      'Dizlik uyluğuna otursun, ayaklar yerde. Barı omzundan biraz geniş, avuçlar öne bakacak şekilde tut.',
      'Önce omuzlarını aşağı indir, sonra çekmeye başla.',
      'Dirseklerini yere ve arka cebine doğru çek. Barı elinle değil dirseğinle indir.',
      'Bar göğsünün üstüne gelene kadar çek. Göğsün hafif yukarı baksın.',
      'Barı 2 saniyede, kontrollü bırak. Kolların uzasın, omuzların kulağına yaklaşsın.',
    ],
    hata: [
      ['Geriye çok yatmak', 'Gövde sadece 10-20 derece eğilir. Ağırlığı azalt.'],
      ['Barı enseye indirmek', 'Hep öne, göğsün üstüne indir.'],
      ['Barı hızla bırakmak', 'Dönüş 2 saniye sürsün.'],
      ['Sadece kolla çekmek', 'Başparmağı barın üstüne koy, dirseği düşün.'],
    ],
    guven: 'Omzunda ağrı varsa nötr tutuşla (avuçlar birbirine bakar) dene.',
    kolay: 'Nötr tutuş pulldown', zoru: 'Barfiks', ilk: 'Kendi ağırlığının üçte biri, 2 set 10 tekrar',
  },
  lateral: {
    ozet: 'Omuzu yana genişletir. Az ağırlıkla, sallanmadan yapılır.',
    faz: ['Kaldırış', 'Üstte', 'İniş', 'Altta'],
    nefes: ['Kaldırırken ver', 'Kısa dur', 'İnerken al', 'Omuz gevşemesin'],
    adim: [
      'Dambıllar yanında, avuçlar bacağına baksın. Dizler yumuşak, gövde çok hafif önde.',
      'Kollarını tam yana değil, 20-30 derece öne doğru kaldır.',
      'Dirsek hafif bükülü kalsın, bütün yolda aynı açıda.',
      'Kol yere paralel olunca dur. El dirsekten yüksek olmasın.',
      '2 saniyede indir, bacağına dayayıp dinlenme.',
    ],
    hata: [
      ['Gövdeyle sallamak', 'Ağırlığı yarıya indir.'],
      ['Omuzları kulağa çekmek', 'Boynun uzun kalsın, dambılı uzağa taşıdığını düşün.'],
      ['Elin dirsekten yüksek olması', 'Dirsekle kaldır, el peşinden gelsin.'],
    ],
    guven: 'Omuz önünde sıkışma hissedersen kolu biraz daha öne al ve daha alçakta dur.',
    kolay: 'Oturarak lateral raise', zoru: 'Kablo lateral raise', ilk: '2-4 kg, 2 set 12 tekrar',
  },
  curl: {
    ozet: 'Pazının ana hareketi. Avuç yukarı dönerek kalkar.',
    faz: ['Kaldırış', 'Sık', 'İniş', 'Altta'],
    nefes: ['Kaldırırken ver', 'Kısa dur', 'İnerken al', 'Kol uzasın'],
    adim: [
      'Dambıllar yanında, avuçlar bacağına baksın.',
      'Kaldırırken avucunu yukarı çevir.',
      'Dirseğin gövdenin yanında kalsın, öne kaymasın.',
      'Üstte pazını sık, 2 saniyede indir.',
    ],
    hata: [
      ['Belden sallanmak', 'Sırtını duvara daya ya da ağırlığı azalt.'],
      ['Yarım tekrar', 'Altta kolun neredeyse tam açılsın.'],
      ['Bileği bükmek', 'El, ön kolun devamı gibi düz kalsın.'],
    ],
    guven: 'Dirsek içinde ağrı olursa avucu nötr tut (hammer curl).',
    kolay: 'Kablo curl', zoru: 'Eğimli sehpada curl', ilk: '4-6 kg, 2 set 10 tekrar',
  },
  press: {
    ozet: 'Omuz ve triceps için baş üstü itiş. Dambıl, omzun kendi yolunu bulmasına izin verir.',
    faz: ['İtiş', 'Üstte', 'İniş', 'Altta'],
    nefes: ['İterken ver', 'Kısa dur', 'İnerken al', 'Karnını sık'],
    adim: [
      'Dambıllar kulak hizasında, ön kollar yere dik.',
      'Karnını ve kalçanı sık, belin çukurlaşmasın.',
      'Yukarı iterken dambıllar birbirine biraz yaklaşsın.',
      'Dirsekler tam kilitlenmeden dur, 2 saniyede kulak hizasına in.',
    ],
    hata: [
      ['Belden geriye yatmak', 'Karnını sık ya da sırt destekli sehpaya otur.'],
      ['Dirsekler tam yanda', 'Dirsekleri biraz öne al.'],
      ['Yarım inmek', 'Dambıl kulak hizasına kadar insin.'],
    ],
    guven: 'Kol yukarıdayken omuzda ağrı varsa bu hareketi atla, uzmana danış.',
    kolay: 'Omuz press makinesi', zoru: 'Barla overhead press', ilk: '4-6 kg, 2 set 10 tekrar',
  },
  rdl: {
    ozet: 'Kalçadan eğilmeyi öğretir. Arka bacak ve kalça, gerilerek çalışır.',
    faz: ['İniş', 'Dip', 'Kalkış', 'Üstte'],
    nefes: ['Nefes al, karnını sık', 'Nefesi tut', 'Kalkarken ver', 'Kalçanı sık'],
    adim: [
      'Bar uyluğunda, kollar düz, omuzlar geride. Dizler hafif bükülü.',
      'Kalçanı arkadaki duvara değdirmek ister gibi geriye it.',
      'Bar bacağına sürtecek kadar yakın insin.',
      'Arka bacağın gerilince, çoğu kişide diz altında, dur.',
      'Kalçanı öne iterek kalk, üstte geriye yaslanma.',
    ],
    hata: [
      ['Sırt yuvarlanıyor', 'Daha az in, göğsünü ileri uzat.'],
      ['Squat gibi çömelmek', 'Diz açısı değişmesin, sadece kalça geri gitsin.'],
      ['Bar bacaktan uzaklaşıyor', 'Barı bacağına çek, kanadını sık.'],
    ],
    guven: 'Bel ağrın varsa bu hareketi yapma. Kalça köprüsü ya da leg curl ile başla.',
    kolay: 'Dambıl Romen deadlift', zoru: 'Tek bacak Romen deadlift', ilk: 'Boş bar, 2 set 8 tekrar',
  },
  goblet: {
    ozet: 'Squat öğrenmenin en iyi yolu. Öndeki dambıl seni dik tutar.',
    faz: ['İniş', 'Dip', 'Kalkış', 'Üstte'],
    nefes: ['Nefes al, karnını sık', 'Nefesi tut', 'Kalkarken ver', 'Yeni nefes'],
    adim: [
      'Dambılı dik tut, üst başını iki avucunla kavra ve göğsüne yaklaştır.',
      'Ayaklar omuz genişliğinde, parmak uçları hafif dışa.',
      'Kalçanı iki topuğunun arasına indir, göğsün dik kalsın.',
      'Dipte dirseklerin dizlerinin iç tarafına gelir.',
      'Topuklarınla yeri iterek kalk.',
    ],
    hata: [
      ['Öne eğilmek', 'Dambılı göğsüne yapıştır, karşıya bak.'],
      ['Topuk kalkıyor', 'Ayağı biraz daha aç, parmakları dışa çevir.'],
      ['Yarım inmek', 'Uyluk yere paralel olana kadar in, gerekirse ağırlığı azalt.'],
    ],
    guven: 'Dizinde batma olursa derinliği azalt, geçmezse hareketi bırak.',
    kolay: 'Sandalyeye otur kalk', zoru: 'Barla squat', ilk: '6-10 kg, 2 set 10 tekrar',
  },
  rdl_db: {
    ozet: 'Barsız Romen deadlift. Evde arka bacak ve kalça için ilk seçenek.',
    faz: ['İniş', 'Dip', 'Kalkış', 'Üstte'],
    nefes: ['Nefes al, karnını sık', 'Nefesi tut', 'Kalkarken ver', 'Kalçanı sık'],
    adim: [
      'Dambıllar uyluğunun önünde, dizler hafif bükülü.',
      'Kalçanı geriye iterken gövden öne eğilsin, sırtın düz kalsın.',
      'Dambıllar bacağına yakın insin.',
      'Arka bacağın gerilince dur, kalçanı öne iterek kalk.',
    ],
    hata: [
      ['Sırt yuvarlanıyor', 'Daha az in, kürek kemiklerini birbirine yaklaştır.'],
      ['Dambıllar öne kaçıyor', 'Bacağına değecek kadar yakın tut.'],
      ['Çömelmek', 'Diz açısı aynı kalsın, kalça geri gitsin.'],
    ],
    guven: 'Bel ağrın varsa yapma. Kalça köprüsü ile başla.',
    kolay: 'Kalça köprüsü', zoru: 'Tek bacak Romen deadlift', ilk: '6-8 kg, 2 set 10 tekrar',
  },
  bench_db: {
    ozet: 'Göğsün ana itişi. Her kol kendi yükünü taşır, güçlü taraf zayıfın işini yapamaz.',
    faz: ['İtiş', 'Üstte', 'İniş', 'Altta'],
    nefes: ['İterken ver', 'Kısa dur', 'İnerken al', 'Göğsün esnesin'],
    adim: [
      'Sehpaya otur, dambılları dizine koy, dizinle yardım ederek sırt üstü yat.',
      'Ayaklar yere tam bassın, kürek kemiklerini geriye ve aşağı çek.',
      'Dambıllar göğüs hizasında, dirsekler gövdeyle yaklaşık 45-60 derece.',
      'Yukarı it, üstte dambıllar birbirine yaklaşsın ama çarpmasın.',
      '2 saniyede göğüs hizasına indir.',
    ],
    hata: [
      ['Dirsekler tam yanda', 'Dirsekleri biraz gövdeye yaklaştır.'],
      ['Omuzlar öne kalkıyor', 'Kürek kemiklerini sehpaya yapıştır.'],
      ['Ayaklar havada', 'Ayakları yere bas, gövden sabit kalsın.'],
    ],
    guven: 'Son tekrarda dambılları yana değil karnına indir, sonra otur.',
    kolay: 'Chest press makinesi', zoru: 'Barla bench press', ilk: '6-10 kg, 2 set 10 tekrar',
  },
  sinav: {
    ozet: 'Aletsiz göğüs, omuz ve triceps. Gövden tek parça gibi iner kalkar.',
    faz: ['İniş', 'Altta', 'İtiş', 'Üstte'],
    nefes: ['İnerken al', 'Kısa dur', 'İterken ver', 'Karnını sık'],
    adim: [
      'Eller omuzdan biraz geniş, parmaklar öne baksın.',
      'Baş, sırt ve kalça düz bir çizgide. Karnını ve kalçanı sık.',
      'Dirsekler gövdeyle 45 derece açılarak göğsünü yere indir.',
      'Göğsün yere bir yumruk kalınca dur, yeri iterek kalk.',
    ],
    hata: [
      ['Kalça düşüyor', 'Karnını sık ya da diz üstünde yap.'],
      ['Boyun öne uzuyor', 'Bakışın ellerinin biraz önünde, yerde olsun.'],
      ['Yarım tekrar', 'Elini sehpaya koyup yükselt, tam in.'],
    ],
    guven: 'Bileğin ağrıyorsa ellerini dambıl sapına koy.',
    kolay: 'Diz üstü şınav', zoru: 'Ayaklar yüksekte şınav', ilk: 'Yapabildiğinin yarısı kadar, 3 set',
  },
  cable_row: {
    ozet: 'Sırtın kalınlığı için yatay çekiş. Oturduğun yer belini korur.',
    faz: ['Çekiş', 'Sık', 'Bırakış', 'Uzan'],
    nefes: ['Çekerken ver', 'Kürekleri sık', 'Bırakırken al', 'Sırtın esnesin'],
    adim: [
      'Ayaklar platformda, dizler hafif bükülü, gövde dik.',
      'Önce kürek kemiklerini geriye çek, sonra dirseklerini.',
      'Tutacağı karnının üstüne getir, dirsekler gövdeye yakın.',
      '2 saniyede bırak. Omuzların öne uzasın, belin yuvarlanmasın.',
    ],
    hata: [
      ['Gövdeyle sallanmak', 'Gövde en fazla 10-15 derece oynasın.'],
      ['Omuzları kulağa çekmek', 'Omuzlarını aşağıda tut.'],
      ['Sadece kolla çekmek', 'Dirseğini arkadaki duvara götürdüğünü düşün.'],
    ],
    guven: 'Bel ağrın varsa göğüs destekli row makinesini seç.',
    kolay: 'Göğüs destekli row', zoru: 'Barla row', ilk: 'Kendi ağırlığının üçte biri, 2 set 10 tekrar',
  },
  pushdown: {
    ozet: 'Kolun arkasını çalıştırır. Dirsek gövdenin yanında kilitli kalır.',
    faz: ['İtiş', 'Sık', 'Bırakış', 'Üstte'],
    nefes: ['İterken ver', 'Kısa dur', 'Bırakırken al', 'Dirsek sabit'],
    adim: [
      'Makaraya bir adım uzakta dur, gövden hafif öne eğik.',
      'Dirsekler gövdenin yanında. Sadece ön kolun hareket eder.',
      'Kolun düzelene kadar aşağı it, altta kısa bir an sık.',
      '2 saniyede bırak, ön kol yere paralelin biraz üstüne gelsin.',
    ],
    hata: [
      ['Dirsekler öne kayıyor', 'Ağırlığı azalt, dirseğini cebine yapıştır.'],
      ['Omuzla bastırmak', 'Omuzlarını aşağıda ve sabit tut.'],
      ['Hızlı bırakmak', 'Dönüş 2 saniye sürsün.'],
    ],
    guven: 'Dirseğin ağrıyorsa bar yerine ip tutacak dene.',
    kolay: 'Tek kol pushdown', zoru: 'Baş üstü triceps', ilk: '10-15 kg, 2 set 12 tekrar',
  },
};
for (const id in O) H[id].oku = O[id];
/* the page text of every move: h.metin (h.oku stays the mark of an animation) */
for (const id in H) {
  const m = (H[id].metin = O[id] || EKO[id]);
  /* the lifting breath line is the shoulder's; a trunk move gets its own */
  if (['karin', 'bel'].includes(H[id].desen) && m.nefes[3] === 'Omuz gevşemesin') m.nefes = [...m.nefes.slice(0, 3), H[id].desen === 'bel' ? 'Boynun düz' : 'Belini bükme'];
}
/* the moves that have an animation: the keys of HAREKET in hareket.js (ekran2.cjs checks the two agree) */
export const CANLI = ['hip_thrust', 'kopru', 'plank', 'yan_plank', 'deadbug', 'mekik', 'bacak_kaldir', 'sinav_diz', 'yer_press', 'bench_bb', 'incline_db', 'skull', 'pullover', 'bulgar', 'lunge', 'hammer', 'bb_curl', 'front_raise', 'shrug', 'calf_db', 'bb_row', 'row_db', 'ters_fly', 'deadlift', 'front_squat', 'oh_db', 'barfiks', 'dips', 'hanging_raise', 'back_ext', 'leg_press', 'leg_ext', 'leg_curl', 'calf_m', 'chest_press', 'incline_m', 'omuz_m', 'row_m', 'pec_deck', 'cable_fly', 'face_pull', 'cable_curl', 'oh_cable', 'crunch', 'abductor',
  'incline_bb', 'decline_bb', 'smith_bench', 'smith_incline', 'db_fly', 'incline_fly', 'bench_dips', 'sinav_dar', 'sinav_egim', 'chinup', 'inv_row', 'shrug_bb', 'cross_alt', 'cross_ust', 'cable_fly_tek', 'cable_press', 'cable_incline_fly', 'cable_pullover', 'pulldown_v', 'pulldown_ters', 'pulldown_tek', 'pulldown_m', 'row_genis', 'row_tek', 'tbar', 'sumo_dl', 'assist_pull', 'ters_pec', 'decline_m', 'iso_press', 'ez_curl', 'incline_curl', 'preacher', 'curl_m', 'cable_hammer', 'conc_curl', 'wrist_curl', 'rev_wrist', 'pendlay', 'smith_row', 'row_otur_m', 'seal_row', 'tbar_m', 'smith_shrug', 'cable_shrug', 'ohp_bb', 'smith_ohp', 'arnold', 'landmine_press', 'meadows_row', 'upright_row', 'cable_upright', 'cable_lateral', 'cable_front', 'cable_ters_fly', 'cable_y', 'ext_rot', 'lat_m', 'y_raise', 'pullover_m', 'ters_curl', 'spider_curl', 'kickback', 'farmer', 'kb_swing', 'sl_rdl', 'good_morning', 'bw_squat', 'smith_squat', 'reverse_lunge', 'step_up', 'close_grip', 'jm_press', 'cable_ters_curl', 'cable_preacher', 'cable_curl_ust', 'bayes_curl', 'cable_bilek', 'rope_push', 'pushdown_tek', 'cross_tri', 'cable_kickback', 'kick_kablo', 'dip_m', 'tri_m', 'adductor', 'hack_squat', 'leg_curl_yat', 'nordic', 'glute_m', 'hip_thrust_m', 'smith_hip', 'calf_tek', 'smith_calf', 'calf_otur', 'calf_press', 'hollow', 'russian', 'ab_wheel', 'decline_situp', 'hanging_knee', 'pull_through', 'cable_rdl', 'cable_squat', 'cable_abduct', 'cable_adduct', 'wood', 'wood_alt', 'pallof', 'cable_yan', 'yan_egilme', 'smith_split', 'belt_squat', 'pendulum', 'back_ext_m', 'ab_m', 'rotary_m', 'leg_curl_ayak', 'ghd', 'reverse_hyper'];
for (const id of CANLI) H[id].oku = H[id].metin;
export const HAREKETLER = H;
