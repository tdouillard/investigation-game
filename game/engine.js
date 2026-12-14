// engine.js — isometric cut-away diorama renderer.
// World: 8 × 8 grid, x west→east, y north→south, z up. N wall y=0, W wall x=0.
"use strict";
const S = 8, TW = 34, TH = 17, ZH = 34, H = 4.4, OX = 422, OY = 100;
const ENG = { rot: 0 };

// ---------- projection & rotation ----------
function R(x, y) { for (let i = 0; i < ENG.rot; i++) [x, y] = [S - y, x]; return [x, y]; }
function RV(x, y) { for (let i = 0; i < ENG.rot; i++) [x, y] = [-y, x]; return [x, y]; }
function P(x, y, z) { return [OX + (x - y) * TW, OY + (x + y) * TH - (z || 0) * ZH]; }
function PW(x, y, z) { const r = R(x, y); return P(r[0], r[1], z); }
const n1 = v => Math.round(v * 10) / 10;
function pts(a) { return a.map(p => n1(p[0]) + "," + n1(p[1])).join(" "); }
function poly(a, f, x) { return `<polygon points="${pts(a)}" fill="${f}"${x ? " " + x : ""}/>`; }
// Accepts #rgb, #rrggbb (alpha suffix ignored); anything else is returned unchanged.
function shade(h, f) {
  if (typeof h !== "string" || h[0] !== "#") return h;
  let s = h.slice(1); if (s.length === 3) s = s.replace(/./g, c => c + c); s = s.slice(0, 6);
  const n = parseInt(s, 16);
  return "#" + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))).toString(16).padStart(2, "0")).join("");
}
// Is a world normal facing the camera in the current rotation? (camera looks from +x +y +z)
function vis(n) { if (!n) return true; const [a, b] = RV(n[0], n[1]); return a + b + (n[2] || 0) * 0.8 > 0; }
function rng(seed) { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; }
// Points of a circle in a world plane: "xz" (faces ±y), "yz" (faces ±x), "xy" (horizontal)
function circ(cx, cy, cz, r, plane, N = 16, rz) {
  const a = [];
  for (let i = 0; i < N; i++) {
    const t = i / N * Math.PI * 2, c = Math.cos(t) * r, s = Math.sin(t) * (rz || r);
    a.push(plane === "xz" ? [cx + c, cy, cz + s] : plane === "yz" ? [cx, cy + c, cz + s] : [cx + c, cy + s, cz]);
  }
  return a;
}
function hull(p) {
  p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// Facing helpers: offsets relative to the camera (fw = toward camera, lat = screen right)
function facing(x, y, lat, fw) { const [rx, ry] = R(x, y); return [rx + (fw + lat) * .7071, ry + (fw - lat) * .7071]; }

// ---------- primitives ----------
// thin dark outline that gives every solid a crisp, illustrated edge
const edge = c => ` stroke="${shade(c, .42)}" stroke-width=".55" stroke-linejoin="round" stroke-opacity=".75"`;
const isShadow = c => typeof c === "string" && /^#000000[0-9a-f]{2}$/i.test(c);
const DRAW = {
  box: p => {
    const a = R(p.x, p.y), b = R(p.x + p.w, p.y + p.d), x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]),
      w = Math.abs(a[0] - b[0]), d = Math.abs(a[1] - b[1]), z = p.z || 0, h = z + p.h;
    const T = [[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]].map(q => P(...q)),
      Rf = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, h], [x + w, y, h]].map(q => P(...q)),
      F = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, h], [x, y + d, h]].map(q => P(...q));
    const top = p.top || shade(p.c, 1.18), big = (w + d) * p.h > .04;
    return poly(T, top, edge(p.c)) + (big ? poly(T, "url(#gTop)") : "")
      + poly(Rf, shade(p.c, .72), edge(p.c)) + (big ? poly(Rf, "url(#gSide)") : "")
      + poly(F, p.c, edge(p.c)) + (big ? poly(F, "url(#gSide)") : "")
      + `<polyline points="${pts([F[3], F[2], Rf[3]])}" fill="none" stroke="${shade(top, 1.35)}" stroke-width=".7" stroke-opacity=".55" stroke-linecap="round"/>`
      + `<line x1="${n1(F[2][0])}" y1="${n1(F[2][1])}" x2="${n1(F[1][0])}" y2="${n1(F[1][1])}" stroke="${shade(p.c, 1.4)}" stroke-width=".6" stroke-opacity=".35"/>`;
  },
  cyl: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0), t = sy - p.h * ZH, rx = 1.414 * p.r * TW, ry = 1.414 * p.r * TH;
    const d = `M${n1(sx - rx)},${n1(sy)}A${n1(rx)},${n1(ry)} 0 0 0 ${n1(sx + rx)},${n1(sy)}L${n1(sx + rx)},${n1(t)}L${n1(sx - rx)},${n1(t)}Z`, top = p.top || shade(p.c, 1.2);
    let st = ""; // wooden staves (barrels)
    if (p.staves) for (let i = 1; i < p.staves; i++) { const a = Math.PI * i / p.staves, x = sx - rx * Math.cos(a), o = ry * Math.sin(a); st += `<line x1="${n1(x)}" y1="${n1(sy + o)}" x2="${n1(x)}" y2="${n1(t + o)}" stroke="${shade(p.c, .62)}" stroke-width=".7"/>`; }
    return `<path d="${d}" fill="${p.c}"${edge(p.c)}/>${st}<path d="${d}" fill="url(#gCyl)"/>`
      + `<ellipse cx="${n1(sx)}" cy="${n1(t)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${top}"${edge(p.c)}/>`
      + (rx > 3 ? `<path d="M${n1(sx - rx)},${n1(t)}A${n1(rx)},${n1(ry)} 0 0 0 ${n1(sx + rx)},${n1(t)}" fill="none" stroke="${shade(top, 1.3)}" stroke-width=".7" stroke-opacity=".6"/>` : "");
  },
  cone: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0), t = sy - p.h * ZH, rx = 1.414 * p.r * TW, ry = 1.414 * p.r * TH;
    const d = `M${n1(sx - rx)},${n1(sy)}A${n1(rx)},${n1(ry)} 0 0 0 ${n1(sx + rx)},${n1(sy)}L${n1(sx)},${n1(t)}Z`;
    let s = `<path d="${d}" fill="${p.c}"${edge(p.c)}/><path d="${d}" fill="url(#gCyl)"/>`;
    // foliage: layered scalloped tiers of needles (tree cones)
    if (p.leaf) {
      const r = rng(Math.round(sx * 7 + sy * 13));
      for (let k = 1; k <= 3; k++) {
        const f = k / 3.4, yy = sy - (1 - f) * p.h * ZH, w = rx * f;
        let q = `M${n1(sx - w)},${n1(yy)}`;
        for (let i = 0; i < 8; i++) { const x0 = sx - w + i * w / 4, x1 = x0 + w / 4; q += `Q${n1((x0 + x1) / 2)},${n1(yy + ry * f * .7 + r() * 2)} ${n1(x1)},${n1(yy + (i % 2 ? 0 : 1))}`; }
        s += `<path d="${q}" fill="none" stroke="${shade(p.c, 1.45)}" stroke-width=".8" stroke-opacity=".55"/>`;
      }
      for (let i = 0; i < 26; i++) {
        const u = r(), v = r(), yy = t + v * (sy - t), half = rx * v * .9, xx = sx - half + u * 2 * half;
        s += `<path d="M${n1(xx)},${n1(yy)}l${n1(-1.6 + r())},${n1(2.4)}" stroke="${shade(p.c, xx < sx ? 1.6 : 1.15)}" stroke-width=".7" stroke-opacity=".6"/>`;
      }
    }
    return s;
  },
  flat: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0), rx = 1.414 * p.r * TW, ry = 1.414 * (p.ry || p.r) * TH;
    if (isShadow(p.c)) { // soft contact shadow
      const a = parseInt(p.c.slice(7), 16) / 255;
      return `<ellipse cx="${n1(sx)}" cy="${n1(sy)}" rx="${n1(rx * 1.22)}" ry="${n1(ry * 1.22)}" fill="url(#gSh)" opacity="${Math.min(1, a * 1.9).toFixed(2)}"/>`;
    }
    return `<ellipse cx="${n1(sx)}" cy="${n1(sy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${p.c}"${p.s ? ` stroke="${p.s}" stroke-width="${p.sw || 2}"` : ""}/>`;
  },
  // front half of a horizontal circle (barrel bands, rims)
  ring: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0), rx = 1.414 * p.r * TW, ry = 1.414 * p.r * TH;
    return `<path d="M${n1(sx - rx)},${n1(sy)}A${n1(rx)},${n1(ry)} 0 0 0 ${n1(sx + rx)},${n1(sy)}" fill="none" stroke="${p.c}" stroke-width="${p.w || 2}"/>`;
  },
  face: p => vis(p.n) ? poly(p.pts.map(q => PW(...q)), p.c, p.x || "") : "",
  dots: p => p.pts.map(([x, y, z, c, r]) => {
    const [a, b] = RV(x - p.cx, y - p.cy); if (a + b < -.15) return "";
    const [sx, sy] = PW(x, y, z), C = `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${r}" fill="${c}"/>`;
    // ball: shaded glass bauble with a specular glint
    return p.ball ? C + `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${r}" fill="url(#gSph)"/><circle cx="${n1(sx - r * .35)}" cy="${n1(sy - r * .38)}" r="${n1(Math.max(.5, r * .26))}" fill="#fff" opacity=".85"/>` : C;
  }).join(""),
  flame: p => {
    if (!vis(p.n)) return "";
    const [x, y] = PW(p.x, p.y, p.z), s = p.s || 1, f = v => n1(v);
    return `<g class="flame${p.flick ? " flick" : ""}"><path d="M${f(x)},${f(y - 16 * s)}C${f(x + 7 * s)},${f(y - 7 * s)} ${f(x + 6 * s)},${f(y)} ${f(x)},${f(y)}C${f(x - 6 * s)},${f(y)} ${f(x - 7 * s)},${f(y - 7 * s)} ${f(x)},${f(y - 16 * s)}Z" fill="#ff7a1a"/><path d="M${f(x)},${f(y - 9 * s)}C${f(x + 3 * s)},${f(y - 4 * s)} ${f(x + 3 * s)},${f(y)} ${f(x)},${f(y)}C${f(x - 3 * s)},${f(y)} ${f(x - 3 * s)},${f(y - 4 * s)} ${f(x)},${f(y - 9 * s)}Z" fill="#ffe27a"/></g>`;
  },
  line: p => {
    if (!vis(p.n)) return "";
    const a = PW(...p.a), b = PW(...p.b);
    return `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${p.c}" stroke-width="${p.w || 2}" stroke-linecap="round"/>`;
  },
  sphere: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0), r = p.r * TW * 1.35;
    return `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${n1(r)}" fill="${p.c}"${edge(p.c)}/>`
      + `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${n1(r)}" fill="url(#gSph)"/>`
      + (p.dull ? "" : `<ellipse cx="${n1(sx - r * .36)}" cy="${n1(sy - r * .42)}" rx="${n1(r * .22)}" ry="${n1(r * .14)}" fill="#fff" opacity=".7" transform="rotate(-35 ${n1(sx - r * .36)} ${n1(sy - r * .42)})"/>`);
  },
  // cylinder lying on its side, axis along world x or y; (x,y) = centre on the floor
  lcyl: p => {
    const ax = p.axis === "x" ? [1, 0] : [0, 1], pr = p.axis === "x" ? [0, 1] : [1, 0], L = p.len / 2, zc = (p.z || 0) + p.r, N = 20;
    const ring = t => { const a = []; for (let i = 0; i < N; i++) { const th = i / N * Math.PI * 2, c = Math.cos(th), s = Math.sin(th); a.push({ w: [p.x + ax[0] * t + pr[0] * c * p.r, p.y + ax[1] * t + pr[1] * c * p.r, zc + s * p.r], n: [pr[0] * c, pr[1] * c, s] }); } return a; };
    const A = ring(-L), B = ring(L);
    let s = poly(hull(A.concat(B).map(q => PW(...q.w))), shade(p.c, .8));
    const top = [PW(p.x - ax[0] * L, p.y - ax[1] * L, zc + p.r * .92), PW(p.x + ax[0] * L, p.y + ax[1] * L, zc + p.r * .92)];
    s += `<line x1="${n1(top[0][0])}" y1="${n1(top[0][1])}" x2="${n1(top[1][0])}" y2="${n1(top[1][1])}" stroke="${shade(p.c, 1.2)}" stroke-width="${n1(p.r * 14)}" stroke-linecap="round" opacity=".55"/>`;
    if (p.staves) for (let i = 0; i < N; i += 2) if (vis(A[i].n)) { const a = PW(...A[i].w), b = PW(...B[i].w); s += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${shade(p.c, .6)}" stroke-width=".7" stroke-opacity=".8"/>`; }
    (p.bands || []).forEach(t => {
      const rg = ring(t * L); let d = "", on = false;
      rg.concat([rg[0]]).forEach(q => { const v = vis(q.n), [sx, sy] = PW(...q.w); if (v) { d += (on ? "L" : "M") + n1(sx) + "," + n1(sy); on = true; } else on = false; });
      s += `<path d="${d}" fill="none" stroke="${p.bc || "#2a2420"}" stroke-width="${p.bw || 2.2}"/>`;
    });
    const end = vis(ax) ? B : A;
    s += poly(end.map(q => PW(...q.w)), p.cap || shade(p.c, 1.05));
    if (p.capRing) s += `<polygon points="${pts(end.map(q => PW(...q.w)))}" fill="none" stroke="${p.capRing}" stroke-width="2"/>`;
    return s;
  },
  // dots placed relative to the camera (characters: glasses, gloves, pearls)
  fdots: p => p.pts.map(([lat, z, fw, c, r]) => { const [X, Y] = facing(p.x, p.y, lat, fw), [sx, sy] = P(X, Y, z); return `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${r}" fill="${c}"/>`; }).join(""),
  fpoly: p => poly(p.pts.map(([lat, z]) => { const [X, Y] = facing(p.x, p.y, lat, p.fw || 0); return P(X, Y, z); }), p.c, p.x2 || ""),
  // illustrated character standing (or seated) at (x, y, z), always facing the camera
  person: p => {
    const [sx, sy] = PW(p.x, p.y, p.z || 0);
    return `<g transform="translate(${n1(sx)},${n1(sy)}) scale(${p.o.scale || .92})">${personSvg(p.o)}</g>`;
  },
  group: p => {
    let st = "";
    if (p.pivot) { const [a, b] = PW(...p.pivot); st = ` style="transform-origin:${n1(a)}px ${n1(b)}px"`; }
    return `<g class="${p.cls || ""}"${st}>${drawParts(p.parts)}</g>`;
  },
};

function key(p) {
  let c;
  if (p.t === "box") c = [p.x + p.w / 2, p.y + p.d / 2];
  else if (p.t === "face") c = [p.pts.reduce((s, q) => s + q[0], 0) / p.pts.length, p.pts.reduce((s, q) => s + q[1], 0) / p.pts.length];
  else if (p.t === "line") c = [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2];
  else c = [p.cx ?? p.x, p.cy ?? p.y];
  const r = R(c[0], c[1]);
  return r[0] + r[1] + (p.z || 0) * .02 + (["dots", "flame", "fdots", "fpoly"].includes(p.t) ? 100 : 0) + (p.k || 0);
}
function drawParts(ps) {
  return ps.map(p => [key(p), p]).sort((a, b) => a[0] - b[0]).map(([, p]) => {
    const s = DRAW[p.t](p);
    return p.cls && p.t !== "group" ? `<g class="${p.cls}">${s}</g>` : s;
  }).join("");
}

// ---------- factories (generic) ----------
const box = (x, y, w, d, h, c, z = 0, o) => Object.assign({ t: "box", x, y, w, d, h, c, z }, o || {});
function shelfUnit(x, y, len, c = "#4a2c18", hgt = 2.8) {
  const ps = [box(x, y, .1, len, hgt, shade(c, .7)), box(x, y, .6, .08, hgt, c), box(x, y + len - .08, .6, .08, hgt, c), box(x, y, .62, len, .1, c, hgt)];
  const bc = ["#7a1f1f", "#2d4a6b", "#5d6b2d", "#8a6a2a", "#4b2d5a", "#a0522d"];
  [.05, .75, 1.45, 2.15].forEach((z, s) => {
    ps.push(box(x, y, .62, len, .08, shade(c, 1.3), z)); let yy = y + .08;
    while (yy < y + len - .25) { const w = .12 + ((Math.round(yy * 37) + s) % 3) * .04; ps.push(box(x + .1, yy, .45, w, .45 + (Math.round(yy * 53) % 2) * .12, bc[(Math.floor(yy * 17) + s) % 6], z + .08)); yy += w + .02; }
  });
  return ps;
}
function rocker(x, y) {
  return [box(x - .05, y, .08, 1, .1, "#5a3018"), box(x + .77, y, .08, 1, .1, "#5a3018"),
    ...[[x, y + .1], [x + .72, y + .1], [x, y + .8], [x + .72, y + .8]].map(([a, b]) => box(a, b, .08, .08, .5, "#5a3018", .08)),
    box(x, y + .1, .8, .8, .1, "#6b3d22", .55), box(x + .05, y + .15, .7, .7, .08, "#e6d8b8", .65),
    box(x, y + .1, .8, .08, 1.2, "#6b3d22", .65), box(x + .15, y + .11, .5, .06, .8, "#e6d8b8", .85)];
}
// Simple wooden chair. back: "n" | "s" | "e" | "w". Open (slatted) back so things on the seat stay visible.
function chair(x, y, w, d, seat, top, c, back) {
  const t = .07, ps = [];
  [[x, y], [x + w - t, y], [x, y + d - t], [x + w - t, y + d - t]].forEach(([a, b]) => ps.push(box(a, b, t, t, seat, shade(c, .85))));
  ps.push(box(x, y, w, d, .07, c, seat));
  const bh = top - seat, rail = (z, hh) => back === "s" ? box(x, y + d - t, w, t, hh, c, z) : back === "n" ? box(x, y, w, t, hh, c, z) : back === "e" ? box(x + w - t, y, t, d, hh, c, z) : box(x, y, t, d, hh, c, z);
  const post = (u) => back === "s" || back === "n" ? box(x + u * (w - t), back === "s" ? y + d - t : y, t, t, bh, c, seat) : box(back === "e" ? x + w - t : x, y + u * (d - t), t, t, bh, c, seat);
  ps.push(post(0), post(1), rail(top - .14, .14), rail(seat + bh * .45, .06));
  return ps;
}
// n steps along +y, rising toward the south end
function stairs(x, y, w, d, n, hMax, c) {
  const ps = [], sd = d / n;
  for (let i = 0; i < n; i++) ps.push(box(x, y + i * sd, w, sd, hMax * (i + 1) / n, i % 2 ? c : shade(c, 1.06)));
  return ps;
}
// Lamp hanging from the ceiling on a chain; parts swing together around the ceiling point.
function hanging(x, y, zLamp, parts, cls) {
  return { t: "group", cls: cls || "", pivot: [x, y, H], x, y, z: zLamp, parts: [{ t: "line", a: [x, y, zLamp], b: [x, y, H], c: "#2a2018", w: 1.6 }, ...parts] };
}
// Character, ~1.6 tiles tall, drawn as an illustrated figure facing the camera.
// o: {body, hair, skin, legs, f: [traits], seated, z (seat height), scale}
// traits: glasses, ring, tie, moustache, chignon, pearls, dress, stripes, gloves, apron, toque, scarf, young, cider
function figure(x, y, o) {
  const ps = [];
  if (!o.seated) ps.push({ t: "flat", x, y, r: .3, c: "#00000066", k: -.5 });
  ps.push({ t: "person", x, y, z: o.z || 0, o });
  return ps;
}
// shared gradients for characters (scene and cast portraits)
const PERSON_DEFS = `<linearGradient id="pSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>`
  + `<linearGradient id="pSv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>`
  + `<radialGradient id="pHd" cx=".4" cy=".36" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>`
  + `<radialGradient id="pHr" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>`;
// Local units: feet at (0,0), head top near y = -62 (standing). Seated: hips at (0,0), feet at y = +16.
function personSvg(o) {
  const f = k => (o.f || []).includes(k), skin = o.skin || "#eac39d", body = o.body, hair = o.hair || "#3a2414";
  const sk2 = shade(skin, .8), OL = `stroke="#1c120b" stroke-width=".55" stroke-linejoin="round" stroke-linecap="round"`;
  const P2 = (d, c, x) => `<path d="${d}" fill="${c}"${x ? " " + x : ""}/>`, SH = (d, g) => `<path d="${d}" fill="url(#${g || "pSh"})"/>`;
  const legsC = o.legs || (f("apron") ? "#33333a" : shade(body, .55)), dress = f("dress");
  let s = "";
  // ---- legs & feet ----
  if (o.seated) {
    const shin = dress ? "#3a2c34" : legsC;
    [-1, 1].forEach(k => { s += P2(`M${k * 1.2},9 L${k * 5},9 L${k * 4.8},15.4 L${k * 1.6},15.4Z`, shade(shin, k > 0 ? .8 : 1), OL); });
    [-1, 1].forEach(k => { s += P2(`M${k * .9},15 Q${k * .6},17.4 ${k * 3.4},17.4 Q${k * 6.4},17.4 ${k * 5.4},15Z`, "#17110c", OL); });
    const lap = dress ? "M-9.6,-3 C-10.6,3 -10,8.6 -8.6,11 Q0,12.6 8.6,11 C10,8.6 10.6,3 9.6,-3Z" : "M-8.8,-3 L8.8,-3 L8.4,9.6 Q0,10.6 -8.4,9.6Z";
    s += P2(lap, dress ? body : legsC, OL) + SH(lap) + SH(lap, "pSv");
    if (dress) s += `<path d="M-4,0 Q-4.6,6 -5,10.4 M3.6,0 Q4.2,6 4.6,10.6" fill="none" stroke="${shade(body, .7)}" stroke-width=".6"/>`;
  } else if (dress) {
    const sk = "M-8,-27 C-9.6,-15 -11,-6.5 -11.2,-3.2 Q0,-1.4 11.2,-3.2 C11,-6.5 9.6,-15 8,-27Z";
    [-1, 1].forEach(k => s += P2(`M${k * 1.2},-3 Q${k * .8},.6 ${k * 3.6},.8 Q${k * 6.2},.8 ${k * 5.4},-3Z`, "#17110c", OL));
    s += P2(sk, body, OL) + SH(sk) + `<path d="M-4.4,-24 Q-5.6,-12 -6.6,-3 M0,-24 L0,-2.4 M4.4,-24 Q5.6,-12 6.6,-3" fill="none" stroke="${shade(body, .72)}" stroke-width=".7"/>` + SH(sk, "pSv");
  } else {
    [-1, 1].forEach(k => {
      const d = `M${k * .4},-27 L${k * 7.2},-27 L${k * 6.2},-1.6 L${k * 1.1},-1.6Z`;
      s += P2(d, shade(legsC, k > 0 ? .82 : 1), OL) + `<path d="M${k * 3.8},-22 L${k * 3.6},-3" stroke="${shade(legsC, .7)}" stroke-width=".5"/>`;
      s += P2(`M${k * .9},-2.2 Q${k * .6},.8 ${k * 3.8},.9 Q${k * 7.6},.9 ${k * 6.6},-2.2Z`, "#17110c", OL) + `<ellipse cx="${k * 3.2 - .6}" cy="-.6" rx="1.2" ry=".45" fill="#fff" opacity=".35"/>`;
    });
  }
  // ---- torso (raised/lowered as one group) ----
  const dy = o.seated ? 24 : 0, hold = f("cider") && !o.bust;
  let t = "";
  const torso = "M-9,-44 C-10.8,-42.6 -10.8,-38 -10.1,-34 L-8.5,-24 Q0,-22.4 8.5,-24 L10.1,-34 C10.8,-38 10.8,-42.6 9,-44 Q0,-47.2 -9,-44Z";
  // back arm (darker), drawn before the torso
  const handR = hold ? [7.4, -32] : o.bust ? [5.4, -33.2] : [11.2, -25.4], handL = o.bust ? [-5.4, -33.2] : [-11.2, -25.4];
  const arm = (k, h) => `M${k * 8.6},-42.4 Q${k * 12.6},${hold && k > 0 ? -38 : -35} ${h[0]},${h[1] - 1.4}`;
  t += `<path d="${arm(1, handR)}" fill="none" stroke="#1c120b" stroke-width="5.4" stroke-linecap="round"/><path d="${arm(1, handR)}" fill="none" stroke="${shade(body, .78)}" stroke-width="4.3" stroke-linecap="round"/>`;
  t += P2(torso, body, OL);
  if (f("stripes")) { // butler: striped waistcoat under a black jacket, white shirt, bow tie
    const v = "M-4.8,-45 L4.8,-45 L5.8,-25.4 L0,-23.4 L-5.8,-25.4Z";
    t += P2(v, "#6a5a7a", OL) + [-3.2, -1.1, 1.1, 3.2].map(x => `<path d="M${x},-44 L${x * 1.15},-24.4" stroke="#9a8ab0" stroke-width=".55"/>`).join("") + SH(v);
    t += [-38, -34, -30].map(y => `<circle cx="0" cy="${y}" r=".55" fill="#d9b35a"/>`).join("");
    t += P2("M-2.8,-45.6 L0,-40.4 L2.8,-45.6Z", "#f6f3ec") + P2("M-2.6,-45.4 L0,-44.2 L2.6,-45.4 L2.6,-43 L0,-44 L-2.6,-43Z", "#111", OL);
    t += P2("M-4.8,-45 L-6.6,-40 L-5.8,-25.4 L-9,-25 L-10,-34 Z", body) + P2("M4.8,-45 L6.6,-40 L5.8,-25.4 L9,-25 L10,-34Z", body);
    t += `<path d="M-4.8,-45 L-6.4,-40 L-5.8,-25.4 M4.8,-45 L6.4,-40 L5.8,-25.4" fill="none" stroke="#3a3a44" stroke-width=".6"/>`;
  } else if (f("tie")) { // suit: lapels, white shirt, dark red tie, pocket square
    t += P2("M-3.6,-46 L0,-36.8 L3.6,-46Z", "#f4efe2") + P2("M-.9,-44.6 L.9,-44.6 L1.3,-37.8 L0,-36.2 L-1.3,-37.8Z", "#7a1414", OL);
    t += P2("M-3.6,-46 L-5.8,-41.6 L-3.8,-40.4 L-5,-38.4 L0,-34.6Z", shade(body, 1.18), OL) + P2("M3.6,-46 L5.8,-41.6 L3.8,-40.4 L5,-38.4 L0,-34.6Z", shade(body, .86), OL);
    t += [-31.6, -28].map(y => `<circle cx=".2" cy="${y}" r=".55" fill="${shade(body, .55)}"/>`).join("") + P2("M-7.6,-38.6 L-4.8,-38.6 L-5.2,-36.6 L-7.4,-36.8Z", "#e8d9a0");
  } else if (dress) { // blouse: V neckline, lace collar
    t += P2("M-3.4,-46.2 L0,-41.6 L3.4,-46.2Z", sk2) + `<path d="M-6,-45.6 Q-3.4,-43.6 -3.4,-46.2 M6,-45.6 Q3.4,-43.6 3.4,-46.2" fill="none" stroke="#efe6f2" stroke-width="1.1"/>`;
    t += `<path d="M-8.4,-26.6 Q0,-25 8.4,-26.6" fill="none" stroke="${shade(body, .62)}" stroke-width="1.4"/><circle cx="0" cy="-25.8" r=".9" fill="#d9b35a"/>`;
  } else if (f("apron")) { // cook: double-breasted jacket, apron with flour
    t += [-2.6, 2.6].flatMap(x => [-41, -37.4, -33.8].map(y => `<circle cx="${x}" cy="${y}" r=".55" fill="#f4f1ea"/>`)).join("");
    t += P2("M-4.6,-46 Q0,-43.8 4.6,-46 L4.6,-44.4 Q0,-42.4 -4.6,-44.4Z", "#f4f1ea", OL);
  } else { // jumper: ribbed hem and cuffs
    t += `<path d="M-8.5,-25.6 Q0,-24 8.5,-25.6" fill="none" stroke="${shade(body, .7)}" stroke-width="1.6"/><path d="M-4.4,-45.8 Q0,-43.4 4.4,-45.8" fill="none" stroke="${shade(body, .7)}" stroke-width="1.2"/>`;
    for (let x = -6; x <= 6; x += 3) t += `<path d="M${x},-43 L${x * 1.1},-26.6" stroke="${shade(body, .88)}" stroke-width=".5"/>`;
  }
  t += SH(torso);
  if (f("apron")) {
    const ap = o.seated ? "M-6.2,-39 L6.2,-39 L7.2,-24 L7.6,-17 L-7.6,-17 L-7.2,-24Z" : "M-6.2,-39 L6.2,-39 L7.2,-24 L8.2,-8 Q0,-7 -8.2,-8 L-7.2,-24Z";
    t += `<path d="M-5.6,-39 L-3.4,-46 M5.6,-39 L3.4,-46" stroke="#e8e3d8" stroke-width=".9"/>` + P2(ap, "#f7f4ec", OL) + SH(ap);
    t += `<path d="M-7.4,-25.4 Q0,-24 7.4,-25.4" fill="none" stroke="#dcd5c4" stroke-width="1.1"/><path d="M-3,-31 h6 v3.6 h-6z" fill="none" stroke="#dcd5c4" stroke-width=".6"/>`;
    t += [[-3.4, -20, 1.4], [2.6, -14, 1.9], [4, -33, 1.1], [-4.6, -12, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2dccd" opacity=".8"/>`).join("");
  }
  // front arm (lit)
  t += `<path d="${arm(-1, handL)}" fill="none" stroke="#1c120b" stroke-width="5.4" stroke-linecap="round"/><path d="${arm(-1, handL)}" fill="none" stroke="${shade(body, 1.08)}" stroke-width="4.3" stroke-linecap="round"/>`;
  const cuff = f("tie") || f("stripes");
  [handL, handR].forEach(([x, y]) => {
    if (cuff) t += `<circle cx="${x}" cy="${y - 1.2}" r="1.9" fill="#f4efe2"/>`;
    t += f("gloves") ? `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2.4" fill="#fbfbf7" ${OL}/><path d="M${x - 1},${y + .2} v1.6 M${x + .2},${y + .3} v1.6" stroke="#d0ccc0" stroke-width=".4"/>` : `<circle cx="${x}" cy="${y}" r="2.1" fill="${skin}" ${OL}/>`;
  });
  if (f("ring")) t += `<circle cx="${handL[0] + 1.3}" cy="${handL[1] - .6}" r="1" fill="#e0b84a"/><circle cx="${handL[0] + 1.3}" cy="${handL[1] - .9}" r=".65" fill="#b01818"/>`;
  if (hold) { // a coupe of cider raised in the right hand
    const [x, y] = handR;
    t += `<path d="M${x},${y - .8} V${y - 5.6}" stroke="#e8f0f2" stroke-width=".6"/><path d="M${x - 3.2},${y - 7.6} Q${x},${y - 4.4} ${x + 3.2},${y - 7.6}Z" fill="#f0b43a" stroke="#f4f8fa" stroke-width=".5"/><ellipse cx="${x}" cy="${y - 7.6}" rx="3.2" ry=".9" fill="#ffd77a" stroke="#f4f8fa" stroke-width=".4"/>`;
    t += `<circle cx="${x}" cy="${y}" r="2.1" fill="${skin}" ${OL}/>`;
  }
  // ---- neck & head ----
  t += `<path d="M-2.4,-49 L2.4,-49 L2.6,-44.4 Q0,-43.6 -2.6,-44.4Z" fill="${sk2}"/>`;
  if (f("tie") || f("stripes")) t += P2("M-3.6,-46.2 L-1.8,-43.4 L0,-45.4 L1.8,-43.4 L3.6,-46.2 L2.4,-47 L0,-45.8 L-2.4,-47Z", "#f6f3ec", OL);
  if (f("pearls")) for (let i = 0; i <= 8; i++) { const x = -4 + i, y = -45.4 + (1 - (x / 4) ** 2) * 2; t += `<circle cx="${x}" cy="${n1(y)}" r=".68" fill="#fbf8f0" stroke="#cfc8bc" stroke-width=".2"/>`; }
  if (f("scarf")) { // long knitted red scarf: wrapped round the neck, a knot at the front, two tails with fringe
    const fy = o.seated ? -2 : -12, RD = "#c81a1a", RDD = "#7e0d0d", RDL = "#ff6a5a";
    // tail over the left shoulder, behind the wrap
    const back = "M-7.2,-45.6 Q-10.8,-41 -10.4,-33.4 L-7.4,-32.8 Q-7.8,-40.4 -4.4,-43.4Z";
    t += P2(back, RDD, OL) + SH(back) + `<path d="M-9.2,-33.4 l-.5,1.8 M-8.2,-33.2 l-.2,1.8 M-7.6,-33.2 l.2,1.6" stroke="${RDD}" stroke-width=".5"/>`;
    // wrap round the neck: a band that dips under the chin
    t += P2("M-6.8,-47.6 Q0,-44.2 6.8,-47.6 L6.6,-43.2 Q0,-40.6 -6.6,-43.2Z", RD, OL);
    t += `<path d="M-5.4,-46 Q0,-43 5.4,-46" fill="none" stroke="${RDL}" stroke-width=".6" opacity=".7"/><path d="M-6,-44.4 Q0,-41.8 6,-44.4" fill="none" stroke="${RDD}" stroke-width=".6"/>`;
    // knot, slightly off-centre
    t += `<ellipse cx="-1.4" cy="-42.6" rx="2.5" ry="2" fill="${RD}" ${OL}/><ellipse cx="-1.4" cy="-42.6" rx="2.5" ry="2" fill="url(#pHd)"/>`;
    // short tail, left of the front
    const t2 = `M-4.4,-42 Q-1.4,-40.6 .4,-41.6 L.6,${fy - 10} Q-1.6,${fy - 11.4} -3.8,${fy - 9.6} Q-4.9,-30 -4.4,-42Z`;
    t += P2(t2, RDD, OL) + SH(t2);
    // long tail hanging from the knot down the front, with a fringed hem
    const t1 = `M-.2,-41.2 L4.8,-42.6 Q5.6,${fy - 6} 6,${fy} Q4.4,${fy + 1.4} 2.8,${fy + .2} Q1.9,${fy + 1.2} .9,${fy - .2} Q.1,${fy - 6} -.2,-41.2Z`;
    t += P2(t1, RD, OL) + SH(t1);
    t += `<path d="M2.7,-40.6 Q3.1,${fy - 8} 3,${fy - 1}" fill="none" stroke="${RDL}" stroke-width=".7" stroke-opacity=".6"/>`;
    t += [-37, -31, -25, -19].filter(y => y < fy - 3).map(y => `<path d="M1.2,${y} L4.8,${y + .4}" stroke="${RDD}" stroke-width=".55" opacity=".7"/>`).join("");
    for (const x of [1.4, 2.8, 4.2]) t += `<path d="M${x},${fy + .6} l-.3,1.9" stroke="${RDD}" stroke-width=".6"/>`;
  }
  // head
  const head = `<ellipse cx="0" cy="-53.6" rx="6.9" ry="7.5" fill="${skin}" ${OL}/>`;
  if (f("chignon")) t += `<circle cx=".4" cy="-61.6" r="3.8" fill="${hair}" ${OL}/><path d="M-1.8,-63.4 Q.6,-60.6 2.8,-63" fill="none" stroke="${shade(hair, 1.4)}" stroke-width=".5"/>`;
  t += `<ellipse cx="-6.7" cy="-52.8" rx="1.3" ry="1.9" fill="${sk2}" ${OL}/><ellipse cx="6.7" cy="-52.8" rx="1.3" ry="1.9" fill="${sk2}" ${OL}/>` + head + `<ellipse cx="0" cy="-53.6" rx="6.9" ry="7.5" fill="url(#pHd)"/>`;
  // face
  t += `<circle cx="-3.9" cy="-50.6" r="1.4" fill="#e8806a" opacity=".32"/><circle cx="3.9" cy="-50.6" r="1.4" fill="#e8806a" opacity=".32"/>`;
  [-2.5, 2.5].forEach(x => t += `<ellipse cx="${x}" cy="-53.4" rx="1.05" ry="1.2" fill="#fff"/><circle cx="${x + .1}" cy="-53.3" r=".75" fill="#3a2618"/><circle cx="${x - .15}" cy="-53.65" r=".26" fill="#fff"/>`);
  t += `<path d="M-3.7,-55.6 Q-2.6,-56.5 -1.3,-55.8 M1.3,-55.8 Q2.6,-56.5 3.7,-55.6" fill="none" stroke="${shade(hair, .9)}" stroke-width=".7" stroke-linecap="round"/>`;
  t += `<path d="M.1,-53 Q1.1,-51.1 -.3,-50.5" fill="none" stroke="${shade(skin, .62)}" stroke-width=".55" stroke-linecap="round"/>`;
  t += `<path d="M-1.9,-48.9 Q0,-47.4 1.9,-48.9" fill="none" stroke="#8a3a30" stroke-width=".65" stroke-linecap="round"/>`;
  if (f("moustache")) t += P2("M-2.8,-49.5 Q-1.2,-50.8 0,-49.9 Q1.2,-50.8 2.8,-49.5 Q1.4,-48.8 0,-49.4 Q-1.4,-48.8 -2.8,-49.5Z", shade(hair, 1.1));
  if (f("glasses")) t += `<g fill="none" stroke="#d9b04a" stroke-width=".55"><circle cx="-2.5" cy="-53.4" r="2.1"/><circle cx="2.5" cy="-53.4" r="2.1"/><path d="M-.4,-53.6 Q0,-54 .4,-53.6 M-4.6,-53.8 L-6.6,-54.4 M4.6,-53.8 L6.6,-54.4"/></g><circle cx="-3.2" cy="-54.2" r=".5" fill="#fff" opacity=".6"/>`;
  // hair
  let hr;
  if (f("chignon")) hr = "M-7.3,-52 C-8.4,-61.6 8.4,-61.6 7.3,-52 C6.8,-56.4 3.6,-58.6 .2,-58.4 C-3.4,-58.6 -6.8,-56.4 -7.3,-52Z";
  else if (f("young")) hr = "M-7.4,-52.6 L-7.6,-57 L-6.4,-60.4 L-4.4,-59.6 L-3.4,-63.2 L-1,-60.8 L1.4,-63.8 L2.8,-60.6 L5.8,-62 L5.4,-59 L7.8,-58 L7.4,-52.6 C6.8,-55.6 4.8,-57 2.6,-56 C.4,-57.8 -2.4,-56.4 -3.8,-57.4 C-5.6,-56.6 -7,-55.4 -7.4,-52.6Z";
  else hr = "M-7.2,-52.4 C-7.9,-60.6 -3.2,-62.6 .4,-62.2 C5,-62 8,-59 7.2,-52.4 C6.6,-56 4.4,-57.4 1.4,-57.4 C-2,-58.6 -5.8,-57 -7.2,-52.4Z";
  t += P2(hr, hair, OL) + `<path d="${hr}" fill="url(#pHr)"/>`;
  if (f("chignon")) t += `<path d="M0,-60.6 Q-3.6,-58.8 -6.4,-54.6 M0,-60.6 Q3.6,-58.8 6.4,-54.6" fill="none" stroke="${shade(hair, 1.45)}" stroke-width=".45"/>`;
  else t += `<path d="M-5.2,-58.6 Q-1.6,-61.4 3.6,-60.4" fill="none" stroke="${shade(hair, 1.6)}" stroke-width=".55" stroke-linecap="round" opacity=".7"/>`;
  if (f("toque")) { // tall pleated chef's toque
    const tq = "M-6.4,-60.8 C-10,-61.6 -9.6,-68.6 -5,-68.4 C-4.2,-72.4 4.2,-72.4 5,-68.4 C9.6,-68.6 10,-61.6 6.4,-60.8Z";
    t += P2(tq, "#fbfbf8", OL) + `<path d="${tq}" fill="url(#pHr)" opacity=".6"/>` + [-3, 0, 3].map(x => `<path d="M${x},-61 Q${x * 1.15},-65 ${x * .9},-69" fill="none" stroke="#d8d4c8" stroke-width=".5"/>`).join("");
    t += P2("M-6.8,-57.4 L6.8,-57.4 L6.4,-61.2 L-6.4,-61.2Z", "#f4f2ea", OL);
  }
  s += dy ? `<g transform="translate(0,${dy})">${t}</g>` : t;
  return s;
}
// Cast portrait: the same figure, framed on the bust
function portraitSvg(p) {
  return `<svg viewBox="-19 -74 38 41.8" class="portrait" aria-hidden="true"><defs>${PERSON_DEFS}<radialGradient id="pBg" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>`
    + `<rect x="-19" y="-74" width="38" height="41.8" fill="${p.bg}"/><rect x="-19" y="-74" width="38" height="41.8" fill="url(#pBg)"/>`
    + personSvg(Object.assign({}, p, { bust: true })) + `</svg>`;
}
// Arrow on the floor: dir "n" | "s" | "e" | "w"
function arrowPts(x, y, dir) {
  const d = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dir], p = [-d[1], d[0]], k = .9;
  return [[-.5, -.28], [0, -.28], [0, -.55], [.55, 0], [0, .55], [0, .28], [-.5, .28]].map(([a, c]) => [x + (a * d[0] + c * p[0]) * k, y + (a * d[1] + c * p[1]) * k, .02]);
}

// ---------- walls, floors, patterns ----------
function wallPattern(r) {
  const w = r.wc, m = r.mc, sh = f => shade(w, f);
  // brick: each brick gets a lit top lip, a shaded bottom lip and a few pits
  const brick = (x, y, f) => `<rect x="${x}" y="${y}" width=".46" height=".21" rx=".012" fill="${sh(f)}"/><rect x="${x}" y="${y + .17}" width=".46" height=".04" fill="${sh(f * .78)}"/><rect x="${x}" y="${y}" width=".46" height=".025" fill="${sh(f * 1.22)}"/><circle cx="${x + .12}" cy="${y + .09}" r=".012" fill="${sh(f * .7)}"/><circle cx="${x + .33}" cy="${y + .13}" r=".009" fill="${sh(f * .7)}"/>`;
  if (r.wall === "brick") return `<rect width="1" height=".5" fill="${m}"/>` + brick(.02, .02, 1) + brick(.52, .02, .88) + brick(-.23, .27, 1.08) + brick(.27, .27, .94) + brick(.77, .27, 1.08);
  // striped wallpaper with a small fleuron motif between the stripes
  if (r.wall === "stripe") return `<rect width="1" height=".5" fill="${w}"/><rect x=".1" width=".08" height=".5" fill="${m}"/><rect x=".6" width=".08" height=".5" fill="${m}"/><rect x=".36" width=".015" height=".5" fill="${sh(1.25)}"/><rect x=".86" width=".015" height=".5" fill="${sh(1.25)}"/>`
    + [[.39, .12], [.89, .37]].map(([x, y]) => `<path d="M${x - .05},${y}Q${x},${y - .06} ${x + .05},${y}Q${x},${y + .06} ${x - .05},${y}Z" fill="${sh(1.14)}"/><circle cx="${x}" cy="${y}" r=".012" fill="${m}"/>`).join("");
  if (r.wall === "lime") {
    const st = [[0, 0, .72, .48, 1], [.75, 0, .55, .48, .97], [1.33, 0, .64, .48, 1.03], [0, .52, .4, .46, .98], [.43, .52, .82, .46, 1.02], [1.28, .52, .7, .46, .96]];
    return `<rect width="2" height="1" fill="${m}"/>` + st.map(([x, y, a, b, f]) => `<rect x="${x + .02}" y="${y + .02}" width="${a}" height="${b}" rx=".06" fill="${sh(f)}"/>`).join("");
  }
  // granite: irregular blue-grey blocks
  const g = [[0, 0, .9, .55, .92], [.93, 0, .6, .4, 1.12], [1.56, 0, .42, .55, .85], [.93, .43, .6, .5, .97], [0, .58, .5, .62, 1.08], [.53, .58, .38, .62, .88], [1.56, .58, .42, .62, 1.05], [.93, .96, .62, .22, .9]];
  return `<rect width="2" height="1.2" fill="${m}"/>` + g.map(([x, y, a, b, f]) => `<rect x="${x + .03}" y="${y + .03}" width="${a - .03}" height="${b - .03}" rx=".08" fill="${sh(f)}"/>`).join("");
}
function floorPattern(r) {
  const [f1, f2] = r.fl;
  // wood grain: thin wavy darker lines and a lighter sheen inside each plank
  const grain = (x, y, w, c) => `<path d="M${x + .05},${y + .13}q${w * .3},-.04 ${w * .55},0t${w * .4},0" fill="none" stroke="${shade(c, .84)}" stroke-width=".012"/><path d="M${x + .1},${y + .31}q${w * .25},.03 ${w * .5},0t${w * .38},0" fill="none" stroke="${shade(c, .88)}" stroke-width=".01"/><rect x="${x}" y="${y}" width="${w}" height=".04" fill="${shade(c, 1.1)}"/>`;
  if (r.floor === "parquet") return [2, 1, `<rect width="2" height="1" fill="#3a2414"/><rect y=".03" width="1.97" height=".45" fill="${f1}"/><rect x="-1" y=".53" width="1.97" height=".45" fill="${f2}"/><rect x="1" y=".53" width="1.97" height=".45" fill="${shade(f1, .95)}"/>`
    + grain(0, .03, 1.97, f1) + grain(1, .53, .97, f1) + grain(0, .53, .97, f2)];
  if (r.floor === "boards") return [4, 1, `<rect width="4" height="1" fill="#24160c"/><rect y=".02" width="2.46" height=".46" fill="${f1}"/><rect x="2.5" y=".02" width="1.48" height=".46" fill="${shade(f1, .93)}"/><rect x="-.6" y=".52" width="1.56" height=".46" fill="${f2}"/><rect x="1" y=".52" width="2.36" height=".46" fill="${shade(f2, 1.06)}"/><rect x="3.4" y=".52" width="1.56" height=".46" fill="${f2}"/>`
    + grain(0, .02, 2.46, f1) + grain(2.5, .02, 1.48, f1) + grain(1, .52, 2.36, f2) + [[.08, .1], [.08, .4], [2.38, .1], [2.38, .4], [1.08, .6], [1.08, .9], [3.28, .6], [3.28, .9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".018" fill="#2a1a0e"/>`).join("")];
  if (r.floor === "tomettes") {
    const s = .3, w = Math.sqrt(3) * s, hx = (cx, cy, f) => `<polygon points="${[0, 1, 2, 3, 4, 5].map(k => { const a = (60 * k - 90) * Math.PI / 180; return (cx + .9 * s * Math.cos(a)).toFixed(3) + "," + (cy + .9 * s * Math.sin(a)).toFixed(3); }).join(" ")}" fill="${f}"/>`;
    return [w, 3 * s, `<rect width="${w}" height="${3 * s}" fill="#6a3a24"/>` + hx(0, 0, f1) + hx(w, 0, f1) + hx(w / 2, 1.5 * s, f2) + hx(0, 3 * s, shade(f1, 1.05)) + hx(w, 3 * s, shade(f1, 1.05))];
  }
  // flagstones
  const fs = [[0, 0, 1.2, .9, 1], [1.24, 0, 1.72, .7, .92], [0, .94, .7, 1.1, 1.08], [.74, .94, 1.1, 1.0, .95], [1.88, .74, 1.08, 1.3, 1.04], [0, 2.08, 1.4, .9, .9], [1.44, 2.08, .4, .9, 1.1], [1.88, 2.08, 1.08, .9, .97], [.74, 1.98, .66, .08, 1]];
  return [3, 3, `<rect width="3" height="3" fill="#1e1915"/>` + fs.map(([x, y, a, b, f], i) => `<rect x="${x + .03}" y="${y + .03}" width="${a - .05}" height="${b - .05}" rx=".07" fill="${shade(i % 2 ? f1 : f2, f)}"/>`).join("")];
}
function patterns(r) {
  const wl = wallPattern(r), [fw, fh, fc] = floorPattern(r), [ww, wh] = r.wall === "lime" ? [2, 1] : r.wall === "granite" ? [2, 1.2] : [1, .5];
  const pat = (id, m, w, h, c) => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${n1(w * 1000) / 1000}" height="${n1(h * 1000) / 1000}" patternTransform="matrix(${m})">${c}</pattern>`;
  return pat("wL", `${-TW},${TH},0,${-ZH},${OX},${OY}`, ww, wh, wl) + pat("wR", `${TW},${TH},0,${-ZH},${OX},${OY}`, ww, wh, wl)
    + pat("fl", `${TW},${TH},${-TW},${TH},${OX},${OY}`, fw, fh, fc);
}
function shell(r) {
  const g = [], q = (a, c) => g.push(poly(a.map(p => P(...p)), c));
  q([[0, 0, 0], [S, 0, 0], [S, S, 0], [0, S, 0]], "url(#fl)");
  // floor: soft sheen in the middle, ambient occlusion along the back walls
  q([[0, 0, 0], [S, 0, 0], [S, S, 0], [0, S, 0]], "url(#flSheen)");
  q([[0, 0, 0], [S, 0, 0], [S, 1.1, 0], [0, 1.1, 0]], "url(#aoN)"); q([[0, 0, 0], [0, S, 0], [1.1, S, 0], [1.1, 0, 0]], "url(#aoW)");
  q([[S, 0, 0], [S, S, 0], [S, S, -.45], [S, 0, -.45]], "#2a170c"); q([[0, S, 0], [S, S, 0], [S, S, -.45], [0, S, -.45]], "#3a2212");
  q([[0, 0, 0], [0, S, 0], [0, S, H], [0, 0, H]], "url(#wL)"); q([[0, 0, 0], [S, 0, 0], [S, 0, H], [0, 0, H]], "url(#wR)");
  q([[0, 0, 0], [0, S, 0], [0, S, H], [0, 0, H]], "url(#shL)"); q([[0, 0, 0], [S, 0, 0], [S, 0, H], [0, 0, H]], "url(#shL)");
  // the W wall faces away from the key light: a touch darker
  q([[0, 0, 0], [0, S, 0], [0, S, H], [0, 0, H]], "#00000024");
  if (r.wall !== "granite") { // skirting board with a lit top lip
    const b = r.base || "#3a2414";
    q([[0, 0, 0], [0, S, 0], [0, S, .2], [0, 0, .2]], shade(b, .8)); q([[0, 0, 0], [S, 0, 0], [S, 0, .2], [0, 0, .2]], b);
    q([[0, 0, .2], [0, S, .2], [0, S, .23], [0, 0, .23]], shade(b, 1.5)); q([[0, 0, .2], [S, 0, .2], [S, 0, .23], [0, 0, .23]], shade(b, 1.6));
  }
  [0, S / 2, S].forEach(t => { q([[0, t - .12, 0], [0, t + .12, 0], [0, t + .12, H], [0, t - .12, H]], "#2b1a0e"); q([[t - .12, 0, 0], [t + .12, 0, 0], [t + .12, 0, H], [t - .12, 0, H]], "#24150b"); });
  q([[0, 0, H - .5], [0, S, H - .5], [0, S, H - .25], [0, 0, H - .25]], "#2b1a0e"); q([[0, 0, H - .5], [S, 0, H - .5], [S, 0, H - .25], [0, 0, H - .25]], "#24150b");
  q([[0, 0, 0], [0, S, 0], [.12, S, 0], [.12, 0, 0]], "#1e1209"); q([[0, 0, 0], [S, 0, 0], [S, .12, 0], [0, .12, 0]], "#1e1209");
  q([[0, 0, H], [0, S, H], [-.35, S, H], [-.35, 0, H]], "#1a0f08"); q([[0, 0, H], [S, 0, H], [S, -.35, H], [0, -.35, H]], "#1a0f08");
  q([[0, S, 0], [-.35, S, 0], [-.35, S, H], [0, S, H]], "#140b06"); q([[S, 0, 0], [S, -.35, 0], [S, -.35, H], [S, 0, H]], "#24150b");
  return g.join("");
}

// ---------- wall items ----------
// Snow falling inside a wall opening: dots drop straight down the screen (z maps to screen y).
function snowDots(W, n, hpx, seed, u0 = .03, u1 = .97) {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) {
    const u = u0 + r() * (u1 - u0), [x, y] = W(u, 1.02), d = 3 + r() * 4;
    s += `<circle class="snow" cx="${n1(x)}" cy="${n1(y)}" r="${(.8 + r() * 1.1).toFixed(1)}" fill="#fff" style="--h:${n1(hpx + 4)}px;animation-duration:${d.toFixed(1)}s;animation-delay:-${(r() * d).toFixed(1)}s"/>`;
  }
  return s;
}
const SCENES = {
  // Salon: white park, black gate with one red dot, amber village lights low on the horizon
  park: (W, Q) => Q(0, 1, 0, 1, "url(#night)") + Q(0, 1, 0, .46, "#dfe6ee") + Q(0, 1, .4, .46, "#c9d3df")
    + [.1, .3, .52, .74, .9].map((u, i) => `<circle class="${i % 2 ? "blink2" : "blink"}" cx="${n1(W(u, .5)[0])}" cy="${n1(W(u, .5)[1])}" r="1.6" fill="#ffc04a"/>`).join("")
    + Q(.0, 1, .27, .29, "#111") + Q(0, 1, .15, .17, "#111") + [.08, .2, .32, .44, .56, .68, .8, .92].map(u => Q(u - .012, u + .012, .1, .33, "#111")).join("")
    + `<circle class="reddot" cx="${n1(W(.68, .22)[0])}" cy="${n1(W(.68, .22)[1])}" r="2.6" fill="#ff1e10"/>`,
  // Bureau: smooth snow, no tracks, a moon
  smooth: (W, Q) => Q(0, 1, 0, 1, "url(#night)") + Q(0, 1, 0, .4, "#e4ebf3") + Q(0, 1, .36, .4, "#cfd9e5")
    + `<circle cx="${n1(W(.25, .82)[0])}" cy="${n1(W(.25, .82)[1])}" r="5" fill="#eef3fb" opacity=".9"/>`
    + `<path d="M${pts([W(.62, .4), W(.72, .72), W(.82, .4)])}Z" fill="#1d2b3a"/>`,
  // Cuisine garden door glass: footprints going away toward the gate
  garden: (W, Q) => Q(0, 1, 0, 1, "url(#night)") + Q(0, 1, 0, .55, "#dfe6ee")
    + [[.5, .06, 2.4], [.42, .16, 2.1], [.53, .25, 1.8], [.45, .33, 1.5], [.52, .4, 1.2], [.47, .46, 1]].map(([u, v, r]) => `<ellipse cx="${n1(W(u, v)[0])}" cy="${n1(W(u, v)[1])}" rx="${r}" ry="${n1(r * .6)}" fill="#6f7f95"/>`).join("")
    + Q(0, 1, .52, .55, "#111") + [.15, .35, .55, .75].map(u => Q(u - .015, u + .015, .52, .68, "#111")).join(""),
  // Cave soupirail: snow piled against the bars
  soupirail: (W, Q) => Q(0, 1, 0, 1, "#1b2a40") + `<path d="M${pts([W(0, 0), W(0, .55), W(.25, .45), W(.5, .62), W(.75, .4), W(1, .5), W(1, 0)])}Z" fill="#e8eef5"/>`,
};
function arch(W, u0, u1, v0, v1, ah) { // arched opening polygon (u along wall, v up); ah = arch height fraction
  const a = [W(u0, v0), W(u1, v0)];
  for (let i = 0; i <= 12; i++) { const t = i / 12, u = u1 - (u1 - u0) * t, c = 2 * t - 1; a.push(W(u, v1 - ah + ah * Math.sqrt(1 - c * c))); }
  return a;
}
// Velvet drapes tied back on both sides of a window, with a pelmet and a brass rod
function curtains(W, c) {
  const side = (u0, u1, tieU) => {
    const a = [W(u0, 1.12)];
    for (let i = 0; i <= 8; i++) { const v = 1.12 - i * .14; a.push(W(u1 + (i % 2 ? .02 : -.02) - (v < .6 && v > .35 ? (u1 - tieU) * .8 : 0), v)); }
    a.push(W(u0, -.16));
    let s = poly(a, c, edge(c));
    for (let k = 1; k <= 3; k++) { const u = u0 + (u1 - u0) * k / 4, p1 = W(u, 1.1), p2 = W(u + (tieU - u) * .7, .5), p3 = W(u, -.14); s += `<path d="M${n1(p1[0])},${n1(p1[1])}Q${n1(p2[0])},${n1(p2[1])} ${n1(p3[0])},${n1(p3[1])}" fill="none" stroke="${shade(c, k % 2 ? .62 : 1.35)}" stroke-width="1.1" stroke-opacity=".7"/>`; }
    const t = W(tieU, .47); s += `<circle cx="${n1(t[0])}" cy="${n1(t[1])}" r="2.2" fill="#d9b35a"/>`;
    return s;
  };
  const rod = [W(-.26, 1.16), W(1.26, 1.16)];
  return side(-.24, .16, .02) + side(1.24, .84, .98)
    + poly([W(-.24, 1.06), W(1.24, 1.06), W(1.24, 1.2), W(-.24, 1.2)], shade(c, .85), edge(c))
    + `<line x1="${n1(rod[0][0])}" y1="${n1(rod[0][1])}" x2="${n1(rod[1][0])}" y2="${n1(rod[1][1])}" stroke="#c9a44c" stroke-width="1.6"/>`;
}
const WALLK = {
  door: (o, W, Q, hp) => {
    const d = o.wall, open = d.openIf && cond(d.openIf), wide = d.wideIf && cond(d.wideIf);
    let s = Q(-.08, 1.08, 0, 1.06, "#2a170c");
    if (open || wide) {
      if (d.arch) s = poly(arch(W, -.08, 1.08, 0, 1.06, .28), "#2a170c") + poly(arch(W, 0, 1, 0, 1, .25), d.inside || "#140a05");
      else s += Q(0, 1, 0, 1, d.inside || "#140a05");
      if (d.glowIn) s += Q(0, 1, 0, 1, "url(#doorglow)");
      s += poly([W(0, 0), W(.2, .04), W(.2, d.arch ? .8 : .97), W(0, d.arch ? .78 : 1)], shade(d.c || "#5a3520", .7));
      return s;
    }
    if (d.arch) {
      s = poly(arch(W, -.08, 1.08, 0, 1.06, .28), "#2a170c") + poly(arch(W, 0, 1, 0, 1, .25), d.c || "#4a2c18");
      [.33, .66].forEach(u => s += Q(u - .01, u + .01, 0, .9, shade(d.c || "#4a2c18", .7)));
      [.2, .62].forEach(v => s += Q(.02, .98, v, v + .05, "#26262a"));
      if (d.studs) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [x, y] = W(.15 + i * .23, .12 + j * .2); s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="1.3" fill="#1a1a1c"/>`; }
    } else {
      s += Q(0, 1, 0, 1, d.c || "#5a3520") + [.25, .5, .75].map(u => Q(u - .01, u + .01, 0, 1, "#3a2010")).join("");
      if (d.glass) {
        const g = (u, v) => W(.1 + .8 * u, .52 + .4 * v), gq = (u1, u2, v1, v2, c) => poly([g(u1, v1), g(u2, v1), g(u2, v2), g(u1, v2)], c);
        s += Q(.07, .93, .49, .95, "#2a170c") + `<clipPath id="c_${o.id}"><polygon points="${pts([g(0, 0), g(1, 0), g(1, 1), g(0, 1)])}"/></clipPath><g clip-path="url(#c_${o.id})">${SCENES[d.glass](g, gq)}${snowDots(g, 14, .4 * (d.z2 - d.z1) * ZH, 7)}</g>` + gq(.48, .52, 0, 1, "#2a170c") + gq(0, 1, .48, .53, "#2a170c");
      } else s += [.2, .78].map(v => Q(.04, .7, v, v + .05, "#1a1a1a")).join("");
      s += Q(.84, .9, .44, .5, "#d9b35a");
    }
    if (d.ajar) s += Q(d.ajar === "hinge" ? 0 : .97, d.ajar === "hinge" ? .035 : 1, 0, d.arch ? .75 : 1, d.gapC || "#ffd27a", `class="gap"`);
    if (d.glint && cond(d.glint)) { const [x, y] = W(.87, .47); s += `<circle class="glint" cx="${n1(x)}" cy="${n1(y)}" r="3.2" fill="#ffe9a0"/>`; }
    if (d.needle) { const a = W(.87, .47), b = W(.79, .55); s += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#3f8a3a" stroke-width="1.4"/>`; }
    if (d.padlock) { const [x, y] = W(.86, .42); s += `<rect x="${n1(x - 3)}" y="${n1(y - 2)}" width="6" height="6" rx="1" fill="#d9b35a"/><path d="M${n1(x - 2)},${n1(y - 2)}v-2a2,2 0 0 1 4,0v2" fill="none" stroke="#d9b35a" stroke-width="1.2"/><circle class="glint slow" cx="${n1(x)}" cy="${n1(y + 1)}" r="2.4" fill="#ffe9a0"/>`; }
    if (d.strip) s += poly([W(.04, 0), W(.96, 0), W(.96, .035), W(.04, .035)], "#ffcf70", `class="strip"`);
    return s;
  },
  window: (o, W, Q, hp) => {
    const d = o.wall;
    return Q(-.06, 1.06, -.08, 1.06, "#2a170c") + `<clipPath id="c_${o.id}"><polygon points="${pts([W(0, 0), W(1, 0), W(1, 1), W(0, 1)])}"/></clipPath>`
      + `<g clip-path="url(#c_${o.id})">${SCENES[d.scene](W, Q)}${snowDots(W, d.snow || 30, hp, d.seed || 3)}</g>`
      + (d.bars ? [.25, .5, .75].map(u => Q(u - .03, u + .03, 0, 1, "#1a1a1e")).join("") : Q(.485, .515, 0, 1, "#2a170c") + Q(0, 1, .615, .645, "#2a170c"))
      + Q(-.1, 1.1, -.12, -.04, "#4a2c16") + Q(-.1, 1.1, -.04, -.02, "#6a4426")
      + (d.curtain ? curtains(W, d.curtain) : "");
  },
  frame: (o, W, Q) => Q(-.06, 1.06, -.08, 1.08, "#b08a3a") + Q(0, 1, 0, 1, "#ece0c2") + Q(.15, .85, .72, .8, "#5a4a30") + Q(.25, .75, .5, .55, "#8a7a5a") + Q(.3, .7, .38, .42, "#8a7a5a") + `<circle cx="${n1(W(.78, .18)[0])}" cy="${n1(W(.78, .18)[1])}" r="3" fill="#a01818"/>`,
  tiles: (o, W, Q) => { let s = Q(0, 1, 0, 1, "#f2efe6"); const nu = 12, nv = 4; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) if ((i + j) % 2) s += Q(i / nu, (i + 1) / nu, j / nv, (j + 1) / nv, o.wall.c || "#3a6a9a"); return s + Q(0, 1, -.03, 0, "#8a8a8a") + Q(0, 1, 1, 1.03, "#8a8a8a"); },
  garlic: (o, W, Q) => { let s = ""; [.2, .5, .8].forEach((u, k) => { const a = W(u, 1), b = W(u, .1); s += `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#a08a5a" stroke-width="1.5"/>`; for (let j = 0; j < 6; j++) { const [x, y] = W(u + (j % 2 ? .06 : -.06), .85 - j * .14); s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="3.2" fill="#f1ece0" stroke="#c9bfa8" stroke-width=".6"/>`; } }); return s; },
};
function drawWallItem(o) {
  const d = o.wall, A = R(...d.from), B = R(...d.to);
  const onL = Math.abs(A[0]) < .01 && Math.abs(B[0]) < .01, onR = Math.abs(A[1]) < .01 && Math.abs(B[1]) < .01;
  if (!onL && !onR) return null;
  const W = (u, v) => P(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, d.z1 + (d.z2 - d.z1) * v);
  const Q = (u1, u2, v1, v2, c, x) => poly([W(u1, v1), W(u2, v1), W(u2, v2), W(u1, v2)], c, x);
  return WALLK[d.kind](o, W, Q, (d.z2 - d.z1) * ZH);
}
function wallVisible(o) { const A = R(...o.wall.from), B = R(...o.wall.to); return (Math.abs(A[0]) < .01 && Math.abs(B[0]) < .01) || (Math.abs(A[1]) < .01 && Math.abs(B[1]) < .01); }

// ---------- room render ----------
// filter parts by their `if` condition (recursively inside groups)
function filt(ps) { return ps.filter(p => !p.if || cond(p.if)).map(p => p.t === "group" ? Object.assign({}, p, { parts: filt(p.parts) }) : p); }
function lightSvg(L) {
  const [sx, sy] = PW(...L.at), id = "lg" + L.c.slice(1);
  let st = "";
  if (L.pivot) { const [a, b] = PW(...L.pivot); st = ` style="transform-origin:${n1(a)}px ${n1(b)}px"`; }
  return `<circle class="light ${L.cls || ""}"${L.id ? ` id="${L.id}"` : ""} cx="${n1(sx)}" cy="${n1(sy)}" r="${L.r}" fill="url(#${id})" opacity="${L.o || .55}"${st}/>`;
}
function renderRoom(room) {
  const objs = room.objs.filter(o => !o.if || cond(o.if));
  const attr = o => o.deco ? ` class="deco"` : ` class="obj" data-id="${o.id}"`;
  let walls = "", flats = "", tops = "", arrows = "", hits = "", lightList = [];
  objs.forEach(o => {
    // lights of objects standing against a wall that is in front are dimmed; wall-item lights only show with their wall
    const front = o.wall ? !wallVisible(o) : (o.side && !vis(o.side));
    (o.lights || []).forEach(L => { if ((!L.if || cond(L.if)) && !(o.wall && front)) lightList.push(front ? Object.assign({}, L, { o: (L.o || .55) * .35, cls: "steady" }) : L); });
    if (o.wall) {
      if (o.floor) flats += `<g${attr(o)}>${drawParts(filt(o.floor))}</g>`;
      const s = drawWallItem(o); if (s) { walls += `<g${attr(o)}>${s}</g>`; if (o.hit && !o.deco) hits += hitSvg(o); } return; }
    const ghost = o.side && !vis(o.side);
    const g = `<g${o.deco ? ` class="deco${ghost ? " ghost" : ""}"` : ` class="obj${ghost ? " ghost" : ""}" data-id="${o.id}"`}>${drawParts(filt(o.parts))}</g>`;
    if (o.layer === "flat") flats += g; else if (o.layer === "top") tops += g;
    if (o.hit && !o.deco && !ghost) hits += hitSvg(o);
  });
  const sorted = objs.filter(o => !o.wall && !o.layer).map(o => {
    const ghost = o.side && !vis(o.side), [a, b] = R(o.cx, o.cy);
    return [a + b + (o.dk || 0), `<g${o.deco ? ` class="deco${ghost ? " ghost" : ""}"` : ` class="obj${ghost ? " ghost" : ""}" data-id="${o.id}"`}>${drawParts(filt(o.parts))}</g>`];
  }).sort((a, b) => a[0] - b[0]).map(x => x[1]).join("");
  (room.exits || []).forEach(e => { arrows += `<g class="obj exit" data-id="${e.door}"><g class="arrow">${poly(arrowPts(e.x, e.y, e.dir).map(q => PW(...q)), "#d62a20", `stroke="#ffd9c0" stroke-width="1" stroke-opacity=".5"`)}</g></g>`; });
  const grads = [...new Set(lightList.map(L => L.c))].map(c => `<radialGradient id="lg${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("");
  const fm = `${TW},${TH},${-TW},${TH},${OX},${OY}`;
  return `<defs>${patterns(room)}${grads}${PERSON_DEFS}
    <linearGradient id="gTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="gSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
    <linearGradient id="gCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".28" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <radialGradient id="gSph" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
    <radialGradient id="gSh"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset=".55" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <linearGradient id="aoN" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1.1" gradientTransform="matrix(${fm})"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="aoW" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1.1" y2="0" gradientTransform="matrix(${fm})"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <radialGradient id="flSheen" gradientUnits="userSpaceOnUse" cx="4.3" cy="4.3" r="5" gradientTransform="matrix(${fm})"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
    <linearGradient id="shL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".6" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a33"/><stop offset="1" stop-color="#3b5a80"/></linearGradient>
    <linearGradient id="doorglow" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffcf70" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf70" stop-opacity=".1"/></linearGradient></defs>
    <rect x="-3000" y="-3000" width="7000" height="7000" fill="#050403"/>
    <g class="view" id="view">${shell(room)}${walls}${flats}${sorted}${tops}${arrows}<g class="fx">${lightList.map(lightSvg).join("")}</g><g class="hits">${hits}</g></g>`;
}
function hitSvg(o) {
  return o.hit.filter(h => !h[4] || cond(h[4])).map(([x, y, z, r]) => { const [sx, sy] = PW(x, y, z); return `<circle data-id="${o.id}" cx="${n1(sx)}" cy="${n1(sy)}" r="${r}"/>`; }).join("");
}
