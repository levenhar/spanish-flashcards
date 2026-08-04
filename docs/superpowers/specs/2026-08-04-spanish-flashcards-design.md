# Spanish Flashcard Game — Design Spec

Date: 2026-08-04

## Purpose

Client-only, interactive Spanish vocabulary flashcard web app, restricted to a
strict 262-item vocabulary bank (200 high-frequency words + numbers 1–50 +
12 months). Deployed on Vercel as a static frontend, no backend.

## Architecture

React + Vite. Client-only static bundle. No server, no database, no external
API calls at runtime. Deploy via GitHub repo imported into Vercel (auto-deploy
on push to `main`).

File layout:

```
Spanish/
  src/
    data/vocab.js       # full 262-item list, tagged by category
    components/
      ModeSelect.jsx
      Card.jsx
      ScoreBar.jsx
      Game.jsx          # orchestrates round state
    App.jsx
    main.jsx
  index.html
  package.json
  vite.config.js
  .gitignore
  README.md
  docs/superpowers/specs/  # this file
```

## Data model

`src/data/vocab.js` exports a single flat array, the sole source of truth for
the vocabulary bank (enforces the "strict vocab bank" rule — no vocabulary
introduced outside this list):

```js
export const VOCAB = [
  { es: "Hola", en: "Hello", category: "basics" },
  // ... all 200 words across categories 1-6
  { es: "uno", en: "1", category: "numbers" },
  // ... numbers 1-50, es = Spanish number word, en = digit string
  { es: "enero", en: "January", category: "months" },
  // ... 12 months
];
```

Categories: `basics`, `questions`, `verbs`, `nouns`, `adjectives`,
`prepositions`, `months`, `numbers`. Not used for gameplay logic (no
category filter in v1), only for data organization/readability.

## Game state & flow

State lives in `Game.jsx`:

- `mode`: `'A' | 'B' | 'C'` — chosen once via `ModeSelect`; a "Restart"
  action returns to mode selection.
  - A: Spanish → English (prompt = `es`, answer = `en`)
  - B: English → Spanish (prompt = `en`, answer = `es`)
  - C: Mixed — direction randomized per card
- `current`: the active card object plus resolved `direction` for that card
- `phase`: `'guessing' | 'revealed'`
- `input`: controlled text input value
- `score`: `{ correct, total }`

**Card draw**: fully random — pick a random index from `VOCAB` for each new
card. Repeats allowed (per approved answer; simplest, no shuffle-bag state).

**Turn flow**:
1. Show prompt in a text-frame (`[ CARD: word ]`).
2. User types a guess and submits, or types `flip` (or clicks a Flip
   button) to give up on the card.
3. One attempt per card — on submit, phase moves to `revealed` regardless
   of correctness.
4. Compare guess to answer: trim, lowercase, normalize accents (NFD +
   strip combining marks), and strip `¿ ¡ ? !` punctuation on both sides
   before comparing. `"como"` matches `"cómo"`; `"que"` matches `"¿Qué?"`.
5. Reveal both source word and translation, mark ✓ correct / ✗ incorrect
   (flip always counts as incorrect — no attempt made).
6. Increment `score.total`; increment `score.correct` if correct.
7. User clicks "Next card" to advance; a new random card is drawn and
   `phase` resets to `guessing`.

**Score persistence**: `score` is read from and written to
`localStorage["flashcard-score"]` on every change, so it survives reload/
tab close. A "Reset score" control clears both state and localStorage.

## UI / components

- `ModeSelect`: three buttons (Spanish→English / English→Spanish / Mixed),
  shown on load and after restart.
- `Card`: renders the text-frame prompt, a text input + submit button, and
  a "Flip" button. After reveal, shows both language forms and the ✓/✗
  result, plus "Next card".
- `ScoreBar`: `"Score: N/M correct"` plus a reset-score button, always
  visible during play.
- `App`: mounts `Game`; minimal global CSS — centered layout, monospace
  card frame styling to match the spec's `[ CARD: ___ ]` text-frame look.

No routing, no external UI/component library — plain CSS.

## Error handling / edge cases

- Empty submit is ignored — no phase change, no card advance.
- Guess comparison is whitespace-trimmed, case-insensitive, and
  accent-insensitive.
- If `localStorage` is unavailable (e.g. private browsing) score falls
  back to in-memory only — app must not crash; wrap read/write in
  try/catch.

## Testing

No automated test framework — surface is small and vocabulary is static
data. Verification is manual smoke-testing of the matching logic against
tricky entries (multi-word: `por qué`, punctuated: `¿Qué?` typed as plain
`que`, and multi-token numbers: `treinta y uno`) before calling the
feature done.

## Deployment

1. `git init`, commit project.
2. Create GitHub repo, push.
3. Import repo in Vercel dashboard; Vercel auto-detects Vite, builds with
   default `npm run build` / output `dist/`.
4. Auto-deploy on every push to `main`.
