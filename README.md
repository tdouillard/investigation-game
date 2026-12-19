# Red Snow on Kerdaniel (*Neige rouge sur Kerdaniel*)

[![Hub](https://img.shields.io/badge/listed%20on-Hub-5b6cff)](https://hub.tdouillard.fr/)

An isometric detective game for phones, tablets and desktops. Written in plain HTML, CSS and JavaScript: no build step, no dependencies, no network calls.

**Play it:** https://enquete.tdouillard.fr

![Title screen](screenshots/title.jpeg)

*Title screen: pick the language, then read the introduction.*

![Living room](screenshots/living-room.jpeg)

*The living room. Touch objects to examine them, turn the room with the arrows, and use the floor plan button to change rooms.*

![Manor plan](screenshots/map.jpeg)

*The floor plan of Kerdaniel Manor. Touch a room to go there; locked rooms show a 🔒.*

![Settings menu](screenshots/settings.jpeg)

*The ⚙ settings: language, jazz music with a volume slider, and replay or restart.*

## Devices

- **Desktop:** the game fills the browser window, and the scene scales to fit. A ⛶ button in the left column switches to the browser's fullscreen mode.
- **Phones and tablets:** the game fills the screen. Landscape is recommended; phones in portrait see a "turn your phone" prompt.

## Features

- **Investigation in four rooms:** living room, study, kitchen and cellar, laid out as in the manor's floor plan. Examine objects, combine items and piece the clues together.
- **Three languages:** French (default), English and German, selectable on the title screen or in the ⚙ settings. The choice is saved with the game progress.
- **Generated audio, no audio files:** a small jazz combo (switched to a brighter style for the finale) and a clock chime. Both are synthesised with the Web Audio API.
- **Settings:** jazz music on/off, a music volume slider, replay of the introduction and outcome, and restart.
- **Saved progress** in the browser's local storage.

## Languages

French is the source language: every French text is the key of its translation.

| File | Content |
|---|---|
| `game/i18n.js` | `T()` helper, language list, and the language-specific puzzle data (cipher, pricked letters, answers, ticket) |
| `game/lang-story.js` | Interface, story, cast, items, hints and notebook translations |
| `game/lang-rooms.js` | Room names and object card translations |
| `scripts/check-i18n.js` | Checks that every text has an English and a German translation and that the puzzles stay consistent |

When you add or change a French text, add its row `[French, English, German]` in one of the `lang-*.js` files, then run:

```sh
node scripts/check-i18n.js
```

The puzzles are rebuilt for each language (the telegram cipher, the letters pricked in Mathieu's note and the three answers), so the game stays solvable in every language. Answers are accepted in any of the three languages, ignoring accents, spaces and capitals.

## Run it locally

Open `game/index.html` directly, or serve the folder:

```sh
npx http-server -p 8765 -a 127.0.0.1 -c-1
# then open http://127.0.0.1:8765/game/
```

## Project layout

```
game/                 the game itself (this folder is published)
  engine.js           isometric renderer, shapes, characters, walls and floors
  rooms/              one file per room
  story.js            story texts and room logic
  state.js            saved state (inventory, notes, flags, settings)
  ui.js               interface: cards, map, notebook, settings
  audio.js            generated jazz and clock chime
  i18n.js, lang-*.js  translations
scripts/              checks (translations)
screenshots/          screenshots used in this README
STORY.md              story and specification (cast, rooms, clues, progression, finale)
```

## Deployment

Every push to the `dev` branch runs `.github/workflows/deploy-pages.yml`. It checks the JavaScript syntax and the translations, then publishes `game/` to GitHub Pages at https://enquete.tdouillard.fr (see `game/CNAME`).

## Conventions

Code, comments, documentation and commit messages are written in English. Only the texts shown to players are translated.
