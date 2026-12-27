# Contributing

## Workflow

1. Branch from `dev` (the default branch): `feat/<topic>`, `fix/<topic>` or `docs/<topic>`.
2. Make your change. Keep one topic per PR.
3. Run the checks that CI runs:

   ```sh
   for f in game/*.js game/rooms/*.js; do node --check "$f"; done
   node scripts/check-i18n.js
   ```

4. Try the game locally:

   ```sh
   npx http-server -p 8765 -a 127.0.0.1 -c-1   # then open http://127.0.0.1:8765/game/
   ```

5. Commit with [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`). A change players can notice also adds its version at the top of [CHANGELOG.md](CHANGELOG.md) (feature = minor, fix = patch); CI checks the format and the order.
6. Open a PR against `dev` with a short description, and a screenshot for UI changes. Merging into `dev` deploys the game to https://enquete.tdouillard.fr.

## Translations

French is the source language: every French text is the key of its translation. When you add or change a French text, add its row `[French, English, German]` in `game/lang-story.js` (interface, story, cast, items, hints, notebook) or `game/lang-rooms.js` (room names, object cards), then run `node scripts/check-i18n.js`.

The puzzles are rebuilt per language in `game/i18n.js` (telegram cipher, pricked letters, the three answers, the ticket). If you change a puzzle, the check verifies that the finale words, the pricked letters, the desk cipher and the note text stay consistent.

## Style

- Plain HTML, CSS and JavaScript, no build step, no dependencies, no network calls, no audio files.
- Code, comments, documentation and commit messages in English. Only the texts shown to players are translated.

## Screenshots

After a visible UI change, refresh the PNGs in `screenshots/`: 1280x800 viewport, English selected on the title screen.
