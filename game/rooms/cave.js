// rooms/cave.js — La Cave (STORY.md 3.3, Room 4)
"use strict";
(function () {
  const bottles = [], gaps = [], lat = [];
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) {
    const x = .75 + i * .3, z = .2 + j * .3;
    if (j === 0 && [3, 7, 8].includes(i)) { gaps.push({ t: "face", n: [0, 1], pts: circ(x, .715, z, .1, "xz", 10), c: "#0e0906" }); continue; }
    bottles.push([x, .72, z, "#1f3a24", 4.6], [x - .03, .73, z + .03, "#6a9a6a", 1.3]);
  }
  for (let i = 0; i <= 12; i++) lat.push({ t: "line", n: [0, 1], a: [.6 + i * .3, .71, 0], b: [.6 + i * .3, .71, 2.5], c: "#6b4a2c", w: 1.4 });
  for (let j = 0; j <= 8; j++) lat.push({ t: "line", n: [0, 1], a: [.6, .71, .05 + j * .3], b: [4.2, .71, .05 + j * .3], c: "#6b4a2c", w: 1.4 });
  const tartan = [];
  [.62, .78, .94, 1.1].forEach(x => tartan.push({ t: "face", pts: [[5.58 + x - .6, 2.5, .585], [5.58 + x - .56, 2.5, .585], [5.58 + x - .56, 3.0, .585], [5.58 + x - .6, 3.0, .585]], c: "#1f5a2c", k: .5 }));
  [2.6, 2.8].forEach(y => tartan.push({ t: "face", pts: [[5.58, y, .586], [6.22, y, .586], [6.22, y + .04, .586], [5.58, y + .04, .586]], c: "#1f5a2c", k: .5 }));
  ROOMS.cave = {
    name: "La Cave", wall: "granite", wc: "#4a4d55", mc: "#2a2c31", floor: "flags", fl: ["#3d342c", "#463c33"], amb: "#ffa040", lock: "open_cave", lockMsg: "🔒 La cave est fermée à clé.", sound: "cave",
    exits: [{ x: 1.6, y: 7.0, dir: "s", door: "stairs" }],
    objs: [
      {
        id: "wine_rack", name: "Le casier à bouteilles", side: [0, 1], cx: 2.4, cy: .35,
        parts: [box(.6, 0, 3.6, .7, 2.6, "#3a2618"), { t: "face", n: [0, 1], pts: [[.6, .705, 0], [4.2, .705, 0], [4.2, .705, 2.6], [.6, .705, 2.6]], c: "#1a120c" }, ...gaps, ...lat,
          { t: "dots", cx: 2.4, cy: -1, pts: bottles }],
        actions: [{ title: "Le casier.", text: "Du cidre de Fouesnant, du chouchen, quelques vieux bordeaux. Trois bouteilles de cidre manquent : quelqu'un compte trinquer ce soir." }],
      },
      { id: "soupirail", deco: true, wall: { from: [4.6, 0], to: [5.6, 0], z1: 3.3, z2: 4.0, kind: "window", scene: "soupirail", bars: true, snow: 12, seed: 31 }, lights: [{ at: [5.1, .8, 3.2], c: "#8fb0d8", r: 100, cls: "slow" }] },
      {
        id: "cellier_door", name: "La porte du cellier", wall: { from: [6.2, 0], to: [7.6, 0], z1: 0, z2: 2.4, kind: "door", arch: true, studs: true, strip: true, c: "#3a2414" },
        lights: [{ at: [6.9, .3, .05], c: "#ffcf70", r: 70, cls: "flicker" }],
        actions: [{ title: "La porte du cellier.", text: "Lourde, cloutée, fermée de l'intérieur. Un rai de lumière passe dessous. Vous collez l'oreille au bois : un froissement, un rire étouffé ? Non… le vent dans le soupirail. Elle ne cédera pas ; votre enquête est ailleurs." }],
      },
      {
        id: "stairs", name: "L'escalier", side: [1, 0], cx: .6, cy: 6.0,
        parts: [...stairs(0, 4.4, 1.2, 3.2, 5, 2.5, "#5a3a22"), { t: "line", a: [1.2, 4.4, .9], b: [1.2, 7.6, 3.4], c: "#2a1a10", w: 2 }, { t: "line", a: [1.2, 4.4, 0], b: [1.2, 4.4, .9], c: "#2a1a10", w: 2 }],
        actions: [{ go: "cuisine" }],
      },
      {
        id: "boots", name: "Les bottes de neige", cx: 1.75, cy: 3.2, hit: [[1.75, 3.2, .4, 26]],
        parts: [{ t: "flat", x: 1.75, y: 3.3, r: .45, ry: .4, c: "#6a8aa0", k: -3 }, { t: "flat", x: 1.62, y: 3.42, r: .1, ry: .06, c: "#d8e8f4", cls: "drip", k: -2.9 },
          { t: "line", a: [1.62, 3.38, .55], b: [1.3, 3.8, 0], c: "#e8221a", w: 2, k: 1 },
          ...[1.5, 1.85].flatMap(x => [box(x, 3.0, .25, .4, .16, "#4e3019"), box(x, 3.0, .25, .22, .6, "#5a3820", 0, { k: .05 }), box(x + .015, 3.015, .22, .19, .05, "#f4f6fa", .6, { k: .1 }), { t: "dots", cx: x + .12, cy: 3.1, pts: [[x + .12, 3.1, .68, "#ffffff", 3.4]], k: -99.8 }]),
          { t: "cyl", x: 2.0, y: 3.1, r: .05, h: .28, z: .55, c: "#f6f2e6", if: "!got_ticket_r", k: 1 },
          { t: "dots", cx: 1.75, cy: 3.2, pts: [[2.0, 3.1, .86, "#fff8e0", 2]], cls: "glint slow", if: "!got_ticket_r" }],
        actions: [
          { when: "!got_ticket_r", title: "Les bottes de neige.", text: "Elles s'égouttent au pied de l'escalier : les mêmes semelles crantées que dans la cuisine. Un brin de laine rouge est pris dans la boucle. Dans la tige, un papier roulé : l'autre moitié du ticket.", item: "ticket_r" },
          { title: "Les bottes de neige.", text: "Elles s'égouttent au pied de l'escalier : les mêmes semelles crantées que dans la cuisine. Un brin de laine rouge est pris dans la boucle." },
        ],
      },
      {
        id: "barrel_candle", name: "Le tonneau à la bougie", cx: 4, cy: 3.6, lights: [{ at: [4.1, 3.65, 1.4], c: "#ffb050", r: 140, cls: "flicker" }],
        parts: [{ t: "flat", x: 4, y: 3.6, r: .6, c: "#00000060" }, { t: "cyl", x: 4, y: 3.6, r: .5, h: 1.0, c: "#6b4424", top: "#7d5530", staves: 9 },
          { t: "ring", x: 4, y: 3.6, z: .18, r: .5, c: "#222", w: 2.6 }, { t: "ring", x: 4, y: 3.6, z: .82, r: .5, c: "#222", w: 2.6 },
          { t: "flat", x: 3.8, y: 3.45, z: 1.0, r: .17, c: "#e8e2d4", s: "#a8a090", sw: 1, k: .1 }, { t: "dots", cx: 3.8, cy: 3.45, pts: [[3.78, 3.44, 1.01, "#b08040", 1.2], [3.84, 3.48, 1.01, "#b08040", 1], [3.74, 3.5, 1.01, "#b08040", 1]] },
          { t: "cyl", x: 4.12, y: 3.66, r: .06, h: .35, z: 1.0, c: "#f2ead2", k: .2 }, { t: "flame", x: 4.12, y: 3.66, z: 1.35, s: .5, flick: true }],
        actions: [{ title: "Le tonneau.", text: "Une bougie à moitié consumée, et une assiette pleine de miettes. Quelqu'un a veillé ici il y a moins d'une heure. Mais la bougie ne vous dira rien de plus." }],
      },
      {
        id: "chair_blanket", name: "La chaise et la couverture", cx: 5.9, cy: 2.7,
        parts: [{ t: "flat", x: 5.9, y: 2.7, r: .4, c: "#00000050" }, ...chair(5.6, 2.4, .6, .6, .45, 1.2, "#5a3a22", "n"),
          box(5.58, 2.38, .64, .64, .06, "#8a1f1f", .52, { k: .3 }), box(5.58, 2.36, .64, .1, .7, "#8a1f1f", .5, { k: .2 }), box(5.58, 2.98, .64, .05, .4, "#8a1f1f", .2, { k: .35 }), ...tartan,
          { t: "cyl", x: 6.4, y: 2.85, r: .07, h: .3, c: "#8a8e96", top: "#5a5e66" }],
        actions: [{ title: "La chaise.", text: "Une couverture écossaise encore tiède, un thermos de café. On a attendu ici, longtemps. Qui ? La couverture ne parle pas." }],
      },
      {
        id: "barrels", deco: true, cx: 7.0, cy: 6.2,
        parts: [{ t: "lcyl", x: 6.72, y: 6.2, r: .3, len: 1.5, axis: "y", c: "#6b4424", cap: "#7d5530", capRing: "#222", bands: [-.75, .75], bc: "#222", staves: 1 },
          { t: "lcyl", x: 7.3, y: 6.2, r: .3, len: 1.5, axis: "y", c: "#5e3c20", cap: "#74502c", capRing: "#222", bands: [-.75, .75], bc: "#222", staves: 1 }],
      },
    ],
  };
})();
