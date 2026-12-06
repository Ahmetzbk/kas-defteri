# New cable and machine moves (spec)

Muscle ids (KAS of src/veri.js): 1 üst göğüs, 2 göğüs, 3 ön omuz, 4 yan omuz, 5 arka omuz, 6 biceps, 7 brakialis,
8 triceps uzun, 9 triceps dış, 10 ön kol iç, 11 ön kol dış, 12 üst trapez, 13 orta sırt, 14 kanat, 15 rotator,
16 bel, 17 karın, 18 oblik, 19 serratus, 20 kalça, 21 yan kalça, 22 rectus femoris, 23 ön bacak, 24 arka bacak,
25 iç bacak, 26 baldır, 27 baldır derin.

Each line: id | ad (Turkish, as shown) | en | alet | zor | desen | k | extra fields. The muscle maps are decided; keep them.

## Cable (kablo)
- cable_press | Ayakta kablo göğüs press | Standing cable chest press | kablo | 2 | itis | {2:1, 3:0.5, 9:0.5, 17:0.25} | b:1
- cross_ust | Yukarıdan kablo crossover | High-to-low cable fly | kablo | 2 | fly | {2:1, 3:0.25}
- cable_fly_tek | Tek kol kablo fly | Single-arm cable fly | kablo | 2 | fly | {2:1, 1:0.5, 3:0.25}
- cable_incline_fly | Eğimli sehpada kablo fly | Incline bench cable fly | kablo | 2 | fly | {1:1, 2:0.5, 3:0.5}
- pulldown_tek | Tek kol kablo pulldown | Single-arm lat pulldown | kablo | 1 | ustcekis | {14:1, 13:0.5, 6:0.5, 7:0.25} | b:1
- pulldown_ters | Ters tutuş pulldown | Underhand lat pulldown | kablo | 1 | ustcekis | {14:1, 6:1, 13:0.5, 7:0.5} | b:1
- row_tek | Tek kol kablo row | Single-arm cable row | kablo | 1 | cekis | {14:1, 13:1, 5:0.5, 6:0.5} | b:1
- cable_shrug | Kablo shrug | Cable shrug | kablo | 1 | trapez | {12:1, 13:0.25, 10:0.25}
- cable_front | Kablo front raise | Cable front raise | kablo | 1 | onomuz | {3:1, 4:0.25, 1:0.25}
- cable_ters_fly | Kablo ters fly | Cable reverse fly | kablo | 2 | arkaomuz | {5:1, 13:0.5, 15:0.25}
- cable_upright | Kablo upright row | Cable upright row | kablo | 2 | yan | {4:1, 12:1, 3:0.25} | uzak:['omuz']
- cable_y | Kablo Y raise | Cable Y raise | kablo | 2 | yan | {4:1, 12:0.5, 5:0.25}
- bayes_curl | Arkadan kablo curl | Bayesian cable curl | kablo | 2 | curl | {6:1, 7:0.25}
- cable_preacher | Kablo preacher curl | Cable preacher curl | kablo | 1 | curl | {6:1, 7:0.5}
- cable_curl_ust | Yüksek kablo curl | High cable curl | kablo | 2 | curl | {6:1, 7:0.25}
- cable_ters_curl | Kablo ters curl | Cable reverse curl | kablo | 1 | curl | {7:1, 11:1, 6:0.5}
- cable_kickback | Kablo triceps kickback | Cable triceps kickback | kablo | 1 | triceps | {9:1, 8:0.5}
- cross_tri | Çapraz kablo triceps | Cross-body cable triceps extension | kablo | 2 | triceps | {9:1, 8:0.5}
- cable_bilek | Kablo bilek curl | Cable wrist curl | kablo | 1 | onkol | {10:1}
- cable_abduct | Ayakta kablo kalça açma | Standing cable hip abduction | kablo | 1 | abduktor | {21:1, 20:0.5}
- cable_adduct | Ayakta kablo iç bacak | Standing cable hip adduction | kablo | 1 | adduktor | {25:1}
- cable_rdl | Kablo Romen deadlift | Cable Romanian deadlift | kablo | 2 | kalca | {24:1, 20:1, 16:0.5} | b:1, uzak:['bel']
- cable_squat | Kablo goblet squat | Cable goblet squat | kablo | 1 | squat | {23:1, 20:0.5, 25:0.5, 22:0.25} | b:1, uzak:['diz']
- cable_yan | Kablo yan eğilme | Cable side bend | kablo | 1 | karin | {18:1, 16:0.25}
- wood_alt | Alttan yukarı woodchop | Low-to-high cable woodchop | kablo | 2 | karin | {18:1, 17:0.5, 3:0.25}

## Machine (makine; smith and plate-loaded count as makine)
- decline_m | Decline chest press makinesi | Decline chest press machine | makine | 1 | itis | {2:1, 9:0.5, 3:0.25} | b:1
- iso_press | Tek kol chest press makinesi | Iso-lateral chest press | makine | 1 | itis | {2:1, 1:0.5, 3:0.5, 9:0.5} | b:1
- pulldown_m | Pulldown makinesi | Machine lat pulldown (iso-lateral) | makine | 1 | ustcekis | {14:1, 13:0.5, 6:0.5, 7:0.5} | b:1
- row_otur_m | Oturarak row makinesi | Seated row machine | makine | 1 | cekis | {13:1, 14:1, 5:0.5, 6:0.5} | b:1
- tbar_m | T-bar row makinesi | Chest supported T-bar row | makine | 1 | cekis | {13:1, 14:1, 5:0.5, 6:0.5, 12:0.25} | b:1
- pullover_m | Pullover makinesi | Pullover machine | makine | 1 | ustcekis | {14:1, 19:0.25, 8:0.25}
- smith_row | Smith row | Smith machine row | makine | 2 | cekis | {13:1, 14:1, 5:0.5, 6:0.5, 16:0.25} | b:1
- smith_shrug | Smith shrug | Smith machine shrug | makine | 1 | trapez | {12:1, 10:0.25}
- tri_m | Triceps extension makinesi | Triceps extension machine | makine | 1 | triceps | {8:1, 9:1}
- pendulum | Pendulum squat | Pendulum squat | makine | 2 | squat | {23:1, 20:0.5, 25:0.25} | b:1, uzak:['diz']
- belt_squat | Belt squat | Belt squat | makine | 1 | squat | {23:1, 20:1, 25:0.5} | b:1
- smith_split | Smith split squat | Smith machine split squat | makine | 2 | squat | {23:1, 20:1, 25:0.5} | b:1, uzak:['diz']
- leg_curl_ayak | Ayakta leg curl | Standing leg curl machine | makine | 1 | arkabacak | {24:1, 26:0.25}
- ghd | Glute ham raise | Glute ham raise (GHD) | makine | 3 | arkabacak | {24:1, 20:0.5, 26:0.25} | nv:2
- back_ext_m | Bel makinesi | Back extension machine | makine | 1 | bel | {16:1, 20:0.5, 24:0.25} | uzak:['bel']
- smith_calf | Smith baldır | Smith machine calf raise | makine | 1 | baldir | {26:1, 27:0.5}
- ab_m | Karın makinesi | Ab crunch machine | makine | 1 | karin | {17:1, 18:0.25} | uzak:['bel']
- rotary_m | Gövde döndürme makinesi | Rotary torso machine | makine | 1 | karin | {18:1, 17:0.25} | uzak:['bel']
- smith_hip | Smith hip thrust | Smith machine hip thrust | makine | 1 | kalca | {20:1, 24:0.5, 21:0.25} | b:1

## More (free weight, bodyweight, machine) - popular moves of the big exercise libraries, texts our own
- ters_curl | Ters tutuş curl | Reverse barbell curl | bar | 1 | curl | {7:1, 11:1, 6:0.5}
- landmine_press | Landmine press | Landmine press | bar | 2 | ustitis | {3:1, 1:0.5, 9:0.5, 19:0.25} | b:1
- meadows_row | Meadows row | Meadows row | bar | 2 | cekis | {14:1, 13:1, 5:0.5, 6:0.5} | b:1
- pendlay | Pendlay row | Pendlay row | bar | 3 | cekis | {13:1, 14:1, 5:0.5, 6:0.5, 16:0.5} | b:1, uzak:['bel'], nv:2
- seal_row | Seal row | Seal row | bar | 1 | cekis | {13:1, 14:1, 5:0.5, 6:0.5} | b:1
- spider_curl | Spider curl | Spider curl | dambil | 1 | curl | {6:1, 7:0.25}
- jm_press | JM press | JM press | bar | 3 | triceps | {9:1, 8:0.5, 2:0.25} | nv:2
- db_tri_oh | Dambıl baş üstü triceps | Overhead dumbbell triceps extension | dambil | 1 | triceps | {8:1, 9:0.5}  (skip if an existing move is this one)
- walking_lunge | Yürüyerek lunge | Walking lunge | dambil | 2 | squat | {23:1, 20:1, 25:0.5} | b:1
- decline_situp | Eğimli sehpada mekik | Decline sit-up | vucut | 2 | karin | {17:1, 22:0.25}
- y_raise | Eğimli sehpada Y raise | Incline dumbbell Y raise | dambil | 2 | yan | {4:1, 12:0.5, 5:0.5}
- reverse_hyper | Reverse hyper | Reverse hyperextension | makine | 2 | kalca | {20:1, 24:0.5, 16:0.5}

## Names from a real uploaded program that must match (isim.js; the reader passes bracket hints after the name)
'Lateral Raise cable tek kol' cable_lateral · 'Reverse Fly rear delt makinesi' ters_pec · 'Inner Thigh adduction makinesi' adductor ·
'Wide Grip Row plate loaded' row_otur_m · 'Lat Pulldown nötr dar tutuş' pulldown_v · 'Lat Pulldown geniş bar' pulldown ·
'Seated Calf Raise makine' calf_otur · 'Incline Chest Press makine' incline_m · 'Hip Abduction makine' abductor ·
'Pallof Press cable her yana' pallof · 'Overhead Cable Extension V-bar' oh_cable · 'Overhead Cable Extension EZ düz bar' oh_cable ·
'Triceps Pushdown V-bar' pushdown · 'Leg Extension tek bacak' leg_ext · 'Smith Flat Bench' smith_bench · 'Chest Fly Machine' pec_deck ·
'Shoulder Press Machine' omuz_m · 'Eğimli Sehpada Dambıl Curl' incline_curl · '45° Back Extension' back_ext · 'Cable Crunch' crunch ·
'Hammer' hammer · 'Hammer Curl' hammer · 'Reverse Curl' ters_curl · 'Smith Low Incline Press' smith_incline · 'Seated Leg Curl' leg_curl ·
'Hip Thrust' hip_thrust · 'Face Pull' face_pull · 'Cable Row' cable_row · 'Cable Curl' cable_curl.
('plate loaded', 'plate-loaded', 'hammer strength' are machine words.)
