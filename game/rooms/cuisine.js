// rooms/cuisine.js — La Cuisine (STORY.md 3.3, Room 3)
"use strict";
(function () {
  // wet footprints from the garden door, around the table, to the cave door
  const P10 = [[6.5, 1.3], [6.1, 2.2], [5.8, 3.1], [5.6, 4.0], [5.2, 4.9], [4.4, 5.3], [3.5, 5.6], [2.6, 5.9], [1.7, 6.2], [.9, 6.5]];
  const prints = [];
  P10.forEach(([x, y], i) => {
    const nx = P10[Math.min(i + 1, 9)], pv = P10[Math.max(i - 1, 0)], dx = nx[0] - pv[0], dy = nx[1] - pv[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const side = i % 2 ? .07 : -.07, cx = x - uy * side, cy = y + ux * side, pts = [];
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283, along = Math.cos(a) * .17, across = Math.sin(a) * .085; pts.push([cx + ux * along - uy * across, cy + uy * along + ux * across, .012]); }
    prints.push({ t: "face", pts, c: "#5a2e1c", x: `stroke="#3a1a0e" stroke-width=".6"` });
    prints.push({ t: "dots", cx: cx, cy: cy, pts: [[cx + ux * .05, cy + uy * .05, .015, "#ffffff", 1.3]], cls: "wet" });
  });
  const pans = [3.7, 4.25, 5.1].map((x, i) => [{ t: "line", n: [0, 1], a: [x, .22, 2.0], b: [x + .12, .22, 1.62], c: "#3a2a1a", w: 1.2 }, { t: "cyl", x, y: .22, r: [.17, .14, .2][i], h: .18, z: 1.38, c: "#b87333", top: "#7a4a22" }, { t: "line", n: [0, 1], a: [x + .05, .3, 1.56], b: [x + .14, .32, 1.62], c: "#8a5a2a", w: 2 }]).flat();
  // faience plates standing in the rack, facing the room: cream rim, blue band, cream well, blue centre motif
  const plates = [];
  [1.44, 2.02, 2.59].forEach((z, r) => { for (let i = 0; i < 5; i++) {
    const y = 3.35 + i * .4, blue = (i + r) % 2 ? "#3a6a9a" : "#5a8ac0";
    const disc = (rad, c) => ({ t: "face", n: [1, 0], pts: circ(.31, y, z, rad, "yz", 18), c });
    plates.push(disc(.15, "#cbc3ae"), disc(.145, "#f4f0e6"), disc(.12, blue), disc(.1, "#f4f0e6"), disc(.045, blue));
  } });
  ROOMS.cuisine = {
    name: "La Cuisine", wall: "lime", wc: "#d9cdb4", mc: "#b8a888", floor: "tomettes", fl: ["#a4502e", "#95472a"], amb: "#ffb060", sound: "cuisine",
    exits: [{ x: .8, y: 1.7, dir: "w", door: "door_salon" }, { x: .8, y: 7.4, dir: "w", door: "door_cave" }],
    objs: [
      { id: "faience", deco: true, wall: { from: [.6, 0], to: [2.8, 0], z1: 1.0, z2: 1.8, kind: "tiles", c: "#3a6a9a" } },
      {
        id: "stove", deco: true, side: [0, 1], cx: 1.7, cy: .5, lights: [{ at: [1.9, 1.3, .3], c: "#ff6a2a", r: 90, cls: "stove" }],
        parts: [box(.8, 0, 1.8, 1, 1.0, "#232325"), box(.78, 0, 1.84, 1.02, .05, "#3a3a3e", 1.0),
          { t: "face", n: [0, 1], pts: [[.95, 1.01, .5], [1.6, 1.01, .5], [1.6, 1.01, .9], [.95, 1.01, .9]], c: "#151516" },
          { t: "face", n: [0, 1], pts: [[1.75, 1.01, .12], [2.45, 1.01, .12], [2.45, 1.01, .42], [1.75, 1.01, .42]], c: "#ff5a1a", cls: "stoveglow" },
          { t: "line", n: [0, 1], a: [1.0, 1.02, .95], b: [2.4, 1.02, .95], c: "#b0b0b0", w: 1.5 },
          { t: "cyl", x: 1.2, y: .3, r: .12, h: 3.4, z: 1.0, c: "#1b1b1d", k: 1 },
          { t: "cyl", x: 2.15, y: .55, r: .17, h: .22, z: 1.05, c: "#b87333", top: "#d08a48", k: 1 }, { t: "cyl", x: 2.15, y: .55, r: .04, h: .06, z: 1.27, c: "#7a4a22", k: 1.1 }],
      },
      {
        id: "shelf_mould", name: "L'étagère et le moule", side: [0, 1], cx: 4.4, cy: .2, hit: [[4.6, .2, 2.2, 22, "!got_key_cave"], [4.9, .2, 2.2, 22, "got_key_cave"]],
        parts: [box(3.2, 0, 2.4, .4, .06, "#6b4a2c", 2.0), box(3.4, 0, .06, .35, .25, "#5a3a22", 1.75), box(5.3, 0, .06, .35, .25, "#5a3a22", 1.75), ...pans,
          { t: "cyl", x: 4.6, y: .2, r: .2, h: .35, z: 2.06, c: "#c8ccd0", top: "#e6e9ec", if: "!got_key_cave", k: 1 },
          { t: "ring", x: 4.6, y: .2, z: 2.16, r: .2, c: "#7d848c", w: 1.2, if: "!got_key_cave", k: 1.1 }, { t: "ring", x: 4.6, y: .2, z: 2.29, r: .2, c: "#7d848c", w: 1.2, if: "!got_key_cave", k: 1.1 },
          { t: "cyl", x: 4.6, y: .2, r: .07, h: .05, z: 2.41, c: "#aab0b6", if: "!got_key_cave", k: 1.2 },
          { t: "dots", cx: 4.6, cy: .2, pts: [[4.72, .36, 2.3, "#ffffff", 1.8]], cls: "shine", if: "!got_key_cave" },
          { t: "lcyl", x: 4.9, y: .2, z: 2.06, r: .18, len: .35, axis: "x", c: "#c8ccd0", cap: "#9aa0a6", bands: [-.4, .4], bc: "#7d848c", bw: 1.2, if: "got_key_cave", k: 1 }],
        actions: [
          { when: "got_key_cave", title: "Le moule.", text: "Couché sur le côté. Il n'y a plus rien dessous." },
          { when: "has:note", title: "Le moule.", text: "« Sous le moule, comme d'habitude. » Vous le soulevez : une clef de fer, froide.", item: "key_cave" },
          { title: "Le moule.", text: "Un haut moule en fer-blanc, retourné sur l'étagère. Rien de spécial, à première vue." },
        ],
      },
      {
        id: "back_door", name: "La porte du jardin", wall: { from: [6.2, 0], to: [7.4, 0], z1: 0, z2: 2.6, kind: "door", glass: "garden", ajar: "hinge", gapC: "#a8c8f0", c: "#5e4a36" },
        floor: [{ t: "flat", x: 6.8, y: .5, r: .35, ry: .32, c: "#f2f5fa", s: "#cdd8e6", sw: 1 }, { t: "flat", x: 6.72, y: .46, r: .16, c: "#ffffff" }],
        lights: [{ at: [6.8, .8, .8], c: "#8fb0d8", r: 110, cls: "slow" }],
        actions: [{ title: "La porte du jardin.", text: "Mal fermée : un petit tas de neige s'est glissé sur le carrelage. Dehors, une ligne de pas profonds file vers le portail… et revient. Quelqu'un est sorti ce soir, puis rentré.", note: "Quelqu'un est sorti par la cuisine ce soir, puis rentré." }],
      },
      {
        id: "prints", name: "Les traces mouillées", layer: "flat", cx: 4, cy: 4, parts: prints, hit: P10.map(([x, y]) => [x, y, 0, 22]),
        actions: [{ title: "Les traces mouillées.", text: "De grosses semelles crantées : des bottes de neige. Elles contournent la table et s'arrêtent devant la porte de la cave. Qui, ici, prétend n'avoir pas mis le nez dehors ?", note: "Traces de bottes de neige : de la porte du jardin jusqu'à la cave.", hint: "liar" }],
      },
      {
        id: "table", name: "La table", cx: 4.0, cy: 3.8, hit: [[3.6, 3.7, .92, 22, "!got_note"]],
        parts: [{ t: "flat", x: 4, y: 3.8, r: 1.25, ry: .95, c: "#00000035", k: -5 },
          ...[[2.85, 3.05], [5.05, 3.05], [2.85, 4.45], [5.05, 4.45]].map(([x, y]) => box(x, y, .1, .1, .82, "#8a6a44", 0, { k: -4 })),
          box(2.8, 3.0, 2.4, 1.6, .08, "#c49a62", .82, { k: -3 }),
          { t: "face", pts: [[3.45, 3.55, .905], [3.75, 3.55, .905], [3.75, 3.85, .905], [3.45, 3.85, .905]], c: "#fdfbf4", x: `stroke="#6e5c42" stroke-width=".8"`, cls: "paper", if: "!got_note", k: -.6 },
          { t: "dots", cx: 3.6, cy: 3.7, pts: [[3.55, 3.68, .91, "#8a7a60", .7], [3.64, 3.66, .91, "#8a7a60", .7], [3.6, 3.76, .91, "#8a7a60", .7]], if: "!got_note", k: -100.5 },
          { t: "cyl", x: 3.4, y: 3.5, r: .17, h: .35, z: .9, c: "#f4f1ea", top: "#e8e2d4" }, { t: "ring", x: 3.4, y: 3.5, z: 1.1, r: .17, c: "#3a6a9a", w: 2, k: .1 },
          { t: "cyl", x: 4.4, y: 3.9, r: .26, h: .14, z: .9, c: "#e8e2d4", top: "#fff6dc" }, { t: "line", a: [4.42, 3.92, 1.0], b: [4.65, 4.12, 1.28], c: "#9aa0a6", w: 1.6, k: .1 }],
        actions: [
          { when: "!got_note", title: "La table.", text: "Sous le pot de farine, un billet : « Maxence, la clef de la cave est sous le moule, comme d'habitude. Ne laisse surtout pas Étienne goûter la crème : il en volerait tout le bol. — Mathieu ». Le papier est criblé de minuscules trous, comme piqué à l'aiguille.", item: "note" },
          { title: "La table.", text: "Le pot de farine, le saladier, le fouet. Le billet de Mathieu est dans votre poche." },
        ],
      },
      { id: "chair_w", deco: true, cx: 2.65, cy: 3.65, parts: chair(2.4, 3.4, .5, .5, .45, 1.2, "#6b4a2c", "w") },
      { id: "chair_e", deco: true, cx: 5.55, cy: 3.65, parts: chair(5.3, 3.4, .5, .5, .45, 1.2, "#6b4a2c", "e") },
      {
        id: "oil_lamp", name: "La lampe à pétrole", layer: "top", cx: 4, cy: 3.8, hit: [[4, 3.8, 2.5, 26]],
        flash: [4, 3.8, 2.4, "#ffd27a", 150],
        lights: [{ at: [4, 3.8, 2.4], c: "#ffd27a", r: 150, cls: "sway", pivot: [4, 3.8, H], o: .6 }],
        parts: [hanging(4, 3.8, 2.3, [
          { t: "cyl", x: 4, y: 3.8, r: .14, h: .08, z: 2.3, c: "#b8913a" }, { t: "cyl", x: 4, y: 3.8, r: .1, h: .1, z: 2.38, c: "#c9a44c" },
          { t: "cyl", x: 4, y: 3.8, r: .065, h: .3, z: 2.48, c: "#dfe8ea", top: "#2a2a2a" }, { t: "flame", x: 4, y: 3.8, z: 2.53, s: .42 },
          { t: "line", a: [4, 3.8, 2.78], b: [4, 3.8, 2.7], c: "#2a2018", w: 1.6 }], "sway")],
        actions: [
          { when: "sel:note", title: "À contre-jour.", text: "Vous levez le billet devant la flamme. La lumière passe par neuf petits trous, et neuf lettres s'allument, dans l'ordre.", view: "pinholes", flag: "lamp_read", note: "Billet à contre-jour : 9 lettres piquées.", flash: true },
          { title: "La lampe à pétrole.", text: "Mèche haute, flamme vive. Sa lumière est si forte qu'elle traverserait du papier." },
        ],
      },
      {
        id: "dresser", name: "Le vaisselier", side: [1, 0], cx: .35, cy: 4.1, hit: [[.5, 3.72, 1.15, 22]],
        parts: [box(0, 3, .7, 2.2, 1.0, "#6b4a2c"), box(0, 3, .74, 2.2, .05, "#7a5636", 1.0),
          { t: "face", n: [1, 0], pts: [[.71, 3.1, .1], [.71, 4.05, .1], [.71, 4.05, .85], [.71, 3.1, .85]], c: "#5e4026" }, { t: "face", n: [1, 0], pts: [[.71, 4.15, .1], [.71, 5.1, .1], [.71, 5.1, .85], [.71, 4.15, .85]], c: "#5e4026" },
          box(0, 3, .28, 2.2, 2.0, "#5e4026", 1.05, { k: -.5 }), ...[1.25, 1.83, 2.4].map(z => box(0, 3, .34, 2.2, .04, "#7a5636", z, { k: -.4 })), box(0, 3, .36, 2.2, .08, "#5e4026", 2.98, { k: -.3 }),
          ...plates,
          box(.33, 3.6, .35, .25, .2, "#b3201a", 1.05, { top: "#2a1410", k: 1 }),
          { t: "face", pts: [[.33, 3.6, 1.252], [.68, 3.6, 1.252], [.68, 3.85, 1.252], [.33, 3.85, 1.252]], c: "none", x: `stroke="#e8c050" stroke-width="1.4"`, k: 1.1 },
          box(.3, 3.6, .04, .25, .24, "#c42a20", 1.25, { k: .9 }),
          { t: "dots", cx: .5, cy: 3.72, pts: [[.5, 3.72, 1.26, "#d9a04a", 1.4], [.45, 3.68, 1.26, "#d9a04a", 1.1]] }],
        actions: [{ title: "Le vaisselier.", text: "Une boîte de biscuits à la cuillère, grande ouverte. Vide. On a pâtissé ici ce soir, et pas qu'un peu." }],
      },
      { id: "garlic", deco: true, wall: { from: [8, 2], to: [8, 3], z1: 2.5, z2: 3.2, kind: "garlic" } },
      { id: "door_salon", name: "Porte du salon", wall: { from: [0, 1.0], to: [0, 2.4], z1: 0, z2: 2.7, kind: "door" }, actions: [{ go: "salon" }] },
      {
        id: "door_cave", name: "Porte de la cave", wall: { from: [0, 5.8], to: [0, 7.2], z1: 0, z2: 2.2, kind: "door", arch: true, c: "#3e2614", padlock: true, openIf: "open_cave", inside: "#0a0806" },
        actions: [
          { when: "open_cave", go: "cave" },
          { when: "has:key_cave", title: "Porte de la cave.", text: "La clef tourne avec un grincement.", consume: "key_cave", flag: "open_cave", enter: "cave" },
          { title: "Porte de la cave.", text: "Une porte basse, cadenassée. Les traces mouillées s'arrêtent juste devant.", hint: "cave" },
        ],
      },
    ],
  };
})();
