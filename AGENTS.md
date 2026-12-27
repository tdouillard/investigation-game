# AGENTS.md

## Commands
- Install: nothing to install (no dependencies, no build step).
- Run: `npx http-server -p 8765 -a 127.0.0.1 -c-1`, then open http://127.0.0.1:8765/game/ (port 8765)
- Test: no test suite. Before every commit, run the two CI checks:
  - `for f in game/*.js game/rooms/*.js; do node --check "$f"; done`
  - `node scripts/check-i18n.js`
- Lint / format: none configured.

## Stack and layout
- Plain HTML, CSS and JavaScript loaded by `<script>` tags in `game/index.html` (no modules, no bundler). Script order matters.
- `game/` is the published site; `game/CNAME` sets the custom domain `enquete.tdouillard.fr`.
- Rooms are in `game/rooms/`, story texts and room logic in `game/story.js`, UI in `game/ui.js`, isometric rendering in `game/engine.js`, generated audio (Web Audio API) in `game/audio.js`.
- Default branch is `dev`; every push to `dev` deploys to GitHub Pages (`.github/workflows/deploy-pages.yml`).
- `STORY.md` is the story and room spec; it predates the character renaming (the game uses the Guillard family).

## Conventions
- Default branch is `dev`: branch from `dev`, open PRs into `dev` (there is no `main`).
- Conventional Commits, one topic per PR.
- Every change players can notice adds a version at the top of `CHANGELOG.md` in the same commit or PR (feature = minor, fix = patch; docs, CI and internal changes need none). There is no `package.json`: the changelog holds the version.
- No new dependency without a reason in the PR.
- Code, comments, docs and commit messages in English. Only player-facing texts are translated.
- French is the source language: a French text is the key of its translation. When you add or change a French text, add its `[French, English, German]` row in `game/lang-story.js` or `game/lang-rooms.js`, and keep the puzzles in `game/i18n.js` solvable in every language.

## Don't
- Don't remove the Hub badge from the README: it lists the repo on the Hub.
- Don't commit secrets.
- Don't add audio files, external requests or a build step: the game is self-contained. The one exception is the anonymous Stats page-view beacon (`https://stats.tdouillard.fr/s.js` in `game/index.html`): don't add any other.
- Don't delete `game/CNAME`.

## Verification
- After a UI change: refresh `screenshots/` (PNG, 1280x800, English language).
- After a text change: `node scripts/check-i18n.js` reports `OK`.
