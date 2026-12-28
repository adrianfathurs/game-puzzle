# WonderPlay Kids — Puzzle & Quiz Game

A cheerful, tactile game hub for children aged 4–9, built with **React + TypeScript + Vite + Tailwind CSS**, following the *WonderPlay Kids* design system (`wonderplay_kids_design_system.md`) and the Stitch HTML mockups in this folder.

> All artwork (Ollie the owl mascot, the four puzzle pictures, and card illustrations) is **original SVG art** created for this project — no licensed characters are used, so the game is safe to publish openly.

## Games

1. **Picture Puzzle** — tap two tiles to swap them, snap the picture before the timer runs out (`/setup` → `/play` → `/results`)
2. **True or False Quiz** — 10 silly facts, streak multiplier, 3-minute clock (`/quiz` → `/results`)

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

## Project structure

```
src/
├── assets/art/        Original SVG artwork (mascot, puzzle pictures, card art)
├── components/        Presentational components (max ~50 lines each)
│   ├── ui/            ToyButton, IconButton, PillBadge, Icon — design-system primitives
│   ├── hub/           Main hub header/cards/footer
│   ├── setup/         Theme/grid/timer pickers + live preview
│   ├── puzzle/        HUD, board, tile, guide, mascot tip, peek modal
│   ├── quiz/          HUD, fact card, answer buttons
│   └── results/       Celebration card, star rating, confetti, score panel
├── context/           GameSessionContext — carries settings & results between screens
├── data/              Puzzle themes, grid/timer options, quiz facts
├── hooks/             usePuzzleGame, usePuzzleRound, useQuizGame, useCountdown
├── lib/               Pure logic: puzzle rules, scoring, formatting (unit-testable)
├── pages/             One file per screen (thin — they compose components)
└── types/             Shared domain types
```

**SOLID notes:** logic lives in pure functions (`lib/`) and focused hooks; pages stay thin; UI primitives are open for extension via props (variants) without modification; screens depend on the small `PuzzleTheme`/`GameResult` abstractions rather than each other.

## Deploying to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push.

The site is served under `/<repo-name>/`, so `vite.config.ts` sets `base: '/game-puzzle/'`. **If your repository has a different name, update `base` to `/<your-repo-name>/`** and push again.

Routing uses `HashRouter`, so deep links work on GitHub Pages without server rewrites.
