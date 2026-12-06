/* The name matcher: free text of a lifter to a move id. Run: node test/isim.test.mjs */
import { bul, sade } from '../src/isim.js';
import { HAREKETLER } from '../src/veri.js';

const OK = [
  ['BB bench', 'bench_bb'], ['Bench press', 'bench_bb'], ['bench pres', 'bench_bb'], ['Barbell Bench Press', 'bench_bb'], ['düz bench', 'bench_bb'], ['Bench', 'bench_bb'],
  ['DB press', 'bench_db'], ['dumbbell bench press', 'bench_db'], ['Dambıl bench', 'bench_db'], ['db bench press 4x10', 'bench_db'],
  ['göğüs press', 'chest_press'], ['Chest press', 'chest_press'], ['gogus pres makine', 'chest_press'], ['Göğüs Pres', 'chest_press'],
  ['incline db press', 'incline_db'], ['Eğimli dambıl press', 'incline_db'], ['incline dumbbell press', 'incline_db'], ['Incline Dumbbell Press 3x12', 'incline_db'],
  ['incline bench', 'incline_bb'], ['Eğimli bench press', 'incline_bb'], ['incline barbell press', 'incline_bb'],
  ['incline chest press', 'incline_m'], ['eğimli chest press', 'incline_m'],
  ['decline bench press', 'decline_bb'], ['smith bench press', 'smith_bench'], ['Smith incline press', 'smith_incline'],
  ['pec dec', 'pec_deck'], ['Pec deck', 'pec_deck'], ['pec dek', 'pec_deck'], ['kelebek', 'pec_deck'], ['butterfly', 'pec_deck'], ['pec fly makine', 'pec_deck'],
  ['reverse pec deck', 'ters_pec'], ['ters kelebek', 'ters_pec'], ['Reverse Pec Dec', 'ters_pec'],
  ['kablo crossover', 'cable_fly'], ['Cable fly', 'cable_fly'], ['cable crossover', 'cable_fly'], ['kablo cross over', 'cable_fly'],
  ['alttan kablo crossover', 'cross_alt'], ['low to high cable fly', 'cross_alt'],
  ['dumbbell fly', 'db_fly'], ['Dambıl fly', 'db_fly'], ['db fly', 'db_fly'], ['incline fly', 'incline_fly'], ['eğimli dambıl fly', 'incline_fly'],
  ['dips', 'dips'], ['Dip', 'dips'], ['Paralel bar dips', 'dips'], ['bank dips', 'bench_dips'], ['bench dips', 'bench_dips'], ['Makinede dips', 'dip_m'],
  ['şınav', 'sinav'], ['Push up', 'sinav'], ['pushup', 'sinav'], ['Push-up', 'sinav'], ['diz üstü şınav', 'sinav_diz'], ['dar şınav', 'sinav_dar'], ['eğimli şınav', 'sinav_egim'],
  ['barfiks', 'barfiks'], ['Pull up', 'barfiks'], ['pull-up', 'barfiks'], ['Barfix', 'barfiks'], ['chin up', 'chinup'], ['ters tutuş barfiks', 'chinup'], ['asistli barfiks', 'assist_pull'], ['assisted pull up', 'assist_pull'],
  ['lat pull', 'pulldown'], ['Lat pulldown', 'pulldown'], ['lat pull down', 'pulldown'], ['önden çekiş', 'pulldown'], ['wide grip pulldown', 'pulldown'], ['lat pulldwn', 'pulldown'],
  ['V bar pulldown', 'pulldown_v'], ['dar tutuş pulldown', 'pulldown_v'],
  ['bent over row', 'bb_row'], ['Barbell row', 'bb_row'], ['bb row', 'bb_row'], ['eğilerek row', 'bb_row'], ['halter row', 'bb_row'],
  ['t-bar', 'tbar'], ['T bar row', 'tbar'], ['tbar row', 'tbar'],
  ['cable row', 'cable_row'], ['seated row', 'cable_row'], ['Oturarak kablo row', 'cable_row'], ['kablo row', 'cable_row'], ['low row', 'cable_row'], ['seated cable row', 'cable_row'],
  ['geniş tutuş kablo row', 'row_genis'], ['wide grip cable row', 'row_genis'],
  ['tek kol dambıl row', 'row_db'], ['one arm row', 'row_db'], ['dumbbell row', 'row_db'], ['dambıl row', 'row_db'], ['One Arm Dumbbell Row', 'row_db'],
  ['göğüs destekli row', 'row_m'], ['chest supported row', 'row_m'], ['machine row', 'row_m'],
  ['yatay barfiks', 'inv_row'], ['inverted row', 'inv_row'], ['straight arm pulldown', 'cable_pullover'], ['düz kol pulldown', 'cable_pullover'],
  ['dambıl pullover', 'pullover'], ['pullover', 'pullover'],
  ['back extension', 'back_ext'], ['hyperextension', 'back_ext'], ['bel extension', 'back_ext'],
  ['dambıl shrug', 'shrug'], ['shrug', 'shrug'], ['trapez', 'shrug'], ['barbell shrug', 'shrug_bb'],
  ['deadlift', 'deadlift'], ['dead lift', 'deadlift'], ['Deadlift 5x5', 'deadlift'], ['RDL', 'rdl'], ['Romen deadlift', 'rdl'], ['romanian deadlift', 'rdl'], ['Stiff leg deadlift', 'rdl'],
  ['DB RDL', 'rdl_db'], ['dambıl romen deadlift', 'rdl_db'], ['sumo deadlift', 'sumo_dl'], ['sumo', 'sumo_dl'],
  ['squat', 'squat'], ['Back squat', 'squat'], ['barbell squat', 'squat'], ['bar squat', 'squat'], ['skuat', 'squat'],
  ['goblet squat', 'goblet'], ['front squat', 'front_squat'], ['Hack squat', 'hack_squat'], ['smith squat', 'smith_squat'], ['bulgarian split squat', 'bulgar'], ['Bulgar squat', 'bulgar'],
  ['bacak press', 'leg_press'], ['leg press', 'leg_press'], ['Leg Press 4x12', 'leg_press'], ['bacak pres', 'leg_press'],
  ['lunge', 'lunge'], ['walking lunge', 'lunge'], ['dambıl lunge', 'lunge'], ['ileri adım', 'lunge'], ['geri lunge', 'reverse_lunge'], ['reverse lunge', 'reverse_lunge'],
  ['step up', 'step_up'], ['hip thrust', 'hip_thrust'], ['Hip thrust 4x10', 'hip_thrust'], ['barbell hip thrust', 'hip_thrust'], ['kalça köprüsü', 'kopru'], ['glute bridge', 'kopru'],
  ['leg ext', 'leg_ext'], ['leg extension', 'leg_ext'], ['Bacak extension', 'leg_ext'], ['Leg Extention', 'leg_ext'],
  ['leg curl', 'leg_curl'], ['Seated leg curl', 'leg_curl'], ['yatarak leg curl', 'leg_curl_yat'], ['lying leg curl', 'leg_curl_yat'],
  ['abductor', 'abductor'], ['hip abduction', 'abductor'], ['adductor', 'adductor'], ['iç bacak makinesi', 'adductor'],
  ['good morning', 'good_morning'], ['kettlebell swing', 'kb_swing'], ['kablo kickback', 'kick_kablo'], ['pull through', 'pull_through'], ['nordic curl', 'nordic'],
  ['calf raise', 'calf_m'], ['baldır', 'calf_m'], ['oturarak baldır', 'calf_otur'], ['seated calf raise', 'calf_otur'], ['ayakta baldır', 'calf_db'], ['tek bacak baldır', 'calf_tek'],
  ['omuz pres', 'press'], ['Omuz press', 'press'], ['Shoulder press', 'press'], ['dumbbell shoulder press', 'press'], ['dambıl omuz press', 'press'],
  ['omuz press makinesi', 'omuz_m'], ['shoulder press machine', 'omuz_m'], ['overhead press', 'ohp_bb'], ['OHP', 'ohp_bb'], ['military press', 'ohp_bb'], ['arnold press', 'arnold'], ['smith omuz press', 'smith_ohp'],
  ['lateral raise', 'lateral'], ['yan omuz', 'lateral'], ['dambıl lateral raise', 'lateral'], ['Lateral Raise 3x15', 'lateral'], ['kablo lateral raise', 'cable_lateral'], ['lateral raise makinesi', 'lat_m'],
  ['front raise', 'front_raise'], ['ön omuz', 'front_raise'], ['upright row', 'upright_row'], ['face pull', 'face_pull'], ['facepull', 'face_pull'], ['rear delt fly', 'ters_fly'], ['ters fly', 'ters_fly'], ['dış rotasyon', 'ext_rot'],
  ['bisep', 'curl'], ['bicep curl', 'curl'], ['Dambıl curl', 'curl'], ['dumbbell curl', 'curl'], ['Biceps curl', 'curl'], ['bisep curl', 'curl'],
  ['barbell curl', 'bb_curl'], ['bar curl', 'bb_curl'], ['EZ bar curl', 'ez_curl'], ['ez curl', 'ez_curl'],
  ['hammer curl (dumbbell)', 'hammer'], ['Hammer curl', 'hammer'], ['dambıl hammer curl', 'hammer'], ['halat hammer curl', 'cable_hammer'], ['rope hammer curl', 'cable_hammer'],
  ['preacher curl', 'preacher'], ['scott curl', 'preacher'], ['incline curl', 'incline_curl'], ['eğimli sehpada curl', 'incline_curl'], ['konsantrasyon curl', 'conc_curl'], ['kablo curl', 'cable_curl'], ['cable curl', 'cable_curl'], ['biseps makinesi', 'curl_m'],
  ['bilek curl', 'wrist_curl'], ['wrist curl', 'wrist_curl'], ['ters bilek curl', 'rev_wrist'], ['çiftçi yürüyüşü', 'farmer'], ["farmer's walk", 'farmer'],
  ['trisep ip', 'rope_push'], ['triceps rope pushdown', 'rope_push'], ['ip pushdown', 'rope_push'], ['triceps pushdown', 'pushdown'], ['pushdown', 'pushdown'], ['triseps pushdown', 'pushdown'],
  ['skull crusher', 'skull'], ['skullcrusher', 'skull'], ['kafa kıran', 'skull'], ['lying triceps extension', 'skull'],
  ['overhead triceps extension', 'oh_db'], ['baş üstü triseps', 'oh_db'], ['kablo baş üstü triceps', 'oh_cable'], ['cable overhead triceps extension', 'oh_cable'],
  ['kickback', 'kickback'], ['triceps kickback', 'kickback'], ['close grip bench press', 'close_grip'], ['dar tutuş bench press', 'close_grip'], ['tek kol pushdown', 'pushdown_tek'],
  ['plank', 'plank'], ['Plank 60 sn', 'plank'], ['yan plank', 'yan_plank'], ['side plank', 'yan_plank'], ['mekik', 'mekik'], ['Mekik 3x20', 'mekik'], ['crunch', 'mekik'],
  ['kablo crunch', 'crunch'], ['cable crunch', 'crunch'], ['dead bug', 'deadbug'], ['yatarak bacak kaldırma', 'bacak_kaldir'], ['leg raise', 'bacak_kaldir'],
  ['asılı bacak kaldırma', 'hanging_raise'], ['hanging leg raise', 'hanging_raise'], ['asılı diz çekme', 'hanging_knee'], ['russian twist', 'russian'], ['ab wheel', 'ab_wheel'], ['karın tekeri', 'ab_wheel'],
  ['woodchop', 'wood'], ['pallof press', 'pallof'], ['hollow hold', 'hollow'], ['dambıl yan eğilme', 'yan_egilme'],
  /* the cable and machine moves */
  ['standing cable chest press', 'cable_press'], ['ayakta kablo göğüs press', 'cable_press'], ['cable press', 'cable_press'],
  ['high to low cable fly', 'cross_ust'], ['yukarıdan kablo crossover', 'cross_ust'], ['High-to-low cable fly', 'cross_ust'],
  ['single arm cable fly', 'cable_fly_tek'], ['tek kol kablo fly', 'cable_fly_tek'], ['one arm cable fly', 'cable_fly_tek'],
  ['incline bench cable fly', 'cable_incline_fly'], ['eğimli sehpada kablo fly', 'cable_incline_fly'], ['incline cable fly', 'cable_incline_fly'],
  ['single arm lat pulldown', 'pulldown_tek'], ['tek kol kablo pulldown', 'pulldown_tek'], ['one arm pulldown', 'pulldown_tek'],
  ['underhand lat pulldown', 'pulldown_ters'], ['ters tutuş pulldown', 'pulldown_ters'], ['reverse grip pulldown', 'pulldown_ters'],
  ['single arm cable row', 'row_tek'], ['tek kol kablo row', 'row_tek'], ['one arm cable row', 'row_tek'],
  ['cable shrug', 'cable_shrug'], ['kablo shrug', 'cable_shrug'], ['kablo omuz silkme', 'cable_shrug'],
  ['cable front raise', 'cable_front'], ['kablo front raise', 'cable_front'], ['kablo ön kaldırma', 'cable_front'],
  ['cable reverse fly', 'cable_ters_fly'], ['kablo ters fly', 'cable_ters_fly'], ['cable rear delt fly', 'cable_ters_fly'],
  ['cable upright row', 'cable_upright'], ['kablo upright row', 'cable_upright'], ['kablo dik row', 'cable_upright'],
  ['cable y raise', 'cable_y'], ['kablo Y raise', 'cable_y'], ['y raise kablo', 'cable_y'],
  ['bayesian cable curl', 'bayes_curl'], ['arkadan kablo curl', 'bayes_curl'], ['bayesian curl', 'bayes_curl'],
  ['cable preacher curl', 'cable_preacher'], ['kablo preacher curl', 'cable_preacher'], ['kablo scott curl', 'cable_preacher'],
  ['high cable curl', 'cable_curl_ust'], ['yüksek kablo curl', 'cable_curl_ust'], ['cable overhead curl', 'cable_curl_ust'],
  ['cable reverse curl', 'cable_ters_curl'], ['kablo ters curl', 'cable_ters_curl'], ['kablo reverse curl', 'cable_ters_curl'],
  ['cable triceps kickback', 'cable_kickback'], ['kablo triceps kickback', 'cable_kickback'], ['cable tricep kickback', 'cable_kickback'],
  ['cross-body cable triceps extension', 'cross_tri'], ['çapraz kablo triceps', 'cross_tri'], ['cross body triceps extension', 'cross_tri'],
  ['cable wrist curl', 'cable_bilek'], ['kablo bilek curl', 'cable_bilek'], ['kablo wrist curl', 'cable_bilek'],
  ['standing cable hip abduction', 'cable_abduct'], ['ayakta kablo kalça açma', 'cable_abduct'], ['cable hip abduction', 'cable_abduct'],
  ['standing cable hip adduction', 'cable_adduct'], ['ayakta kablo iç bacak', 'cable_adduct'], ['cable hip adduction', 'cable_adduct'],
  ['cable romanian deadlift', 'cable_rdl'], ['kablo Romen deadlift', 'cable_rdl'], ['kablo rdl', 'cable_rdl'],
  ['cable goblet squat', 'cable_squat'], ['kablo goblet squat', 'cable_squat'], ['cable squat', 'cable_squat'],
  ['cable side bend', 'cable_yan'], ['kablo yan eğilme', 'cable_yan'], ['kablo yana eğilme', 'cable_yan'],
  ['low-to-high cable woodchop', 'wood_alt'], ['alttan yukarı woodchop', 'wood_alt'], ['low to high woodchop', 'wood_alt'],
  ['decline chest press machine', 'decline_m'], ['decline chest press makinesi', 'decline_m'], ['decline makine press', 'decline_m'],
  ['iso-lateral chest press', 'iso_press'], ['tek kol chest press makinesi', 'iso_press'], ['iso lateral press', 'iso_press'],
  ['machine lat pulldown', 'pulldown_m'], ['pulldown makinesi', 'pulldown_m'], ['lat pulldown machine', 'pulldown_m'],
  ['seated row machine', 'row_otur_m'], ['oturarak row makinesi', 'row_otur_m'], ['seated machine row', 'row_otur_m'],
  ['chest supported T-bar row', 'tbar_m'], ['T-bar row makinesi', 'tbar_m'], ['tbar makine', 'tbar_m'],
  ['pullover machine', 'pullover_m'], ['pullover makinesi', 'pullover_m'], ['makine pullover', 'pullover_m'],
  ['smith machine row', 'smith_row'], ['smith row', 'smith_row'], ['smith bent over row', 'smith_row'],
  ['smith shrug', 'smith_shrug'], ['smith machine shrug', 'smith_shrug'], ['smith omuz silkme', 'smith_shrug'],
  ['triceps extension machine', 'tri_m'], ['triceps extension makinesi', 'tri_m'], ['triseps makinesi', 'tri_m'],
  ['pendulum squat', 'pendulum'], ['pendulum', 'pendulum'], ['pendulum makine', 'pendulum'],
  ['belt squat', 'belt_squat'], ['kemer squat', 'belt_squat'], ['belt squat makinesi', 'belt_squat'],
  ['smith split squat', 'smith_split'], ['smith machine split squat', 'smith_split'], ['smith bulgar', 'smith_split'],
  ['standing leg curl machine', 'leg_curl_ayak'], ['ayakta leg curl', 'leg_curl_ayak'], ['ayakta hamstring curl', 'leg_curl_ayak'],
  ['glute ham raise', 'ghd'], ['GHD', 'ghd'], ['glute ham developer', 'ghd'],
  ['back extension machine', 'back_ext_m'], ['bel makinesi', 'back_ext_m'], ['lower back machine', 'back_ext_m'],
  ['smith machine calf raise', 'smith_calf'], ['smith baldır', 'smith_calf'], ['smith calf raise', 'smith_calf'],
  ['smith machine hip thrust', 'smith_hip'], ['smith hip thrust', 'smith_hip'], ['smith kalça itiş', 'smith_hip'],
  ['ab crunch machine', 'ab_m'], ['karın makinesi', 'ab_m'], ['ab machine', 'ab_m'],
  ['rotary torso machine', 'rotary_m'], ['gövde döndürme makinesi', 'rotary_m'], ['torso rotation machine', 'rotary_m'],
  ['reverse barbell curl', 'ters_curl'], ['ters tutuş curl', 'ters_curl'], ['reverse curl', 'ters_curl'],
  ['landmine press', 'landmine_press'], ['landmine shoulder press', 'landmine_press'], ['landmine omuz press', 'landmine_press'],
  ['meadows row', 'meadows_row'], ['meadows kürek', 'meadows_row'], ['meadow row', 'meadows_row'],
  ['pendlay row', 'pendlay'], ['pendlay', 'pendlay'], ['pendlay kürek', 'pendlay'],
  ['seal row', 'seal_row'], ['seal kürek', 'seal_row'], ['chest supported barbell row', 'seal_row'],
  ['spider curl', 'spider_curl'], ['örümcek curl', 'spider_curl'], ['spider dambıl curl', 'spider_curl'],
  ['jm press', 'jm_press'], ['JM press', 'jm_press'], ['jm bench', 'jm_press'],
  ['decline sit-up', 'decline_situp'], ['eğimli sehpada mekik', 'decline_situp'], ['decline mekik', 'decline_situp'],
  ['incline dumbbell y raise', 'y_raise'], ['eğimli sehpada Y raise', 'y_raise'], ['incline y raise', 'y_raise'],
  ['reverse hyperextension', 'reverse_hyper'], ['reverse hyper', 'reverse_hyper'], ['ters hiperextension', 'reverse_hyper'],
  /* names from a real uploaded program */
  ['Lateral Raise cable tek kol', 'cable_lateral'], ['Reverse Fly rear delt makinesi', 'ters_pec'], ['Inner Thigh adduction makinesi', 'adductor'],
  ['Wide Grip Row plate loaded', 'row_otur_m'], ['Lat Pulldown nötr dar tutuş', 'pulldown_v'], ['Lat Pulldown geniş bar', 'pulldown'],
  ['Seated Calf Raise makine', 'calf_otur'], ['Incline Chest Press makine', 'incline_m'], ['Hip Abduction makine', 'abductor'],
  ['Pallof Press cable her yana', 'pallof'], ['Overhead Cable Extension V-bar', 'oh_cable'], ['Overhead Cable Extension EZ düz bar', 'oh_cable'],
  ['Triceps Pushdown V-bar', 'pushdown'], ['Leg Extension tek bacak', 'leg_ext'], ['Smith Flat Bench', 'smith_bench'], ['Chest Fly Machine', 'pec_deck'],
  ['Shoulder Press Machine', 'omuz_m'], ['Eğimli Sehpada Dambıl Curl', 'incline_curl'], ['45° Back Extension', 'back_ext'], ['Cable Crunch', 'crunch'],
  ['Hammer', 'hammer'], ['Hammer Curl', 'hammer'], ['Reverse Curl', 'ters_curl'], ['Smith Low Incline Press', 'smith_incline'], ['Seated Leg Curl', 'leg_curl'],
  ['Hip Thrust', 'hip_thrust'], ['Face Pull', 'face_pull'], ['Cable Row', 'cable_row'], ['Cable Curl', 'cable_curl'],
  ['wide grip row plate-loaded', 'row_otur_m'], ['wide grip row hammer strength', 'row_otur_m'],
];
const YOK = ['Pazartesi', '4 set 10 tekrar', 'Dinlenme 90 sn', 'Isınma 10 dk', 'Toplam', 'Gün 1 Göğüs', 'Salı', 'Set 1', '12 tekrar x 3', 'Notlar', 'Antrenman A', 'Süre 60 dk', 'Hafta 3', 'Toplam hacim 12000 kg', 'Soğuma ve esneme', 'Göğüs', 'Bacak günü', 'Merhaba'];

let hata = 0;
const yanlis = [];
for (const [m, id] of OK) {
  if (!HAREKETLER[id]) {
    console.log('unknown id in the test: ' + id);
    hata++;
    continue;
  }
  const r = bul(m);
  if (r.id !== id || r.guven < 0.75) yanlis.push(`${m}  ->  ${r.id} ${r.guven} (want ${id})  ${r.adaylar.map((x) => x.id + ' ' + x.guven).join(', ')}`);
}
const oran = 1 - yanlis.length / OK.length;
console.log(`${OK.length} names, ${OK.length - yanlis.length} right (${Math.round(oran * 100)} %)`);
for (const y of yanlis) console.log('  MISS ' + y);
if (OK.length < 150) {
  console.log('too few names');
  hata++;
}
if (oran < 0.95) {
  console.log('under 95 %');
  hata++;
}
for (const m of YOK) {
  const r = bul(m);
  if (r.guven >= 0.6) {
    console.log(`  NOT AN EXERCISE but ${r.guven}: ${m} -> ${r.id}`);
    hata++;
  }
}
console.log(YOK.length + ' non-exercise lines checked');
/* every move can be found by its own name, and sade() is stable */
for (const id in HAREKETLER) {
  const r = bul(HAREKETLER[id].ad);
  if (r.id !== id || r.guven < 0.75) {
    console.log(`  own name not found: ${HAREKETLER[id].ad} -> ${r.id} ${r.guven}`);
    hata++;
  }
  const e = bul(HAREKETLER[id].en);
  if (e.id !== id || e.guven < 0.75) {
    console.log(`  english name not found: ${HAREKETLER[id].en} -> ${e.id} ${e.guven}`);
    hata++;
  }
}
if (sade('İNCLİNE  Press!!') !== 'incline press' || sade('') !== '' || bul('').id !== null) {
  console.log('sade or empty line');
  hata++;
}
console.log(hata ? hata + ' faults' : 'all ok');
process.exit(hata ? 1 : 0);
