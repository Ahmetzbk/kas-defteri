# Plan 3 (2026-12-03): faster food logging, voice, and the workout

The user: "kalori kısmını nasıl daha iyi hale getirebiliriz ... besin çeşitliliği ... sesli konuştuğumuzu yazıya dökme ...
genel uygulamayı nasıl daha iyi hale getirebiliriz araştır, planla sonra uygula."

## What the research said (sources in the session's report, mostly reviews and vendor pages)
- Loggers people like (Hevy, Strong): last time's numbers on each set, a rest timer that starts by itself, a plate
  calculator, a generous free tier. We have all of these. Complaints: paywalls, ads, repeated generated workouts.
- Calorie apps: the complaint is logging fatigue (too many taps), ads and paywalled barcode. MacroFactor's strength
  is an expenditure estimated from intake plus the weight trend, checked weekly, changing the target smoothly.
- Voice (Web Speech API): Chrome Android and Safari iOS 14.5+ in a tab; in an iOS home-screen app it may be missing
  (to test on a phone). Audio goes to Google's or Apple's recogniser: say so beside the button.
- Open Food Facts: free product lookup by barcode, CORS allowed, 15 reads a minute per IP, ODbL (credit it).
  BarcodeDetector works on Chrome Android only; elsewhere the number is typed.
- Retention: most users of health apps quit in the first two weeks; fewer taps per day is what we can change.

## Steps
1. Voice in the food input (mine): a microphone button when the browser has speech recognition; spoken numbers
   ("yüz elli gram", "iki yüz ml", "on iki badem") and speech without commas ("iki yumurta bir muz yarım ekmek") are
   read; "350 kcal" is a quick entry. The text lands in the input and the preview shows before anything is added.
2. More foods (Sonnet): 386 → about 650; breakfast, dishes by region, coffee-shop drinks, packaged snacks by kind,
   supplements, more fruit, vegetables, fish and cuts of meat. USDA for plain foods, recipe estimates for dishes.
3. Fewer taps (Opus agent, beslenme.js): copy a meal from yesterday, saved meals, a water button with the day's
   water, barcode lookup (Open Food Facts) saved as an own food.
4. The real expenditure (mine, src/harcama.js): from 2-4 weeks of intake and the weight trend; shown in Vücut and
   Hedefim with "use it as my target"; needs enough logged days and weigh-ins, says so otherwise.
5. The workout (Sonnet, oturum.js): the screen stays on during a workout (Wake Lock); a record is cheered the moment
   the set is done, not only at the end.
6. Check everything (Opus), tests, release, report.
