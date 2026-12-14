// Checks that every French text shown by the game has an English and a German translation,
// and that the language-specific puzzles are consistent. Run: node scripts/check-i18n.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.join(__dirname, "..", "game");
const files = ["engine.js", "story.js", "i18n.js", "lang-story.js", "lang-rooms.js", "state.js", "rooms/salon.js", "rooms/bureau.js", "rooms/cuisine.js", "rooms/cave.js"];
const src = files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n;\n")
  + "\n;this.__out = { STORY, CAST, ITEMS, HINTS, WORDS, ROOMS, TR, PUZZLE, caesarShift };";
const ctx = vm.createContext({ console, localStorage: { getItem: () => null, setItem() { }, removeItem() { } } });
vm.runInContext(src, ctx);
const { STORY, CAST, ITEMS, HINTS, WORDS, ROOMS, TR, PUZZLE } = ctx.__out;

// ---- collect every French string the game can display ----
const seen = new Map();
const add = (s, where) => { if (typeof s === "string" && s.trim() && !seen.has(s)) seen.set(s, where); };
const P = STORY.prologue;
add(STORY.title, "title"); add(P.kicker, "prologue"); P.paras.forEach(s => add(s, "prologue")); add(P.mission, "prologue"); P.howto.forEach(([, s]) => add(s, "howto")); add(P.go, "prologue");
add(STORY.intro.head, "intro"); add(STORY.intro.text, "intro"); add(STORY.intro.quote, "intro");
add(STORY.telegramKey, "telegram"); add(STORY.wrong, "wrong"); add(STORY.thirdEarly, "story"); add(STORY.allWords, "story");
STORY.finale.paras.forEach(s => add(s, "finale")); add(STORY.finale.last, "finale");
add(CAST.intro, "cast"); add(CAST.finaleIntro, "cast");
CAST.people.forEach(c => { ["role", "look", "where", "found", "secret"].forEach(k => add(c[k], "cast " + c.id + "." + k)); c.clues.forEach(([, t]) => add(t, "cast clue")); });
Object.entries(ITEMS).forEach(([id, it]) => { add(it.name, "item " + id); add(it.text, "item " + id); });
Object.entries(HINTS).forEach(([id, h]) => { add(h.label, "hint " + id); h.lines.forEach(l => add(l, "hint " + id)); });
WORDS.forEach(w => { add(w.label, "word"); add(w.prompt, "word"); add(w.toast, "word"); });
Object.entries(ROOMS).forEach(([k, r]) => {
  add(r.name, "room " + k); add(r.lockMsg, "room " + k);
  r.objs.forEach(o => (o.actions || []).forEach(a => { add(a.title, k + "." + o.id); add(a.text, k + "." + o.id); add(a.note, k + "." + o.id); (a.notes || []).forEach(n => add(n, k + "." + o.id)); }));
});
// strings that only exist inside ui.js / index.html / state.js
["Pièce du manoir", "Réglages", "Plan du manoir", "Les habitants du manoir", "Carnet d'enquête", "Carnet", "Tournez votre téléphone",
  "Neige rouge sur Kerdaniel · 🗺 change de pièce · touchez les objets", "Famille Guillard · Manoir de Kerdaniel · 15 décembre", "Votre mission",
  "<b>+ {i} {n}</b> ajouté à l'inventaire.", "Les deux bords déchirés s'emboîtent : <b>{i} {n}</b>.",
  "📓 Noté dans le carnet.", "✍️ {w} : à inscrire dans le carnet.", "Emplacement vide", "Objet reposé.", "✋ Objet en main : touchez un élément du décor pour l'utiliser.",
  "Entrer", "📓 Carnet", "Fermer", "Indice", "Un autre indice", "✉️ Télégramme chiffré", "Reculer de :", "moins", "plus", "Ticket reconstitué.", "📓 Carnet d'enquête",
  "Valider", "🔒 Il vous manque encore un indice.", "Notes", "Rien pour l'instant.", "🗺 ✦ Tout le monde vous attend au salon.", "🗺 Plan du manoir",
  "Touchez une pièce pour vous y rendre.", "Bureau", "Salon", "Cuisine", "Cave", "(sous-sol)", "vous êtes ici", "⚙ Réglages", "🎷 Musique jazz : activée", "🎷 Musique jazz : désactivée",
  "🔊 Bruits de la maison : activés", "🔇 Bruits de la maison : désactivés", "📜 Revoir l'introduction", "✦ Revoir le dénouement", "↺ Recommencer l'enquête",
  "Effacer toute la progression ? Touchez encore pour confirmer.", "🔒 Fermé à clé.", "👪 Les habitants du manoir", "Arriver au manoir", "Commencer l'enquête", "Reprendre l'enquête",
  "Dénouement", "Ouvrir le coffret", "Les trois mots de Thomas", "Regarder le salon", "👪 Qui a fait quoi ?", "Langue"].forEach(s => add(s, "ui"));

let bad = 0;
for (const [s, where] of seen) {
  const t = TR[s];
  for (const l of ["en", "de"]) if (!t || !t[l]) { bad++; console.log(`MISSING ${l} [${where}] ${s.slice(0, 90)}`); }
}
// the finale paragraph that lists the three words must match PUZZLE
for (const l of ["en", "de"]) {
  const row = TR[STORY.finale.paras[5]][l];
  const w = PUZZLE[l].words.join(" · ");
  if (!row.includes(w)) { bad++; console.log(`finale words differ in ${l}: expected ${w}`); }
  // pricked letters spell CHARLOTTE
  const letters = [...PUZZLE[l].pricked.matchAll(/\[(.)\]/g)].map(m => m[1]).join("").toUpperCase();
  if (letters !== "CHARLOTTE") { bad++; console.log(`pricked letters in ${l}: ${letters}`); }
  // the telegram text shown on the desk matches the generated cipher
  const desk = TR[ROOMS.bureau.objs.find(o => o.id === "desk").actions[0].text][l];
  if (!desk.includes(PUZZLE[l].telegram)) { bad++; console.log(`desk cipher differs in ${l}: ${PUZZLE[l].telegram}`); }
  // plain-text note used in the item and on the kitchen table matches the pricked text
  const plain = PUZZLE[l].pricked.replace(/\[(.)\]/g, "$1");
  if (!TR[ITEMS.note.text][l].includes(plain.replace(/ — Mathieu$/, ""))) { bad++; console.log(`note text differs from pricked text in ${l}`); }
  if (PUZZLE[l].words.length !== 3 || PUZZLE[l].answers.some((a, i) => a.length !== PUZZLE[l].words[i].length)) { bad++; console.log(`answers/words mismatch in ${l}`); }
  PUZZLE[l].blanks.forEach((b, i) => { if (b.length !== PUZZLE[l].words[i].length) { bad++; console.log(`blanks length ${l} #${i}`); } });
}
console.log(bad ? `\n${bad} problem(s)` : `OK — ${seen.size} texts translated into en and de`);
process.exit(bad ? 1 : 0);
