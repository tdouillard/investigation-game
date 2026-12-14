// audio.js — everything is generated with WebAudio (no audio files):
//  · a small jazz combo (walking bass, brushes & ride, Rhodes comping, vibraphone) — "noir" during the
//    investigation, a brighter swing for the finale;
//  · optional room sounds (fire, wind, drip…);
//  · the clock chime.
"use strict";
const AUDIO = (() => {
  let ctx = null, out = null, layers = [];
  const bufs = {};
  function ensure() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ctx = new C(); out = ctx.createGain(); out.gain.value = 1; out.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function make(sec, fn, loop = true) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    fn(d, ctx.sampleRate, n);
    if (loop) { const f = Math.min(4000, n / 4); for (let i = 0; i < f; i++) { const g = i / f; d[i] *= g; d[n - 1 - i] *= g; } }
    return b;
  }

  // ======================= jazz combo =======================
  // Chords: bass root (MIDI), rootless voicing for the Rhodes, chord tones for the walking bass, scale for the vibes.
  const STYLES = {
    noir: { bpm: 78, bars: 2, vol: .9, phrase: .45, chords: [
      { r: 38, v: [53, 57, 60, 64], t: [38, 41, 45, 48] },   // Dm9
      { r: 43, v: [53, 59, 64, 69], t: [43, 47, 50, 53] },   // G13
      { r: 36, v: [52, 55, 59, 62], t: [36, 40, 43, 47] },   // Cmaj9
      { r: 45, v: [55, 61, 64, 70], t: [45, 49, 52, 55] },   // A7(b9)
    ], scale: [62, 65, 67, 69, 72, 74, 77, 79] },
    fete: { bpm: 116, bars: 1, vol: 1, phrase: .7, chords: [
      { r: 41, v: [57, 60, 64, 67], t: [41, 45, 48, 52] },   // Fmaj9
      { r: 38, v: [54, 60, 64, 69], t: [38, 42, 45, 48] },   // D9
      { r: 43, v: [58, 62, 65, 69], t: [43, 46, 50, 53] },   // Gm9
      { r: 36, v: [58, 62, 64, 69], t: [36, 40, 43, 46] },   // C13
    ], scale: [65, 67, 69, 72, 74, 77, 79, 81] },
  };
  let mus = null; // { gain, style, n (beat counter), next (time), timer, bar data }
  let noise = null, verb = null;
  function impulse(sec = 2.4) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    return b;
  }
  function env(g, t, peak, a, dec) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); }
  // Rhodes-like electric piano: FM sine with a bell attack
  function rhodes(m, t, dur, vel) {
    const f = mtof(m), c = ctx.createOscillator(), mo = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = f; mo.frequency.value = f * 1.0; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * .12, t + .35);
    mo.connect(mg); mg.connect(c.frequency); c.connect(g); g.connect(mus.gain);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .008); g.gain.exponentialRampToValueAtTime(vel * .35, t + .4); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .5);
    c.start(t); mo.start(t); c.stop(t + dur + .6); mo.stop(t + dur + .6);
  }
  // upright bass: filtered triangle pluck
  function bass(m, t, len) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = mtof(m); o2.frequency.value = mtof(m); lp.type = "lowpass"; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(300, t + .25);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(mus.gain);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.26, t + .012); g.gain.exponentialRampToValueAtTime(.1, t + .2); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.start(t); o2.start(t); o.stop(t + len + .05); o2.stop(t + len + .05);
  }
  // vibraphone: sine + soft 4th partial with a slow tremolo
  function vibes(m, t, vel) {
    const f = mtof(m), o = ctx.createOscillator(), o4 = ctx.createOscillator(), g4 = ctx.createGain(), g = ctx.createGain(), tr = ctx.createOscillator(), tg = ctx.createGain();
    o.frequency.value = f; o4.frequency.value = f * 4; g4.gain.value = .08; tr.frequency.value = 5.2; tg.gain.value = vel * .25;
    o.connect(g); o4.connect(g4); g4.connect(g); tr.connect(tg); tg.connect(g.gain); g.connect(mus.gain);
    env(g, t, vel, .004, 1.8);
    [o, o4, tr].forEach(x => { x.start(t); x.stop(t + 1.9); });
  }
  function hit(t, type, vel) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise;
    if (type === "ride") { f.type = "highpass"; f.frequency.value = 6500; env(g, t, vel * .085, .002, .45); }
    else { f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = .6; env(g, t, vel * .05, .03, .16); } // brush on 2 & 4
    s.connect(f); f.connect(g); g.connect(mus.gain); s.start(t, Math.random() * .5); s.stop(t + .6);
    if (type === "ride") { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = 5200 + Math.random() * 200; o.connect(og); og.connect(mus.gain); env(og, t, vel * .006, .002, .3); o.start(t); o.stop(t + .35); }
  }
  function feather(t, vel) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(45, t + .15); o.connect(g); g.connect(mus.gain); env(g, t, vel * .14, .005, .22); o.start(t); o.stop(t + .3); }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // plan one bar: walking bass line, comping rhythm, an optional vibes phrase
  function planBar(S, bar) {
    const ci = Math.floor(bar / S.bars) % S.chords.length, ch = S.chords[ci], nx = S.chords[Math.floor((bar + 1) / S.bars) % S.chords.length];
    const walk = [ch.r, pick(ch.t.slice(1)), pick(ch.t), nx.r + (Math.random() < .5 ? 1 : -1)];
    const comp = pick([[[0, 0, 1.4]], [[0, 0, .5], [1, 1, .9]], [[1, 1, .5], [3, 0, .9]], [[0, 1, .9], [2, 1, .5]], [[0, 0, 2.2]]]);
    const mel = [];
    if (Math.random() < S.phrase) {
      let k = Math.floor(Math.random() * S.scale.length);
      for (let e = Math.random() < .5 ? 0 : 2; e < 8; e++) if (Math.random() < .5) { k = Math.max(0, Math.min(S.scale.length - 1, k + pick([-2, -1, 1, 1, 2]))); mel.push([e, S.scale[k]]); }
    }
    return { ch, walk, comp, mel };
  }
  function tick() {
    if (!mus) return;
    const S = STYLES[mus.style], B = 60 / S.bpm;
    while (mus.next < ctx.currentTime + .25) {
      const t = mus.next, n = mus.n, b = n % 4, bar = Math.floor(n / 4), sw = B * 2 / 3;
      if (b === 0) mus.plan = planBar(S, bar);
      const P = mus.plan;
      bass(P.walk[b] - (P.walk[b] > 52 ? 12 : 0), t, B * .95);
      hit(t, "ride", b % 2 ? .8 : 1); if (b % 2) { hit(t + sw, "ride", .55); hit(t, "brush", 1); }
      if (b === 0) feather(t, .8); if (b === 2) feather(t, .4);
      P.comp.forEach(([cb, off, dur]) => { if (cb === b) P.ch.v.forEach(m => rhodes(m, t + (off ? sw : 0), dur * B, .06)); });
      P.mel.forEach(([e, m]) => { if (Math.floor(e / 2) === b) vibes(m, t + (e % 2 ? sw : 0), .07); });
      mus.n++; mus.next += B;
    }
  }
  // Target loudness of the music bus: base level × style level × the player's volume slider (G.vol, 0–100).
  const musicLevel = style => .55 * (G.vol / 100) * STYLES[style].vol;
  function music(on, style) {
    if (!on) {
      if (mus) { const m = mus; clearInterval(m.timer); m.gain.gain.setTargetAtTime(0, ctx.currentTime, .4); setTimeout(() => m.gain.disconnect(), 2500); mus = null; }
      return;
    }
    if (!ensure()) return;
    style = style || "noir";
    if (mus) { if (mus.style !== style) { mus.style = style; mus.n = Math.ceil(mus.n / 4) * 4; } return; }
    noise = noise || make(1, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }, false);
    if (!verb) { verb = ctx.createConvolver(); verb.buffer = impulse(); const w = ctx.createGain(); w.gain.value = .35; verb.connect(w); w.connect(out); }
    const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(musicLevel(style), ctx.currentTime, 1.2);
    g.connect(out); g.connect(verb);
    mus = { gain: g, style, n: 0, next: ctx.currentTime + .15, plan: null };
    mus.timer = setInterval(tick, 40); tick();
  }
  function duck(sec) { if (!mus) return; const g = mus.gain.gain, t = ctx.currentTime, v = musicLevel(mus.style); g.cancelScheduledValues(t); g.setTargetAtTime(v * .25, t, .3); g.setTargetAtTime(v, t + sec, 1.5); }
  // Called by the volume slider: remember the value and apply it to the music right away (no re-render, so dragging stays smooth).
  function setMusicVolume(p) {
    G.vol = Math.max(0, Math.min(100, Number(p)));
    if (mus) { const g = mus.gain.gain; g.cancelScheduledValues(ctx.currentTime); g.setTargetAtTime(musicLevel(mus.style), ctx.currentTime, .05); }
  }

  // ======================= room sounds =======================
  const brown = (d, n, k = .02) => { let v = 0; for (let i = 0; i < n; i++) { v = (v + k * (Math.random() * 2 - 1)) / (1 + k); d[i] = v * 3.5; } };
  const GEN = {
    crackle: () => make(4, (d, sr, n) => { brown(d, n, .05); for (let i = 0; i < n; i++) d[i] *= .25; let t = 0; while (t < n) { t += Math.floor(sr * (.15 + Math.random() * .6)); const a = .05 + Math.random() * .12, L = Math.floor(sr * (.002 + Math.random() * .006)); for (let j = 0; j < L && t + j < n; j++) d[t + j] += a * (Math.random() * 2 - 1) * (1 - j / L); } }),
    wind: () => make(8, (d, sr, n) => { brown(d, n, .01); for (let i = 0; i < n; i++) d[i] *= .55 + .45 * Math.sin(i / n * Math.PI * 2 * 2) * Math.sin(i / n * Math.PI * 2); }),
    draught: () => make(6, (d, sr, n) => { let a = 0, b = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a = a * .9 + w * .1; b = w - a; d[i] = b * .5 * (.6 + .4 * Math.sin(i / n * Math.PI * 2 * 3)); } }),
    drip: () => make(5.5, (d, sr, n) => { [1.2, 4.1].forEach(t0 => { const s = Math.floor(t0 * sr); let ph = 0; for (let j = 0; j < sr * .12; j++) { const f = 1400 - 700 * j / (sr * .12); ph += 2 * Math.PI * f / sr; d[s + j] += Math.sin(ph) * Math.exp(-j / (sr * .03)) * .8; } }); }),
    hum: () => make(2, (d, sr, n) => { for (let i = 0; i < n; i++) d[i] = .5 * Math.sin(2 * Math.PI * 100 * i / sr) + .3 * Math.sin(2 * Math.PI * 50 * i / sr); }),
    tick: () => make(3, (d, sr, n) => { [.4, 1.3, 1.9, 2.6].forEach(t0 => { const s = Math.floor(t0 * sr); for (let j = 0; j < sr * .008; j++) d[s + j] += (Math.random() * 2 - 1) * (1 - j / (sr * .008)) * .7; }); }),
  };
  // Levels are deliberately low: room sounds sit under the music and should only be felt, not heard.
  const SETS = {
    salon: [["crackle", .06], ["wind", .012]],
    bureau: [["wind", .010]],
    cuisine: [["draught", .008], ["drip", .05]],
    cave: [["drip", .05], ["wind", .010]],
  };
  function stopRoom() { layers.forEach(l => { try { l.g.gain.setTargetAtTime(0, ctx.currentTime, .3); l.s.stop(ctx.currentTime + 1.5); } catch (e) { } }); layers = []; }
  function room(name) {
    if (ctx) stopRoom();
    if (!G.sfx || !ensure()) return;
    (SETS[name] || []).forEach(([k, v]) => {
      const b = bufs[k] || (bufs[k] = GEN[k]()), s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(v, ctx.currentTime, .6);
      let node = s;
      if (k === "wind") { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500; s.connect(f); node = f; }
      node.connect(g); g.connect(out); s.start(); layers.push({ s, g });
    });
  }

  // ======================= clock chime =======================
  function chime(n = 7) {
    if (!ensure()) return;
    duck(n * 1.45 + 2);
    const t0 = ctx.currentTime + .15, f0 = 330, P = [[1, .5], [2, .22], [2.76, .16], [4.07, .08], [5.4, .05]];
    for (let k = 0; k < n; k++) {
      const t = t0 + k * 1.45;
      P.forEach(([m, a]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = f0 * m;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * .22, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + 3.2 / Math.sqrt(m));
        o.connect(g); g.connect(out); o.start(t); o.stop(t + 3.4);
      });
    }
  }
  // Apply the player's settings: music style follows the story (noir → finale), room sounds follow the room.
  function sync() { music(G.music, flag("finale") ? "fete" : "noir"); room(G.cur); }
  document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (G.music || G.sfx) ctx.resume(); });
  return { room, chime, ensure, music, sync, setMusicVolume, stop: () => { if (ctx) { stopRoom(); music(false); } } };
})();
