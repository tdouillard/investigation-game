# Handover: write the crime scene and the detective's story

You are writing the **story and the crime scene** for a short mobile investigation game. You do not write code.
Another agent will later read your document and build the rooms (furniture, lighting, clues) from it, so your text must be both **atmospheric** and **precise enough to build from**.

## 1. Context

- The game is a birthday present. The player plays it on a phone held sideways in about **5 to 10 minutes**.
- At the end, the player has found **three words**. Together they are the theme of a physical gift the player will receive:
  1. **Décoration**
  2. **Charlotte** (the dessert: a charlotte, made with ladyfingers)
  3. **Marché de Noël**
- The story must never say "your gift is…" before the final reveal. The three words must feel like the natural answer to the mystery, and only make sense as a gift at the very end.
- **Inspiration:** French and English crime fiction ("polar"): Agatha Christie (closed circle of suspects, the drawing-room reveal), Franck Thilliez (dark details, codes, unease), Michel Bussi (a twist that changes the meaning of everything). Tone: a thriller atmosphere, but **kind at heart**. Nobody is really hurt. The final twist is that the "crime" was staged by people who love the player.
- **Language:** all in-game text must be in **French**. Your notes to the next agent can be in English.
- **Season:** mid-December, snow outside, a manor house in Brittany with Christmas decorations.

## 2. What the game looks like (fixed, do not change)

The approved mockup is `mockups/iso-diorama/index.html` (served at `http://127.0.0.1:8765/mockups/iso-diorama/` if the local server is running). Read it before writing.

- Each room is a **cut-away isometric diorama**: the two front walls are removed so you look into the room from above at an angle.
- **The floor is a grid of 8 × 8 tiles.** In world coordinates, `x` goes 0→8 and `y` goes 0→8. The **North wall** is along `y = 0` and the **West wall** is along `x = 0`. In the default view those are the two visible back walls. Wall height is about **4.4 tiles**.
- The player can **rotate the room by 90°** (‹ ›), so the South and East walls can also be seen. Any wall can hold something.
- **Moving between rooms:** via a 🗺 house map, and via red arrows on the floor in front of doors.
- **Interaction:** the player taps an object and a **clue card** opens with a title and 1 to 3 sentences. The tap gives one of three results: a **note** (written in the notebook 📓), an **item** (goes into one of **6 inventory slots**), or flavour text only.
- **Locks:** a room or object can need an item (a key, a lamp) or a code (for example a 3-digit safe).
- **Furniture is built from simple shapes:** boxes, cylinders, cones, flat ellipses (rugs), flat panels on walls (doors, windows, paintings), small dots (ornaments, lights) and animated flames. Light sources make a coloured glow. So describe objects by **shape, size, colour and material**, not by fine detail that cannot be drawn.

## 3. What to write

Write one Markdown file, `STORY.md`, in this folder, with the sections below.

### 3.1 The case (half a page)
- The title of the case (French).
- The setting: the house, the night, the weather, the time.
- The "crime": what apparently happened (for example someone or something has disappeared) and why the detective is here.
- The cast: 4 to 6 characters, each with a name, role, one visual trait and one secret. Mark who lies, who helps, and who staged what.
- **The truth:** what really happened. Give it step by step, so every clue has an author and a reason to be where it is.

### 3.2 The detective's investigation (the narrative)
Tell, in French prose (about 800 to 1,500 words), how a detective walks through the house, notices each clue, and how **each discovery leads to the next one**. This is the "ideal playthrough" written as a short story. Rules:
- Every clue the player needs must appear in this text, in the order it is found.
- Show the **reasoning**: what the detective sees, what is wrong with it, and what it makes them deduce.
- Each of the three words must be obtained by a **small, fair deduction**, not just read on a label. For example: a cipher with a key found elsewhere, a witness contradiction, letters hidden in a letter, a code made of the dates on three objects. One puzzle type per word, all different.
- Keep the whole path solvable in 5 to 10 minutes on a phone. No mental arithmetic beyond simple counting, and no outside knowledge.

### 3.3 Rooms (the part the room-building agent needs most)
Use **3 to 5 rooms** (for example Salon, Bureau, Cuisine, Cave, Grenier). For **each room**, give:

1. **Name** (French) and **one-sentence mood**.
2. **Atmosphere:** the main light source and its colour, the secondary lights, the wall material and colour, the floor material, the outside view (window), and any sounds (optional, for later).
3. **Palette:** 4 to 6 hex colours (walls, floor, wood, accent, light).
4. **Furniture list**, as a table. Every object has:
   - `id` (short, English, lowercase, for example `fireplace`)
   - French display name
   - position: which wall it stands against (N/W/S/E) or "centre", plus approximate tile coordinates (x, y) and footprint (w × d) on the 8 × 8 grid
   - height in tiles
   - shape and material ("tall wooden box with shelves", "stone block with an arched opening")
   - role: `clue`, `item`, `lock`, `door`, `decor` or `red herring`
5. **Clues in this room**, as a table. Every clue has:
   - the object it is on or in
   - **how the player sees it.** It must be visible in the diorama, not just in the text: for example a small red glow, an open drawer, a crooked painting, a footprint in the snow by the window, a bauble of a different colour. Say exactly what changes visually so the next agent can draw it.
   - the exact **French card text** shown on tap (1 to 3 sentences, in the polar tone)
   - what it gives: a note (with the exact notebook line), or an item (name and one emoji)
   - what it **requires**, if anything (an item, a code, another clue found first)
6. **Exits:** the doors (which wall and position) and which room each one leads to, plus any lock.

Also add 2 or 3 `decor` or `red herring` objects per room so the room feels lived in. A red herring must be clearly resolved by its card text, so it never blocks the player.

### 3.4 Progression chart
A short numbered list of the whole path: "1. Salon: tap the clock → note '7 h'. 2. Salon: tap the table → item 'Télégramme'…", ending with the three words. Mark the moment each word is found. Check that no step needs something found later.

### 3.5 Hints
For each puzzle, give 2 progressive hints in French: a gentle nudge, then a near-solution.

### 3.6 Final scene
- The reveal (French, about 150 to 250 words): everyone in one room, the twist (staged by people who love the player), and the three words presented as the theme of the gift.
- Then the final line ("Joyeux anniversaire !" or better).
- Say which room the finale takes place in, and what changes in that room's look for the finale (for example all the candles lit, a wrapped package appears on the table).

## 4. Constraints and checks

- Exactly these three words, with this spelling: **Décoration**, **Charlotte**, **Marché de Noël**. The player's answer is checked without accents, spaces or capitals.
- At most **6 inventory items** in total over the whole game.
- At most about **8 tappable objects per room**, so it stays readable on a phone.
- Every clue must be **visible on screen** and **reachable** in some rotation of its room.
- Nobody dies and nothing is gory. It is suspenseful, but it's a birthday.
- Original story and characters only. Do not reuse plots, names or characters from existing books, films or games. Nods to the genre are fine (the drawing-room reveal, the "it's always the butler" joke).
- The previous prototype (`index.html` in this folder) already uses some ideas you may reuse or replace: a clock stopped on 7 h as the key to a Caesar cipher, four witnesses of whom one lies, a 3-digit safe (code 0-4-2), and red-ink letters seen through a magnifying glass. A notary called Maître Lucien Ravel and the Manoir de Kerdaniel are its setting. You are free to keep or rewrite them.

## 5. Done when

- `STORY.md` exists with every section from part 3.
- A reader could play the game in their head from the progression chart alone.
- Each room section is complete enough that another agent can place every object on the 8 × 8 grid and draw each clue without asking you anything.
- End the document with a short **"Notes for the room builder"** list: anything special to animate (flames, flickering lamp, snow), any object that must change after it is used (open safe, moved rug), and the finale's changes.
