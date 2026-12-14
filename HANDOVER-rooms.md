# Handover: build the rooms and the playable game from STORY.md

You are turning an approved story into a **playable mobile investigation game**. The story, every object, every clue and every line of French text are already written. Your job is to **build the four rooms, their atmosphere and visible clues, and the game logic that connects them**, faithfully.

## 1. Read these first (in this folder)

| File | What it is | How to use it |
|---|---|---|
| `STORY.md` | **The spec.** Cast, rooms, furniture tables with grid positions, clue tables with exact French card text, progression chart, hints, finale, and "Notes for the room builder". | Follow it exactly. Copy French text **verbatim** (accents, « », typography). If something is impossible, make the smallest change and list it in your report. |
| `mockups/iso-diorama/index.html` | **The approved look and engine.** An isometric cut-away diorama in SVG, phone landscape (844 × 390), 4-way rotation, inventory column, map, notebook, clue cards. | Start from this code. Keep its look, layout, controls and coordinate system. |
| `HANDOVER-story.md` | What the story writer was asked to do. | Background only. |
| `index.html` (root) | An older text-only prototype of the same birthday game. | **Do not modify or delete.** Reuse ideas if useful (answer checking without accents, the final reveal animation). |

If the local server is running, the mockup is at `http://127.0.0.1:8765/mockups/iso-diorama/`. Otherwise run `npx http-server -p 8765 -a 127.0.0.1 -c-1` in this folder. Port 8080 is taken on this machine.

## 2. What to build

Put the game in **`game/`** in this folder. The entry point is `game/index.html`.

- **Plain HTML, CSS and JavaScript, no build step, no dependencies, no network.** Use classic `<script>` tags (not ES modules), so the game also works when `index.html` is double-clicked (`file://`). Split the code into a few files so nothing grows huge, for example:
  - `game/engine.js`: projection, rotation, primitives, depth sorting, walls (from the mockup)
  - `game/rooms/salon.js`, `bureau.js`, `cuisine.js`, `cave.js`: one room's data each, following `STORY.md`
  - `game/state.js`: inventory, notes, flags, words, save/load
  - `game/ui.js`: cards, notebook, map, decoder, hints, intro, finale
  - `game/style.css`
- **Data, not code, per room.** Objects keep the mockup's shape: `{id, name, cx, cy, side, parts, wallItem, light, text, note, item, go, ...}`. Extend it with what STORY.md needs: `requires` (an item or a flag), `selectedItem` (the item that must be selected), state variants (`before` and `after` parts), `hint`, and so on. Object behaviour must come from these fields, not from `if (id === "...")` branches scattered through the UI code.
- **Save progress** in `localStorage` (inventory, notes, flags, words, current room), so reloading the page on a phone doesn't lose the game. Add a "Recommencer l'enquête" button in the ⚙ menu that clears it.

## 3. Rooms and atmosphere

Build all four rooms from their `STORY.md` sections: Salon, Bureau, Cuisine and Cave.

For each room:
1. **Walls and floor:**
   - Use the palette hex values from the story.
   - Wall materials (brick, striped wallpaper, whitewashed stone with a band of faience tiles, rough granite) are SVG patterns mapped onto the wall planes, the way the mockup's `patterns()` does it.
   - Floor materials: oak parquet, dark boards, terracotta tomettes, flagstones.
   - Keep the mockup's dark wooden posts, cornice, cut wall tops and floor slab edge.
2. **Furniture:** place every object at the grid position, size and height given in the furniture table, using the mockup's primitives. `(x, y)` is the corner for boxes and the centre for round objects (see the conventions at the top of STORY.md).
3. **Lighting:**
   - One main light and its secondary lights per room, as coloured glows (`light: [x, y, z, colour, radius]`).
   - An ambient tint matching the room.
   - The vignette.
   - Flicker or sway where the story asks for it.
4. **Windows:** each window shows its own scene, drawn inside the window panel with the `W(u, v)` wall helper:
   - Salon: snow, white park, black gate with **one red dot**, amber village lights.
   - Bureau: smooth snow, no tracks.
   - Cuisine: the garden-door glass, with footprints going away.
   - Cave: the barred soupirail with snow.
   - All of them: animated falling snow dots.
5. **Dressing:** add the untappable `decor` items (stockings, rug, faience, garlic, barrels and so on). They make the room feel lived in, but must not compete visually with the clues.

New primitives you will probably need: lying cylinders (barrels on their side, the mould on its side), stairs (stepped boxes), a sphere (globe, bauble), a hanging lamp on a chain, and simple **characters** for the finale (cylinder body and sphere head, about 1.6 tiles tall, with the colour cues from the story). Add them to the engine as generic primitives, not as one-off drawings.

## 4. Clues must be visible

This is the main quality bar. For every row of every "Clues in this room" table, check:
- The "How the player sees it" description is drawn **exactly**:
  - the clock hands at 7:00 with the red ribbon on a still pendulum;
  - the pale ticket scrap with its pulsing ember;
  - the single bigger gold bauble pulsing among the red and white ones;
  - the brass keyhole glint;
  - the yellow telegram with its red band under the green lamp;
  - the red folder on the chair;
  - the 10 wet footprints from the garden door to the cave door;
  - the white note under the flour jar;
  - the tin mould on the shelf;
  - the boots with their snow caps, puddle, red wool line and rolled paper;
  - the warm strip of light under the cellier door.
- Each clue reads at phone size (844 × 390). A pulse, glint or contrast cue makes it findable **without** a ✦ marker. The mockup's ✦ markers are **not** used in the game.
- Each clue is visible in the **default view** (N and W walls). Objects against S and E walls use the mockup's ghosting when those walls are in front.
- **Tap targets are at least about 40 × 40 CSS px on a phone.** For small objects (bauble, keyhole, ticket, note, footprints), add an invisible enlarged hit area around them.
- **State changes after use** are drawn, as listed in "Notes for the room builder": the bauble opened and dull, the paper and ember gone, doors shown open, the telegram, note and rolled paper removed, the mould moved and lying on its side.

## 5. Game logic (all specified in STORY.md)

- **Intro card** on first start (story section 3.1).
- **Tapping objects:** a card shows the name and the French text. Notes are added to the 📓 notebook and items go into the 6 inventory slots with their emoji. Never add the same thing twice.
- **Using an item:**
  - Tap a slot to select it (gold border, as in the mockup), then tap the target object.
  - Doors also open automatically if the right key is in the inventory. A key leaves the inventory once its door is open.
  - The oil lamp reacts **only** while 📜 is selected.
  - The mould gives the cave key only if 📜 is in the inventory.
- **Locked doors and rooms:** the 🗺 map shows 🔒 until a room is opened. You cannot travel to a locked room from the map either.
- **Decoder:** tapping ✉️ in the inventory opens it, with a slider « Reculer de : 0–25 » and the decoded line updating live.
- **Reading against the light:** using 📜 on the lamp shows the note with the 9 pricked letters glowing amber in order (the letters in brackets in STORY.md), and a brief lamp flash.
- **Ticket halves:**
  - When both halves are held, they merge into 🎟️ in a single slot.
  - Tapping 🎟️ shows the reconstituted ticket.
  - If the right half is found first, keep it until the left one arrives.
- **Notebook:**
  - It lists the notes and the three word inputs (Mot I, II, III), each enabled when its condition in the "Word inputs" table is met.
  - Answers are checked without accents, spaces or capitals.
  - Use the exact wrong-answer text and the exact success toasts.
- **Hints:** a 💡 on the relevant card or in the notebook gives 2 progressive hints per puzzle, using the story's text.
- **Ending:**
  - When Mot III is accepted, play the clock chime (WebAudio, generated, about 7 soft strokes) and show the toast.
  - The Salon gets a ✦ on the map.
  - Entering the Salon applies **all** the finale changes (candles lit, pendulum swinging, coffret and charlotte on the side table, characters, open kitchen door).
  - Then show the reveal text, the three words one by one, and the final line.
- **Optional sounds:** fire, wind, drip, as listed in the story. Off by default or very quiet, with a toggle in ⚙. Generate them; do not ship audio files.

## 6. Mobile requirements

- **Landscape phone first:** full screen when `max-height ≤ 520px`, as in the mockup. Keep the "Tournez votre téléphone" overlay in portrait.
- On desktop, keep the phone frame.
- Use `viewport-fit=cover` and respect the safe areas (`env(safe-area-inset-*)`) so the UI clears the notch.
- **Text:** no text under about 14 CSS px on a phone, and cards must fit the screen without scrolling where possible. Long cards, such as the statements, may scroll inside the card.
- **Performance:**
  - Re-render a room's SVG only on a state or rotation change; run animations in CSS.
  - The game must stay smooth on a mid-range phone, so keep particle counts small (snow: about 30 dots per window).
- Touch only: no hover-dependent features. Hover may still add a highlight on desktop.

## 7. Known limits of the mockup engine (fix or work around)

- **Depth sorting** is per object centre, then per part. Large objects next to each other can overlap wrongly in some rotations. Check all four rotations of every room and adjust (split big objects, tune keys).
- `shade()` only accepts 6-digit hex colours.
- `face` parts use a world normal `n` to hide back faces. Give a normal to every detail drawn on a furniture face (dial, ribbon, ember, keyhole), so it doesn't show through from behind.
- Wall items appear only on a wall that is currently visible (back wall), which is correct. Doors on S or E walls are reached by their floor arrows, which must stay visible in every view.
- The mockup's `render()` has a leftover unused variable. Clean the code as you move it.

## 8. Process

1. **Build the Salon completely first:** atmosphere, all objects, all clues, state changes and logic for the bauble key and the ticket.
2. Screenshot it in all 4 rotations at 844 × 390 and check each clue against section 4. Fix what's wrong.
3. Then build the Bureau, the Cuisine, the Cave and the finale, checking each room the same way.
4. **Play the whole game through** following STORY.md section 3.4 step by step. Also play one different order: Cuisine before Bureau, right ticket half before the left one. Make sure no order gets stuck and nothing is duplicated.
5. Check for errors in the browser console (there must be none) and reload mid-game to test the save.

## 9. Done when

- `game/index.html` runs from the local server and by double-click, in a phone-landscape viewport.
- All 4 rooms match STORY.md: every listed object is present, positioned and coloured as specified; every clue is visible; and every French text is verbatim.
- The full progression (21 steps) and an alternative order both reach the finale. All three words are accepted, and so are the variants without accents or capitals.
- The finale shows all its changes and the reveal ends with « Affaire classée. Joyeux anniversaire, détective ! ».
- There are no console errors, and progress survives a reload.
- Your report contains:
  - screenshots of each room (default view), one rotated view, a clue card, the decoder, the lamp reading and the finale;
  - any deviation from STORY.md, and why;
  - any readability problem you couldn't solve.
