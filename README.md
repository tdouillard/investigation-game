# Red Snow on Kerdaniel (*Neige rouge sur Kerdaniel*)

[![Hub](https://img.shields.io/badge/listed%20on-Hub-5b6cff)](https://tdouillard.github.io/hub/)
[![Deploy to GitHub Pages](https://github.com/tdouillard/investigation-game/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/tdouillard/investigation-game/actions/workflows/deploy-pages.yml)

<!-- hub: kind=game icon=search en="Detective game in an isometric manor" fr="Jeu d’enquête dans un manoir en isométrique" de="Detektivspiel in einem isometrischen Herrenhaus" -->

An isometric detective game for phones, tablets and desktops, in French, English and German. Written in plain HTML, CSS and JavaScript: no build step, no dependencies, no network calls except one anonymous page-view count (Stats: no cookies, no IP stored).

**Live:** https://enquete.tdouillard.fr

## Screenshots

| Title screen | The living room |
|---|---|
| ![Title screen](screenshots/title.png) | ![Living room](screenshots/living-room.png) |
| **The people of the manor** | **Map of the manor** |
| ![The people of the manor](screenshots/cast.png) | ![Map of the manor](screenshots/map.png) |
| **Settings** | |
| ![Settings](screenshots/settings.png) | |

Pick the language on the title screen, meet the household, then explore. In a room, touch objects to examine them, turn the room with the arrows and use the floor plan button to change rooms. Locked rooms show a 🔒 on the plan.

## Features

- **Investigation in four rooms:** living room, study, kitchen and cellar, laid out as in the manor's floor plan. Examine objects, combine items and piece the clues together.
- **Three languages:** French (default), English and German, selectable on the title screen or in the ⚙ settings. The choice is saved with the game progress.
- **Generated audio, no audio files:** a small jazz combo (switched to a brighter style for the finale) and a clock chime, both synthesised with the Web Audio API.
- **Settings:** jazz music on/off, a music volume slider, replay of the introduction and outcome, and restart.
- **Saved progress** in the browser's local storage.
- **Any device:** on desktop the scene scales to the window and a ⛶ button switches to fullscreen; on phones and tablets the game fills the screen (landscape recommended, phones in portrait see a "turn your phone" prompt).

## Getting started

### Prerequisites

- A modern browser.
- Node 22+ (only for the local server and the checks).

### Setup

```sh
git clone https://github.com/tdouillard/investigation-game.git
cd investigation-game
```

There is nothing to install.

### Run

Open `game/index.html` directly, or serve the repo:

```sh
npx http-server -p 8765 -a 127.0.0.1 -c-1   # then open http://127.0.0.1:8765/game/
```

### Test

There is no test suite. CI runs these two checks, which you can run locally:

```sh
for f in game/*.js game/rooms/*.js; do node --check "$f"; done   # JavaScript syntax
node scripts/check-i18n.js                                       # translations and puzzles
```

## Languages

French is the source language: every French text is the key of its translation.

| File | Content |
|---|---|
| `game/i18n.js` | `T()` helper, language list, and the language-specific puzzle data (cipher, pricked letters, answers, ticket) |
| `game/lang-story.js` | Interface, story, cast, items, hints and notebook translations |
| `game/lang-rooms.js` | Room names and object card translations |
| `scripts/check-i18n.js` | Checks that every text has an English and a German translation and that the puzzles stay consistent |

When you add or change a French text, add its row `[French, English, German]` in one of the `lang-*.js` files, then run `node scripts/check-i18n.js`.

The puzzles are rebuilt for each language (the telegram cipher, the letters pricked in Mathieu's note and the three answers), so the game stays solvable in every language. Answers are accepted in any of the three languages, ignoring accents, spaces and capitals.

## Project structure

```
game/                 the game itself (this folder is published)
  engine.js           isometric renderer, shapes, characters, walls and floors
  rooms/              one file per room
  story.js            story texts and room logic
  state.js            saved state (inventory, notes, flags, settings)
  ui.js               interface: cards, map, notebook, settings
  audio.js            generated jazz and clock chime
  i18n.js, lang-*.js  translations
  CNAME               custom domain for GitHub Pages
scripts/              checks (translations)
screenshots/          screenshots used in this README
STORY.md              story and room specification
CHANGELOG.md          versions and the changes players can notice
```

[STORY.md](STORY.md) holds the story and room specification: the case, the clues, the progression, room layouts and the finale. It was written before the characters were renamed: the game now features the Guillard family (Thomas, Clarisse, Maxence, Mathieu, Étienne), while STORY.md still uses the original names.

## Deployment

Every push to the `dev` branch runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). It checks the JavaScript syntax and the translations, then publishes `game/` to GitHub Pages at https://enquete.tdouillard.fr (see `game/CNAME`).

## Contributing

1. Create a branch from `dev`: `feat/<topic>` or `fix/<topic>`.
2. The syntax check and `node scripts/check-i18n.js` pass.
3. Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. Open a PR against `dev` with a short description, and a screenshot for UI changes.

Code, comments, documentation and commit messages are written in English. Only the texts shown to players are translated.

Details in [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents: see [AGENTS.md](AGENTS.md).

## License

No license file: all rights reserved by the author.
