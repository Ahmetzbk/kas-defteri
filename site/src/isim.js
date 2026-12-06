/* Free-text exercise name -> move id. For a pasted list or a typed line of a log: "BB bench", "lat pull", "pec dec".
   No dependency. bul(metin) -> { id, guven 0..1, adaylar: [{ id, guven }] }; guven >= 0.75 means accept.
   Steps: sade() folds the text (Turkish letters, punctuation, numbers, spellings of words), every move has a list of
   aliases (Turkish and English, slang, typos), the line is matched to each alias by a weighted token overlap with a light
   edit distance, and the equipment words only break ties (the same equipment helps, another one costs a little). */
import { HAREKETLER } from './veri.js';

const KATLA = { ı: 'i', ö: 'o', ü: 'u', ş: 's', ç: 'c', ğ: 'g', â: 'a', î: 'i', û: 'u', é: 'e', è: 'e', á: 'a', à: 'a', ó: 'o', ú: 'u', í: 'i', ñ: 'n' };
/* phrases that are one word in the gym, joined before the tokens are made */
const BIRLES = [
  [/\bpull ?down\b/g, 'pulldown'], [/\bpush ?down\b/g, 'pushdown'], [/\bpress ?down\b/g, 'pushdown'], [/\bpull ?over\b/g, 'pullover'],
  [/\bpec?k? ?de(c|ck|k)\b/g, 'pecdeck'], [/\bdead ?lift\b/g, 'deadlift'], [/\bded ?lift\b/g, 'deadlift'], [/\bhip ?thrust\b/g, 'hipthrust'],
  [/\bt ?bar\b/g, 'tbar'], [/\bpush ?ups?\b/g, 'sinav'], [/\bpull ?ups?\b/g, 'barfiks'], [/\bchin ?ups?\b/g, 'chinup'], [/\bsit ?ups?\b/g, 'mekik'],
  [/\bcross ?over\b/g, 'crossover'], [/\bcross\b/g, 'crossover'], [/\bfransiz pres+\b/g, 'french press'], [/\bface ?pull\b/g, 'facepull'], [/\bover ?head\b/g, 'overhead'], [/\bbas ustu\b/g, 'overhead'],
  [/\bstep ?ups?\b/g, 'stepup'], [/\bwood ?chop\b/g, 'woodchop'], [/\bkick ?back\b/g, 'kickback'], [/\bpull ?through\b/g, 'pullthrough'],
  [/\bone arm\b/g, 'tek kol'], [/\bsingle arm\b/g, 'tek kol'], [/\bone leg\b/g, 'tek bacak'], [/\bsingle leg\b/g, 'tek bacak'],
  [/\bskull ?crushers?\b/g, 'skull'], [/\bgood ?morning\b/g, 'goodmorning'], [/\bhammer curl\b/g, 'hammer curl'],
  [/\bhigh to low\b/g, 'hightolow'], [/\blow to high\b/g, 'lowtohigh'], [/\bplate ?loaded\b/g, 'makine'], [/\bhammer strength\b/g, 'makine'],
  [/\bbar fiks\b/g, 'barfiks'], [/\bbarfix\b/g, 'barfiks'], [/\bdumb ?bell\b/g, 'dambil'], [/\bkettle ?bell\b/g, 'kettlebell'],
];
/* spellings of a word -> one word */
const SOZ = {
  db: 'dambil', dumbbell: 'dambil', dumbbells: 'dambil', dumbell: 'dambil', dumbel: 'dambil', dambill: 'dambil', dambl: 'dambil', dambilli: 'dambil', dambilla: 'dambil',
  bb: 'bar', barbell: 'bar', barbel: 'bar', halter: 'bar', halterle: 'bar', barla: 'bar', olimpik: 'bar',
  makina: 'makine', makinesi: 'makine', makinede: 'makine', machine: 'makine', cable: 'kablo', cabel: 'kablo', kabel: 'kablo', kablolu: 'kablo', kabloda: 'kablo',
  pres: 'press', presi: 'press', benc: 'bench', bench: 'bench', incline: 'incline', egimli: 'incline', decline: 'decline', egimsiz: 'decline',
  bisep: 'biseps', bicep: 'biseps', biceps: 'biseps', bisepsi: 'biseps', trisep: 'triseps', tricep: 'triseps', triceps: 'triseps', trisepsi: 'triseps',
  shoulder: 'omuz', shoulders: 'omuz', chest: 'gogus', leg: 'bacak', legs: 'bacak', kurek: 'row', rowing: 'row', kivirma: 'curl', curls: 'curl',
  extension: 'ext', extensions: 'ext', extention: 'ext', extansiyon: 'ext', ekstansiyon: 'ext', ekstension: 'ext', uzatma: 'ext', flye: 'fly', flyes: 'fly', flies: 'fly',
  reverse: 'ters', rev: 'ters', romanian: 'romen', rumen: 'romen', roman: 'romen', rope: 'ip', halat: 'ip', raises: 'raise', kaldirma: 'raise', kaldirisi: 'raise',
  seated: 'oturarak', standing: 'ayakta', lying: 'yatarak', yatan: 'yatarak', single: 'tek', bulgarian: 'bulgar', squats: 'squat', lunges: 'lunge', dips: 'dip',
  skuat: 'squat', sqat: 'squat', squad: 'squat', abs: 'karin', abdominal: 'karin', front: 'on', pushups: 'sinav',
};
const BOS = new Set(['set', 'sets', 'tekrar', 'rep', 'reps', 'x', 'kg', 'lb', 'sn', 'dk', 'sec', 'min', 'saniye', 'dakika', 'ile', 've', 'the', 'a', 'of', 'with', 'hareketi', 'egzersizi', 'exercise', 'and', 'ya', 'da']);
const EKIPMAN = new Set(['bar', 'dambil', 'makine', 'kablo', 'smith', 'ez', 'kettlebell']);
const BEDEN = new Set(['gogus', 'omuz', 'sirt', 'bacak', 'kol', 'karin', 'kalca']);

/* a long word one or two letters away from a known spelling ("extansion") */
const UZUN = Object.keys(SOZ).filter((x) => x.length >= 7);
const bellek = new Map();
function yakinSoz(x) {
  if (x.length < 7) return x;
  if (!bellek.has(x)) {
    const k = UZUN.find((y) => Math.abs(y.length - x.length) < 2 && uzaklik(x, y) <= (x.length > 8 ? 2 : 1));
    bellek.set(x, k ? SOZ[k] : x);
  }
  return bellek.get(x);
}
/* the folded text: lower case, Turkish letters to plain ones, no punctuation, no numbers */
export function sade(metin) {
  let s = String(metin == null ? '' : metin)
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/[ıöüşçğâîûéèáàóúíñ]/g, (c) => KATLA[c] || c)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  for (const [r, t] of BIRLES) s = s.replace(r, t);
  const t = s
    .split(' ')
    .filter((x) => x && !/^\d/.test(x) && !BOS.has(x))
    .map((x) => SOZ[x] || yakinSoz(x));
  return t.join(' ');
}
const agirlik = (t) => (t === 'ez' ? 1 : EKIPMAN.has(t) ? 0.5 : BEDEN.has(t) ? 0.6 : 1);

/* aliases per move, besides its ad and en (written plain: the folding is applied to them too) */
const AL = {
  squat: 'squat|bar squat|back squat|barbell squat|bb squat|skuat|comelme|halter squat|arka squat',
  goblet: 'goblet squat|goblet|gobble squat|dambil squat|db squat|dumbbell squat|kadeh squat',
  leg_press: 'leg press|bacak press|bacak pres|leg pres|legpress|bacak presi|leg press makine|45 derece leg press',
  bulgar: 'bulgar squat|bulgarian split squat|bulgarian|bulgar|bulgarca|bulgar split squat|split squat bulgar',
  rdl: 'rdl|romen deadlift|romanian deadlift|romen|stiff leg deadlift|stiff deadlift|bar rdl|romen dl|rumen deadlift',
  rdl_db: 'dambil rdl|db rdl|dumbbell rdl|dambil romen deadlift|dumbbell romanian deadlift|dambil rumen',
  hip_thrust: 'hip thrust|bar hip thrust|kalca itis|kalca thrust|glute thrust|barbell hip thrust|hipthrust',
  kopru: 'kalca koprusu|glute bridge|bridge|kopru|kalca kaldirma',
  leg_curl: 'leg curl|bacak curl|seated leg curl|oturarak leg curl|hamstring curl|arka bacak makine|arka bacak curl|bacak kivirma|leg curl makine',
  leg_ext: 'leg extension|leg ext|bacak extension|bacak ext|on bacak makine|bacak acma|quad extension|bacak uzatma|leg extension makine|leg extension tek bacak|tek bacak leg extension|single leg extension',
  calf_m: 'calf raise|baldir|baldir makine|calf machine|makinede baldir|baldir makinesi|calf|baldir kaldirma|standing calf raise machine',
  calf_db: 'dambil baldir|dambilla baldir|standing calf raise|ayakta baldir|dumbbell calf raise|db calf raise|ayakta calf',
  bench_bb: 'bench press|bench|bar bench press|bb bench|barbell bench press|bench pres|flat bench|flat bench press|duz bench|duz bench press|halter bench|bp|bar bench',
  bench_db: 'dambil bench press|db bench|db bench press|dumbbell bench press|dambil press|db press|dumbbell press|dambil gogus press|flat dambil press|duz dambil press|dumbbell chest press|dambil bench',
  chest_press: 'chest press|gogus press|gogus pres|chest press makine|makine gogus press|chest press machine|seated chest press|gogus makine|makinede gogus press|pec press',
  incline_m: 'incline chest press|egimli chest press|egimli gogus press makine|incline press makine|incline machine press|makine incline press|egimli makine press|incline chest press makine',
  sinav: 'sinav|push up|pushup|sinav cekme|sinav cek',
  sinav_diz: 'diz ustu sinav|knee push up|diz sinav|kneeling pushup',
  yer_press: 'yerde dambil press|floor press|yer press|floor dumbbell press|yerde press',
  press: 'dambil omuz press|dumbbell shoulder press|omuz press|omuz pres|shoulder press|db shoulder press|seated dumbbell shoulder press|dambil shoulder press|oturarak omuz press|military press dambil|omuz presi',
  omuz_m: 'omuz press makinesi|shoulder press machine|omuz press makine|makine omuz press|machine shoulder press',
  lateral: 'lateral raise|yan omuz|yan kaldirma|dambil lateral|db lateral raise|lateral|dumbbell lateral raise|yana kaldirma|side raise|lateral kaldirma|lat raise|yan raise|yan acis|yana acis|yanlara acis|omuz yan acis|dambil yan acis',
  pushdown: 'triceps pushdown|triseps pushdown|pushdown|triseps kablo|kablo pushdown|pushdown bar|triseps itis|triseps cubuk|v bar pushdown|kablo triseps',
  oh_db: 'dambil bas ustu triseps|overhead triceps extension|overhead extension|bas ustu triseps|dambil triseps ext|french press dambil|dumbbell overhead triceps|overhead dambil triseps|overhead triseps',
  pulldown: 'lat pulldown|lat pull|lat cekis|onden cekis|kablo cekis|lat makinesi|wide grip pulldown|genis tutus pulldown|lat machine|pulldown bar|lat|lat down|lat pulldown genis bar|lat pulldown wide bar',
  barfiks: 'barfiks|pull up|pullup|barfiks cekme|barfiks cek',
  pullover: 'dambil pullover|dumbbell pullover|pullover',
  row_m: 'goguse destekli row|chest supported row|row makine|makine row|chest supported machine row|goguse dayali row|row makinesi|destekli row|machine row|goguse destekli kurek',
  cable_row: 'kablo row|seated cable row|cable row|oturarak kablo row|seated row|oturarak row|alt kablo kurek|kablo kurek cekis|low row|low cable row|alt row|cable seated row|seated cable',
  row_db: 'tek kol dambil row|one arm row|one arm dumbbell row|dumbbell row|dambil row|tek kol row|db row|single arm row|dambil kurek|tek kol dambil kurek',
  face_pull: 'face pull|yuz cekis|yuze cekis|kablo face pull|rear delt cable|ip face pull',
  ters_fly: 'dambil ters fly|rear delt fly|ters fly|dumbbell reverse fly|reverse fly|arka omuz dambil|rear delt|db reverse fly|bent over reverse fly|arkaya acis|arka acis|arka omuz acis|egilerek acis|egilerek yan acis|egilerek ters fly|arka omuz fly|arka omuz',
  curl: 'dambil curl|dumbbell curl|biseps curl|bisep curl|biceps curl|bisep|biseps|dumbbell biceps curl|db curl|dambil bisep|biseps dambil|alternating dumbbell curl|curl|bicep|dambil biseps curl',
  cable_curl: 'kablo curl|cable curl|kablo bisep|cable biceps curl|kablo biseps',
  plank: 'plank|plank hold|plank tutma',
  deadbug: 'dead bug|deadbug|dead bug karin',
  crunch: 'kablo crunch|cable crunch|kablo karin|kablo mekik|rope crunch',
  incline_db: 'incline dumbbell press|egimli dambil press|incline db press|incline dambil press|incline db|dumbbell incline press|db incline press|ust gogus dambil|egimli db press|incline press dumbbell|incline dambil',
  incline_bb: 'incline bench press|incline bench|egimli bench press|egimli bench|incline barbell press|incline bb press|incline bar press|incline press|egimli press',
  decline_bb: 'decline bench press|decline bench|decline press|alt gogus bench|egimsiz bench',
  smith_bench: 'smith bench press|smith bench|smith machine bench press|smith gogus press|smith makinesi bench press|smith makine bench|smith flat bench|smith flat bench press|smith duz bench',
  smith_incline: 'smith incline press|smith incline|smith egimli press|smith incline bench|smith machine incline press',
  pec_deck: 'pec deck|pecdeck|butterfly|kelebek|pec fly makine|machine fly|makine fly|gogus fly makine|pec deck fly|chest fly machine|kelebek makinesi',
  cable_fly: 'kablo crossover|cable crossover|cable fly|kablo fly|crossover|kablo cross over|cable chest fly|kablo gogus fly',
  cross_alt: 'alttan kablo crossover|low to high cable fly|low cable fly|alt crossover|alttan crossover|low cable crossover|kablo fly alttan|upper chest cable fly|ust gogus kablo fly|low to high crossover',
  db_fly: 'dambil fly|dumbbell fly|dumbbell chest fly|db fly|dambil kanat acma|dambil gogus fly|flat fly|duz dambil fly|chest fly',
  incline_fly: 'incline dumbbell fly|incline fly|egimli dambil fly|incline db fly|egimli fly',
  dips: 'dips|dip|parallel bar dips|paralel bar dips|chest dips|dips gogus|dip bar|dips barlarda|bar dips|dipping',
  bench_dips: 'bank dips|bench dips|sehpa dips|sandalye dips|triceps bench dips|bench dip|sehpada dips|chair dips|bank dip',
  sinav_dar: 'dar sinav|close grip push up|diamond push up|elmas sinav|dar tutus sinav|dar el sinav|triceps sinav',
  sinav_egim: 'egimli sinav|incline push up|incline pushup|yuksek sinav|sehpada sinav|elleri yuksekte sinav|incline sinav',
  bb_row: 'barbell row|bb row|bent over row|bent over barbell row|barbell bent over row|bar row|halter row|egilerek row|egilerek kurek cekis|bar kurek|bent row|barbell kurek|yatay bar row|bent over',
  tbar: 'tbar|tbar row|tbar kurek|landmine row|t bar row',
  pulldown_v: 'v bar pulldown|vbar pulldown|close grip pulldown|dar tutus pulldown|v tutus pulldown|dar pulldown|v handle pulldown|close grip lat pulldown|dar lat pulldown|notr pulldown',
  row_genis: 'genis tutus kablo row|wide grip cable row|wide cable row|genis kablo row|genis row|wide grip row|genis tutus row|upper back cable row|ust sirt kablo row',
  inv_row: 'yatay barfiks|inverted row|australian pull up|australian pullup|body row|bodyweight row|ters row|yatay barfiks cekme|vucut row',
  chinup: 'chin up|chinup|ters tutus barfiks|ters barfiks|supine barfiks|chin up barfiks',
  assist_pull: 'asistli barfiks|assisted pull up|assisted pullup|assist barfiks|asistli barfiks makinesi|barfiks makinesi|assisted chin up|destekli barfiks|asistli barfiks makine|assist pull up',
  cable_pullover: 'kablo pullover|cable pullover|straight arm pulldown|duz kol pulldown|straight arm lat pulldown|duz kol kablo|duz kol lat|lat pullover kablo',
  back_ext: 'back extension|back ext|hyperextension|hiperextension|hyper extension|bel extension|bel ext|bel kaldirma|roman chair|roman sandalye|hyperekstansiyon',
  shrug: 'dambil shrug|dumbbell shrug|shrug|trapez dambil|db shrug|trapez shrug|omuz silkme|trapez',
  shrug_bb: 'bar shrug|barbell shrug|barla shrug|bb shrug|trapez bar|halter shrug',
  ters_pec: 'reverse pec deck|reverse fly makine|ters kelebek|rear delt machine|rear delt fly machine|arka omuz makine|makine ters fly|reverse butterfly|ters fly makine',
  deadlift: 'deadlift|deadlift bar|conventional deadlift|bar deadlift|yerden kaldirma|barbell deadlift|dl',
  sumo_dl: 'sumo deadlift|sumo|sumo dl|sumo deadlift bar',
  ohp_bb: 'overhead press|ohp|barbell overhead press|military press|bar omuz press|standing overhead press|ayakta omuz press|ayakta bar omuz press|shoulder press bar|barbell shoulder press|bb shoulder press|strict press|bar overhead press',
  smith_ohp: 'smith omuz press|smith shoulder press|smith machine shoulder press|smith makine omuz press|smith overhead press|smith press omuz',
  arnold: 'arnold press|arnold|arnold dambil press|arnold shoulder press',
  front_raise: 'front raise|dambil front raise|on kaldirma|dumbbell front raise|on omuz|front kaldirma|onden kaldirma|on kaldirma dambil|plate front raise|one acis|on acis|onden acis|omuz on acis|db front raise|onde kaldirma|on raise',
  cable_lateral: 'kablo lateral raise|cable lateral raise|kablo lateral|cable lateral|kablo yan kaldirma|kablo yan omuz|tek kol kablo lateral',
  lat_m: 'lateral raise makinesi|lateral raise machine|lateral machine|yan omuz makinesi|makine lateral raise|lateral makine|makinede lateral',
  upright_row: 'upright row|upright|dik row|bar upright row|ez upright row|dik kurek|dik cekis|dikey row',
  ext_rot: 'dis rotasyon|external rotation|kablo dis rotasyon|cable external rotation|rotator|rotator cuff|dis rotasyon kablo|rotator manset',
  bb_curl: 'bar curl|barbell curl|bb curl|barla curl|halter curl|bar biseps|barbell biceps curl|barbell biseps|bar bisep|halter bisep|straight bar curl|duz bar curl',
  ez_curl: 'ez bar curl|ez curl|ez bar bisep|ez bar|ez bar biseps|z bar curl|ez barla curl|z curl|kivrik bar curl',
  hammer: 'dambil hammer curl|hammer curl|hammer|hammer curl dambil|hammer curl dumbbell|dumbbell hammer curl|db hammer curl|cekic curl|hammer biseps|hammer bisep',
  incline_curl: 'egimli sehpada curl|incline dumbbell curl|incline curl|incline db curl|egimli dambil curl|egimli curl|incline bench curl|sehpada egimli curl',
  preacher: 'preacher curl|scott curl|preacher|scott bar curl|preacher ez curl|scott|vaiz curl|preacher bar curl|preacher bench curl',
  curl_m: 'makinede biceps curl|biceps curl machine|bicep curl machine|biseps makine|makine biseps|biseps curl makine|machine curl|bisep makinesi|curl makine|curl makinesi',
  conc_curl: 'konsantrasyon curl|concentration curl|konsantre curl|tek kol curl oturarak|konsantrasyon bisep|konsantrasyon',
  cable_hammer: 'halat hammer curl|rope hammer curl|cable hammer curl|kablo hammer curl|kablo hammer|ip hammer curl|rope hammer',
  wrist_curl: 'bilek curl|wrist curl|on kol curl|forearm curl|bilek|on kol|wrist',
  rev_wrist: 'ters bilek curl|reverse wrist curl|ters on kol|reverse forearm curl|ters on kol curl',
  farmer: 'ciftci yuruyusu|farmer walk|farmers walk|farmer carry|farmers carry|farmer|ciftci',
  oh_cable: 'kablo bas ustu triceps|cable overhead triceps extension|overhead cable triceps|overhead cable extension|kablo overhead triseps|kablo triseps overhead|cable triceps overhead|bas ustu kablo triseps|triseps overhead kablo|overhead cable extension ez bar|overhead cable extension duz bar|overhead cable extension v bar',
  skull: 'skull crusher|skullcrusher|lying triceps extension|lying tricep extension|french press|ez skull crusher|kafa kiran|yatarak triseps|yatarak triceps extension|bar skull crusher|triseps skull|lying triseps extension|yatarak triseps extension',
  rope_push: 'ip pushdown|rope pushdown|triseps ip|triceps rope|triceps rope pushdown|halat pushdown|ip triseps|rope triceps pushdown|triceps halat|triseps halat|ipli pushdown|rope pressdown|triseps ip pushdown',
  kickback: 'dambil kickback|triceps kickback|triseps kickback|kickback|db kickback|dumbbell kickback|triseps kick back',
  close_grip: 'dar tutus bench press|close grip bench press|close grip bench|dar bench|close grip|dar tutus bench|cgbp|dar el bench|dar tutus press',
  pushdown_tek: 'tek kol pushdown|single arm pushdown|tek kol kablo pushdown|one arm pushdown|tek kol triseps|single arm triceps pushdown|tek el pushdown',
  dip_m: 'makinede dips|dip machine|dips makinesi|triceps dip machine|seated dip machine|makine dips|dip makinesi|assisted dips',
  front_squat: 'front squat|on squat|onden squat|barbell front squat|bar front squat',
  hack_squat: 'hack squat|hack|hack squat makine|hack makinesi|hack squat machine|reverse hack squat',
  smith_squat: 'smith squat|smith machine squat|smith makinesi squat|smith makine squat|smith squat makine',
  bw_squat: 'vucut agirligi squat|bodyweight squat|air squat|aletsiz squat|bw squat|serbest squat|agirliksiz squat',
  lunge: 'dambil lunge|lunge|walking lunge|yuruyus lunge|dumbbell lunge|db lunge|ileri adim|ileri lunge|dumbbell walking lunge|yuruyen lunge|forward lunge|lung',
  reverse_lunge: 'geri lunge|reverse lunge|geriye lunge|geri adim|backward lunge|geri adim lunge|ters lunge',
  step_up: 'step up|stepup|dambil step up|bank step up|sehpaya cikma|basamak cikma|box step up',
  leg_curl_yat: 'yatarak leg curl|lying leg curl|prone leg curl|yatarak bacak curl|lying hamstring curl|yuzustu leg curl',
  nordic: 'nordic curl|nordic|nordic hamstring curl|nordik curl|nordic hamstring|nordik',
  good_morning: 'good morning|goodmorning|gm|bar good morning|barbell good morning|gunaydin',
  sl_rdl: 'tek bacak romen deadlift|single leg rdl|single leg romanian deadlift|tek bacak rdl|one leg rdl|sl rdl|tek bacak deadlift|single leg deadlift',
  kb_swing: 'kettlebell swing|kb swing|kettlebell|swing|kettle swing|kettlebell sallama',
  kick_kablo: 'kablo kickback|cable kickback|cable glute kickback|kablo glute kickback|glute kickback kablo|kablo kalca geri|kablo kalca|kablo glute|cable glute',
  glute_m: 'makinede glute kickback|glute kickback machine|glute machine|kalca makinesi|glute kickback|makine glute kickback|glute makinesi|kalca makine geri',
  abductor: 'abductor|abduktor|hip abduction|abductor makinesi|abduction|hip abduction machine|bacak acma makine|dis bacak makine|abductor makine|yan kalca makine|abduktor makinesi',
  adductor: 'adductor|adduktor|hip adduction|adductor makinesi|adduction|ic bacak makine|ic bacak|bacak kapama|adductor machine|adduktor makinesi|inner thigh|inner thigh machine|inner thigh adduction|inner thigh adduction makine|hip adduction makine',
  hip_thrust_m: 'hip thrust makinesi|hip thrust machine|hip thrust makine|makine hip thrust|glute drive|kalca itis makine',
  pull_through: 'kablo pull through|cable pull through|pull through|pullthrough|kablo pullthrough|cable pullthrough',
  calf_otur: 'oturarak baldir|seated calf raise|seated calf|oturarak calf raise|seated calf machine|oturarak calf|otur baldir|oturarak baldir makine',
  calf_press: 'leg press baldir|leg press calf raise|leg press calf|bacak press baldir|leg press ile baldir',
  calf_tek: 'tek bacak baldir|single leg calf raise|one leg calf raise|tek ayak baldir|tek bacak calf raise|single calf raise|basamakta baldir',
  yan_plank: 'yan plank|side plank|yandan plank|plank yan',
  mekik: 'mekik|crunch|crunches|floor crunch|karin mekik|situp|karin crunch|yerde mekik|abdominal crunch|ab crunch',
  bacak_kaldir: 'yatarak bacak kaldirma|lying leg raise|leg raise|bacak kaldirma|bacak kaldir|yerde bacak kaldirma|alt karin bacak kaldirma|alt karin|flat leg raise',
  hanging_raise: 'asili bacak kaldirma|hanging leg raise|hanging raise|asili bacak|barda bacak kaldirma|asili leg raise|bar leg raise|barfikste bacak kaldirma|barfiks bacak kaldirma|hanging leg raises',
  hanging_knee: 'asili diz cekme|hanging knee raise|hanging knee|asili diz kaldirma|asili diz|barda diz cekme|knee raise|hanging knee tuck',
  russian: 'russian twist|rus twist|rus donusu|russian|rus bukmesi|twist|dambil russian twist|oturarak twist|karin twist',
  ab_wheel: 'karin tekeri|ab wheel|ab roller|ab wheel rollout|ab roller wheel|tekerlek|wheel rollout|rollout|karin roller',
  wood: 'kablo woodchop|woodchop|cable woodchop|odun kirma|chopper',
  pallof: 'pallof press|pallof|palof press|kablo pallof|anti rotation|pallof pres|pallof press cable her yana|pallof press cable|pallof cable|pallof press her yana',
  hollow: 'hollow hold|hollow body hold|hollow|hollow body|kayik|hollow tutma',
  yan_egilme: 'dambil yan egilme|dumbbell side bend|side bend|yan egilme|yana egilme|dambil side bend|karin yan egilme|yan bukme|dambil yana egilme',
  cable_press: 'kablo gogus press|ayakta kablo press|standing cable chest press|cable chest press|cable press|kablo press|ayakta kablo gogus press|cable standing press',
  cross_ust: 'yukaridan kablo crossover|high to low cable fly|high cable fly|ust crossover|ustten crossover|yukaridan crossover|high to low crossover|alt gogus kablo fly|high to low cable crossover',
  cable_fly_tek: 'tek kol kablo fly|single arm cable fly|one arm cable fly|tek kol crossover|tek kol cable fly|tek el kablo fly',
  cable_incline_fly: 'egimli sehpada kablo fly|incline bench cable fly|incline cable fly|egimli kablo fly|incline kablo fly|egimli kablo crossover',
  pulldown_tek: 'tek kol kablo pulldown|single arm lat pulldown|tek kol pulldown|tek kol lat pulldown|one arm pulldown|single arm pulldown|tek kol lat',
  pulldown_ters: 'ters tutus pulldown|underhand lat pulldown|reverse grip pulldown|underhand pulldown|supine pulldown|ters tutus lat pulldown|ters pulldown|reverse grip lat pulldown',
  row_tek: 'tek kol kablo row|single arm cable row|one arm cable row|tek kol kablo kurek|tek kol cable row',
  cable_shrug: 'kablo shrug|cable shrug|kablo trapez|kablo omuz silkme|cable trap shrug',
  cable_front: 'kablo front raise|cable front raise|kablo on kaldirma|kablo on omuz|cable front|kablo front',
  cable_ters_fly: 'kablo ters fly|cable reverse fly|cable rear delt fly|kablo arka omuz|kablo rear delt fly|kablo arkaya acis',
  cable_upright: 'kablo upright row|cable upright row|kablo dik row|kablo dik cekis|cable upright',
  cable_y: 'kablo y raise|cable y raise|y raise kablo|kablo y|cable y',
  bayes_curl: 'arkadan kablo curl|bayesian cable curl|bayesian curl|bayes curl|bayesian|kablo bayesian curl|arkadan curl|kol arkada kablo curl',
  cable_preacher: 'kablo preacher curl|cable preacher curl|kablo preacher|cable preacher|kablo scott curl',
  cable_curl_ust: 'yuksek kablo curl|high cable curl|kablo curl yuksek|crossover curl|cable overhead curl|kablo omuz hizasi curl',
  cable_ters_curl: 'kablo ters curl|cable reverse curl|kablo ters tutus curl|cable reverse grip curl|kablo reverse curl',
  cable_bilek: 'kablo bilek curl|cable wrist curl|kablo wrist curl|kablo on kol|kablo bilek',
  cable_kickback: 'kablo triceps kickback|cable triceps kickback|kablo triseps kickback|cable tricep kickback|kablo triseps kick back',
  cross_tri: 'capraz kablo triceps|cross body cable triceps extension|cross body triceps extension|capraz kablo triseps|cross body triceps|cross body cable triceps|cross cable triseps',
  cable_abduct: 'ayakta kablo kalca acma|standing cable hip abduction|kablo kalca acma|kablo abduction|cable hip abduction|kablo abduktor|cable abduction|kablo yan kalca',
  cable_adduct: 'ayakta kablo ic bacak|standing cable hip adduction|kablo adduction|cable hip adduction|kablo adduktor|kablo ic bacak|cable adduction',
  cable_rdl: 'kablo romen deadlift|cable romanian deadlift|kablo rdl|cable rdl|kablo romen|cable romanian',
  cable_squat: 'kablo goblet squat|cable goblet squat|kablo squat|cable squat|kablo goblet',
  cable_yan: 'kablo yan egilme|cable side bend|kablo side bend|kablo yana egilme|cable lateral flexion',
  wood_alt: 'alttan yukari woodchop|low to high cable woodchop|low to high woodchop|alttan woodchop|alttan yukari kablo woodchop|low woodchop|kablo alttan woodchop|odun kirma alttan',
  decline_m: 'decline chest press makinesi|decline chest press machine|decline press makine|decline makine press|alt gogus press makine|decline chest press|decline machine',
  iso_press: 'tek kol chest press makinesi|iso lateral chest press|isolateral chest press|iso chest press|tek kol chest press|tek kol gogus press makine|iso lateral press',
  pulldown_m: 'pulldown makinesi|machine lat pulldown|iso lateral pulldown|lat pulldown makine|makine pulldown|plate loaded pulldown|pulldown machine|lat pulldown makinesi|lat pulldown machine',
  row_otur_m: 'oturarak row makinesi|seated row machine|makine seated row|oturarak kurek makine|plate loaded row|wide grip row plate loaded|genis row makine|wide grip row makine|hammer strength row|iso lateral row|seated machine row',
  tbar_m: 'tbar row makinesi|chest supported tbar row|tbar makine|tbar row makine|plate loaded tbar',
  pullover_m: 'pullover makinesi|pullover machine|pullover makine|makine pullover|nautilus pullover',
  smith_row: 'smith row|smith machine row|smith kurek|smith bent over row|smith bar row|smith makine row|smith bb row',
  smith_shrug: 'smith shrug|smith machine shrug|smith trapez|smith omuz silkme|smith makine shrug',
  tri_m: 'triceps extension makinesi|triceps extension machine|triseps makine|triseps makinesi|triceps machine|makine triseps|tricep machine|seated triceps extension machine|triseps ext makine',
  pendulum: 'pendulum squat|pendulum|sarkac squat|pendulum makine|pendulum squat makine',
  belt_squat: 'belt squat|kemer squat|belt squat makine|belt squat makinesi',
  smith_split: 'smith split squat|smith machine split squat|smith bulgar|smith bulgar squat|smith lunge|smith split',
  leg_curl_ayak: 'ayakta leg curl|standing leg curl machine|standing leg curl|ayakta hamstring curl|ayakta bacak curl|ayakta leg curl makine',
  ghd: 'glute ham raise|ghd|glute ham|glute ham developer|gh raise|ghr|hamstring raise|glute ham raise makine',
  back_ext_m: 'bel makinesi|back extension machine|bel makine|bel extension makine|lower back machine|back ext machine|bel kaldirma makinesi|alt sirt makinesi',
  smith_calf: 'smith baldir|smith machine calf raise|smith calf raise|smith calf|smith makine baldir|smith baldir kaldirma',
  smith_hip: 'smith hip thrust|smith machine hip thrust|smith hipthrust|smith kalca itis|smith glute bridge|smith makine hip thrust',
  ab_m: 'karin makinesi|ab crunch machine|ab machine|karin makine|crunch machine|makinede karin|abdominal machine|karin crunch makine|ab crunch makine',
  rotary_m: 'govde dondurme makinesi|rotary torso machine|rotary torso|torso rotation|torso rotation machine|rotary makine|govde dondurme|govde donus makinesi',
  ters_curl: 'reverse curl|reverse barbell curl|ters curl|ters tutus curl|ters tutus bar curl|bar ters curl|reverse bar curl',
  landmine_press: 'landmine press|landmine omuz press|landmine shoulder press|tek kol landmine press',
  meadows_row: 'meadows row|meadow row|meadows kurek|landmine meadows row|meadows',
  pendlay: 'pendlay row|pendlay|pendley row|pendlay kurek|pendlay bar row',
  seal_row: 'seal row|seal kurek|chest supported barbell row|yuzustu bar row|sehpada bar row',
  spider_curl: 'spider curl|spider|orumcek curl|prone incline curl|spider dambil curl|spider db curl',
  jm_press: 'jm press|j m press|jm bench|jm triseps press',
  decline_situp: 'egimli sehpada mekik|decline sit up|decline situp|egimli mekik|decline mekik|decline crunch|egimli sehpa mekik|sehpada mekik',
  y_raise: 'egimli sehpada y raise|incline dumbbell y raise|incline y raise|dambil y raise|db y raise|egimli y raise|y raise dambil|prone y raise',
  reverse_hyper: 'reverse hyper|reverse hyperextension|ters hiperextension|ters hyper|reverse hyperekstansiyon|hyper reverse',
};

/* every alias as tokens with weights, the move it belongs to, and its equipment words */
const TABLO = [];
for (const id in HAREKETLER) {
  const h = HAREKETLER[id];
  const hepsi = new Set([h.ad, h.en, ...(AL[id] || '').split('|')]);
  for (const a of hepsi) {
    const m = sade(a);
    if (!m) continue;
    const t = m.split(' ');
    TABLO.push({ id, m, t, w: t.map(agirlik), e: new Set(t.filter((x) => EKIPMAN.has(x))) });
  }
}

/* edit distance with swapped neighbours counted as one */
function uzaklik(a, b) {
  const n = a.length;
  const m = b.length;
  const d = Array.from({ length: n + 1 }, (_, i) => [i, ...Array(m).fill(0)]);
  for (let j = 1; j <= m; j++) d[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[n][m];
}
/* how alike two words are, 0..1 */
function benzer(a, b) {
  if (a === b) return 1;
  const k = Math.min(a.length, b.length);
  const u = Math.max(a.length, b.length);
  if (k >= 3 && (a.startsWith(b) || b.startsWith(a)) && u - k <= (k >= 4 ? 3 : 1)) return 0.9;
  if (k < 4) return 0;
  const iz = u <= 5 ? 1 : u <= 8 ? 2 : 3;
  const d = uzaklik(a, b);
  return d <= iz ? 1 - (d / u) * 0.8 : 0;
}
/* the overlap of the line with an alias, 0..1 */
function puan(q, wq, A) {
  const cift = [];
  for (let i = 0; i < q.length; i++) for (let j = 0; j < A.t.length; j++) {
    const s = benzer(q[i], A.t[j]);
    if (s > 0) cift.push([s, i, j]);
  }
  cift.sort((x, y) => y[0] - x[0]);
  const ui = new Set();
  const uj = new Set();
  let top = 0;
  let ozel = false;
  for (const [s, i, j] of cift) {
    if (ui.has(i) || uj.has(j)) continue;
    ui.add(i);
    uj.add(j);
    top += s * (wq[i] + A.w[j]);
    if (wq[i] === 1) ozel = true;
  }
  const toplam = wq.reduce((x, y) => x + y, 0) + A.w.reduce((x, y) => x + y, 0);
  /* only equipment or body-part words in common ("göğüs", "dambıl") is not a name */
  return (top / toplam) * (ozel ? 1 : 0.6);
}

export function bul(metin) {
  const m = sade(metin);
  if (!m) return { id: null, guven: 0, adaylar: [] };
  const q = m.split(' ');
  const wq = q.map(agirlik);
  const eq = new Set(q.filter((x) => EKIPMAN.has(x)));
  const en = {};
  for (const A of TABLO) {
    let p = A.m === m ? 1 : puan(q, wq, A);
    /* equipment: another one than the line names costs a little, the same one is already in the overlap */
    if (eq.size && A.e.size && ![...eq].some((x) => A.e.has(x))) p *= 0.85;
    if (p > (en[A.id] || 0)) en[A.id] = p;
  }
  const sira = Object.entries(en)
    .map(([id, g]) => ({ id, guven: Math.round(g * 1000) / 1000 }))
    .filter((x) => x.guven > 0.2)
    .sort((x, y) => y.guven - x.guven || x.id.localeCompare(y.id))
    .slice(0, 4);
  if (!sira.length) return { id: null, guven: 0, adaylar: [] };
  let g = sira[0].guven;
  /* two moves almost as good: not sure which */
  if (sira[1] && g - sira[1].guven < 0.05) g *= 0.9;
  return { id: sira[0].id, guven: Math.round(g * 1000) / 1000, adaylar: sira.map((x) => ({ id: x.id, guven: x.guven })) };
}
