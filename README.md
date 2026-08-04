# Spanish Flashcards

Client-only interactive Spanish vocabulary flashcard game. Strict 271-item
vocabulary bank: 200+ high-frequency words, numbers 1-50, and the 12 months.

Built with React + Vite, no backend, no build-time or runtime API calls.
Score persists locally via `localStorage`.

## Modes

- **A** — Spanish → English
- **B** — English → Spanish
- **C** — Mixed (direction randomized per card)

Type a translation and submit, or type/click "flip" to reveal the card
without guessing. One attempt per card. Matching is case- and
accent-insensitive, and ignores `¿ ¡ ? !`.

## Development

```
npm install
npm run dev
```

## Build

```
npm run build
npm run preview
```

## Design spec

See [`docs/superpowers/specs/2026-08-04-spanish-flashcards-design.md`](docs/superpowers/specs/2026-08-04-spanish-flashcards-design.md).
