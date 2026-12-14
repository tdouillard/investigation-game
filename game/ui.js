// ui.js — scene, inventory, cards, notebook, map, decoder, hints, intro, finale.
"use strict";
const $ = id => document.getElementById(id);
const room = () => ROOMS[G.cur];
const HINT_DONE = { tree: "open_bureau", cipher: "w1", pin: "w2", cave: "got_key_cave", liar: "w3" };

// ---------------- scene ----------------
function render() {
  ENG.rot = G.rot = 0;
  $("scene").innerHTML = renderRoom(room());
  $("rname").textContent = T(room().name);
  $("app").style.setProperty("--amb", room().amb);
  drawInv(); fitView();
}
// Fit the diorama to any screen: keep the room clear of the UI gutters, use all the space on tablets.
function fitView() {
  const a = $("app"), w = a.clientWidth, h = a.clientHeight; if (!w || !h) return;
  const sc = getComputedStyle($("safe")), sl = parseFloat(sc.paddingLeft) || 0, sr = parseFloat(sc.paddingRight) || 0, st = parseFloat(sc.paddingTop) || 0, sb = parseFloat(sc.paddingBottom) || 0;
  const portrait = h > w * 1.05, slot = parseFloat(getComputedStyle(a).getPropertyValue("--slot")) || 52;
  const [L, Rr, T, B] = portrait ? [8 + sl, 8 + sr, 64 + st, slot + 26 + sb] : [Math.max(64, slot + 8) + sl, slot + 22 + sr, 6 + st, 6 + sb];
  const aw = w - L - Rr, ah = h - T - B, s = Math.min(aw / 584, ah / 390);
  const x0 = 422 - (L + aw / 2) / s, y0 = 447 * s <= ah ? 168.5 - (T + ah / 2) / s : 392 - (T + ah) / s;
  $("scene").setAttribute("viewBox", `${n1(x0)} ${n1(y0)} ${n1(w / s)} ${n1(h / s)}`);
}
function fade(fn, ms = 230) { const v = $("view"); if (v) v.classList.add("out"); setTimeout(fn, ms); }
// Room rotation is disabled: the view is always the default one.

// ---------------- tapping objects ----------------
function tap(id) {
  const o = room().objs.find(x => x.id === id); if (!o || !o.actions) return;
  const a = o.actions.find(x => cond(x.when)); if (!a) return;
  if (a.go && !a.title) return travel(a.go);
  const before = unlockedWords(), msgs = [];
  if (a.consume) removeItem(a.consume);
  if (a.flag) setFlag(a.flag);
  if (a.item) msgs.push(...giveItem(a.item));
  const ns = a.notes || (a.note ? [a.note] : []);
  if (ns.map(addNote).some(Boolean)) msgs.push(T("📓 Noté dans le carnet."));
  if (a.when && a.when.includes("sel:")) SEL = null;
  const newWord = unlockedWords().find(i => !before.includes(i));
  if (newWord !== undefined) msgs.push(T("✍️ {w} : à inscrire dans le carnet.", { w: T(WORDS[newWord].label) }));
  save();
  if (a.consume || a.flag || a.item) render(); else drawInv();
  if (a.flash && o.flash) flashLight(o.flash);
  const opts = { title: a.title, text: a.text, msgs, hint: a.hint, enter: a.enter, notebook: newWord !== undefined };
  if (a.view) VIEWS[a.view](opts); else showCard(opts);
}
function unlockedWords() { return WORDS.map((w, i) => cond(w.unlock) && !G.words[i] ? i : -1).filter(i => i >= 0); }
function flashLight([x, y, z, c, r]) {
  const fx = document.querySelector("#scene .fx"); if (!fx) return;
  const [sx, sy] = PW(x, y, z), el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  el.setAttribute("cx", sx); el.setAttribute("cy", sy); el.setAttribute("r", r); el.setAttribute("fill", `url(#lg${c.slice(1)})`); el.setAttribute("class", "flashc");
  fx.appendChild(el); setTimeout(() => el.remove(), 800);
}

// ---------------- travel ----------------
function travel(k) {
  const r = ROOMS[k];
  if (r.lock && !flag(r.lock)) { toast(T(r.lockMsg || "🔒 Fermé à clé.")); return; }
  const finale = k === "salon" && flag("solved") && !flag("finale");
  closeM();
  if (k === G.cur && !finale) return;
  fade(() => {
    G.cur = k; G.rot = 0;
    if (finale) setFlag("finale");
    save(); render(); AUDIO.sync();
    if (finale) setTimeout(showReveal, 1400);
  });
}

// ---------------- inventory ----------------
function drawInv() {
  $("inv").innerHTML = [0, 1, 2, 3, 4, 5].map(i => {
    const id = G.inv[i], it = id && ITEMS[id];
    return `<button class="slot${id && SEL === id ? " sel" : ""}${id ? "" : " empty"}" data-i="${i}"${it ? ` aria-label="${T(it.name)}" title="${T(it.name)}"` : ` aria-label="${T("Emplacement vide")}" tabindex="-1"`}>${it ? it.icon : ""}</button>`;
  }).join("");
}
function pick(i) {
  const id = G.inv[i]; if (!id) return;
  if (SEL === id) { SEL = null; drawInv(); toast(T("Objet reposé.")); return; }
  SEL = id; drawInv(); openItem(id);
}
function openItem(id) {
  const it = ITEMS[id], hint = it.hint && !flag(HINT_DONE[it.hint]) ? it.hint : null;
  const sel = `<p class="selnote">${T("✋ Objet en main : touchez un élément du décor pour l'utiliser.")}</p>`;
  if (it.view) return VIEWS[it.view]({ fromInv: true, foot: sel, hint });
  showCard({ title: it.name, icon: it.icon, text: it.text, hint, foot: sel });
}

// ---------------- cards ----------------
const card = () => $("card");
// Floor-plan icon (outer walls, an inner partition with a doorway), drawn in the current text colour.
const PLAN_ICON = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h18v18H3z"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7"/></svg>`;
function showCard(o) {
  const btns = (o.enter ? `<button class="primary" onclick="travel('${o.enter}')">${T("Entrer")}</button>` : "")
    + (o.notebook ? `<button onclick="openNotes()">${T("📓 Carnet")}</button>` : "") + (o.buttons || "") + `<button onclick="closeM()">${T("Fermer")}</button>`;
  card().className = "card " + (o.cls || "");
  card().innerHTML = `${o.title ? `<h4>${o.lead || ""}${T(o.title)}</h4>` : ""}${o.icon ? `<div class="big">${o.icon}</div>` : ""}${o.text ? `<div class="txt">${T(o.text)}</div>` : ""}${o.body || ""}`
    + (o.msgs || []).map(m => `<p class="msg">${T(m)}</p>`).join("") + (o.hint ? hintBlock(o.hint) : "") + (o.foot || "") + `<div class="btns">${o.noButtons ? "" : btns}</div>`;
  $("modal").classList.add("on"); card().scrollTop = 0;
  const b = card().querySelector(".btns button"); if (b && !o.noFocus) b.focus({ preventScroll: true });
}
function closeM() { $("modal").classList.remove("on"); }
function toast(t, ms = 2200) { const e = $("toast"); e.innerHTML = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), ms); }

// ---------------- hints ----------------
function hintBlock(k) {
  const n = G.hints[k] || 0, h = HINTS[k];
  return `<div class="hintbox" data-hint="${k}"><ol class="hints">${h.lines.slice(0, n).map(l => `<li>${T(l)}</li>`).join("")}</ol>${n < h.lines.length ? `<button class="hintb" onclick="hintNext('${k}',this)">💡 ${T(n ? "Un autre indice" : "Indice")}</button>` : ""}</div>`;
}
function hintNext(k, btn) {
  G.hints[k] = Math.min((G.hints[k] || 0) + 1, HINTS[k].lines.length); save();
  const box = btn.closest(".hintbox"); box.outerHTML = hintBlock(k);
}

// ---------------- special views ----------------
const VIEWS = {
  decoder(o) {
    const v = G.shift ?? 0;
    showCard({
      title: T("✉️ Télégramme chiffré"), cls: "wide", hint: !flag("w1") ? "cipher" : null, foot: o.foot, msgs: o.msgs, notebook: true,
      text: o.text ? o.text : "",
      body: `<div class="telegram">${PZ().telegram}</div><p class="hand">${T(STORY.telegramKey)}</p>
        <div class="decoder"><label for="shift">${T("Reculer de :")} <b id="shiftv">${v}</b></label>
        <div class="slider"><button class="step" onclick="setShift(-1)" aria-label="${T("moins")}">−</button><input type="range" id="shift" min="0" max="25" value="${v}" oninput="setShift(0)"><button class="step" onclick="setShift(1)" aria-label="${T("plus")}">+</button></div>
        <div class="telegram out" id="decoded">${caesar(PZ().telegram, v)}</div></div>`,
    });
  },
  ticket(o) {
    showCard({
      title: T("Ticket reconstitué."), cls: "wide", hint: !flag("w3") ? "liar" : null, foot: o.foot, notebook: !flag("w3"), msgs: o.msgs,
      body: `<div class="ticket"><div class="half l"><b>${PZ().ticket[0]}</b>${PZ().ticket.slice(1).map(x => `<span>${x}</span>`).join("")}</div></div>
        <div class="txt">${PZ().ticketText}</div>`,
    });
  },
  pinholes(o) {
    let k = 0;
    const html = PZ().pricked.replace(/\[(.)\]|([^\[]+)/g, (m, lit, txt) => lit ? `<span class="lit" style="animation-delay:${(.6 + .45 * k++).toFixed(2)}s">${lit}</span>` : `<span class="dim">${txt}</span>`);
    showCard({ title: o.title, text: o.text, cls: "dark wide", body: `<p class="pricked">${html}</p>`, msgs: o.msgs, notebook: !flag("w2"), hint: !flag("w2") ? "pin" : null });
  },
};
function caesar(s, k) { return s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 - k + 260) % 26 + 65)); }
function setShift(d) {
  const r = $("shift"); let v = +r.value + d; v = (v + 26) % 26; r.value = v; G.shift = v; save();
  $("shiftv").textContent = v; $("decoded").textContent = caesar(PZ().telegram, v);
}

// ---------------- notebook ----------------
function openNotes() {
  const words = WORDS.map((w, i) => {
    if (G.words[i]) return `<div class="word done"><span class="wl">${T(w.label)}</span> ${T(w.prompt)}<div class="ans">✔ ${PZ().words[i]}</div></div>`;
    if (cond(w.unlock)) return `<div class="word open"><span class="wl">${T(w.label)}</span> ${T(w.prompt)}
      <form class="row" onsubmit="checkWord(${i});return false"><input id="w${i}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${PZ().blanks[i]}" aria-label="${T(w.label)}"><button class="primary">${T("Valider")}</button></form>
      <div class="fb" id="fb${i}"></div>${hintBlock(w.hint)}</div>`;
    return `<div class="word locked"><span class="wl">${T(w.label)}</span> ${T(w.prompt)}<div class="lockt">${T("🔒 Il vous manque encore un indice.")}</div>${w.hint === "liar" ? hintBlock("liar") : ""}</div>`;
  }).join("");
  const extra = Object.entries(HINT_ACTIVE).filter(([k, c]) => cond(c)).map(([k]) => `<div class="word"><span class="wl">${T(HINTS[k].label)}</span>${hintBlock(k)}</div>`).join("");
  showCard({
    title: T("📓 Carnet d'enquête"), cls: "wide notebook",
    body: `<div class="words">${words}${extra}</div><h5>${T("Notes")}</h5>${G.notes.length ? `<ul class="notes">${G.notes.map(n => `<li>${T(n)}</li>`).join("")}</ul>` : `<p class="empty">${T("Rien pour l'instant.")}</p>`}`,
    noFocus: true,
  });
}
function checkWord(i) {
  const inp = $("w" + i), w = WORDS[i], fb = $("fb" + i);
  if (!inp.value.trim()) return;
  if (!Object.values(PUZZLE).some(p => norm(inp.value) === norm(p.answers[i]))) { fb.textContent = T(STORY.wrong); fb.className = "fb bad"; inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); return; }
  G.words[i] = true; setFlag("w" + (i + 1)); save();
  inp.blur();
  // The ending starts once all three words are in (normally Mot III is the last one).
  const all = G.words.every(Boolean);
  toast(T(all ? (w.final ? w.toast : STORY.allWords) : (w.final ? STORY.thirdEarly : w.toast)), all ? 6000 : 2600);
  if (all) {
    setFlag("solved"); save(); AUDIO.chime(7);
    if (G.cur === "salon") { closeM(); setTimeout(() => { if (G.cur === "salon" && !flag("finale")) travel("salon"); }, 2600); return; }
    setTimeout(() => toast(T("🏠 ✦ Tout le monde vous attend au salon."), 4500), 6200);
  }
  openNotes();
}
document.addEventListener("focusin", e => { if (e.target.matches && e.target.matches(".card input")) setTimeout(() => e.target.scrollIntoView({ block: "center", behavior: "smooth" }), 300); });

// ---------------- map ----------------
// House plan of the manor, as the spec lays it out: the study is north of the living room,
// the kitchen is east of it, and the cellar is under the kitchen (a basement, drawn dashed).
function openMap() {
  const room = (k, x, y, w, h, label, sub, extra = "") => {
    const r = ROOMS[k], locked = r.lock && !flag(r.lock), here = k === G.cur, star = k === "salon" && flag("solved") && !flag("finale");
    const cx = x + w / 2, cy = y + h / 2 - (sub ? 6 : 0);
    return `<g class="rm${extra}${here ? " here" : ""}${locked ? " off" : ""}${star ? " star" : ""}" role="button" tabindex="0" onclick="travel('${k}')" onkeydown="if(event.key==='Enter')travel('${k}')">
      <rect x="${x}" y="${y}" width="${w}" height="${h}"/>
      <text x="${cx}" y="${cy}" text-anchor="middle">${label}${locked ? " 🔒" : ""}${star ? " ✦" : ""}</text>
      ${sub ? `<text class="sub" x="${cx}" y="${cy + 14}" text-anchor="middle">${sub}</text>` : ""}
      ${here ? `<text class="sub" x="${cx}" y="${y + h - 9}" text-anchor="middle">${T("vous êtes ici")}</text>` : ""}
    </g>`;
  };
  const plan = `<svg class="mapsvg" viewBox="0 0 300 280" role="img" aria-label="${T("Plan du manoir")}">
    ${room("bureau", 60, 20, 110, 80, T("Bureau"))}
    ${room("salon", 60, 100, 110, 100, T("Salon"))}
    ${room("cuisine", 170, 100, 110, 100, T("Cuisine"))}
    ${room("cave", 170, 200, 110, 70, T("Cave"), T("(sous-sol)"), " basement")}
    <path class="walls" d="M60 20H170V100H280V200H60Z"/>
    <text class="compass" x="292" y="16" text-anchor="end">N ↑</text>
  </svg>`;
  showCard({ title: "Plan du manoir", lead: PLAN_ICON, cls: "mapcard", text: "Touchez une pièce pour vous y rendre.", body: `<div class="mapwrap">${plan}</div>`, noFocus: true });
}

// ---------------- settings ----------------
function openSettings() {
  showCard({
    title: "⚙ Réglages", cls: "settings", noFocus: true,
    body: `${langRow()}<button class="opt" onclick="toggleAudio('music')">${T(G.music ? "🎷 Musique jazz : activée" : "🎷 Musique jazz : désactivée")}</button>
      <label class="vol${G.music ? "" : " off"}">${T("🔈 Volume de la musique")} <output id="volout">${G.vol}</output>
        <input type="range" min="0" max="100" step="5" value="${G.vol}" ${G.music ? "" : "disabled"} oninput="setMusicVol(this.value)" aria-label="${T("🔈 Volume de la musique")}"></label>
      <button class="opt" onclick="showTitle()">${T("📜 Revoir l'introduction")}</button>
      ${flag("finale") ? `<button class="opt" onclick="showReveal()">${T("✦ Revoir le dénouement")}</button>` : ""}
      <button class="opt danger" id="rst" onclick="restart(this)">${T("↺ Recommencer l'enquête")}</button>`,
  });
}
function toggleAudio(k) { G[k] = !G[k]; save(); AUDIO.sync(); openSettings(); }
function setMusicVol(p) { AUDIO.setMusicVolume(p); $("volout").textContent = G.vol; save(); }
// ---------------- language ----------------
// Language picker, shown in the settings menu and on the title screen.
function langRow() {
  return `<div class="langs" role="group" aria-label="${T("Langue")}">${Object.keys(LANGS).map(l => `<button class="lang${l === LANG ? " on" : ""}" lang="${l}" aria-pressed="${l === LANG}" onclick="setLang('${l}')">${LANGS[l]}</button>`).join("")}</div>`;
}
function setLang(l) {
  if (!LANGS[l] || l === LANG) return;
  LANG = G.lang = l; save(); applyStatic(); render();
  if ($("title").classList.contains("on")) showTitle(); else openSettings();
}
// Desktop fullscreen toggle (the browser only allows it from a click, which this button is).
function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen().catch(() => { });
}
// Texts that live in index.html
function applyStatic() {
  document.documentElement.lang = LANG;
  document.title = $("doctitle").textContent = T("Neige rouge sur Kerdaniel");
  $("scene").setAttribute("aria-label", T("Pièce du manoir"));
  const set = (sel, label, title) => { const b = document.querySelector(sel); b.setAttribute("aria-label", T(label)); b.title = T(title || label); };
  set(".gear", "Réglages"); set(".mapb", "Plan du manoir", "Plan"); set(".famb", "Les habitants du manoir"); set(".noteb", "Carnet d'enquête", "Carnet");
  set(".fsb", "Plein écran");
  $("fsb").hidden = !document.fullscreenEnabled;
  $("title").setAttribute("aria-label", T("Introduction"));
  $("rotatet").textContent = T("Tournez votre téléphone");
  $("caption").textContent = T("Neige rouge sur Kerdaniel · 🏠 change de pièce · touchez les objets");
}
function restart(b) {
  if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = T("Effacer toute la progression ? Touchez encore pour confirmer."); return; }
  AUDIO.stop(); resetGame(); closeM(); render(); showTitle();
}

// ---------------- title screen, intro & finale ----------------
function showTitle() {
  closeM();
  const P = STORY.prologue, t = $("title");
  t.innerHTML = `<div class="tsnow"></div><div class="tin">
    <header>${langRow()}<p class="tkick">${T(P.kicker)}</p><h1>${T(STORY.title)}</h1><p class="tdate">${T("Famille Guillard · Manoir de Kerdaniel · 15 décembre")}</p></header>
    <section><div class="tstory">${P.paras.map((p, i) => `<p style="animation-delay:${(.3 + i * .5).toFixed(1)}s">${T(p)}</p>`).join("")}</div>
      <div class="tmission"><b>${T("Votre mission")}</b>${T(P.mission)}</div>
      <ul class="thow">${P.howto.map(([i, s]) => `<li><span>${i}</span>${T(s)}</li>`).join("")}</ul>
      <button class="tgo" onclick="leaveTitle()">${T(P.go)}</button></section></div>`;
  t.classList.add("on"); t.scrollTop = 0;
}
function leaveTitle() { AUDIO.ensure(); $("title").classList.remove("on"); showCast(true); }

// ---------------- the household (cast) ----------------
// Cast portrait: the same illustrated figure as in the finale, framed on the bust (engine.js).
function portrait(p) { return portraitSvg(p); }
function showCast(first) {
  const fin = flag("finale");
  const people = CAST.people.map(c => {
    const clues = c.clues.filter(([fl]) => flag(fl)).map(([, t]) => `<li>${T(t)}</li>`).join("");
    return `<div class="person">${portrait(c.p)}<div><b>${c.name}</b><span class="prole">${T(c.role)}</span><p>${T(c.look)}</p>
      <p class="where">${fin ? "🎉 " + T(c.found) : T(c.where)}</p>${fin ? `<p class="secret">${T(c.secret)}</p>` : ""}${clues && !fin ? `<ul>${clues}</ul>` : ""}</div></div>`;
  }).join("");
  showCard({ title: "👪 Les habitants du manoir", cls: "wide cast" + (first ? " locked" : ""), noButtons: !!first, noFocus: true,
    body: `<p class="castintro">${T(fin ? CAST.finaleIntro : CAST.intro)}</p><div class="people">${people}</div>` });
  if (first) card().querySelector(".btns").innerHTML = `<button class="primary" onclick="showIntro()">${T("Arriver au manoir")}</button>`;
}
function showIntro() {
  showCard({
    title: STORY.title, cls: "intro wide",
    body: `<p class="kicker">${T(STORY.intro.head)}</p><div class="txt">${T(STORY.intro.text)}</div><blockquote>${T(STORY.intro.quote)}</blockquote>`,
    noButtons: true,
  });
  card().querySelector(".btns").innerHTML = `<button class="primary" onclick="startGame()">${T(flag("intro_seen") ? "Reprendre l'enquête" : "Commencer l'enquête")}</button>`;
}
function startGame() { setFlag("intro_seen"); save(); closeM(); AUDIO.sync(); }
function showReveal() {
  showCard({
    title: T("Dénouement"), cls: "reveal wide", noButtons: true,
    body: STORY.finale.paras.map((p, i) => `<p class="rv" style="animation-delay:${(i * .5).toFixed(1)}s">${T(p)}</p>`).join(""),
  });
  card().querySelector(".btns").innerHTML = `<button class="primary" onclick="showWords()">${T("Ouvrir le coffret")}</button>`;
}
function showWords() {
  showCard({
    cls: "reveal words wide", noButtons: true,
    body: `<p class="kicker">${T("Les trois mots de Thomas")}</p>${PZ().words.map((w, i) => `<div class="bigword" style="animation-delay:${(.5 + i * 1.3).toFixed(1)}s">${w}</div>`).join("")}
      <div class="stamp" style="animation-delay:4.6s">${T(STORY.finale.last)}</div>`,
  });
  card().querySelector(".btns").innerHTML = `<button onclick="closeM()" class="late">${T("Regarder le salon")}</button><button onclick="showCast()" class="late">${T("👪 Qui a fait quoi ?")}</button><button onclick="openSettings()" class="late">${T("⚙ Réglages")}</button>`;
  AUDIO.chime(3);
}

// ---------------- boot ----------------
function boot() {
  load(); applyStatic();
  ENG.rot = G.rot = 0;
  if (G.cur && ROOMS[G.cur].lock && !flag(ROOMS[G.cur].lock)) G.cur = "salon";
  render();
  $("scene").addEventListener("click", e => { const t = e.target.closest("[data-id]"); if (t) tap(t.dataset.id); });
  $("inv").addEventListener("click", e => { const t = e.target.closest(".slot"); if (t) pick(+t.dataset.i); });
  $("modal").addEventListener("click", e => { if (e.target === $("modal") && !card().matches(".intro,.locked")) closeM(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("modal").classList.contains("on") && !card().matches(".intro,.locked")) closeM();
  });
  new ResizeObserver(fitView).observe($("app"));
  // browsers only allow sound after a user gesture: resume saved music / room sounds on the first touch
  document.addEventListener("pointerdown", () => { if (G.music || G.sfx) AUDIO.sync(); }, { once: true });
  window.addEventListener("orientationchange", () => setTimeout(fitView, 200));
  if (!flag("intro_seen")) showTitle();
  else if (flag("finale")) showReveal();
}
document.addEventListener("DOMContentLoaded", boot);
