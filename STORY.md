# STORY.md: « Neige rouge sur Kerdaniel »

Story and room spec for the iso-diorama investigation game (see `mockups/iso-diorama/index.html`).
All in-game text is in French. Notes to the builder are in English.

**Conventions used in this file**
- Grid 8 × 8, `x` 0→8 (west→east), `y` 0→8 (north→south). N wall `y=0`, W wall `x=0`, S wall `y=8`, E wall `x=8`. Wall height 4.4.
- **Boxes:** `(x, y)` is the corner with the smallest x and y, then `w × d`. **Round objects** (cylinders, cones, flat ellipses): `(x, y)` is the centre and `w × d` is the diameter.
- **Wall items** (doors, windows, frames): `wall, from→to along the wall, z bottom→top`. Along N/S walls the range is in `x`, along W/E walls it is in `y`.
- Default view shows the N and W walls. Anything on S/E walls is reached by rotating (‹ ›) or, for doors, by the red floor arrow, which is always visible.
- `tap` = tappable. Untappable dressing does not count toward the ~8 tappables per room.

---

## 3.1 The case

### Title
**Neige rouge sur Kerdaniel**

### Setting
Le manoir de Kerdaniel, sur une colline du Finistère, au-dessus d'un petit village. Le 15 décembre, 22 h. Il neige depuis le matin ; la route est coupée à mi-pente. Toutes les fenêtres du manoir sont éclairées, le sapin clignote, le feu brûle… et il n'y a personne.

### The "crime"
Maître Lucien Ravel, le notaire de la famille, a disparu à 7 h du soir, avec le coffret scellé des Kerdaniel. Avant de disparaître, il a dit : « Trouvez mes trois mots, et vous me trouverez. » Ysolde de Kerdaniel a appelé le détective (le joueur) au secours. Quand le détective arrive, la maison est vide. Un mot est épinglé sur la porte.

**Intro card (shown on start, French):**

> **Manoir de Kerdaniel — 15 décembre, 22 h**
> La neige a coupé la route ; vous finissez à pied. Toutes les fenêtres sont allumées, mais personne ne répond. Sur la porte, un mot épinglé :
> *« Détective, Maître Ravel a disparu ce soir, à l'heure où l'horloge s'est tue. Le coffret scellé de la famille a disparu avec lui. En partant, il a dit : "Trouvez mes trois mots, et vous me trouverez." Nous sommes tous dehors à le chercher. Faites comme chez vous. — Y. de K. »*

### Cast

| Character | Role | Visual trait | Secret | Status |
|---|---|---|---|---|
| **Maître Lucien Ravel** | Family notary, about 60 | Round gold-rimmed glasses, a signet ring that seals red wax | Wrote the whole game. He stopped the clock, coded the telegram and tore the ticket. Then he "vanished" into the cellier behind the cave. | **Staged it** (fake victim) |
| **Ysolde de Kerdaniel** | Lady of the manor, about 75 | Silver chignon, pearl necklace | Came up with the surprise, called the detective, and took the statements. Her note on the door lies: nobody is outside, they are all in the cellier. | **Lies** (kindly), organiser |
| **Firmin** | Butler | White gloves, striped waistcoat | Locked the study, then hid the key in the gold bauble while decorating the tree (a fir needle stayed in the lock). | **Tells the truth**, helps |
| **Annick Le Goff** | Cook | Floury apron, a tall white lace *coiffe bigoudène* she wears only on feast days | Made the dessert, pricked the hidden word into her note with a needle, and put the cave key under the mould. | **Tells the truth**, helps |
| **Arthur Kerdaniel** | Ysolde's great-nephew, 19 | Very long red scarf, never takes it off | Walked to the village Christmas market at 7 h to collect what goes in the coffret. His statement is the one scripted lie. | **Lies** (on purpose, it's his role) |

Running joke: Firmin is the obvious suspect ("c'est toujours le majordome"), and for once he is the most honest person in the house.

### The truth, step by step
1. **The week before:** Ysolde and Ravel plan a surprise for the detective. Each member of the household gets a role. The theme of the surprise will be hidden as three words, and each word is what one accomplice is *really* doing at 7 h. (This is the Bussi twist: the three words were the three alibis all along.)
2. **18 h 15, study:** Ravel writes the coded telegram (Caesar shift 7, see 3.2), signs the key line by hand and leaves it under the green lamp. He hangs his coat on the rack: he never intends to go outside. He tapes a joke label in the empty safe and leaves an empty box, "Dossier K.", sticking out of the archives.
3. **18 h 30, kitchen:** Arthur puts on his snow boots and goes out by the garden door. His red scarf catches on the gate. He walks down to the village Christmas market.
4. **18 h 45, kitchen:** Annick, alone, makes a charlotte. She writes a note to Firmin, pricks nine letters with a needle (C-H-A-R-L-O-T-T-E), and puts the cave key under the tin mould, "comme d'habitude". She leaves the empty ladyfinger tin on the dresser.
5. **19 h 00, salon:** Ravel ties a red ribbon around the pendulum: the clock stops at exactly 7 h. That is the key to his cipher. Ysolde is in her armchair and Firmin is on the stepladder decorating the tree. Firmin locks the study and screws its key into a gold bauble, and a fir needle stays stuck in the lock. Ravel goes down to the cellier.
6. **19 h 05, the market:** Arthur collects a parcel at Chalet n°12 and buys a vin chaud. The receipt ticket is printed "MARCHÉ DE NOËL — Chalet n°12 — 1 vin chaud — 15 déc. — 19 h 05".
7. **19 h 30, kitchen → cave:** Arthur comes back by the garden door and leaves wet boot prints from the door to the cave door. In the cave he leaves his boots at the foot of the stairs. Ravel tears the ticket in two: the right half goes into the boot, and Arthur takes the left half upstairs and lays it on the edge of the hearth, where it singes.
8. **20 h 00, salon:** Ysolde writes everyone's statement into a red folder and leaves it on the chair in the study. Arthur, as scripted, claims he never went out. She phones the detective.
9. **21 h 45:** Everyone (and the coffret, and the charlotte) goes down into the cellier behind the cave. Ravel waited there for an hour (the warm blanket, the thermos, the candle on the barrel). Ysolde pins her note to the front door.
10. **22 h 00:** The detective arrives. When the third word is found (in the cave, a few metres from the cellier door), the family hears it, hurries up the service stairs, and Ravel unties the ribbon: the salon clock starts chiming again. That is the call to the finale.

---

## 3.2 The detective's investigation (ideal playthrough)

> La route s'arrête à mi-pente, avalée par la neige. Vous finissez à pied ; inutile d'allumer la lampe de poche, le manoir de Kerdaniel brille comme un phare. Toutes les fenêtres sont allumées. Et pourtant, quand vous frappez, personne ne répond. Sur la porte, un mot d'Ysolde de Kerdaniel : Maître Ravel a disparu « à l'heure où l'horloge s'est tue », le coffret de la famille avec lui, et tout le monde est dehors à le chercher. *Faites comme chez vous.* Dans un manoir vide, à dix heures du soir, la formule a quelque chose de glaçant.
>
> Le salon vous accueille avec un feu qui crépite pour personne. Le sapin clignote dans l'angle, le lustre est éteint, et près de la cheminée le rocking-chair se balance encore, tout doucement, comme si l'on venait de s'en lever. Vous retenez votre souffle… puis vous sentez le courant d'air qui descend du conduit. C'est lui qui berce le fauteuil. Personne.
>
> Le mot parlait d'une horloge. L'horloge comtoise, contre le mur du fond, indique **7 heures pile**. Elle ne bat plus. Derrière la vitre, un ruban rouge noue le balancier au boîtier. On ne l'a pas laissée s'arrêter : on l'a arrêtée. Sept heures, donc. Quelqu'un tient à ce que vous reteniez ce chiffre.
>
> Au bord de l'âtre, un papier a échappé aux flammes : un ticket roussi, déchiré net en deux. On y lit « MAR… DE N… », « Chalet… », « 15 déc… ». L'autre moitié est ailleurs. Vous l'empochez.
>
> Par la fenêtre, le parc est blanc jusqu'au portail. Sur un barreau, une tache rouge vif. Du sang ? Vous plissez les yeux : un brin de laine rouge, accroché au fer. Au-delà, tout en bas de la colline, les lumières jaunes du village clignotent comme une guirlande.
>
> La porte du bureau de Ravel est fermée à clé. Dans la serrure, quelque chose est resté coincé : **une aiguille de sapin**. Qui ferme une porte avec des aiguilles plein les doigts ? Quelqu'un qui sort de décorer l'arbre. Vous retournez au sapin. Boules rouges, boules blanches… et une seule **boule dorée**, plus grosse, qui accroche la lumière. Elle est bien trop lourde pour du verre. Elle se dévisse. À l'intérieur, une petite clé de laiton : « Bureau ».
>
> Le bureau sent le tabac froid et l'encre. La lampe verte est restée allumée sur le secrétaire, au-dessus d'un télégramme jaune : **« SL WYLTPLY TVA LZA KLJVYHAPVU ZAVW »**. Dessous, de la main de Ravel : *« Reculez chaque lettre d'autant d'heures qu'il en était quand je suis parti. — L. R. »* Ravel est parti quand l'horloge s'est tue : à sept heures. Vous reculez chaque lettre de sept rangs dans l'alphabet. Le S devient L, le L devient E… *LE PREMIER MOT EST DÉCORATION.* **Premier mot : DÉCORATION.**
>
> Sur la chaise du notaire, une chemise rouge : les dépositions, prises par Ysolde elle-même. Ysolde : « À 7 h, j'étais au salon, dans mon fauteuil. » Firmin, le majordome : « À 7 h, j'étais au salon aussi, sur l'escabeau, les mains pleines de guirlandes. » Annick, la cuisinière : « À 7 h, j'étais **seule** dans ma cuisine, les mains dans la crème. » Arthur, le petit-neveu, « qui ne quitte jamais son écharpe rouge », note Ysolde dans la marge : « À 7 h, j'aidais **Annick en cuisine**. Je n'ai pas mis le nez dehors de la soirée. » Seule, dit l'une. Avec elle, dit l'autre. **L'un des deux ment.**
>
> Près de la fenêtre, le portemanteau porte encore le lourd manteau de Ravel, son chapeau, son écharpe grise. Il fait moins cinq dehors ; personne ne s'enfuit sans son manteau. **Ravel n'a pas quitté la maison.** Le coffre-fort bâille, vide, avec une étiquette moqueuse ; fausse piste. Dans les archives, un carton dépasse : « Dossier K. — À n'ouvrir qu'au dessert ». Vide. Vous notez le mot *dessert* sans savoir encore pourquoi.
>
> La cuisine est tiède, cuivrée, déserte. La porte du jardin est mal fermée : un filet d'air glacé, un petit tas de neige sur le carrelage, et dehors une ligne de pas profonds qui file vers le portail… et revient. Sur les tomettes, des **empreintes mouillées** traversent la pièce : de grosses semelles crantées, des bottes de neige, qui contournent la table et s'arrêtent devant la porte basse de la cave. Quelqu'un est sorti ce soir. Arthur jure n'avoir pas mis le nez dehors, et quelqu'un a laissé de la laine rouge au portail.
>
> Sur la table, coincé sous le pot de farine, un billet d'Annick pour Firmin : *« Firmin, la clef de la cave est sous le moule, comme d'habitude. Ne laissez pas Arthur goûter la crème : il en volerait tout le bol. — Annick »*. Le papier est criblé de **minuscules trous**, comme piqué à l'aiguille. Un vieux truc de pensionnat : on pique les lettres d'un message secret, et on le lit à contre-jour. Vous levez le billet vers la **lampe à pétrole** suspendue au-dessus de la table. La lumière passe par neuf points ; neuf lettres s'allument, dans l'ordre : C, H, A, R, L, O, T, T, E. Sur le vaisselier, une boîte de biscuits à la cuillère, vide, confirme qu'on a pâtissé ici ce soir. **Deuxième mot : CHARLOTTE.**
>
> Le billet disait vrai : sous le haut moule en fer-blanc, sur l'étagère, attend une clef de fer. La porte de la cave grince.
>
> En bas, il fait froid comme dans une chapelle. Une bougie brûle sur un tonneau, à côté d'une assiette de miettes. Une chaise, une couverture écossaise encore tiède, un thermos de café : quelqu'un a attendu ici, longtemps. Au fond, sous une lourde porte cloutée, un rai de lumière. Vous collez l'oreille au bois : un froissement, peut-être un rire étouffé… ou le vent dans le soupirail. La porte ne cède pas. Plus tard.
>
> Au pied de l'escalier, une paire de **bottes de neige** s'égoutte dans une flaque. Les semelles crantées de la cuisine. Un brin de laine rouge est pris dans la boucle : Arthur. Dans la tige, un papier roulé : **l'autre moitié du ticket**. Vous rapprochez les deux bords déchirés : « MARCHÉ DE NOËL — Chalet n°12 — 1 vin chaud — 15 déc. — **19 h 05** ». À sept heures du soir, Arthur n'aidait personne en cuisine : il était au marché du village, un vin chaud à la main. Annick disait vrai ; Arthur a menti. **Troisième mot : MARCHÉ DE NOËL.**
>
> Vous n'avez pas le temps de savourer. Au-dessus de vous, à travers les planchers, l'horloge du salon se remet à sonner.

### The three puzzles (one type each)
| Word | Puzzle type | Pieces | Deduction |
|---|---|---|---|
| **Décoration** | Cipher with a key found elsewhere (Caesar) | Clock stopped at 7 h (Salon) + telegram (Bureau) | "As many hours as when I left" = the hour the clock stopped = shift 7 back. |
| **Charlotte** | Letters hidden in a letter (pinholes read against the light) | Annick's note (Cuisine) + hanging oil lamp (Cuisine) | The paper is full of holes, and the lamp's card says its light would go through paper, so hold the note up to it. The 9 lit letters in reading order spell the word. |
| **Marché de Noël** | Witness contradiction, settled by physical evidence and torn halves | Statements (Bureau), wet prints (Cuisine), red wool (Salon window and boots), ticket halves (Salon hearth + Cave boots) | Annick says "alone" and Arthur says "with Annick": one lies. The boots and the red wool point to Arthur. The joined ticket says where he was at 19 h 05 (= 7 h). |

---

## 3.3 Rooms

Map (🗺): `Salon` · `Bureau 🔒` · `Cuisine` · `Cave 🔒`. Bureau is north of the Salon, Cuisine east of the Salon, Cave under the Cuisine.

### Room 1: Le Salon
**Mood:** a Christmas salon, warm and lived-in, where everything is ready for a party and nobody is there.

**Atmosphere**
- Main light: the fireplace, orange `#ff8a2a`, strong glow from the hearth (radius ~230 px as in the mockup).
- Secondary: tree string lights (warm white `#ffe9a0` and red `#ff6040`), standard lamp `#ffd890`, one candle on the side table `#ffb050`. **The chandelier is unlit during the game** (white candles, no flames).
- Walls: oxblood brick with dark wooden posts and cornice (as in the mockup). Floor: honey oak parquet.
- Window: night, falling snow, a white park, a black iron gate with **one red dot** on it, and a row of tiny blinking amber lights low on the horizon (the village market).
- Sounds (optional): crackling fire, a faint wind in the chimney, no ticking clock (the silence matters).

**Palette:** walls `#7a2a22` · mortar `#3b130e` · floor `#b47c4f` · wood `#5a3420` · gold accent `#c9a44c` · firelight `#ff8a2a`

**Furniture**

| id | Nom | Position | H | Shape & material | Role | tap |
|---|---|---|---|---|---|---|
| `clock` | L'horloge comtoise | N wall, (1.0, 0), 0.6 × 0.5 | 3.0 | Tall dark-walnut box (`#5a3420`) with a wider hood box on top; cream dial face; glass case window showing a brass pendulum | clue | yes |
| `fireplace` | La cheminée | N wall, (3.0, 0), 2.2 × 1.1 | 2.4 (breast to 4.4) | Grey stone block with an arched black opening, dark oak mantel at z 2.2, a stone chimney breast (3.4, 0) 1.4 × 0.8 rising to the ceiling; holly garland (green dots, one red) on the mantel | item | yes |
| `stockings` | Les chaussettes | on the mantel front, x 3.3 / 4.1 / 4.9, z 1.7→2.2 | 0.5 | Three small red boxes with white tops hanging from the mantel | decor | no |
| `door_bureau` | Porte du bureau | N wall, x 6.1→7.5, z 0→2.7 | 2.7 | Dark wooden door panel with a brass keyhole | lock / door | yes |
| `bookshelf` | La bibliothèque | W wall, (0, 0.9), 0.62 × 1.8 | 2.9 | Tall wooden box with 4 shelves of coloured book spines (mockup `shelf()` factory) | decor | no |
| `window` | La fenêtre | W wall, y 3.2→4.8, z 1.3→3.2 | — | Window panel with a night gradient, snow dots, a black gate line, one red dot, amber dots on the horizon | clue | yes |
| `tree` | Le sapin | centre (1.4, 6.3), Ø 2.1 | 3.0 | Three stacked green cones on a red pot; **red and white baubles only**, plus **one bigger gold bauble** (radius ~5 px) on the middle tier facing the camera; spiral string lights; gold star on top | item | yes |
| `rocker` | Le rocking-chair | (2.6, 2.9), 0.85 × 1.0 | 1.85 | Mockup `rocker()`: dark wooden frame, cream cushion | red herring | yes |
| `armchair` | Le fauteuil d'Ysolde | (5.3, 1.9), 1.0 × 0.9 | 1.3 | Green velvet box seat (`#2f5a3c`) with high back and two arm boxes, facing the fire | decor | no |
| `rug` | Le tapis | centre (4.3, 4.4), Ø 3.2 | 0 | Flat ellipse, deep red with gold border (two rings) | decor | no |
| `gueridon` | Le guéridon | centre (5.7, 6.0), Ø 1.1 | 0.78 | Round wooden tabletop on a cylinder foot; a cream teacup (tiny cylinder), an open book (pale box), a candle with flame | decor | yes |
| `lamp` | Le lampadaire | centre (7.1, 2.2), Ø 0.4 | 2.15 | Thin black pole, cream cone shade | decor | no |
| `chandelier` | Le lustre | hanging over (4.2, 4.2), z 3.6→4.4 | — | Wrought-iron ring with 6 white candles, **no flames** during the game | decor | no |
| `door_cuisine` | Porte de la cuisine | E wall, y 5.0→6.4, z 0→2.7 | 2.7 | Same door model as `door_bureau`, left ajar (thin warm-yellow gap) | door | yes |

**Clues in this room**

| Object | How the player sees it | Card text (FR) | Gives | Requires |
|---|---|---|---|---|
| `clock` | Dial hands at **7:00** (hour hand down-left, minute hand up). Pendulum does not swing. **A red line (ribbon)** ties the pendulum rod to the case side, visible in the case window. | **L'horloge comtoise.** Elle s'est arrêtée sur 7 heures pile. Derrière la vitre, un ruban rouge noue le balancier au boîtier : on ne l'a pas laissée s'arrêter, on l'a arrêtée. | Note: « L'horloge du salon a été arrêtée exprès sur 7 h. » | — |
| `fireplace` | A small **pale rectangle** on the hearth stone at (3.5, 1.25), with a **glowing orange edge** (one ember dot, pulsing). | **La cheminée.** Au bord de l'âtre, un ticket a échappé aux flammes, roussi et déchiré net en deux. On lit : « MAR… DE N… », « Chalet… », « 15 déc… ». L'autre moitié est ailleurs. | Item: 🎫 **Ticket déchiré (gauche)** | — |
| `window` | The **red dot on the gate** and the **amber lights** on the horizon (both inside the window panel). | **La fenêtre.** Dans la neige, une tache rouge vif sur le portail… pas du sang : un brin de laine rouge, accroché au fer. Tout en bas de la colline, les lumières du village clignotent. | Note: « Laine rouge accrochée au portail. Des lumières en bas, au village. » | — |
| `door_bureau` | Closed door, **brass keyhole glints** (small gold dot that pulses once every ~3 s). | **Porte du bureau.** Fermée à clé. Une aiguille de sapin est restée coincée dans la serrure : celui qui a fermé cette porte avait les mains dans le sapin. | Note: « Une aiguille de sapin dans la serrure du bureau. » | With 🗝️ Clé du bureau: card « La petite clé tourne sans un bruit. » and the door opens. |
| `tree` | Among red and white baubles, **one bigger gold bauble** with a slow pulsing glow (`#ffd24a`). | **Le sapin.** Boules rouges, boules blanches… et une seule boule dorée, bien trop lourde pour du verre. Elle se dévisse : à l'intérieur, une petite clé de laiton étiquetée « Bureau ». | Item: 🗝️ **Clé du bureau** | — |
| `rocker` *(red herring)* | Chair rocks slowly (2-pose loop). | **Le rocking-chair.** Il se balance encore, tout doucement. Votre cœur s'accélère… puis vous sentez le courant d'air qui descend de la cheminée. C'est lui qui le berce : personne ne vient de s'y asseoir. | flavour | — |
| `gueridon` *(decor)* | Candle flame, cup, open book. | **Le guéridon.** Une tasse de thé froid et un roman policier ouvert au dernier chapitre. Quelqu'un voulait connaître le coupable avant vous. | flavour | — |

**Exits**
- N wall, x 6.1→7.5: `door_bureau` → **Bureau**. 🔒 needs 🗝️ Clé du bureau. Red floor arrow at (6.8, 1.4).
- E wall, y 5.0→6.4: `door_cuisine` → **Cuisine** (open). Red floor arrow at (7.2, 5.7) pointing east.

Tappables: 8 (clock, fireplace, window, door_bureau, tree, rocker, gueridon, door_cuisine).

---

### Room 2: Le Bureau
**Mood:** the notary's study, cold and orderly, a green lamp left burning over a message.

**Atmosphere**
- Main light: a green-shaded banker's lamp on the desk, warm pool `#ffe0a0` (radius ~120 px) under a green shade.
- Secondary: cold moonlight from the window `#9fb8e0` (soft glow on the W wall and floor near it).
- Walls: dark green striped wallpaper (mockup `stripe` pattern) with dark wood cornice. Floor: dark oak boards.
- Window: undisturbed snow on the garden, **smooth with no footprints**, snow falling.
- Sounds (optional): a clock-less silence, a faint hum of the lamp, wind on the glass.

**Palette:** walls `#2e4a3c` · stripes `#253d31` · floor `#7a5232` · dark wood `#3a2414` · red folder `#9b1c1c` · lamp `#ffe0a0` · moon `#9fb8e0`

**Furniture**

| id | Nom | Position | H | Shape & material | Role | tap |
|---|---|---|---|---|---|---|
| `desk` | Le secrétaire | (2.55, 2.05), 2.1 × 1.1 | 0.97 (lamp to 1.65) | Mockup desk: two wooden side boxes + top slab; on top: a **yellow telegram** (pale yellow rectangle 0.5 × 0.35 with a thin red band), an inkwell (tiny black cylinder), the green lamp at (4.3, 2.4) | item | yes |
| `chair` | La chaise du notaire | (3.3, 3.3), 0.6 × 0.6 | 1.4 (seat 0.5) | Wooden chair box with back panel on the S side; a **red cardboard folder** (box 0.45 × 0.35 × 0.04, `#9b1c1c`) on the seat | clue | yes |
| `coatrack` | Le portemanteau | centre (0.6, 6.9), Ø 0.6 | 2.3 | Thin dark pole on a cross foot; a **long navy coat** (box 0.5 × 0.2 × 1.2 hanging at z 0.9→2.1), a black top hat (small cylinder) on top, a grey scarf (thin grey box) | clue | yes |
| `safe` | Le coffre-fort | W wall, (0.1, 3.6), 1.0 × 1.0 | 1.2 | Dark grey metal box `#3b3d44`; **door ajar**: the front face drawn as a dark opening with the door panel turned 45° outward; a small white label inside | red herring | yes |
| `window` | La fenêtre | W wall, y 1.0→2.6, z 1.3→3.2 | — | Window panel, snow, smooth white ground, no tracks | decor (clue for reasoning) | yes |
| `archives` | Les archives | N wall, (5.2, 0), 2.4 × 0.6 | 2.8 | Tall dark shelves with rows of beige box files; **one box sticks out 0.25 tiles** with a white label | decor (foreshadow) | yes |
| `globe` | Le globe | centre (6.4, 5.4), Ø 0.5 | 1.1 | Wooden cylinder stand + blue sphere | decor | yes |
| `diploma` | Le diplôme | N wall, x 2.2→3.2, z 2.4→3.2 | — | Gold frame, cream panel | decor | no |
| `armchair_l` | Le fauteuil club | (5.4, 2.4), 0.9 × 0.9 | 1.1 | Brown leather box seat with back | decor | no |
| `rug` | Le tapis | centre (3.8, 4.6), Ø 2.8 | 0 | Flat ellipse, dark green with red border | decor | no |
| `door_salon` | Porte du salon | S wall, x 6.1→7.5, z 0→2.7 | 2.7 | Door panel (visible after rotation) | door | yes |

**Clues in this room**

| Object | How the player sees it | Card text (FR) | Gives | Requires |
|---|---|---|---|---|
| `desk` | **Yellow telegram with a red band** lit by the green lamp; it disappears when taken. | **Le secrétaire.** Sous la lampe verte, un télégramme : « SL WYLTPLY TVA LZA KLJVYHAPVU ZAVW ». Dessous, à l'encre, de la main de Ravel : « Reculez chaque lettre d'autant d'heures qu'il en était quand je suis parti. — L. R. » | Item: ✉️ **Télégramme chiffré** (opens the decoder from the inventory, see notes) | — |
| `chair` | **Red folder** on the seat. | **Les dépositions.** Une chemise rouge, remplie de la main d'Ysolde.<br>— *Ysolde :* « À 7 h, j'étais au salon, dans mon fauteuil. »<br>— *Firmin :* « À 7 h, j'étais au salon aussi, sur l'escabeau, les mains pleines de guirlandes. »<br>— *Annick :* « À 7 h, j'étais seule dans ma cuisine, les mains dans la crème. »<br>— *Arthur (« ne quitte jamais son écharpe rouge ») :* « À 7 h, j'aidais Annick en cuisine. Je n'ai pas mis le nez dehors de la soirée. » | Notes (3 lines): « Ysolde et Firmin : au salon à 7 h. » · « Annick : SEULE en cuisine à 7 h. » · « Arthur (écharpe rouge) : en cuisine AVEC Annick à 7 h, jamais sorti. » | — |
| `coatrack` | Navy coat, hat and grey scarf hanging. | **Le portemanteau.** Le lourd manteau de Ravel, son chapeau, son écharpe grise. Il fait moins cinq dehors : personne ne s'enfuit sans son manteau. Ravel n'a pas quitté la maison. | Note: « Le manteau de Ravel est resté ici : il est encore dans la maison. » | — |
| `safe` *(red herring)* | Door ajar, empty inside, small white label. | **Le coffre-fort.** Ouvert, et vide. Une étiquette de la main de Ravel : « Rien ici. Vraiment rien. Cherchez ailleurs. » Fausse piste, et il le savait. | flavour | — |
| `archives` *(foreshadow)* | One box file sticking out with a white label. | **Les archives.** Des dossiers classés par année. Un carton dépasse : « Dossier K. — À n'ouvrir qu'au dessert ». Il est vide… pour l'instant. | flavour | — |
| `window` | Smooth snow, no tracks. | **La fenêtre.** La neige est lisse sous cette fenêtre, sans une trace. Personne n'est sorti par ici. | flavour | — |
| `globe` | — | **Le globe.** Il est tourné vers la Bretagne. Évidemment. | flavour | — |

**Exits**
- S wall, x 6.1→7.5: `door_salon` → **Salon**. Red floor arrow at (6.8, 7.2) pointing south (visible in the default view).

Tappables: 8 (desk, chair, coatrack, safe, archives, window, globe, door_salon).

---

### Room 3: La Cuisine
**Mood:** a warm copper kitchen, still smelling of cream, left in a hurry with the garden door letting the cold in.

**Atmosphere**
- Main light: the hanging **oil lamp** over the table, warm yellow `#ffd27a` (radius ~150 px, gentle sway).
- Secondary: the cast-iron stove's red-orange glow `#ff6a2a` (low, near the floor), and a **cold blue spill** `#8fb0d8` from the ajar garden door.
- Walls: whitewashed stone (lime cream) with a band of blue-and-white faience tiles behind the stove. Floor: terracotta tiles (tomettes).
- Window: the glazed top of the garden door shows snow, night, and a line of deep footprints going away.
- Sounds (optional): stove ticking, a draught whistling through the garden door, a drip from the tap.

**Palette:** walls `#d9cdb4` · mortar `#b8a888` · floor `#a4502e` · wood `#6b4a2c` · copper `#b87333` · faience `#3a6a9a` · lamp `#ffd27a`

**Furniture**

| id | Nom | Position | H | Shape & material | Role | tap |
|---|---|---|---|---|---|---|
| `stove` | Le fourneau | N wall, (0.8, 0), 1.8 × 1.0 | 1.0 (pipe to 4.4) | Black cast-iron box, a red glow face on the front, a pipe cylinder (Ø 0.24) at (1.2, 0.3) up to the ceiling, a copper kettle (small cylinder) on top | decor | no |
| `faience` | Les carreaux | N wall, x 0.6→2.8, z 1.0→1.8 | — | Flat wall panel, blue-and-white checker | decor | no |
| `shelf_mould` | L'étagère et le moule | N wall shelf, (3.2, 0), 2.4 × 0.4 at z 2.0; **mould** centre (4.6, 0.2) on the shelf | mould 0.35 | Wooden plank; three copper pans hanging under it (copper cylinders z 1.3→1.8); the **mould**: tin cylinder Ø 0.4, light grey `#c8ccd0`, upside down | item | yes |
| `back_door` | La porte du jardin | N wall, x 6.2→7.4, z 0→2.6 | 2.6 | Door panel with a glazed top half (night + snow); **ajar**: a cold-blue strip at the hinge side; a **white snow drift** (flat ellipse Ø 0.7) on the floor at (6.8, 0.5) | clue | yes |
| `prints` | Les traces mouillées | floor path, see Clues | 0 | 10 small dark ovals with a glossy dot | clue | yes |
| `table` | La table | (2.8, 3.0), 2.4 × 1.6 | 0.9 | Scrubbed pine table on 4 legs; on top: a flour jar (white cylinder) at (3.4, 3.5), a mixing bowl with whisk at (4.4, 3.9), the **billet** (white square 0.3 × 0.3) at (3.6, 3.7) half under the jar | item | yes |
| `chairs` | Les chaises | (2.4, 3.4) and (5.3, 3.4), 0.5 × 0.5 each | 1.2 | Simple wooden chairs | decor | no |
| `oil_lamp` | La lampe à pétrole | hanging over (4.0, 3.8), chain z 2.7→4.4, lamp z 2.3→2.7 | — | Brass base (small cylinder), glass chimney (pale cylinder), flame | lock (item use) | yes |
| `dresser` | Le vaisselier | W wall, (0, 3.0), 0.7 × 2.2 | 3.0 | Wooden dresser: low cabinet box (h 1.0) + upper rack with blue-and-white plates (dots); the **biscuit tin** (red box 0.35 × 0.25 × 0.2, lid open, gold rim) on the counter at (0.45, 3.6), z 1.0 | decor (corroboration) | yes |
| `garlic` | Les tresses d'ail | E wall, y 2→3, z 2.5→3.2 | — | Hanging white dots in a strand | decor | no |
| `door_salon` | Porte du salon | W wall, y 1.0→2.4, z 0→2.7 | 2.7 | Door panel | door | yes |
| `door_cave` | Porte de la cave | W wall, y 5.8→7.2, z 0→2.2 | 2.2 | Low arched dark-oak door with two iron straps, **gold padlock dot** | lock / door | yes |

**Clues in this room**

| Object | How the player sees it | Card text (FR) | Gives | Requires |
|---|---|---|---|---|
| `back_door` | Ajar with a **blue cold gap**; **snow drift** on the floor inside; footprints visible through the glass. | **La porte du jardin.** Mal fermée : un petit tas de neige s'est glissé sur le carrelage. Dehors, une ligne de pas profonds file vers le portail… et revient. Quelqu'un est sorti ce soir, puis rentré. | Note: « Quelqu'un est sorti par la cuisine ce soir, puis rentré. » | — |
| `prints` | **10 wet dark ovals** (`#5a2e1c`, each with a white highlight dot) at (6.5, 1.3), (6.1, 2.2), (5.8, 3.1), (5.6, 4.0), (5.2, 4.9), (4.4, 5.3), (3.5, 5.6), (2.6, 5.9), (1.7, 6.2), (0.9, 6.5): from the garden door, around the table, to the cave door. Tap area = the whole path. | **Les traces mouillées.** De grosses semelles crantées : des bottes de neige. Elles contournent la table et s'arrêtent devant la porte de la cave. Qui, ici, prétend n'avoir pas mis le nez dehors ? | Note: « Traces de bottes de neige : de la porte du jardin jusqu'à la cave. » | — |
| `table` | **Small white square** under the flour jar; gone once taken. | **La table.** Sous le pot de farine, un billet : « Firmin, la clef de la cave est sous le moule, comme d'habitude. Ne laissez pas Arthur goûter la crème : il en volerait tout le bol. — Annick ». Le papier est criblé de minuscules trous, comme piqué à l'aiguille. | Item: 📜 **Billet d'Annick** | — |
| `oil_lamp` | Lamp sways; warm glow. When the player has 📜 selected, the lamp glow brightens on tap. | Without the note selected: **La lampe à pétrole.** Mèche haute, flamme vive. Sa lumière est si forte qu'elle traverserait du papier.<br>With 📜 selected: **À contre-jour.** Vous levez le billet devant la flamme. La lumière passe par neuf petits trous, et neuf lettres s'allument, dans l'ordre. *(The card then shows the note text with the 9 pricked letters glowing, see below.)* | Note: « Billet à contre-jour : 9 lettres piquées. » Then the **Mot II** input. | 📜 Billet d'Annick (selected) |
| `shelf_mould` | Tin mould on the shelf; **after taking the key it is shifted 0.3 tiles east and tilted** (drawn lying on its side) | Before reading the note (no 📜 in inventory): **Le moule.** Un haut moule en fer-blanc, retourné sur l'étagère. Rien de spécial, à première vue.<br>With 📜: **Le moule.** « Sous le moule, comme d'habitude. » Vous le soulevez : une clef de fer, froide. | Item: 🔑 **Clé de la cave** | 📜 Billet d'Annick in inventory |
| `dresser` *(corroboration)* | **Open red tin** on the counter. | **Le vaisselier.** Une boîte de biscuits à la cuillère, grande ouverte. Vide. On a pâtissé ici ce soir, et pas qu'un peu. | flavour | — |
| `door_cave` | Gold padlock dot. | **Porte de la cave.** Une porte basse, cadenassée. Les traces mouillées s'arrêtent juste devant. | flavour | With 🔑: « La clef tourne avec un grincement. » and the door opens (dark arched opening). |

**The pricked note, letter by letter.** The pricked letters are in brackets (render them glowing amber `#ffd27a` on the dark card when read against the light; all other letters dim):
> Firmin, la [c]lef de la cave est sous le moule, comme d'[h][a]bitude. Ne laissez pas A[r]thur goûter [l]a crème : il en v[o]lerai[t] [t]out l[e] bol. — Annick

Reading order: c (clef), h + a (habitude), r (Arthur), l (la), o + t (volerait), t (tout), e (le) → **CHARLOTTE**.

**Exits**
- W wall, y 1.0→2.4: `door_salon` → **Salon**. Floor arrow at (0.8, 1.7) pointing west.
- W wall, y 5.8→7.2: `door_cave` → **Cave**. 🔒 needs 🔑 Clé de la cave. Floor arrow at (0.8, 7.4) pointing west (placed just past the last footprint so it doesn't hide it).
- `back_door` is **not an exit** (its card is the only result).

Tappables: 8 (shelf_mould, back_door, prints, table, oil_lamp, dresser, door_salon, door_cave).

---

### Room 4: La Cave
**Mood:** a granite vault lit by a single candle, where someone was clearly waiting a moment ago.

**Atmosphere**
- Main light: one candle on a barrel, warm `#ffb050`, **flickering** (radius ~140 px).
- Secondary: pale cold light `#8fb0d8` from a barred basement window (soupirail) high on the N wall; a **warm strip of light** `#ffcf70` under the cellier door.
- Walls: rough Breton granite, irregular blue-grey blocks. Floor: worn flagstones, dark and slightly damp.
- Window: the soupirail shows snow piled against the bars.
- Sounds (optional): water drip, muffled wind, and very rarely a muffled sound from behind the cellier door.

**Palette:** walls `#4a4d55` · mortar `#2a2c31` · floor `#3d342c` · wood `#5a3a22` · candle `#ffb050` · snow light `#8fb0d8`

**Furniture**

| id | Nom | Position | H | Shape & material | Role | tap |
|---|---|---|---|---|---|---|
| `stairs` | L'escalier | W wall, (0, 4.4), 1.2 × 3.2 | 0.5→2.5 | 5 stepped wooden boxes along y (each 0.64 deep), heights 0.5, 1.0, 1.5, 2.0, 2.5, highest at the south end | door | yes |
| `boots` | Les bottes de neige | (1.5, 3.0), two boxes 0.25 × 0.4 each, at x 1.5 and 1.85 | 0.6 | Dark brown boots, **white snow caps** on top, a **shiny puddle** (flat ellipse Ø 0.9, `#6a8aa0`) at (1.75, 3.3), a **red line** (wool) from one boot top down to the floor, and a small **rolled white paper** sticking out of the right boot | item | yes |
| `wine_rack` | Le casier à bouteilles | N wall, (0.6, 0), 3.6 × 0.7 | 2.6 | Wooden lattice box filled with dark-green bottle dots; three empty gaps on the bottom row | decor | yes |
| `soupirail` | Le soupirail | N wall, x 4.6→5.6, z 3.3→4.0 | — | Small window with 3 dark bars, snow light | decor | no |
| `barrel_candle` | Le tonneau à la bougie | centre (4.0, 3.6), Ø 1.0 | 1.0 (candle to 1.35) | Brown wooden cylinder with two dark iron bands; a white candle cylinder + flame on top; a small plate (flat ellipse) with crumbs | red herring | yes |
| `chair_blanket` | La chaise et la couverture | (5.6, 2.4), 0.6 × 0.6 | 1.2 | Wooden chair; a **red-and-green tartan blanket** (box over seat and back); a small thermos (grey cylinder) on the floor beside it | red herring | yes |
| `cellier_door` | La porte du cellier | N wall, x 6.2→7.6, z 0→2.4 | 2.4 | Heavy arched door, dark oak, iron studs (dots), **warm light strip** at the bottom edge (thin glowing quad) | red herring | yes |
| `barrels` | Les fûts | (6.4, 5.4), 1.2 × 1.6 | 1.0 | Two barrels lying on their side (cylinders on the floor) | decor | no |

**Clues in this room**

| Object | How the player sees it | Card text (FR) | Gives | Requires |
|---|---|---|---|---|
| `boots` | Snow caps, puddle, **red wool line**, **rolled paper** sticking out. Paper disappears once taken. | **Les bottes de neige.** Elles s'égouttent au pied de l'escalier : les mêmes semelles crantées que dans la cuisine. Un brin de laine rouge est pris dans la boucle. Dans la tige, un papier roulé : l'autre moitié du ticket. | Item: 🎫 **Ticket déchiré (droite)**. If the left half is in the inventory, both merge automatically into 🎟️ **Ticket reconstitué** (see below). | — |
| `barrel_candle` *(red herring)* | Flickering candle, plate of crumbs. | **Le tonneau.** Une bougie à moitié consumée, et une assiette pleine de miettes. Quelqu'un a veillé ici il y a moins d'une heure. Mais la bougie ne vous dira rien de plus. | flavour | — |
| `chair_blanket` *(red herring)* | Tartan blanket, thermos. | **La chaise.** Une couverture écossaise encore tiède, un thermos de café. On a attendu ici, longtemps. Qui ? La couverture ne parle pas. | flavour | — |
| `cellier_door` *(red herring)* | Warm light strip under the door, flickering slightly. | **La porte du cellier.** Lourde, cloutée, fermée de l'intérieur. Un rai de lumière passe dessous. Vous collez l'oreille au bois : un froissement, un rire étouffé ? Non… le vent dans le soupirail. Elle ne cédera pas ; votre enquête est ailleurs. | flavour | — |
| `wine_rack` *(decor)* | Three empty gaps on the bottom row. | **Le casier.** Du cidre de Fouesnant, du chouchen, quelques vieux bordeaux. Trois bouteilles de cidre manquent : quelqu'un compte trinquer ce soir. | flavour | — |

**Ticket halves**

| Item | Card text (FR) |
|---|---|
| 🎫 Ticket déchiré (gauche) | « MAR… DE N… » / « Chalet… » / « 15 déc… » — roussi, déchiré net. |
| 🎫 Ticket déchiré (droite) | « …CHÉ …OËL » / « …n°12 — 1 vin chaud » / « …19 h 05 » |
| 🎟️ Ticket reconstitué | **Ticket reconstitué.** Les deux bords déchirés s'emboîtent parfaitement. « MARCHÉ DE NOËL — Chalet n°12 — 1 vin chaud — 15 déc. — 19 h 05 ». Dix-neuf heures cinq : sept heures du soir. *(Then the Mot III input.)* |

**Exits**
- `stairs` (W wall) → **Cuisine**. Floor arrow at (1.6, 7.0) pointing up the stairs.
- `cellier_door` is **not an exit** during the game.

Tappables: 6 (stairs, boots, wine_rack, barrel_candle, chair_blanket, cellier_door).

---

### Word inputs (in the notebook 📓)
The notebook shows three lines with blanks; each line becomes typable once its prerequisite is met. The answer is checked with accents, spaces and case removed.

| Slot | Prompt (FR) | Blanks | Unlocks when | Answer |
|---|---|---|---|---|
| Mot I | « Que dit le télégramme de Ravel ? » | `__________` | ✉️ Télégramme in inventory | **Décoration** |
| Mot II | « Quel mot cache le billet d'Annick ? » | `_________` | the lamp has been used with 📜 | **Charlotte** |
| Mot III | « Où était le menteur à 7 h ? » | `______ __ ____` | 🎟️ Ticket reconstitué | **Marché de Noël** |

Wrong answer text: « Non… le dossier ne tient pas debout. Relisez vos indices. »
Right answer toasts: I « Premier mot consigné. » · II « Deuxième mot consigné. » · III « Troisième mot consigné… Là-haut, l'horloge se remet à sonner. »

**Decoder (opened by tapping ✉️ in the inventory):** shows the coded line, Ravel's handwritten key line, a slider « Reculer de : 0–25 », and the decoded line updating live. At 7 it reads « LE PREMIER MOT EST DECORATION STOP ». Plaintext check: shift each letter back 7 (S→L, L→E, W→P…).

---

## 3.4 Progression chart

1. **Start (Salon):** intro card.
2. **Salon:** tap `clock` → note « L'horloge du salon a été arrêtée exprès sur 7 h. »
3. **Salon:** tap `fireplace` → item 🎫 **Ticket déchiré (gauche)**.
4. **Salon:** tap `window` → note « Laine rouge accrochée au portail… »
5. **Salon:** tap `door_bureau` → locked; note « Une aiguille de sapin dans la serrure du bureau. »
6. **Salon:** tap `tree` (gold bauble) → item 🗝️ **Clé du bureau**.
7. **Salon → Bureau:** tap `door_bureau` with the key → door opens (key leaves the inventory).
8. **Bureau:** tap `desk` → item ✉️ **Télégramme chiffré**.
9. **Inventory:** tap ✉️ → decoder; set it to **7** (from step 2) → « LE PREMIER MOT EST DECORATION » → type it in Mot I. ★ **WORD 1: DÉCORATION**
10. **Bureau:** tap `chair` → 3 notes: Annick « seule », Arthur « avec Annick, jamais sorti, écharpe rouge ».
11. **Bureau:** tap `coatrack` → note « Ravel est encore dans la maison. »
12. **Bureau → Salon → Cuisine** (door on the Salon's E wall, or 🗺).
13. **Cuisine:** tap `back_door` → note « Quelqu'un est sorti… puis rentré. »
14. **Cuisine:** tap `prints` → note « Traces de bottes de neige : jusqu'à la cave. »
15. **Cuisine:** tap `table` → item 📜 **Billet d'Annick**.
16. **Cuisine:** select 📜, tap `oil_lamp` → 9 lit letters → type in Mot II. ★ **WORD 2: CHARLOTTE**
17. **Cuisine:** tap `shelf_mould` (needs 📜) → item 🔑 **Clé de la cave**.
18. **Cuisine → Cave:** tap `door_cave` with the key → opens (key leaves the inventory).
19. **Cave:** tap `boots` → item 🎫 right half → merges with the left half (step 3) into 🎟️ **Ticket reconstitué**.
20. **Inventory:** tap 🎟️ → « MARCHÉ DE NOËL … 19 h 05 »; Arthur lied (step 10 vs steps 14 and 19) → type in Mot III. ★ **WORD 3: MARCHÉ DE NOËL**
21. The salon clock chimes (sound + toast). The 🗺 marks the Salon with ✦. **Salon:** finale.

**Dependency check:** step 9 needs step 2 (before) and step 8 (before). Step 16 needs 15. Step 17 needs 15. Step 18 needs 17. Step 20 needs 3 and 19. Step 7 needs 6. No step needs anything found later. The Cuisine is open from the start, so steps 13–17 can happen before the Bureau; every order works.

**Inventory count:** 🗝️, ✉️, 🎫 (gauche), 📜, 🔑, 🎫 (droite)/🎟️ = **6 items maximum**, and fewer at once because keys are consumed.

**Expected time:** about 25 taps, 3 short puzzles: 6 to 9 minutes.

---

## 3.5 Hints
Shown from a 💡 button on the relevant card or in the notebook, one at a time.

**Locked study (tree):**
1. « La serrure du bureau garde un souvenir de celui qui l'a fermée : une aiguille de sapin. »
2. « Regardez bien le sapin du salon : une seule boule n'est pas comme les autres. Touchez la boule dorée. »

**Mot I (cipher):**
1. « Ravel parle de l'heure à laquelle il est parti. Dans ce manoir, une horloge s'est arrêtée à cette heure-là. »
2. « L'horloge du salon indique 7 h. Réglez le décodeur sur 7 : le S devient L, le L devient E… »

**Mot II (pinholes):**
1. « Le billet d'Annick est criblé de petits trous. Que voit-on quand on regarde un papier troué devant une lumière ? »
2. « Sélectionnez le billet dans votre inventaire, puis touchez la lampe à pétrole au-dessus de la table. Lisez les lettres éclairées dans l'ordre. »

**Cave key:**
1. « Relisez le billet d'Annick : elle dit à Firmin où se trouve la clef. »
2. « Sous le moule en fer-blanc, sur l'étagère au-dessus des casseroles. »

**Mot III (the liar):**
1. « Annick dit qu'elle était seule ; Arthur dit qu'il était avec elle. L'un des deux ment. Les traces mouillées de la cuisine savent qui est sorti. »
2. « Suivez les traces jusqu'à la cave : dans les bottes d'Arthur se trouve l'autre moitié du ticket de la cheminée. Une fois les deux moitiés réunies, où était Arthur à 19 h 05 ? »

---

## 3.6 Final scene

**Room:** Le Salon.

**Reveal text (FR, ~230 words):**
> Le salon a changé. Le lustre brûle de toutes ses bougies, le sapin scintille, et le balancier de l'horloge a repris sa course. Sur le guéridon, à la place de la tasse froide : un coffret de bois sombre, scellé de cire rouge, et à côté, une charlotte couronnée de biscuits à la cuillère.
>
> Ils sont tous là. Ysolde, droite dans son fauteuil. Firmin, ses gants blancs à la main. Annick, coiffe de dentelle et farine jusqu'aux coudes. Arthur, l'écharpe rouge effilochée au bout. Et, debout devant la cheminée, Maître Ravel en personne, bien vivant, une coupe de cidre à la main.
>
> « Asseyez-vous, détective, dit-il. Comme dans les meilleurs romans, tout le monde est coupable. »
>
> Ravel a arrêté l'horloge et chiffré le télégramme. Firmin a caché la clé dans la boule dorée. « Pour une fois, ce n'était pas le majordome, glisse-t-il. Enfin… pas seulement. » Annick a piqué son billet à l'aiguille. Arthur a bravé la neige jusqu'au chalet n°12. Et tous attendaient, derrière la porte du cellier, en retenant leurs rires.
>
> « Vous avez cru suivre trois indices, sourit Ysolde. Vous avez suivi nos trois alibis. À 7 heures, Firmin s'occupait de la décoration, Annick montait sa charlotte, et Arthur courait le marché de Noël. »
>
> Ravel brise le cachet. Dans le coffret, sur une carte crème, trois mots : **DÉCORATION · CHARLOTTE · MARCHÉ DE NOËL**.
>
> « Voilà le thème de votre cadeau. Il n'y a jamais eu de crime. Seulement une fête qui vous attendait. »

**Final line:**
> **Affaire classée. Joyeux anniversaire, détective !**

**What changes in the Salon for the finale**
- `chandelier`: all 6 candles get animated flames, plus a new warm glow `#ffd890` (radius ~200 px) centred above the rug.
- `tree`: string lights twinkle faster (random on/off), and the gold bauble is back in place, closed.
- `clock`: pendulum swings (±10° loop), red ribbon gone; hands move on from 7:00 (any later time, for example 10:20).
- `gueridon`: cup and book removed. New: a **coffret** (box 0.5 × 0.4 × 0.3, dark wood `#3a2414`, a red ribbon cross made of two thin red boxes, one red wax-seal dot on top) and a **charlotte** (cylinder Ø 0.55 × h 0.3, cream `#f3e6c8`, vertical beige stripes as a ring of ladyfingers, red dots on top for strawberries) on a white plate (flat ellipse).
- `door_cuisine`: wide open, warm light.
- Optional characters (simple figures: cylinder body + sphere head, ~1.6 tiles tall): Ysolde in the `armchair` (violet `#4b2d5a`, white pearl dots); Firmin at (6.6, 5.2) (black, two white dots for gloves); Annick at (6.8, 6.6) (blue dress, white apron box, tall white cylinder for the coiffe); Arthur at (4.6, 6.9) (green coat, long red line for the scarf); Ravel at (4.1, 1.6) in front of the fire (brown, two gold dots for spectacles).
- Overlay: the reveal text in the card style, then the three words appearing one by one (as in the old prototype), then the final line.

---

## Notes for the room builder

- **Animate:** fireplace flames and the hearth ember dot (Salon); tree string lights (slow twinkle) and the **gold bauble pulse** (Salon, until taken); the side-table candle (Salon); the brass keyhole glint (Salon, until opened); the rocking chair (2-pose slow loop); the oil lamp (gentle ±2° sway, glow follows) and the stove glow pulse (Cuisine); the barrel candle **flicker** (Cave); the warm strip under the cellier door (soft flicker); falling snow dots in every window and in the garden-door glass; a slow drip highlight on the boot puddle.
- **Things that must not move:** the salon clock pendulum stays still until the finale.
- **State changes after use:**
  - `tree`: gold bauble shown half-open and dull after the key is taken.
  - `fireplace`: paper scrap and ember dot removed after pickup.
  - `door_bureau`, `door_cave`: drawn as a dark opening (door panel swung in) once unlocked; the 🔒 disappears from the 🗺.
  - `desk`: telegram removed. `table`: note removed (flour jar stays). `boots`: rolled paper removed.
  - `shelf_mould`: mould moved 0.3 tiles east and lying on its side after the key is taken.
  - `oil_lamp`: brief flash (glow radius ×1.5 for ~0.5 s) when the note is used on it.
  - Keys leave the inventory once their door is opened. The two ticket halves merge into one slot.
- **Item-on-object use:** select an inventory slot (gold border, as in the mockup), then tap the target. Doors may also open automatically if the right key is held (simpler on a phone); the oil lamp should accept the tap **only** with 📜 selected, so reading the note against the light feels like a discovery.
- **Visibility:** every clue sits on the N or W wall or on the floor, so it is visible in the default view. The only S/E items are `door_bureau`'s return door (Bureau, S wall) and `door_cuisine` (Salon, E wall), both reachable by their floor arrows. Use the mockup's ghosting for side objects.
- **Ending trigger:** when Mot III is accepted, play a clock chime (7 strokes is a nice touch), show the toast, and mark the Salon on the 🗺. Entering the Salon then applies the finale changes and opens the reveal.
- **Date:** the story is set on 15 December 2026 (the real birthday). The date appears in the setting, the intro card, the receipt (truth step 6), the narrative (hearth and boots), the fireplace card, and both ticket items.
- **Wording to keep gender-neutral:** the player is always addressed as « vous » and « détective », with no past participles agreeing with the player.
