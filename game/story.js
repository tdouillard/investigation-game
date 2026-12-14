// story.js — French texts that are not tied to one room (STORY.md 3.1, 3.3, 3.5, 3.6).
"use strict";
const ROOMS = {}; // filled by rooms/*.js
const STORY = {
  title: "Neige rouge sur Kerdaniel",
  // Title screen shown before the intro card (not in STORY.md: sets up why the detective comes)
  prologue: {
    kicker: "Une enquête en quatre pièces",
    paras: [
      "15 décembre, 20 h. Votre téléphone sonne. Au bout du fil, une voix familière, un peu essoufflée : Clarisse Guillard.",
      "« Détective ? Il se passe quelque chose de très étrange à Kerdaniel. Nous étions réunis en famille au manoir, et Thomas a disparu ce soir, avec le coffret scellé de la famille. Avant de partir, il a seulement dit : \"Trouvez mes trois mots, et vous me trouverez.\" Vous êtes la seule personne capable de démêler cette affaire. Venez, je vous en prie. »",
      "Elle raccroche avant que vous ayez pu poser la moindre question. Dehors, il neige depuis le matin. Vous prenez votre manteau, votre carnet… et la route de Kerdaniel.",
    ],
    mission: "Explorez le manoir, réunissez les indices et retrouvez les trois mots de Thomas.",
    howto: [
      ["👆", "Touchez les objets pour les examiner."],
      ["🎒", "Touchez un objet de l'inventaire pour le prendre en main, puis touchez le décor pour l'utiliser."],
      ["📐", "Le plan vous mène d'une pièce à l'autre."],
      ["📓", "Le carnet garde vos notes ; c'est là que vous inscrirez les trois mots. 💡 pour un indice."],
    ],
    go: "Partir pour Kerdaniel",
  },
  intro: {
    head: "Manoir de Kerdaniel — 15 décembre, 22 h",
    text: "La neige a coupé la route ; vous finissez à pied. Toutes les fenêtres sont allumées, mais personne ne répond. Sur la porte, un mot épinglé :",
    quote: "« Détective, Thomas a disparu ce soir, à l'heure où l'horloge s'est tue. Le coffret scellé de la famille a disparu avec lui. En partant, il a dit : \"Trouvez mes trois mots, et vous me trouverez.\" Nous sommes tous dehors à le chercher. Faites comme chez vous. — Clarisse »",
  },
  // Caesar telegram (Bureau)
  telegram: "SL WYLTPLY TVA LZA KLJVYHAPVU ZAVW",
  telegramKey: "« Reculez chaque lettre d'autant d'heures qu'il en était quand je suis parti. — T. G. »",
  // Mathieu's note; [x] = letter pricked with a needle (C-H-A-R-L-O-T-T-E)
  pricked: "Maxence, la [c]lef de la cave est sous le moule, comme d'[h][a]bitude. Ne laisse su[r]tout pas Étienne goûter [l]a crème : il en v[o]lerai[t] [t]out l[e] bol. — Mathieu",
  wrong: "Non… le dossier ne tient pas debout. Relisez vos indices.",
  // only used when the words are found out of order (not in STORY.md)
  thirdEarly: "Troisième mot consigné.",
  allWords: "Les trois mots sont consignés… Là-haut, l'horloge se remet à sonner.",
  finale: {
    paras: [
      "Le salon a changé. Le lustre brûle de toutes ses bougies, le sapin scintille, et le balancier de l'horloge a repris sa course. Sur le guéridon, à la place de la tasse froide : un coffret de bois sombre, scellé de cire rouge, et à côté, une charlotte couronnée de biscuits à la cuillère.",
      "Ils sont tous là, les cinq Guillard. Clarisse, droite dans son fauteuil. Maxence, ses gants blancs à la main. Mathieu, toque blanche et farine jusqu'aux coudes. Étienne, l'écharpe rouge effilochée au bout. Et, debout devant la cheminée, Thomas en personne, bien vivant, une coupe de cidre à la main.",
      "« Asseyez-vous, détective, dit-il. Comme dans les meilleurs romans, tout le monde est coupable. »",
      "Thomas a arrêté l'horloge et chiffré le télégramme. Maxence, majordome d'un soir, a caché la clé dans la boule dorée. « Pour une fois, ce n'était pas le majordome, glisse-t-il. Enfin… pas seulement. » Mathieu a piqué son billet à l'aiguille. Étienne a bravé la neige jusqu'au chalet n°12. Et tous attendaient, derrière la porte du cellier, en retenant leurs rires.",
      "« Vous avez cru suivre trois indices, sourit Clarisse. Vous avez suivi nos trois alibis. À 7 heures, Maxence s'occupait de la décoration, Mathieu montait sa charlotte, et Étienne courait le marché de Noël. »",
      "Thomas brise le cachet. Dans le coffret, sur une carte crème, trois mots : <b>DÉCORATION · CHARLOTTE · MARCHÉ DE NOËL</b>.",
      "« Voilà le thème de votre cadeau. Il n'y a jamais eu de crime. Seulement une fête qui vous attendait. »",
    ],
    words: ["DÉCORATION", "CHARLOTTE", "MARCHÉ DE NOËL"],
    last: "Affaire classée. Joyeux anniversaire, détective !",
  },
};

// Inventory items. `view` opens a special card; `merge` combines two items into one slot.
// The household (cast screen, also reachable from the 👪 button). Built from STORY.md 3.1 "Cast".
// `where` is what the detective believes tonight; `found` replaces it in the finale, with `secret` revealed.
// `clue` lines appear once the matching flag is set during the investigation.
const CAST = {
  intro: "Ce soir, les cinq membres de la famille Guillard s'étaient donné rendez-vous au manoir de Kerdaniel, la vieille maison de famille. Thomas a disparu à 7 heures, et le coffret de la famille avec lui. D'après le mot épinglé sur la porte, les quatre autres sont partis le chercher dans la neige. Quand vous arrivez, à 22 h, la maison est vide.",
  finaleIntro: "Personne n'était dehors. Tous attendaient derrière la porte du cellier. Voici le vrai rôle de chacun.",
  people: [
    { id: "ravel", name: "Thomas Guillard", role: "Le notaire de la famille", look: "Lunettes rondes cerclées d'or, chevalière qui scelle la cire rouge. C'est lui qui garde le coffret scellé des Guillard.",
      where: "🔎 Disparu ce soir, à 7 heures, avec le coffret.", found: "Bien vivant, au salon, une coupe de cidre à la main.",
      secret: "A tout mis en scène : il a arrêté l'horloge, chiffré le télégramme et déchiré le ticket, puis s'est caché dans le cellier.",
      clues: [["coat_seen", "Son manteau est resté au bureau : il n'a pas quitté la maison."]],
      p: { bg: "#3a2a1a", body: "#6b4a2c", hair: "#3a2414", f: ["glasses", "ring", "tie", "moustache"] } },
    { id: "ysolde", name: "Clarisse Guillard", role: "La maîtresse de maison", look: "Chignon impeccable, collier de perles. Elle tient la maison ce soir, et c'est elle qui vous a téléphoné.",
      where: "❄️ Dehors, à la recherche de Thomas, d'après son mot.", found: "Au salon, droite dans son fauteuil.",
      secret: "A imaginé la surprise, puis vous a téléphoné pour vous faire venir. Son mot sur la porte mentait, gentiment.",
      clues: [["read_statements", "Déposition : « À 7 h, j'étais au salon, dans mon fauteuil. »"]],
      p: { bg: "#2a1a33", body: "#4b2d5a", hair: "#5a3420", f: ["chignon", "pearls", "dress"] } },
    { id: "firmin", name: "Maxence Guillard", role: "Le majordome d'un soir", look: "Gants blancs, gilet rayé : ce soir, il a tenu à faire le service. Le suspect idéal : c'est toujours le majordome, non ?",
      where: "❄️ Dehors avec les autres, d'après le mot.", found: "Au salon, ses gants blancs à la main.",
      secret: "A fermé le bureau et caché la clé dans la boule dorée du sapin. Pour une fois, le plus honnête de la maison.",
      clues: [["read_statements", "Déposition : « À 7 h, j'étais au salon aussi, sur l'escabeau, les mains pleines de guirlandes. »"]],
      p: { bg: "#1c1c22", body: "#1a1a1e", hair: "#3a3a3a", f: ["stripes", "gloves"] } },
    { id: "annick", name: "Mathieu Guillard", role: "Le cuisinier", look: "Tablier enfariné et haute toque blanche : ce soir, c'est lui aux fourneaux.",
      where: "❄️ Dehors avec les autres, d'après le mot.", found: "Au salon, toque blanche et farine jusqu'aux coudes.",
      secret: "A piqué son billet à l'aiguille et glissé la clé de la cave sous le moule. Il disait vrai.",
      clues: [["read_statements", "Déposition : « À 7 h, j'étais seul dans la cuisine, les mains dans la crème. »"]],
      p: { bg: "#1a2a40", body: "#2d4f8a", hair: "#6a4a2a", f: ["apron", "toque"] } },
    { id: "arthur", name: "Étienne Guillard", role: "Le plus jeune de la famille", look: "Une très longue écharpe rouge, qu'il ne quitte jamais.",
      where: "❄️ Dehors avec les autres, d'après le mot.", found: "Au salon, l'écharpe rouge effilochée au bout.",
      secret: "A marché jusqu'au marché de Noël du village à 7 h. Sa déposition était le mensonge prévu par le scénario.",
      clues: [["read_statements", "Déposition : « À 7 h, j'aidais Mathieu en cuisine. Je n'ai pas mis le nez dehors de la soirée. »"]],
      p: { bg: "#1f3320", body: "#3c6b3a", hair: "#5a3a1a", f: ["scarf", "young"] } },
  ],
};

const ITEMS = {
  key_bureau: { icon: "🗝️", name: "Clé du bureau", text: "Une petite clé de laiton étiquetée « Bureau »." },
  telegram: { icon: "✉️", name: "Télégramme chiffré", view: "decoder", hint: "cipher" },
  ticket_l: { icon: "🎫", name: "Ticket déchiré (gauche)", text: "« MAR… DE N… » / « Chalet… » / « 15 déc… » — roussi, déchiré net.", hint: "liar", merge: { with: "ticket_r", into: "ticket" } },
  ticket_r: { icon: "🎫", name: "Ticket déchiré (droite)", text: "« …CHÉ …OËL » / « …n°12 — 1 vin chaud » / « …19 h 05 »", hint: "liar", merge: { with: "ticket_l", into: "ticket" } },
  ticket: { icon: "🎟️", name: "Ticket reconstitué", view: "ticket", hint: "liar" },
  note: { icon: "📜", name: "Billet de Mathieu", text: "« Maxence, la clef de la cave est sous le moule, comme d'habitude. Ne laisse surtout pas Étienne goûter la crème : il en volerait tout le bol. — Mathieu ». Le papier est criblé de minuscules trous, comme piqué à l'aiguille.", hint: "pin" },
  key_cave: { icon: "🔑", name: "Clé de la cave", text: "Une clef de fer, froide." },
};

const HINTS = {
  tree: { label: "Porte du bureau", lines: ["La serrure du bureau garde un souvenir de celui qui l'a fermée : une aiguille de sapin.", "Regardez bien le sapin du salon : une seule boule n'est pas comme les autres. Touchez la boule dorée."] },
  cipher: { label: "Mot I", lines: ["Thomas parle de l'heure à laquelle il est parti. Dans ce manoir, une horloge s'est arrêtée à cette heure-là.", "L'horloge du salon indique 7 h. Réglez le décodeur sur 7 : le S devient L, le L devient E…"] },
  pin: { label: "Mot II", lines: ["Le billet de Mathieu est criblé de petits trous. Que voit-on quand on regarde un papier troué devant une lumière ?", "Sélectionnez le billet dans votre inventaire, puis touchez la lampe à pétrole au-dessus de la table. Lisez les lettres éclairées dans l'ordre."] },
  cave: { label: "Clé de la cave", lines: ["Relisez le billet de Mathieu : il dit à Maxence où se trouve la clef.", "Sous le moule en fer-blanc, sur l'étagère au-dessus des casseroles."] },
  liar: { label: "Mot III", lines: ["Mathieu dit qu'il était seul ; Étienne dit qu'il était avec lui. L'un des deux ment. Les traces mouillées de la cuisine savent qui est sorti.", "Suivez les traces jusqu'à la cave : dans les bottes d'Étienne se trouve l'autre moitié du ticket de la cheminée. Une fois les deux moitiés réunies, où était Étienne à 19 h 05 ?"] },
};
// When each hint group is offered in the notebook (it is also offered on the relevant cards).
const HINT_ACTIVE = { tree: "!open_bureau", cave: "has:note&!got_key_cave" };

const WORDS = [
  { label: "Mot I", prompt: "« Que dit le télégramme de Thomas ? »", blanks: "__________", unlock: "got_telegram", answer: "Décoration", toast: "Premier mot consigné.", hint: "cipher" },
  { label: "Mot II", prompt: "« Quel mot cache le billet de Mathieu ? »", blanks: "_________", unlock: "lamp_read", answer: "Charlotte", toast: "Deuxième mot consigné.", hint: "pin" },
  { label: "Mot III", prompt: "« Où était le menteur à 7 h ? »", blanks: "______ __ ____", unlock: "got_ticket", answer: "Marché de Noël", toast: "Troisième mot consigné… Là-haut, l'horloge se remet à sonner.", hint: "liar", final: true },
];
