# Red Snow on Kerdaniel (*Neige rouge sur Kerdaniel*)

An isometric detective game for phones and desktops, written in plain HTML, CSS and JavaScript (no build step, no dependencies, no network).

**Play it:** https://enquete.tdouillard.fr

## Languages

The game is playable in **French** (default), **English** and **German**. Pick the language on the title screen or in the ⚙ settings menu; the choice is saved with the game progress.

French is the source language: every French text is the key of its translation.

| File | Content |
|---|---|
| `game/i18n.js` | `T()` helper, language list, and the language-specific puzzle data (cipher, pricked letters, answers, ticket) |
| `game/lang-story.js` | Interface, story, cast, items, hints and notebook translations |
| `game/lang-rooms.js` | Room names and object card translations |
| `scripts/check-i18n.js` | Checks that every text has an English and a German translation and that the puzzles stay consistent |

When you add or change a French text, add its row `[French, English, German]` in one of the `lang-*.js` files and run:

```sh
node scripts/check-i18n.js
```

The puzzles are rebuilt for each language (the telegram cipher, the letters pricked in Mathieu's note and the three answers), so the game stays solvable in every language. Answers are accepted in any of the three languages, without accents, spaces or capitals.

## Run it locally

Open `game/index.html`, or serve the folder:

```sh
npx http-server -p 8765 -a 127.0.0.1 -c-1
# then open http://127.0.0.1:8765/game/
```

## Project layout

- `game/`: the game itself (this folder is what gets published).
  - `engine.js`: isometric renderer, shapes, characters, walls and floors.
  - `rooms/`: one file per room (living room, study, kitchen, cellar).
  - `story.js`, `state.js`, `ui.js`, `audio.js`: texts, saved state, interface, generated sound.
- `STORY.md`: the story and the specification (cast, rooms, clues, progression, finale).
- `HANDOVER-*.md`: the briefs the game was built from.
- `mockups/`: early visual prototypes.
- `report-screenshots/`: screenshots of the first build.

## Deployment

Every push to the `dev` branch runs `.github/workflows/deploy-pages.yml`: it checks the JavaScript syntax and the translations, then publishes `game/` to GitHub Pages at https://enquete.tdouillard.fr (`game/CNAME`).

## Conventions

Code, comments, documentation and commit messages are written in English. Only the texts shown to players are translated.
