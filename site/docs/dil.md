# Languages (src/dil.js)

The app speaks Turkish, English, Spanish, German, Portuguese (Brazil) and French. Turkish is the source text.

## How a text is translated

```js
import { t, sayi, tarih, DIL, YER } from './dil.js';
`<h2>${t('Bu hafta')}</h2>`
t('{n} hareket', { n: g.har.length })          // holes in braces
sayi(82.5)                                       // 82,5 / 82.5 by language
tarih(new Date(), { weekday: 'short' })          // day and month names by language
```

The tables are in `src/dil/<part>.js`, one file per part of the app, each
`export default { en: {...}, es: {...}, de: {...}, pt: {...}, fr: {...} }`, keyed by the exact Turkish text.
A value is a string (with the same `{holes}`) or a function of the values, for plurals and word order:

```js
'{n} hareket': (v) => (v.n === 1 ? '1 exercise' : `${v.n} exercises`),
```

Missing in a language → English → the Turkish itself, so nothing breaks while a table is incomplete.

## Rules

- Wrap every text a person reads: headings, buttons, labels, hints, `aria-label`, `title`, `placeholder`, toasts,
  `alert`/`confirm`, empty states, error messages, share-card text. One `t()` per whole sentence; never glue
  translated pieces into a sentence (word order differs): use holes.
- Never translate what the code compares or stores: ids, hash routes (`#bugun`), data keys, values saved in the log,
  the Turkish words the parsers read (yukle.js, isim.js, yemek.js read Turkish input: leave their word lists alone).
- Names from data are shown through `t()` too: a move's `ad`, a muscle's name, a piece of equipment, a food's `ad`.
  Their translations live in `src/dil/hareket.js` and `src/dil/besin.js` (keyed by the Turkish name).
- Numbers people read go through `sayi()`, dates and day/month names through `tarih()` (or a translated table).
- Units: keep kg/cm for now (lb and inches come later); `kcal` stays.
- A module-level constant holding text is read at load, after the language is chosen, so `t()` there is fine; but
  prefer calling `t()` where the text is shown.
- Tone: short, plain, friendly, second person (informal "du" in German, "tú" in Spanish, "você" in Portuguese,
  "tu" in French). Use the words lifters use in that language ("set", "reps", "press de banca", "Kreuzheben").
- English is the reference for the store: US spelling, natural gym English, not a word-for-word copy.
- A test in a driven browser stays Turkish unless it sets `localStorage['kd-dil']`.
