// i18n.js — language support. French is the source language: every French string is its own key.
// T("texte français") returns the text in the current language (or the French text when no translation exists).
// Puzzle content that depends on the language (cipher, pricked letters, answers, ticket) lives in PUZZLE.
"use strict";
const LANGS = { fr: "Français", en: "English", de: "Deutsch" };
const FLAGS = { fr: "🇫🇷", en: "🇬🇧", de: "🇩🇪" };
const TR = {}; // French string -> { en, de }
let LANG = "fr";
function addTr(rows) { rows.forEach(([fr, en, de]) => { TR[fr] = { en, de }; }); }
// {name} placeholders are replaced with vars.name
function T(s, vars) {
  if (typeof s !== "string") return s;
  let r = s;
  if (LANG !== "fr" && TR[s] && TR[s][LANG]) r = TR[s][LANG];
  return vars ? r.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m) : r;
}

// Caesar shift used by the telegram: the player moves letters back by 7, so we encode by moving them forward.
const caesarShift = (s, k) => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 260) % 26 + 65));
// Pricked letters are written [x]; they must spell CHARLOTTE in order in every language.
const PUZZLE = {
  fr: {
    telegram: STORY.telegram, pricked: STORY.pricked,
    words: ["DÉCORATION", "CHARLOTTE", "MARCHÉ DE NOËL"], answers: ["Décoration", "Charlotte", "Marché de Noël"],
    blanks: ["__________", "_________", "______ __ ____"],
    ticket: ["MARCHÉ DE NOËL", "Chalet n°12", "1 vin chaud", "15 déc. — 19 h 05"],
    ticketText: "Les deux bords déchirés s'emboîtent parfaitement. « MARCHÉ DE NOËL — Chalet n°12 — 1 vin chaud — 15 déc. — 19 h 05 ». Dix-neuf heures cinq : sept heures du soir.",
  },
  en: {
    telegram: caesarShift("THE FIRST WORD IS DECORATION STOP", 7),
    pricked: "Maxen[c]e, t[h]e cell[a]r key is unde[r] the mou[l]d, as usual. Whatever y[o]u do, do no[t] le[t] Éti[e]nne taste the cream: he would steal the whole bowl, I promise you. — Mathieu",
    words: ["DECORATION", "CHARLOTTE", "CHRISTMAS MARKET"], answers: ["Decoration", "Charlotte", "Christmas Market"],
    blanks: ["__________", "_________", "_________ ______"],
    ticket: ["CHRISTMAS MARKET", "Stall no. 12", "1 mulled wine", "15 Dec. — 7:05 pm"],
    ticketText: "The two torn edges fit together perfectly. “CHRISTMAS MARKET — Stall no. 12 — 1 mulled wine — 15 Dec. — 7:05 pm”. Five past seven: seven in the evening.",
  },
  de: {
    telegram: caesarShift("DAS ERSTE WORT IST DEKORATION STOP", 7),
    pricked: "Maxen[c]e, der Kellersc[h]lüssel liegt unter der Form, wie immer. L[a]ss Étienne auf keinen Fall die C[r]eme probieren: Er würde die ganze Schüsse[l] leeren, [o]hne auch nur einen [T]ropfen übrig zu lassen. Das is[t] sich[e]r. — Mathieu",
    words: ["DEKORATION", "CHARLOTTE", "WEIHNACHTSMARKT"], answers: ["Dekoration", "Charlotte", "Weihnachtsmarkt"],
    blanks: ["__________", "_________", "_______________"],
    ticket: ["WEIHNACHTSMARKT", "Stand Nr. 12", "1 Glühwein", "15. Dez. — 19:05 Uhr"],
    ticketText: "Die beiden Risskanten passen genau zusammen. „WEIHNACHTSMARKT — Stand Nr. 12 — 1 Glühwein — 15. Dez. — 19:05 Uhr“. Fünf nach sieben: sieben Uhr abends.",
  },
};
const PZ = () => PUZZLE[LANG];
