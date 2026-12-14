// state.js — inventory, notes, flags, words, hints, save/load.
"use strict";
const SAVE_KEY = "kerdaniel-enquete-v1";
const fresh = () => ({ inv: [], notes: [], flags: {}, words: [false, false, false], hints: {}, cur: "salon", rot: 0, music: false, vol: 100, sfx: false, lang: "fr", t0: Date.now() });
let G = fresh();
let SEL = null; // id of the selected inventory item (not saved)

function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { /* private mode: play without saving */ } }
function load() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s && s.flags) { G = Object.assign(fresh(), s); if (s.sound && s.sfx === undefined) G.sfx = true; delete G.sound; } } catch (e) { G = fresh(); }
  LANG = LANGS[G.lang] ? G.lang : "fr";
}
function resetGame() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { } const lang = G.lang; G = fresh(); G.lang = lang; SEL = null; }

const has = id => G.inv.includes(id);
const flag = f => !!G.flags[f];
function setFlag(f) { G.flags[f] = true; }
// Condition strings: "a&!b&has:note&sel:note" — plain words are flags.
function cond(c) {
  if (!c) return true;
  return c.split("&").every(t => {
    const neg = t[0] === "!", k = neg ? t.slice(1) : t;
    const v = k.startsWith("has:") ? has(k.slice(4)) : k.startsWith("sel:") ? SEL === k.slice(4) : flag(k);
    return neg ? !v : v;
  });
}
// Adds an item once (never twice). Returns a list of message strings.
function giveItem(id) {
  if (flag("got_" + id)) return [];
  setFlag("got_" + id); G.inv.push(id);
  const msg = [T("<b>+ {i} {n}</b> ajouté à l'inventaire.", { i: ITEMS[id].icon, n: T(ITEMS[id].name) })];
  const m = ITEMS[id].merge;
  if (m && has(m.with)) {
    const i = Math.min(G.inv.indexOf(id), G.inv.indexOf(m.with));
    G.inv = G.inv.filter(x => x !== id && x !== m.with); G.inv.splice(i, 0, m.into);
    setFlag("got_" + m.into);
    if (SEL === id || SEL === m.with) SEL = null;
    msg.push(T("Les deux bords déchirés s'emboîtent : <b>{i} {n}</b>.", { i: ITEMS[m.into].icon, n: T(ITEMS[m.into].name) }));
  }
  return msg;
}
function removeItem(id) { G.inv = G.inv.filter(x => x !== id); if (SEL === id) SEL = null; }
function addNote(n) { if (G.notes.includes(n)) return false; G.notes.push(n); return true; }
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z]/g, "");
