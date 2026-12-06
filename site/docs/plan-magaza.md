# Plan 4 (2026-12-05): a crafted look, English first, the stores

The user: "uygulama ai slop gibi durmamalı ... modern bir tasarım ... applere uygun olsun ... arka plan beyaz oto gelsin
isteyen siyah yapabilsin ... araştırma, rakip analizi sonrası planlama yap ... yayınlamak istiyorum app storlarda! isim
değişikliğine gidebiliriz ... abd başta ... dil seçeneklerini arttırmalıyız."

Research: four Sonnet agents (design, store path, market/names/languages, food data), checked by Opus; an audit of
the current screens (light and dark, 390 px). Unverified points are marked (?).

## 1. What the research says

**Market.** Health & fitness apps: about 3.6 B downloads in 2025, in-app revenue past 4 B USD; the US is over half of
the spending, the UK about 8 % (Sensor Tower). Strength loggers (Hevy, Strong, Fitbod) and food loggers
(MyFitnessPal, MacroFactor, Cronometer, Cal AI) are separate apps and almost all lock something behind a
subscription (Hevy ~24 USD/yr, Strong ~30, Fitbod ~96, MacroFactor ~72, MyFitnessPal ~80; MyFitnessPal's barcode
scanner went paid in 2022 and users still complain). Our gap: **training and food in one free app**, cycles instead
of weekdays, voice food logging, the muscle map, a mascot (none of the big lifting apps has one).

**Look.** The best-rated loggers are flat, quiet and dense: system font, white or grey grounds, one accent, the set
logger as a table, cards only on summaries. "AI slop" tells: gradients, glow, one radius and one heavy weight
everywhere, identical stacked cards, left-border callouts, emoji, decorative colour. Apple HIG: 17 pt body, 11 pt
minimum, 44 pt targets, semantic colours with light and dark variants, one meaning per colour, a tab bar for
navigation only (5 at most on iPhone), Dynamic Type, Reduce Motion.

**Our screens today** (audit): Archivo Expanded 800 on every title and list item; every block a 24 px card with the
same padding; red gradient button with a glow and a second "Başla" in a floating bar that covers content; the
"light" theme keeps a dark red stage on top; red used for data bars (red reads as error); empty red squares for
moves without a picture; a backup nag card on Today; a yellow left-border warning card; website-style footer links
on every screen; food (a daily habit) is not in the tab bar.

**Stores.** Wrap with **Capacitor** (the standard). iOS App Review 4.2 rejects "repackaged websites": we need the app
bundled (no remote URL) plus native features (haptics, reminders, native barcode, voice, later Apple Health).
Required: account deletion in the app (we have `DELETE /api/hesap`, needs a button), a privacy policy URL, privacy
labels, a health disclaimer. Sign in with Apple is **not** required while we only have email + password. In a
Capacitor iOS WebView the service worker does not run (the bundle is offline anyway), Web Speech and BarcodeDetector
are not available there (?): native plugins replace them. No Mac needed: Codemagic builds and signs in the cloud
(free tier about 500 macOS minutes/month (?)) and uploads to TestFlight. Costs: Apple 99 USD/yr (individuals need
no D-U-N-S; Turkish accounts report payment/ID trouble: start early), Google 25 USD once. Google Play rule for new
personal accounts: a **closed test with 12 testers for 14 days** before production; target API 36.

**Name.** "Kas Defteri" stays the Turkish store name (App Store names are set per locale); the English name is new.
App names must be checked in both stores, USPTO/EUIPO and domains before we commit. Avoid bull + energy (Red Bull)
and the crowded words (Iron, Rep, Lift, Forge).

**Languages after English and Turkish:** Spanish (es-MX/es-ES), German, Portuguese (pt-BR), French, then Japanese,
Italian, Korean. The hard part per language is not the UI strings but exercise names, food names and the food
parser. US units: lb, oz, cups, fl oz, ft/in; plate steps 2.5/5 lb.

**Data.** Foods: USDA FoodData Central (CC0; SR Legacy + Foundation + FNDDS portions such as "1 large egg", "1 cup")
for an English table of about 1,500-2,500 foods; Open Food Facts for barcodes only (ODbL: credit it, keep caches on
the device, a generic User-Agent contact). Exercises: free-exercise-db (Unlicense) for English names and steps where
ours lack them. English parser: our own rules ("2 eggs", "a cup of rice", "8 oz steak", "half a", "1/2", plurals).

## 2. The direction

One sentence: **a calm Apple-like app, and a loud athlete mode in the gym.**

- Light by default, following the phone; Dark as a choice (System / Light / Dark in settings). True black in dark.
- The phone's font (`-apple-system, system-ui` = SF Pro on iPhone, Roboto on Android) everywhere; tabular numbers.
  Archivo Expanded only for the athlete moments: the workout screen, a record, the end-of-workout card.
- Accent: the user's red, disciplined (A, "Kor kırmızı": #C8321A light, #FF6B4A dark; both pass 4.5:1). Red only
  on the primary action, the selected tab, progress. Green = done/record. A different red for delete. Data charts in
  neutral ink with the accent for "you". No gradients, no glow, no shadows on cards.
- Grouped lists (12-16 px radius, hairlines) instead of stacked cards; big surfaces only for the mascot and the
  muscle map.
- The workout screen is always dark: a dense set table, 48 px rows, big numbers, one big "Log set" button under the
  thumb, haptics on each set, the rest timer inline.
- Tab bar: Today · Train · Food · Progress · Library (a native-looking bar, not floating, no fake centre button).
  The profile behind the mascot face.

Preview: https://claude.ai/artifact/BfFxMSQcaqiCuj5cPFZzVv (three palettes via Tweaks).

## 3. Phases

- **P0 (the user, now):** Apple Developer + Google Play accounts (identity takes time), pick the name, line up 15-20
  testers for the Play closed test.
- **P1 Design system:** tokens for light/dark/system, the type scale, spacing 4/8, two radii, components (button,
  grouped list, segmented control, sheet, tab bar, set row), an icon set (Lucide, ISC). Theme switch. Screenshots
  at 5 sizes in both themes.
- **P2 Screens, one at a time, before/after for the user:** Today → workout (athlete mode) → Food → Progress →
  Library + exercise page → Program → onboarding → settings/profile. Remove the nag card, the footer links (to
  settings), the empty picture squares.
- **P3 Languages:** every string into `src/dil/<lang>.js`, locale detection + a picker, kg/lb, cm/in, dates and
  week start; English exercise names; the English food table from USDA and the English parser; Turkish stays whole.
- **P4 Store readiness:** Capacitor project, native plugins (haptics, local notifications, barcode, speech), the
  service worker off inside the app, account deletion button, privacy policy + terms + health note in English and
  Turkish, icon/splash, store screenshots and texts (name 30, subtitle 30, keywords 100).
- **P5 Release:** Android closed test 14 days → production; iOS via Codemagic → TestFlight → App Review.
- **P6 More languages:** es, de, pt-BR, fr (then ja, it, ko), each with exercise and food names.

Not decided yet: money (free now; a subscription later means Apple/Google in-app purchase), Apple Health / Health
Connect (after launch), a custom domain for the privacy page.
