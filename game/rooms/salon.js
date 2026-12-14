// rooms/salon.js — Le Salon (STORY.md 3.3, Room 1, and the finale changes of 3.6)
"use strict";
(function () {
  // ----- tree: red & white baubles, one bigger gold bauble facing the camera -----
  const tx = 1.4, ty = 6.3, orn = [], L1 = [], L2 = [];
  const gold = [tx + Math.cos(Math.PI / 4) * .6, ty + Math.sin(Math.PI / 4) * .6, 1.45];
  [[.95, .6], [.75, 1.2], [.5, 1.8]].forEach(([r, z], l) => {
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * 6.283 + l, p = [tx + Math.cos(a) * r * .8, ty + Math.sin(a) * r * .8, z + .15];
      if (Math.hypot(p[0] - gold[0], p[1] - gold[1]) < .35 && Math.abs(p[2] - gold[2]) < .3) continue; // keep the gold bauble alone
      orn.push([...p, i % 2 ? "#f4f1ea" : "#d22a22", 3.2]);
    }
  });
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * 6.283 * 2.5, z = .6 + i / 40 * 1.9, r = 1 - (z - .55) / 2.5;
    (i % 2 ? L1 : L2).push([tx + Math.cos(a) * r * .95, ty + Math.sin(a) * r * .95, z, i % 3 ? "#ffe9a0" : "#ff6040", 1.7]);
  }
  const treeParts = [
    { t: "flat", x: tx, y: ty, r: .9, c: "#00000055" }, { t: "cyl", x: tx, y: ty, r: .34, h: .38, c: "#9a2a20" }, { t: "cyl", x: tx, y: ty, r: .09, h: .3, z: .38, c: "#4a2a14" },
    { t: "cone", x: tx, y: ty, r: 1.05, h: 1.25, z: .55, c: "#1f4a2b", leaf: 1 }, { t: "cone", x: tx, y: ty, r: .82, h: 1.1, z: 1.15, c: "#235531", leaf: 1 }, { t: "cone", x: tx, y: ty, r: .56, h: 1, z: 1.75, c: "#286036", leaf: 1 },
    { t: "dots", cx: tx, cy: ty, pts: orn, ball: 1 },
    { t: "dots", cx: tx, cy: ty, pts: L1, cls: "tw1", if: "!finale" }, { t: "dots", cx: tx, cy: ty, pts: L2, cls: "tw2", if: "!finale" },
    { t: "dots", cx: tx, cy: ty, pts: L1, cls: "twf1", if: "finale" }, { t: "dots", cx: tx, cy: ty, pts: L2, cls: "twf2", if: "finale" },
    // gold bauble: pulsing before, half-open and dull after, closed again for the finale
    { t: "dots", cx: tx, cy: ty, pts: [[...gold, "#ffd24a", 10]], cls: "halo", if: "!got_key_bureau" },
    { t: "dots", cx: tx, cy: ty, pts: [[...gold, "#e9b52c", 5.6]], ball: 1, cls: "pulse", if: "!got_key_bureau" },
    { t: "dots", cx: tx, cy: ty, pts: [[...gold, "#7d6d45", 5.4], [gold[0], gold[1], gold[2] + .02, "#3a3020", 3.2], [gold[0] + .12, gold[1] + .12, gold[2] + .1, "#8a7a50", 3]], if: "got_key_bureau&!finale" },
    { t: "dots", cx: tx, cy: ty, pts: [[...gold, "#e9b52c", 5.6]], ball: 1, if: "finale" },
    { t: "dots", cx: tx, cy: ty, pts: [[tx, ty, 2.85, "#ffd24a", 5]] },
  ];

  // ----- clock: 7:00 with a red ribbon on a still pendulum; 10:20 and swinging in the finale -----
  const dc = [1.3, .575, 2.67], hand = (ang, len) => [dc[0] + Math.sin(ang) * len, dc[1] + .005, dc[2] + Math.cos(ang) * len];
  const deg = d => d * Math.PI / 180;
  const pend = [{ t: "line", n: [0, 1], a: [1.3, .52, 2.12], b: [1.3, .52, 1.0], c: "#d9b35a", w: 1.8 }, { t: "face", n: [0, 1], pts: circ(1.3, .521, .9, .1, "xz", 12), c: "#e0b84a" }];
  // red satin ribbon: wrapped round the rod, a taut band to the case side, and a small bow with two tails
  const RY = .535, rb = (pts, c, k) => ({ t: "face", n: [0, 1], pts: pts.map(([x, z]) => [x, RY, z]), c, k: k || 0, x: `stroke="#5a0808" stroke-width=".4"` });
  const loop = (cx, cz, r) => ({ t: "face", n: [0, 1], pts: circ(cx, RY, cz, r, "xz", 14), c: "#d61f1a", k: .5, x: `stroke="#5a0808" stroke-width=".4"` });
  const ribbon = [
    { t: "ring", x: 1.3, y: .52, z: 1.5, r: .05, c: "#d61f1a", w: 3, k: .4 },
    rb([[1.3, 1.56], [1.2, 1.6], [1.2, 1.57], [1.3, 1.5]], "#d61f1a", .5),
    loop(1.15, 1.7, .07), loop(1.25, 1.7, .07),
    { t: "face", n: [0, 1], pts: circ(1.19, RY, 1.6, .035, "xz", 10), c: "#8a0e0e", k: .6 },
    rb([[1.17, 1.58], [1.21, 1.58], [1.17, 1.33], [1.13, 1.35]], "#d61f1a", .6),
    rb([[1.21, 1.58], [1.25, 1.58], [1.26, 1.36], [1.22, 1.34]], "#b01a16", .6),
  ].map(p => Object.assign(p, { if: "!finale" }));
  const clockParts = [
    box(1, 0, .6, .5, 2.4, "#5a3420"), box(.95, 0, .7, .56, .54, "#6b4028", 2.4), box(.92, 0, .76, .6, .06, "#3a2010", 2.94),
    { t: "face", n: [0, 1], pts: [[1.13, .505, .55], [1.47, .505, .55], [1.47, .505, 2.22], [1.13, .505, 2.22]], c: "#1c120b" },
    { t: "face", n: [0, 1], pts: circ(dc[0], .565, dc[2], .25, "xz"), c: "#c9a44c" },
    { t: "face", n: [0, 1], pts: circ(dc[0], .57, dc[2], .215, "xz"), c: "#f4ead0", k: .01 },
    { t: "line", n: [0, 1], a: dc, b: hand(deg(210), .13), c: "#111", w: 2.4, k: .2, if: "!finale" },
    { t: "line", n: [0, 1], a: dc, b: hand(0, .19), c: "#111", w: 1.6, k: .2, if: "!finale" },
    { t: "line", n: [0, 1], a: dc, b: hand(deg(310), .13), c: "#111", w: 2.4, k: .2, if: "finale" },
    { t: "line", n: [0, 1], a: dc, b: hand(deg(120), .19), c: "#111", w: 1.6, k: .2, if: "finale" },
    { t: "group", x: 1.3, y: .52, z: 1, parts: pend, if: "!finale" },
    ...ribbon,
    { t: "group", cls: "swing", pivot: [1.3, .52, 2.12], x: 1.3, y: .52, z: 1, parts: pend, if: "finale" },
  ];

  // ----- fireplace with the singed ticket on the hearth -----
  const archPts = [[3.45, 1.11, .06], [4.75, 1.11, .06]];
  for (let i = 0; i <= 10; i++) { const t = i / 10 * Math.PI; archPts.push([4.1 + .65 * Math.cos(t), 1.11, 1.15 + .35 * Math.sin(t)]); }
  const fireParts = [
    box(3, 0, 2.2, 1.1, 2.2, "#7b726a"), box(2.9, 0, 2.4, 1.25, .16, "#4a2c16", 2.2), box(3.4, 0, 1.4, .8, 2.04, "#6d655e", 2.36, { k: 1 }),
    box(2.9, 1.1, 2.4, .5, .06, "#8f877d", 0, { k: -2 }),
    { t: "face", n: [0, 1], pts: archPts, c: "#1a0b05" },
    { t: "face", n: [0, 1], pts: [[3.6, 1.12, .07], [4.6, 1.12, .07], [4.6, 1.12, .25], [3.6, 1.12, .25]], c: "#3a2010" },
    { t: "flame", n: [0, 1], x: 3.9, y: 1.1, z: .2, s: 1.1 }, { t: "flame", n: [0, 1], x: 4.3, y: 1.1, z: .2, s: .8 },
    { t: "dots", cx: 4.1, cy: .6, pts: [[3.1, 1.22, 2.42, "#2f5a2c", 4], [3.5, 1.25, 2.42, "#2f5a2c", 4], [3.9, 1.25, 2.42, "#2f5a2c", 4], [4.1, 1.25, 2.42, "#d22", 3], [4.3, 1.25, 2.42, "#2f5a2c", 4], [4.7, 1.25, 2.42, "#2f5a2c", 4], [5.1, 1.22, 2.42, "#2f5a2c", 4]] },
    // ticket scrap (left half) + pulsing ember
    { t: "face", pts: [[3.36, 1.17, .065], [3.7, 1.15, .065], [3.73, 1.37, .065], [3.38, 1.39, .065]], c: "#f1e6c6", x: `stroke="#3a2a1a" stroke-width=".6"`, k: 3, if: "!got_ticket_l" },
    { t: "face", pts: [[3.64, 1.155, .066], [3.71, 1.15, .066], [3.735, 1.37, .066], [3.66, 1.375, .066]], c: "#5a3018", k: 3.1, if: "!got_ticket_l" },
    { t: "dots", cx: 3.5, cy: .5, pts: [[3.71, 1.3, .07, "#ff9a3a", 6]], cls: "emberglow", if: "!got_ticket_l" },
    { t: "dots", cx: 3.5, cy: .5, pts: [[3.71, 1.3, .07, "#ff5a10", 2.6]], cls: "ember", if: "!got_ticket_l" },
  ];

  // ----- pedestal table: cup, book, candle; casket + charlotte for the finale -----
  const stripes = [];
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, c = Math.cos(a), s = Math.sin(a); stripes.push({ t: "line", n: [c, s], a: [6.0 + c * .28, 6.18 + s * .28, .8], b: [6.0 + c * .28, 6.18 + s * .28, 1.1], c: "#c9a46a", w: 1.6, if: "finale" }); }
  const tableParts = [
    { t: "flat", x: 5.7, y: 6, r: .55, c: "#00000050" }, { t: "cyl", x: 5.7, y: 6, r: .12, h: .7, c: "#4a2a14" }, { t: "cyl", x: 5.7, y: 6, r: .55, h: .08, z: .7, c: "#6b4222" },
    { t: "flat", x: 5.45, y: 5.85, z: .785, r: .1, c: "#e8e0cc", if: "!finale" }, { t: "cyl", x: 5.45, y: 5.85, r: .065, h: .09, z: .79, c: "#f0e8d4", top: "#8a5a30", if: "!finale" },
    box(5.62, 5.72, .22, .3, .03, "#efe6cc", .78, { if: "!finale" }), box(5.85, 5.72, .22, .3, .03, "#e4dac0", .78, { if: "!finale" }),
    { t: "cyl", x: 5.95, y: 6.2, r: .05, h: .3, z: .78, c: "#f2ead2", if: "!finale" }, { t: "flame", x: 5.95, y: 6.2, z: 1.08, s: .35, if: "!finale" },
    box(5.2, 5.6, .5, .4, .3, "#3a2414", .78, { if: "finale" }), box(5.42, 5.6, .06, .4, .31, "#b01818", .78, { if: "finale", k: .1 }), box(5.2, 5.77, .5, .06, .31, "#b01818", .78, { if: "finale", k: .1 }),
    { t: "dots", cx: 5.45, cy: 5.8, pts: [[5.45, 5.8, 1.1, "#8a0f0f", 3.6]], if: "finale" },
    { t: "flat", x: 6.0, y: 6.18, z: .785, r: .36, c: "#fbfaf4", s: "#d8d4c8", sw: 1, if: "finale" },
    { t: "cyl", x: 6.0, y: 6.18, r: .28, h: .3, z: .8, c: "#f3e6c8", top: "#f7ecd6", if: "finale" }, ...stripes,
    { t: "dots", cx: 6, cy: 6.18, pts: [[6, 6.18, 1.11, "#d4202a", 2.4], [6.1, 6.1, 1.11, "#d4202a", 2.2], [5.9, 6.26, 1.11, "#d4202a", 2.2], [6.1, 6.28, 1.11, "#d4202a", 2.2], [5.9, 6.08, 1.11, "#d4202a", 2.2]], if: "finale" },
  ];

  // ----- characters (finale) -----
  // looks come from the cast sheet (story.js CAST), so portraits and figures always match
  const look = (id, extra) => { const p = CAST.people.find(c => c.id === id).p; return Object.assign({ body: p.body, hair: p.hair, f: p.f.concat(extra || []) }, p.scene || {}); };
  // seated in her armchair; drawn over the chair so she stays readable from every side
  const ysolde = figure(5.78, 2.38, Object.assign(look("ysolde"), { seated: true, z: .48 })).map(p => Object.assign(p, { k: 5 }));
  const people = [
    { id: "firmin", x: 6.6, y: 5.2, o: look("firmin") },
    { id: "annick", x: 6.8, y: 6.6, o: look("annick") },
    { id: "arthur", x: 4.6, y: 6.9, o: look("arthur") },
    { id: "ravel", x: 4.1, y: 1.6, o: look("ravel", ["cider"]) },
  ];

  ROOMS.salon = {
    name: "Le Salon", wall: "brick", wc: "#7a2a22", mc: "#3b130e", floor: "parquet", fl: ["#b47c4f", "#a06d45"], amb: "#ff7a30", sound: "salon",
    exits: [{ x: 6.8, y: 1.4, dir: "n", door: "door_bureau" }, { x: 7.2, y: 5.7, dir: "e", door: "door_cuisine" }],
    objs: [
      { id: "rug", deco: true, layer: "flat", cx: 4.3, cy: 4.4, parts: [{ t: "flat", x: 4.3, y: 4.4, r: 1.6, c: "#6a1c16", s: "#c9a44c", sw: 2.2 }, { t: "flat", x: 4.3, y: 4.4, r: 1.1, c: "#7e261c", s: "#c9a44c", sw: 1.5 }] },
      {
        id: "clock", name: "L'horloge comtoise", side: [0, 1], cx: 1.3, cy: .3, parts: clockParts, hit: [[1.3, .55, 2.67, 22]],
        actions: [
          { when: "finale", title: "L'horloge comtoise.", text: "Le balancier a repris sa course." },
          { title: "L'horloge comtoise.", text: "Elle s'est arrêtée sur 7 heures pile. Derrière la vitre, un ruban rouge noue le balancier au boîtier : on ne l'a pas laissée s'arrêter, on l'a arrêtée.", note: "L'horloge du salon a été arrêtée exprès sur 7 h." },
        ],
      },
      {
        id: "fireplace", name: "La cheminée", side: [0, 1], cx: 4.1, cy: .6, parts: fireParts, hit: [[3.55, 1.27, .07, 22, "!got_ticket_l"]],
        lights: [{ at: [4.1, 1.6, .6], c: "#ff8a2a", r: 230, cls: "fire", o: .45 }],
        actions: [
          { when: "!got_ticket_l", title: "La cheminée.", text: "Au bord de l'âtre, un ticket a échappé aux flammes, roussi et déchiré net en deux. On lit : « MAR… DE N… », « Chalet… », « 15 déc… ». L'autre moitié est ailleurs.", item: "ticket_l" },
          { title: "La cheminée.", text: "Le feu crépite pour personne. Il n'y a plus rien au bord de l'âtre." },
        ],
      },
      { id: "stockings", deco: true, side: [0, 1], cx: 4.1, cy: 1.3, parts: [3.3, 4.1, 4.9].flatMap(x => [box(x - .1, 1.25, .2, .07, .42, "#b3201a", 1.7), box(x - .1, 1.25, .26, .07, .1, "#b3201a", 1.7), box(x - .11, 1.25, .22, .08, .12, "#f2ece0", 2.08)]) },
      {
        id: "door_bureau", name: "Porte du bureau", wall: { from: [6.1, 0], to: [7.5, 0], z1: 0, z2: 2.7, kind: "door", openIf: "open_bureau", glint: "!open_bureau", needle: true, inside: "#1d140c", glowIn: false },
        hit: [[7.32, 0, 1.27, 22, "!open_bureau"]],
        actions: [
          { when: "open_bureau", go: "bureau" },
          { when: "has:key_bureau", title: "Porte du bureau.", text: "La petite clé tourne sans un bruit.", consume: "key_bureau", flag: "open_bureau", enter: "bureau" },
          { title: "Porte du bureau.", text: "Fermée à clé. Une aiguille de sapin est restée coincée dans la serrure : celui qui a fermé cette porte avait les mains dans le sapin.", note: "Une aiguille de sapin dans la serrure du bureau.", hint: "tree" },
        ],
      },
      { id: "bookshelf", deco: true, side: [1, 0], cx: .3, cy: 1.8, parts: shelfUnit(0, .9, 1.8, "#4a2c18", 2.9) },
      {
        id: "window", name: "La fenêtre", wall: { from: [0, 3.2], to: [0, 4.8], z1: 1.3, z2: 3.2, kind: "window", scene: "park", seed: 11, curtain: "#7a1a16" },
        actions: [{ title: "La fenêtre.", text: "Dans la neige, une tache rouge vif sur le portail… pas du sang : un brin de laine rouge, accroché au fer. Tout en bas de la colline, les lumières du village clignotent.", note: "Laine rouge accrochée au portail. Des lumières en bas, au village." }],
      },
      {
        id: "tree", name: "Le sapin", cx: 1.4, cy: 6.3, parts: treeParts, hit: [[gold[0], gold[1], gold[2], 22]],
        lights: [{ at: [1.4, 6.3, 1.7], c: "#ffe9a0", r: 105, cls: "slow" }],
        actions: [
          { when: "!got_key_bureau", title: "Le sapin.", text: "Boules rouges, boules blanches… et une seule boule dorée, bien trop lourde pour du verre. Elle se dévisse : à l'intérieur, une petite clé de laiton étiquetée « Bureau ».", item: "key_bureau" },
          { when: "finale", title: "Le sapin.", text: "La boule dorée a retrouvé sa place, bien refermée." },
          { title: "Le sapin.", text: "Boules rouges, boules blanches… et la boule dorée, dévissée, vide et terne." },
        ],
      },
      {
        id: "rocker", name: "Le rocking-chair", cx: 3, cy: 3.4, parts: [{ t: "flat", x: 3, y: 3.35, r: .5, c: "#00000040" }, { t: "group", cls: "rock", pivot: [3, 3.4, 0], x: 3, y: 3.4, parts: rocker(2.6, 2.9) }],
        actions: [{ title: "Le rocking-chair.", text: "Il se balance encore, tout doucement. Votre cœur s'accélère… puis vous sentez le courant d'air qui descend de la cheminée. C'est lui qui le berce : personne ne vient de s'y asseoir." }],
      },
      {
        id: "armchair", deco: true, cx: 5.8, cy: 2.35, parts: [
          { t: "flat", x: 5.8, y: 2.35, r: .6, c: "#00000040" }, box(5.3, 1.9, 1, .9, .42, "#2f5a3c"), box(5.42, 2.06, .7, .58, .08, "#3d7050", .42),
          box(6.1, 1.9, .2, .9, 1.3, "#28503a"), box(5.3, 1.9, .82, .16, .72, "#2a5338"), box(5.3, 2.64, .82, .16, .72, "#2a5338"),
          ...ysolde.map(p => Object.assign({ if: "finale" }, p)),
        ],
      },
      { id: "rug_center", deco: true, layer: "flat", cx: 4.3, cy: 4.4, parts: [{ t: "flat", x: 4.3, y: 4.4, r: .45, c: "#c9a44c", ry: .45 }, { t: "flat", x: 4.3, y: 4.4, r: .36, c: "#6a1c16" }] },
      {
        id: "gueridon", name: "Le guéridon", cx: 5.7, cy: 6, parts: tableParts,
        lights: [{ at: [5.95, 6.2, 1.1], c: "#ffb050", r: 85, cls: "flicker", if: "!finale" }],
        actions: [
          { when: "finale", title: "Le guéridon.", text: "Un coffret de bois sombre, scellé de cire rouge, et une charlotte couronnée de biscuits à la cuillère." },
          { title: "Le guéridon.", text: "Une tasse de thé froid et un roman policier ouvert au dernier chapitre. Quelqu'un voulait connaître le coupable avant vous." },
        ],
      },
      {
        id: "lamp", deco: true, cx: 7.1, cy: 2.2, lights: [{ at: [7.1, 2.2, 1.9], c: "#ffd890", r: 140 }],
        parts: [{ t: "flat", x: 7.1, y: 2.2, r: .3, c: "#00000050" }, { t: "cyl", x: 7.1, y: 2.2, r: .2, h: .06, c: "#2a2a2a" }, { t: "cyl", x: 7.1, y: 2.2, r: .04, h: 1.8, c: "#2a2a2a" }, { t: "cone", x: 7.1, y: 2.2, r: .34, h: .45, z: 1.7, c: "#f0e2b8" }],
      },
      {
        id: "chandelier", deco: true, layer: "top", cx: 4.2, cy: 4.2,
        lights: [{ at: [4.2, 4.2, 3.4], c: "#ffd890", r: 200, cls: "slow", if: "finale" }],
        parts: [{ t: "line", a: [4.2, 4.2, 3.75], b: [4.2, 4.2, H], c: "#2a1a10", w: 2 }, { t: "flat", x: 4.2, y: 4.2, z: 3.6, r: .6, c: "none", s: "#2a1a10", sw: 3 },
          ...[0, 1, 2, 3, 4, 5].flatMap(i => { const a = i / 6 * 6.283, x = 4.2 + Math.cos(a) * .55, y = 4.2 + Math.sin(a) * .55; return [{ t: "line", a: [4.2, 4.2, 3.75], b: [x, y, 3.6], c: "#2a1a10", w: 1 }, { t: "cyl", x, y, r: .045, h: .2, z: 3.6, c: "#f2ead2" }, { t: "flame", x, y, z: 3.8, s: .32, if: "finale" }]; })],
      },
      {
        id: "door_cuisine", name: "Porte de la cuisine", wall: { from: [8, 5.0], to: [8, 6.4], z1: 0, z2: 2.7, kind: "door", ajar: "far", gapC: "#ffd27a", wideIf: "finale", glowIn: true },
        actions: [{ go: "cuisine" }],
      },
      ...people.map(p => ({ id: p.id, deco: true, if: "finale", cx: p.x, cy: p.y, parts: figure(p.x, p.y, p.o) })),
    ],
  };
})();
