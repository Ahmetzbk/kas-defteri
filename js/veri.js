/* The data the app starts from: the muscles of the figure, the exercise library with each exercise's
   share per muscle (1 = direct, 0.5 = indirect, 0.25 = helper), the December program and its rules.
   Muscle ids are the ids of the rendered figure (tools/render.py). */
'use strict';

const KASLAR = [
  { id: 1, ad: 'Üst göğüs', lat: 'Pectoralis major, üst lif', grup: 'Göğüs' },
  { id: 2, ad: 'Orta-alt göğüs', lat: 'Pectoralis major, orta ve alt lif', grup: 'Göğüs' },
  { id: 3, ad: 'Ön omuz', lat: 'Deltoid, ön lif', grup: 'Omuz' },
  { id: 4, ad: 'Yan omuz', lat: 'Deltoid, orta lif', grup: 'Omuz' },
  { id: 5, ad: 'Arka omuz', lat: 'Deltoid, arka lif', grup: 'Omuz' },
  { id: 15, ad: 'Rotator manşet', lat: 'Infraspinatus, teres minor', grup: 'Omuz', kucuk: true },
  { id: 14, ad: 'Kanat', lat: 'Latissimus dorsi, teres major', grup: 'Sırt' },
  { id: 13, ad: 'Orta sırt', lat: 'Orta-alt trapez, rhomboid', grup: 'Sırt' },
  { id: 12, ad: 'Üst trapez', lat: 'Trapezius, üst lif', grup: 'Sırt', kucuk: true },
  { id: 16, ad: 'Bel', lat: 'Erector spinae', grup: 'Sırt' },
  { id: 6, ad: 'Biceps', lat: 'Biceps brachii', grup: 'Kol' },
  { id: 7, ad: 'Brakialis', lat: 'Brachialis', grup: 'Kol' },
  { id: 8, ad: 'Triceps uzun baş', lat: 'Triceps brachii, uzun baş', grup: 'Kol' },
  { id: 9, ad: 'Triceps dış-orta baş', lat: 'Triceps brachii, lateral ve medial', grup: 'Kol' },
  { id: 11, ad: 'Ön kol dış', lat: 'Brachioradialis, ekstansörler', grup: 'Kol' },
  { id: 10, ad: 'Ön kol iç', lat: 'Fleksörler', grup: 'Kol', kucuk: true },
  { id: 17, ad: 'Karın', lat: 'Rectus abdominis', grup: 'Gövde' },
  { id: 18, ad: 'Oblik', lat: 'Obliquus externus', grup: 'Gövde' },
  { id: 19, ad: 'Serratus', lat: 'Serratus anterior', grup: 'Gövde', kucuk: true },
  { id: 23, ad: 'Ön bacak, vastuslar', lat: 'Vastus lateralis, medialis', grup: 'Bacak' },
  { id: 22, ad: 'Ön bacak, düz kas', lat: 'Rectus femoris', grup: 'Bacak' },
  { id: 24, ad: 'Arka bacak', lat: 'Hamstring', grup: 'Bacak' },
  { id: 20, ad: 'Kalça', lat: 'Gluteus maximus', grup: 'Bacak' },
  { id: 21, ad: 'Yan kalça', lat: 'Gluteus medius', grup: 'Bacak', kucuk: true },
  { id: 25, ad: 'İç bacak', lat: 'Adduktörler', grup: 'Bacak' },
  { id: 26, ad: 'Baldır, dış', lat: 'Gastrocnemius', grup: 'Bacak' },
  { id: 27, ad: 'Baldır, derin', lat: 'Soleus', grup: 'Bacak' },
];
const KAS = {};
for (const k of KASLAR) KAS[k.id] = k;
const GRUPLAR = ['Göğüs', 'Omuz', 'Sırt', 'Kol', 'Gövde', 'Bacak'];

/* tip: b = bileşik, i = izolasyon. adim: the machine's usual step in kg. not: a logging rule. */
const HAREKETLER = {
  incline_m: { ad: 'Incline Chest Press', not: 'makine', tip: 'b', adim: 5, k: { 1: 1, 2: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  smith_flat: { ad: 'Smith Flat Bench', not: '', uyari: 'Bar sayılmaz, yalnız plaka yazılır.', tip: 'b', adim: 2.5, plaka: true, alt: 'chest_press', k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  chest_press: { ad: 'Chest Press', not: 'makine', tip: 'b', adim: 5, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  fly: { ad: 'Chest Fly Machine', not: '', tip: 'i', adim: 5, k: { 2: 1, 1: 0.5, 3: 0.25 } },
  omuz_m: { ad: 'Shoulder Press Machine', not: '', tip: 'b', adim: 5, k: { 3: 1, 4: 0.5, 9: 0.5, 8: 0.25, 1: 0.25, 12: 0.25, 19: 0.25 } },
  lateral: { ad: 'Lateral Raise', not: 'cable, tek kol', tip: 'i', adim: 1.25, k: { 4: 1, 12: 0.25, 15: 0.25 } },
  pushdown: { ad: 'Triceps Pushdown', not: 'V-bar', tip: 'i', adim: 2.5, k: { 9: 1, 8: 0.5 } },
  oh_v: { ad: 'Overhead Cable Extension', not: 'V-bar', tip: 'i', adim: 2.5, k: { 8: 1, 9: 1 } },
  oh_ez: { ad: 'Overhead Cable Extension', not: 'EZ / düz bar', tip: 'i', adim: 2.5, k: { 8: 1, 9: 1 } },
  pulldown_g: { ad: 'Lat Pulldown', not: 'geniş bar', tip: 'b', adim: 5, k: { 14: 1, 13: 0.5, 6: 0.5, 7: 0.5, 5: 0.25, 10: 0.25, 11: 0.25 } },
  pulldown_n: { ad: 'Lat Pulldown', not: 'nötr / dar tutuş', tip: 'b', adim: 5, k: { 14: 1, 13: 0.5, 6: 0.5, 7: 0.5, 5: 0.25, 10: 0.25, 11: 0.25 } },
  wide_row: { ad: 'Wide Grip Row', not: 'plate loaded', tip: 'b', adim: 2.5, plaka: true, k: { 13: 1, 14: 0.5, 5: 0.5, 6: 0.5, 7: 0.5, 15: 0.25, 12: 0.25, 10: 0.25, 11: 0.25 } },
  cable_row: { ad: 'Cable Row', not: '', uyari: 'RIR1-2’de kal, failure yok.', tip: 'b', adim: 5, k: { 14: 1, 13: 1, 5: 0.5, 6: 0.5, 7: 0.5, 16: 0.25, 10: 0.25, 11: 0.25 } },
  cable_curl: { ad: 'Cable Curl', not: '', tip: 'i', adim: 2.5, k: { 6: 1, 7: 0.5, 11: 0.25, 10: 0.25 } },
  hammer: { ad: 'Hammer Curl', not: '', uyari: 'İki kolun toplam tekrarı yazılır.', tip: 'i', adim: 2, cift: true, k: { 7: 1, 6: 0.5, 11: 0.5 } },
  reverse_curl: { ad: 'Reverse Curl', not: '', tip: 'i', adim: 2.5, k: { 11: 1, 7: 0.5, 6: 0.25 } },
  egimli_curl: { ad: 'Eğimli Sehpada Dambıl Curl', not: '', tip: 'i', adim: 2, k: { 6: 1, 7: 0.5, 11: 0.25, 10: 0.25 } },
  face_pull: { ad: 'Face Pull', not: '', tip: 'i', adim: 2.5, k: { 5: 1, 13: 0.5, 15: 0.5, 12: 0.25 } },
  reverse_fly: { ad: 'Reverse Fly', not: 'rear delt makinesi', tip: 'i', adim: 5, k: { 5: 1, 13: 0.5, 15: 0.25 } },
  smith_incline: { ad: 'Smith Low Incline Press', not: '', uyari: 'Bar sayılmaz, yalnız plaka yazılır.', tip: 'b', adim: 2.5, plaka: true, alt: 'incline_m', k: { 1: 1, 2: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  leg_press: { ad: 'Leg Press', not: '', uyari: 'Bel ağrırsa bırak.', tip: 'b', adim: 10, k: { 23: 1, 20: 0.5, 25: 0.5, 22: 0.25 } },
  leg_curl: { ad: 'Seated Leg Curl', not: '', tip: 'i', adim: 5, k: { 24: 1, 26: 0.25 } },
  leg_ext: { ad: 'Leg Extension', not: 'tek bacak', tip: 'i', adim: 5, k: { 23: 1, 22: 1 } },
  hip_thrust: { ad: 'Hip Thrust', not: '', tip: 'b', adim: 5, k: { 20: 1, 24: 0.5, 21: 0.25, 25: 0.25 } },
  calf_s: { ad: 'Seated Calf Raise', not: 'makine', tip: 'i', adim: 5, k: { 27: 1, 26: 0.25 } },
  hip_abd: { ad: 'Hip Abduction', not: 'makine', tip: 'i', adim: 5, k: { 21: 1, 20: 0.25 } },
  inner: { ad: 'Inner Thigh', not: 'adduction makinesi', tip: 'i', adim: 5, k: { 25: 1 } },
  crunch: { ad: 'Cable Crunch', not: '', tip: 'i', adim: 2.5, k: { 17: 1, 18: 0.5 } },
  back_ext: { ad: '45° Back Extension', not: '', uyari: 'Bel ağrırsa bırak.', tip: 'i', adim: 2.5, k: { 16: 1, 20: 0.5, 24: 0.5 } },
  pallof: { ad: 'Pallof Press', not: 'cable, her yana', tip: 'i', adim: 2.5, k: { 18: 1, 17: 0.5 } },
  /* the rest of the library, for editing the program */
  calf_st: { ad: 'Standing Calf Raise', not: '', tip: 'i', adim: 5, k: { 26: 1, 27: 0.5 } },
  calf_lp: { ad: 'Leg Press Calf Raise', not: '', tip: 'i', adim: 10, k: { 26: 1, 27: 0.5 } },
  bench_bb: { ad: 'Barbell Bench Press', not: '', tip: 'b', adim: 2.5, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  bench_db: { ad: 'Dambıl Bench Press', not: '', tip: 'b', adim: 2, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  incline_db: { ad: 'Incline Dambıl Press', not: '', tip: 'b', adim: 2, k: { 1: 1, 2: 0.5, 3: 0.5, 9: 0.5, 8: 0.25, 19: 0.25 } },
  cable_fly: { ad: 'Cable Fly', not: '', tip: 'i', adim: 1.25, k: { 2: 1, 1: 0.5, 3: 0.25 } },
  low_fly: { ad: 'Low-to-High Cable Fly', not: '', tip: 'i', adim: 1.25, k: { 1: 1, 2: 0.5, 3: 0.25 } },
  dips: { ad: 'Dips', not: '', tip: 'b', adim: 2.5, k: { 2: 1, 9: 1, 8: 0.5, 3: 0.5 } },
  pushup: { ad: 'Şınav', not: '', tip: 'b', adim: 0, k: { 2: 1, 1: 0.5, 3: 0.5, 9: 0.5, 19: 0.5 } },
  ohp: { ad: 'Overhead Press', not: 'barbell', tip: 'b', adim: 2.5, k: { 3: 1, 4: 0.5, 9: 0.5, 8: 0.25, 1: 0.25, 12: 0.25, 19: 0.25 } },
  omuz_db: { ad: 'Dambıl Shoulder Press', not: '', tip: 'b', adim: 2, k: { 3: 1, 4: 0.5, 9: 0.5, 8: 0.25, 12: 0.25, 19: 0.25 } },
  lateral_db: { ad: 'Dambıl Lateral Raise', not: '', tip: 'i', adim: 1, k: { 4: 1, 12: 0.25, 15: 0.25 } },
  lateral_m: { ad: 'Lateral Raise Machine', not: '', tip: 'i', adim: 5, k: { 4: 1, 12: 0.25, 15: 0.25 } },
  barfiks: { ad: 'Barfiks', not: '', tip: 'b', adim: 2.5, k: { 14: 1, 13: 0.5, 6: 0.5, 7: 0.5, 5: 0.25, 10: 0.25, 11: 0.25 } },
  row_m: { ad: 'Chest Supported Row', not: 'makine', tip: 'b', adim: 5, k: { 13: 1, 14: 1, 5: 0.5, 6: 0.5, 7: 0.5, 10: 0.25, 11: 0.25 } },
  row_db: { ad: 'Tek Kol Dambıl Row', not: '', tip: 'b', adim: 2, k: { 14: 1, 13: 0.5, 5: 0.5, 6: 0.5, 7: 0.5, 10: 0.25, 11: 0.25 } },
  row_t: { ad: 'T-Bar Row', not: '', tip: 'b', adim: 2.5, k: { 13: 1, 14: 1, 5: 0.5, 6: 0.5, 7: 0.5, 16: 0.25, 10: 0.25, 11: 0.25 } },
  pullover_c: { ad: 'Straight Arm Pulldown', not: 'cable', tip: 'i', adim: 2.5, k: { 14: 1, 8: 0.25 } },
  shrug: { ad: 'Shrug', not: '', tip: 'i', adim: 2.5, k: { 12: 1, 13: 0.25, 10: 0.25 } },
  preacher: { ad: 'Preacher Curl', not: '', tip: 'i', adim: 2.5, k: { 6: 1, 7: 0.5, 10: 0.25 } },
  bb_curl: { ad: 'Barbell Curl', not: '', tip: 'i', adim: 2.5, k: { 6: 1, 7: 0.5, 11: 0.25, 10: 0.25 } },
  skull: { ad: 'Skullcrusher', not: '', tip: 'i', adim: 2.5, k: { 8: 1, 9: 1 } },
  wrist: { ad: 'Wrist Curl', not: '', tip: 'i', adim: 2.5, k: { 10: 1 } },
  squat: { ad: 'Squat', not: 'barbell', tip: 'b', adim: 2.5, k: { 23: 1, 20: 1, 25: 0.5, 16: 0.5, 22: 0.25 } },
  smith_squat: { ad: 'Smith Squat', not: '', tip: 'b', adim: 2.5, plaka: true, k: { 23: 1, 20: 0.5, 25: 0.5, 22: 0.25 } },
  hack: { ad: 'Hack Squat', not: '', tip: 'b', adim: 5, k: { 23: 1, 20: 0.5, 25: 0.5, 22: 0.25 } },
  bulgar: { ad: 'Bulgarian Split Squat', not: '', tip: 'b', adim: 2, k: { 23: 1, 20: 1, 25: 0.5, 21: 0.5, 22: 0.25 } },
  rdl: { ad: 'Romanian Deadlift', not: '', tip: 'b', adim: 2.5, k: { 24: 1, 20: 1, 16: 0.5, 25: 0.25, 10: 0.25 } },
  deadlift: { ad: 'Deadlift', not: '', tip: 'b', adim: 5, k: { 20: 1, 16: 1, 24: 0.5, 23: 0.5, 12: 0.5, 13: 0.5, 10: 0.5 } },
  leg_curl_y: { ad: 'Lying Leg Curl', not: '', tip: 'i', adim: 5, k: { 24: 1, 26: 0.25 } },
  kickback: { ad: 'Cable Glute Kickback', not: '', tip: 'i', adim: 2.5, k: { 20: 1, 24: 0.25 } },
  pull_thr: { ad: 'Cable Pull-Through', not: '', tip: 'i', adim: 2.5, k: { 20: 1, 24: 0.5, 16: 0.25 } },
  leg_raise: { ad: 'Leg Raise', not: '', tip: 'i', adim: 0, k: { 17: 1, 18: 0.5 } },
  wood: { ad: 'Cable Woodchopper', not: '', tip: 'i', adim: 2.5, k: { 18: 1, 17: 0.25 } },
};

/* r: '1' / '2' = RIR, 'F' = last set to failure (earlier sets RIR1-2), '12' = RIR1-2 in every set, '' = no
   target. o: optional. y: new in December. ss: shares a superset with the exercise before it. */
const PROGRAM = {
  ad: 'Aralık Programı · PPL A/B',
  baslangic: '2026-09-21',
  gunler: [
    { ad: 'Push A', odak: 'Göğüs odaklı', har: [
      { h: 'incline_m', s: 3, a: 6, b: 8, r: '1' },
      { h: 'smith_flat', s: 3, a: 6, b: 8, r: '1' },
      { h: 'fly', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'omuz_m', s: 2, a: 6, b: 8, r: '1' },
      { h: 'lateral', s: 3, a: 12, b: 15, r: 'F' },
      { h: 'pushdown', s: 3, a: 8, b: 10, r: 'F' },
      { h: 'oh_v', s: 3, a: 8, b: 10, r: 'F' } ] },
    { ad: 'Pull A', odak: 'Genişlik odaklı', har: [
      { h: 'pulldown_g', s: 3, a: 6, b: 8, r: '1' },
      { h: 'wide_row', s: 3, a: 6, b: 8, r: '1' },
      { h: 'cable_row', s: 2, a: 8, b: 10, r: '12' },
      { h: 'cable_curl', s: 2, a: 8, b: 10, r: 'F' },
      { h: 'hammer', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'reverse_curl', s: 2, a: 8, b: 12, r: 'F', ss: true },
      { h: 'face_pull', s: 2, a: 12, b: 15, r: '' } ] },
    { ad: 'Legs A', odak: 'Leg press ana hareket', har: [
      { h: 'leg_press', s: 3, a: 6, b: 8, r: '1' },
      { h: 'leg_curl', s: 3, a: 10, b: 12, r: '1' },
      { h: 'leg_ext', s: 3, a: 10, b: 12, r: 'F' },
      { h: 'hip_thrust', s: 2, a: 10, b: 12, r: '1' },
      { h: 'calf_s', s: 3, a: 12, b: 15, r: 'F', y: true },
      { h: 'lateral', s: 2, a: 12, b: 15, r: 'F', y: true },
      { h: 'hip_abd', s: 2, a: 12, b: 15, r: '1', o: true },
      { h: 'crunch', s: 3, a: 12, b: 15, r: '' } ] },
    { ad: 'OFF', off: true, odak: '25-30 dk tempolu yürüyüş (düz, eğimsiz)', har: [] },
    { ad: 'Push B', odak: 'Omuz odaklı', har: [
      { h: 'omuz_m', s: 3, a: 6, b: 8, r: '1' },
      { h: 'lateral', s: 3, a: 12, b: 15, r: 'F' },
      { h: 'smith_incline', s: 3, a: 6, b: 8, r: '1' },
      { h: 'fly', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'reverse_fly', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'pushdown', s: 2, a: 8, b: 10, r: 'F' },
      { h: 'oh_ez', s: 2, a: 8, b: 10, r: 'F' } ] },
    { ad: 'Pull B', odak: 'Kalınlık odaklı', har: [
      { h: 'wide_row', s: 3, a: 6, b: 8, r: '1' },
      { h: 'pulldown_n', s: 3, a: 6, b: 8, r: '1' },
      { h: 'cable_row', s: 2, a: 8, b: 10, r: '12' },
      { h: 'egimli_curl', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'hammer', s: 2, a: 8, b: 12, r: 'F' },
      { h: 'reverse_curl', s: 2, a: 8, b: 12, r: 'F', ss: true },
      { h: 'face_pull', s: 2, a: 12, b: 15, r: '' } ] },
    { ad: 'Legs B', odak: 'Quad + arka zincir', har: [
      { h: 'leg_press', s: 3, a: 6, b: 8, r: '1' },
      { h: 'leg_ext', s: 3, a: 10, b: 12, r: 'F' },
      { h: 'leg_curl', s: 3, a: 10, b: 12, r: '1' },
      { h: 'back_ext', s: 2, a: 12, b: 15, r: '2' },
      { h: 'calf_s', s: 3, a: 12, b: 15, r: 'F', y: true },
      { h: 'inner', s: 2, a: 12, b: 15, r: '1', o: true },
      { h: 'crunch', s: 3, a: 12, b: 15, r: '' },
      { h: 'pallof', s: 2, a: 10, b: 12, r: '', y: true } ] },
    { ad: 'OFF', off: true, odak: 'İsteğe bağlı 25-30 dk tempolu yürüyüş', har: [] },
  ],
};

const KURALLAR = [
  ['Yoğunluk ve ilerleme', [
    'Failure sadece izolasyonda. Bileşik hareketlerde (press, pulldown, row, leg press) RIR1’de dur.',
    'İzolasyonda önceki setler RIR1-2, son set failure. Cable Row RIR1-2’de kalır.',
    'Tüm setlerde aralığın üst sınırına ulaşınca bir kademe artır. Yeni kiloda alt sınırın altına düşersen eski kiloya dön.',
    'Makinede 5-10 kg’lık atlama büyükse önce tekrarı artır, sonra kiloyu.',
    'Isınma: ilk bileşik harekette 2 hafif set (çalışma kilosunun %50’si × 10, %75’i × 5).',
    'Dinlenme: bileşikte 2-3 dk, izolasyonda 60-90 sn.',
    'İsteğe bağlı hareketler ana liste bittikten sonra. Belde sızı olursa bırak.' ]],
  ['Deload', [
    '8, 16 ve 24. haftalarda set sayısı yarıya, her set RIR3, failure yok.',
    'Aradan dönünce ilk 2-3 seans RIR2, failure yok.' ]],
  ['Alet ve kayıt', [
    'Smith: bar ağırlığı sayılmaz, sadece plaka yazılır.',
    'Lat Pulldown: geniş ve nötr tutuşun rakamları birbiriyle kıyaslanmaz.',
    'Hammer curl: iki kolun toplam tekrarı yazılır.',
    'Alet değişirse o gün ayrı kaydedilir, kıyaslanmaz.',
    'Her hareket için tek alet: lateral cable, calf seated makinede, leg extension tek bacak.' ]],
  ['Kardiyo', [
    'Yürüme bandı %10 eğim, ~4.5 km/h. 20 dk ile başla, her hafta +5 dk, 30 dk’ya çık. Push ve Pull günlerinden sonra, bacak gününden sonra yok.',
    'OFF günleri 25-30 dk tempolu düz yürüyüş.',
    'Günlük 8.000-10.000 adım. Haftada 150+ dk orta tempo.' ]],
  ['Beslenme', [
    'Kalori ~2400 kcal (başlangıç). Protein 150-160 g/gün, alt sınır 145 g.',
    'Haftada 3-4 sabah aç karnına tartıl. Ortalama haftada 0.3-0.5 kg düşüyorsa doğru. 2 hafta değişmiyorsa 150-200 kcal azalt.' ]],
  ['Sağlık', [
    'Bel çevresi hedefi 94 cm’in altı. Ayda bir ölçü al.',
    'Uyku 7-9 saat. Antrenman sonrası 5 dk esneme: kalça önü, göğüs, hamstring.',
    'Back extension ve leg press’te bel ağrısı olursa hareketi bırak.' ]],
];

/* Dose tiers. haftalik: fractional sets per week; gunluk: per session. Editable in the app. */
const KADEME = [
  { k: 0, ad: 'Uyarı yok', kisa: 'Yok', renk: '#6d6870' },
  { k: 1, ad: 'Koruma dozu', kisa: 'Koruma', renk: '#6fb1e8' },
  { k: 2, ad: 'Verimli uyarı', kisa: 'Verimli', renk: '#f2a33a' },
  { k: 3, ad: 'Güçlü uyarı', kisa: 'Güçlü', renk: '#ef6f86' },
  { k: 4, ad: 'Çok güçlü uyarı', kisa: 'Çok güçlü', renk: '#c4253a' },
  { k: 5, ad: 'Aşırı yüklenme', kisa: 'Aşırı', renk: '#9350e0' },
];
const AYAR = {
  esikH: [0.5, 4, 9, 13, 20],
  esikG: [0.25, 1.5, 3.5, 5.5, 11],
  dinlenB: 150,
  dinlenI: 75,
  ses: true,
  belHedef: 94,
};
const OLCULER = [
  ['kilo', 'Kilo', 'kg'],
  ['bel', 'Bel', 'cm'],
  ['boyun', 'Boyun', 'cm'],
  ['omuz', 'Omuz', 'cm'],
  ['gogus', 'Göğüs', 'cm'],
  ['kol', 'Kol', 'cm'],
  ['bacak', 'Bacak', 'cm'],
];

if (typeof module !== 'undefined')
  module.exports = { KASLAR, KAS, GRUPLAR, HAREKETLER, PROGRAM, KURALLAR, KADEME, AYAR, OLCULER };
