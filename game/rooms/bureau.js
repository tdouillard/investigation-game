// rooms/bureau.js — Le Bureau (STORY.md 3.3, Room 2)
"use strict";
(function () {
  const files = [];
  [.05, .75, 1.45, 2.15].forEach((z, s) => {
    for (let i = 0; i < 10; i++) {
      const x = 5.3 + i * .225;
      if (s === 2 && i === 4) continue; // the box that sticks out
      files.push(box(x, .08, .2, .48, .5, ["#cdb990", "#c2ad82", "#d8c6a0", "#bfa678"][(i + s) % 4], z + .06));
    }
  });
  const archives = [
    box(5.2, 0, 2.4, .08, 2.8, "#2a1a0e"), box(5.2, 0, .08, .6, 2.8, "#3a2414"), box(7.52, 0, .08, .6, 2.8, "#3a2414"), box(5.2, 0, 2.4, .62, .08, "#3a2414", 2.8),
    ...[.05, .75, 1.45, 2.15].map(z => box(5.2, 0, 2.4, .6, .06, "#4a2e1a", z)), ...files,
    box(6.2, .08, .2, .77, .5, "#e2d2ac", 1.51, { k: .3 }),
    { t: "face", n: [0, 1], pts: [[6.23, .855, 1.64], [6.37, .855, 1.64], [6.37, .855, 1.86], [6.23, .855, 1.86]], c: "#ffffff", k: .4 },
  ];
  const coatrack = [
    { t: "flat", x: .6, y: 6.9, r: .32, c: "#00000045" }, box(.3, 6.86, .6, .08, .05, "#2a1a10"), box(.56, 6.6, .08, .6, .05, "#2a1a10"),
    { t: "cyl", x: .6, y: 6.9, r: .035, h: 2.3, c: "#2a1a10" },
    box(.35, 6.98, .5, .2, 1.2, "#1f2a44", .9), box(.38, 6.97, .44, .22, .12, "#2a3858", 1.98),
    { t: "line", n: [0, 1], a: [.6, 7.19, 1.0], b: [.6, 7.19, 2.05], c: "#141c30", w: 1.2 },
    box(.86, 6.9, .06, .12, .95, "#8d8f94", 1.15),
    { t: "flat", x: .6, y: 6.9, z: 2.3, r: .22, c: "#141414" }, { t: "cyl", x: .6, y: 6.9, z: 2.3, r: .14, h: .2, c: "#1a1a1a", k: .1 },
  ];
  ROOMS.bureau = {
    name: "Le Bureau", wall: "stripe", wc: "#2e4a3c", mc: "#253d31", floor: "boards", fl: ["#7a5232", "#6b4728"], amb: "#e8c070", lock: "open_bureau", lockMsg: "🔒 Le bureau est fermé à clé.", sound: "bureau",
    exits: [{ x: 6.8, y: 7.2, dir: "s", door: "door_salon" }],
    objs: [
      { id: "rug", deco: true, layer: "flat", cx: 3.8, cy: 4.6, parts: [{ t: "flat", x: 3.8, y: 4.6, r: 1.4, c: "#1f3a2a", s: "#8a1c1c", sw: 3 }, { t: "flat", x: 3.8, y: 4.6, r: 1.15, c: "none", s: "#8a1c1c", sw: 1 }] },
      {
        id: "desk", name: "Le secrétaire", cx: 3.6, cy: 2.6, hit: [[3.35, 2.57, .98, 22, "!got_telegram"]],
        lights: [{ at: [4.3, 2.55, 1.15], c: "#ffe0a0", r: 120, cls: "hum" }],
        parts: [
          { t: "flat", x: 3.6, y: 2.6, r: 1.1, c: "#00000040", k: -4 }, box(2.6, 2.1, .15, 1, .85, "#3a2414", 0, { k: -3 }), box(4.45, 2.1, .15, 1, .85, "#3a2414", 0, { k: -3 }), box(2.75, 2.12, 1.7, .9, .3, "#33200f", .55, { k: -3 }),
          box(2.55, 2.05, 2.1, 1.1, .12, "#5a3a22", .85),
          box(3.1, 2.4, .5, .35, .02, "#f3e08a", .97, { if: "!got_telegram", top: "#f7e48e", k: 2 }),
          { t: "face", pts: [[3.1, 2.44, .995], [3.6, 2.44, .995], [3.6, 2.5, .995], [3.1, 2.5, .995]], c: "#c0261c", k: 2.2, if: "!got_telegram" },
          { t: "face", pts: [[3.16, 2.58, .995], [3.5, 2.58, .995], [3.5, 2.6, .995], [3.16, 2.6, .995]], c: "#6a5a3a", k: 2.2, if: "!got_telegram" },
          { t: "cyl", x: 2.85, y: 2.35, r: .07, h: .1, z: .97, c: "#141414", k: 2 }, { t: "line", a: [2.85, 2.35, 1.05], b: [2.75, 2.25, 1.35], c: "#e8e0d0", w: 1.4, k: 2.1 },
          { t: "cyl", x: 4.3, y: 2.4, r: .1, h: .04, z: .97, c: "#c9a44c", k: 2 }, { t: "cyl", x: 4.3, y: 2.4, r: .025, h: .33, z: 1.0, c: "#c9a44c", k: 2 },
          { t: "lcyl", x: 4.3, y: 2.4, z: 1.3, r: .12, len: .5, axis: "x", c: "#2f7a3e", cap: "#ffe7a8", k: 2.3 },
        ],
        actions: [
          { when: "!got_telegram", title: "Le secrétaire.", text: "Sous la lampe verte, un télégramme : « SL WYLTPLY TVA LZA KLJVYHAPVU ZAVW ». Dessous, à l'encre, de la main de Thomas : « Reculez chaque lettre d'autant d'heures qu'il en était quand je suis parti. — T. G. »", item: "telegram" },
          { title: "Le secrétaire.", text: "La lampe verte éclaire le sous-main, vide. Le télégramme est dans votre poche." },
        ],
      },
      {
        id: "chair", name: "La chaise du notaire", cx: 3.6, cy: 3.6, hit: [[3.58, 3.53, .6, 22]],
        parts: [{ t: "flat", x: 3.6, y: 3.6, r: .4, c: "#00000040" }, ...chair(3.3, 3.3, .6, .6, .5, 1.4, "#5a3a22", "s"),
          box(3.36, 3.36, .45, .35, .05, "#9b1c1c", .57, { k: .2 }), { t: "face", pts: [[3.4, 3.38, .625], [3.78, 3.38, .625], [3.78, 3.42, .625], [3.4, 3.42, .625]], c: "#f2ead8", k: .3 }],
        actions: [{
          title: "Les dépositions.", html: true, flag: "read_statements",
          text: "Une chemise rouge, remplie de la main de Clarisse.<br>— <i>Clarisse :</i> « À 7 h, j'étais au salon, dans mon fauteuil. »<br>— <i>Maxence :</i> « À 7 h, j'étais au salon aussi, sur l'escabeau, les mains pleines de guirlandes. »<br>— <i>Mathieu :</i> « À 7 h, j'étais seul dans la cuisine, les mains dans la crème. »<br>— <i>Étienne (« ne quitte jamais son écharpe rouge ») :</i> « À 7 h, j'aidais Mathieu en cuisine. Je n'ai pas mis le nez dehors de la soirée. »",
          notes: ["Clarisse et Maxence : au salon à 7 h.", "Mathieu : SEUL en cuisine à 7 h.", "Étienne (écharpe rouge) : en cuisine AVEC Mathieu à 7 h, jamais sorti."],
        }],
      },
      {
        id: "coatrack", name: "Le portemanteau", side: [1, 0], cx: .6, cy: 6.9, parts: coatrack,
        actions: [{ title: "Le portemanteau.", text: "Le lourd manteau de Thomas, son chapeau, son écharpe grise. Il fait moins cinq dehors : personne ne s'enfuit sans son manteau. Thomas n'a pas quitté la maison.", flag: "coat_seen", note: "Le manteau de Thomas est resté ici : il est encore dans la maison." }],
      },
      {
        id: "safe", name: "Le coffre-fort", side: [1, 0], cx: .6, cy: 4.1,
        parts: [box(.1, 3.6, 1, 1, 1.2, "#3b3d44"),
          { t: "face", n: [1, 0], pts: [[1.11, 3.7, .12], [1.11, 4.5, .12], [1.11, 4.5, 1.08], [1.11, 3.7, 1.08]], c: "#121316" },
          { t: "face", n: [1, 0], pts: [[1.112, 3.72, .55], [1.112, 4.48, .55], [1.112, 4.48, .58], [1.112, 3.72, .58]], c: "#2a2c31" },
          { t: "face", n: [1, 0], pts: [[1.115, 3.92, .22], [1.115, 4.28, .22], [1.115, 4.28, .44], [1.115, 3.92, .44]], c: "#f4f1e6" },
          { t: "face", pts: [[1.11, 3.66, .12], [1.68, 4.23, .12], [1.68, 4.23, 1.08], [1.11, 3.66, 1.08]], c: "#4a4c55", k: .6 },
          { t: "dots", cx: .6, cy: 4.1, pts: [[1.42, 3.97, .62, "#c9a44c", 3.6]] }],
        actions: [{ title: "Le coffre-fort.", text: "Ouvert, et vide. Une étiquette de la main de Thomas : « Rien ici. Vraiment rien. Cherchez ailleurs. » Fausse piste, et il le savait." }],
      },
      {
        id: "window", name: "La fenêtre", wall: { from: [0, 1.0], to: [0, 2.6], z1: 1.3, z2: 3.2, kind: "window", scene: "smooth", seed: 23, curtain: "#1f4a33" },
        lights: [{ at: [.6, 1.8, 1.4], c: "#9fb8e0", r: 110, cls: "slow" }],
        actions: [{ title: "La fenêtre.", text: "La neige est lisse sous cette fenêtre, sans une trace. Personne n'est sorti par ici." }],
      },
      {
        id: "archives", name: "Les archives", side: [0, 1], cx: 6.4, cy: .3, parts: archives,
        actions: [{ title: "Les archives.", text: "Des dossiers classés par année. Un carton dépasse : « Dossier K. — À n'ouvrir qu'au dessert ». Il est vide… pour l'instant." }],
      },
      {
        id: "globe", name: "Le globe", cx: 6.4, cy: 5.4,
        parts: [{ t: "flat", x: 6.4, y: 5.4, r: .3, c: "#00000045" }, { t: "cyl", x: 6.4, y: 5.4, r: .22, h: .06, c: "#4a2a14" }, { t: "cyl", x: 6.4, y: 5.4, r: .04, h: .56, z: .06, c: "#4a2a14" },
          { t: "sphere", x: 6.4, y: 5.4, z: .85, r: .25, c: "#3a6b8a" }, { t: "fdots", x: 6.4, y: 5.4, pts: [[-.06, .92, .2, "#7a9a5a", 3], [.08, .8, .2, "#7a9a5a", 2.2]] }],
        actions: [{ title: "Le globe.", text: "Il est tourné vers la Bretagne. Évidemment." }],
      },
      { id: "diploma", deco: true, wall: { from: [2.2, 0], to: [3.2, 0], z1: 2.4, z2: 3.2, kind: "frame" } },
      {
        id: "armchair_l", deco: true, cx: 5.85, cy: 2.85, parts: [{ t: "flat", x: 5.85, y: 2.85, r: .55, c: "#00000040" }, box(5.4, 2.4, .9, .9, .42, "#6b3a22"), box(5.4, 2.4, .9, .2, 1.1, "#5a2f1a"),
          box(5.4, 2.4, .14, .9, .7, "#5a2f1a"), box(6.16, 2.4, .14, .9, .7, "#5a2f1a"), box(5.55, 2.6, .6, .65, .07, "#7a4428", .42)],
      },
      {
        id: "door_salon", name: "Porte du salon", wall: { from: [6.1, 8], to: [7.5, 8], z1: 0, z2: 2.7, kind: "door" },
        actions: [{ go: "salon" }],
      },
    ],
  };
})();
