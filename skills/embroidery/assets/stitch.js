// stitch.js: cloth and thread. Every shape becomes a piece: a patch of woven fabric, or a list of stitches that can be sewn one by one.
const { sin, cos, PI, abs, floor, ceil, max, min, hypot, atan2 } = Math;
export const W = 720, H = 1280; const EDGE = 130;   // pieces may reach this far out of the picture, so that they can slide in
let g, S = 1.5, sd = 9; export const use = (ctx, scale) => { g = ctx; S = scale; };
const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, rr = (a, b) => a + (b - a) * R();
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), css = (c, a = 1) => `rgba(${c.map((v) => max(0, min(255, v | 0)))},${a})`;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, ceil(w)); c.height = max(1, ceil(h)); return c; }, WARM = [255, 250, 235], DARK = [24, 8, 30];

// ---- thread: each stitch comes out, lies on the cloth and goes back in ----
function lay(q, x, y, X, Y, color, w, shade, dark) {
  const C = mix(rgb(color), shade > 0 ? WARM : DARK, abs(shade)), L = hypot(X - x, Y - y) || 1, nx = -(Y - y) / L, ny = (X - x) / L, s = nx * -0.5 + ny * -0.8 > 0 ? 1 : -1; q.lineCap = 'round';
  const l = (o, c, k, a = 0, b = 0) => { q.strokeStyle = c; q.lineWidth = k; q.beginPath(); q.moveTo(x + nx * o + a, y + ny * o + b); q.lineTo(X + nx * o + a, Y + ny * o + b); q.stroke(); };
  l(0, `rgba(20,8,20,${dark})`, w * 1.1, 0.9, 1.5); l(0, css(mix(C, DARK, 0.38)), w); l(s * w * 0.1, css(C), w * 0.68); l(s * w * 0.24, css(mix(C, WARM, 0.42), 0.8), w * 0.22);
}
function tie(q, x, y, r, color, turn) {
  const B = rgb(color); q.fillStyle = 'rgba(20,8,20,.45)'; q.beginPath(); q.ellipse(x + r * 0.35, y + r * 0.5, r * 1.05, r, 0, 0, 7); q.fill(); q.fillStyle = css(mix(B, DARK, 0.4)); q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const a = i * 0.9 + turn; q.strokeStyle = css(mix(B, i % 2 ? WARM : DARK, 0.18)); q.lineWidth = r * 0.3; q.beginPath(); q.arc(x, y, max(0.3, r * (0.86 - i * 0.2)), a, a + 4.4); q.stroke(); } q.strokeStyle = css(mix(B, WARM, 0.6), 0.9); q.lineWidth = r * 0.16; q.beginPath(); q.arc(x, y, r * 0.62, 3.4, 4.7); q.stroke();
}
const sewOne = (q, s) => s.r ? tie(q, s.x, s.y, s.r, s.c, s.a) : lay(q, s.x, s.y, s.X, s.Y, s.c, s.w, s.s, s.d);
const one = (x, y, X, Y, c, w, s = rr(-0.08, 0.1), d = 0.45) => ({ x, y, X, Y, c, w, s, d });

// ---- pieces. They are prepared the first time they are placed ----
let count = 1; const piece = (build) => ({ build, seed: (count = (count * 131 + 7) % 99991), scale: 0 });
const box = (l) => { let a = 1e4, b = 1e4, c = -1e4, d = -1e4; for (const s of l) { const r = (s.r || s.w) + 3; a = min(a, s.x - r, (s.X ?? s.x) - r); b = min(b, s.y - r, (s.Y ?? s.y) - r); c = max(c, s.x + r, (s.X ?? s.x) + r); d = max(d, s.y + r, (s.Y ?? s.y) + r); } return [a, b, c, d]; };
function ready(p) { if (p.scale === S) return; sd = p.seed * 7 + 3; Object.assign(p, p.build()); if (p.list) { const pad = 12, [a, b, c, d] = p.list.length ? box(p.list) : [0, 0, 1, 1]; p.x = a - pad; p.y = b - pad; p.w = c - a + 2 * pad; p.h = d - b + 2 * pad; p.img = sheet(p.w * S, p.h * S); p.done = 0; } p.px ??= p.x + p.w / 2; p.py ??= p.y + p.h / 2; p.scale = S; }
function sewTo(p, k) {
  const n = k >= 1 ? p.list.length : floor(p.list.length * max(0, k)), q = p.img.getContext('2d'), full = n === p.list.length; if (n === p.done) return; q.setTransform(1, 0, 0, 1, 0, 0);
  if (n < p.done || (full && p.under)) { q.clearRect(0, 0, p.img.width, p.img.height); p.done = 0; } q.setTransform(S, 0, 0, S, -p.x * S, -p.y * S); if (full && p.under) p.under(q);
  for (let i = p.done; i < n; i++) sewOne(q, p.list[i]); p.done = n;
}
const maskOf = (shape) => { const m = sheet(W + 2 * EDGE, H + 2 * EDGE), q = m.getContext('2d', { willReadFrequently: true }); q.translate(EDGE, EDGE); if (typeof shape === 'function') shape(q); else q.fill(new Path2D(shape)); const w = m.width, A = q.getImageData(0, 0, w, m.height).data; return { m, on: (x, y) => { x = floor(x + EDGE); y = floor(y + EDGE); return x >= 0 && y >= 0 && x < w && y < m.height && A[(x + y * w) * 4 + 3] > 127; } }; };
const extent = (on) => { let a = 1e4, b = 1e4, c = -1e4, d = -1e4; for (let y = -EDGE; y < H + EDGE; y++) for (let x = -EDGE; x < W + EDGE; x++) if (on(x, y)) { a = min(a, x); b = min(b, y); c = max(c, x); d = max(d, y); } return [a, b, c, d]; };

/** Satin stitch: fills a silhouette with threads side by side. dir: their angle. long: longest stitch. w: thickness. tint(x, y): colour by zone. trim: shortens each end, for small letters */
export const satin = (shape, color, { dir = 0, w = 2.7, long = 34, tint, trim = 0 } = {}) => piece(() => {
  const { m, on } = maskOf(shape), [x0, y0, x1, y1] = extent(on), list = []; if (x1 < x0) return { list };
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, D = hypot(x1 - x0, y1 - y0) / 2 + 4, ux = cos(dir), uy = sin(dir); let n = 0;
  for (let v = -D; v <= D; v += w * 0.86, n++) { let start = null, open = 0; const off = [0, 0.5, 0.25, 0.75][n % 4] * long, row = []; for (let u = -D; u <= D + 1; u++) { const x = cx + ux * u - uy * v, y = cy + uy * u + ux * v, i = on(x, y); if (i && start === null) { start = u; open = trim; } const cut = start !== null && u - start > 7 && floor((u + D + off) / long) !== floor((u - 1 + D + off) / long); if (start !== null && (!i || cut)) { const thin = u - start < 2.4 * trim, s = start + (thin ? 0 : open) - rr(0, trim ? 0.8 : 1.8), e = u - (thin || i ? 0 : trim) + rr(0, trim ? 0.8 : 1.8); row.push(one(cx + ux * s - uy * v, cy + uy * s + ux * v, cx + ux * e - uy * v, cy + uy * e + ux * v, tint ? tint(x, y) : color, w * rr(0.92, 1.08), 0.16 - (y - y0) / (y1 - y0 + 1) * 0.3 + rr(-0.07, 0.07), 0.25)); start = i ? u : null; open = 0; } } list.push(...(n % 2 ? row.reverse() : row)); }
  const base = sheet(m.width, m.height), z = base.getContext('2d'); z.drawImage(m, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = css(mix(rgb(color), DARK, 0.5)); z.fillRect(0, 0, m.width, m.height);
  return { list, under: (q) => { q.save(); q.shadowColor = 'rgba(20,8,20,.5)'; q.shadowBlur = 5 * S; q.shadowOffsetX = 2.5 * S; q.shadowOffsetY = 4 * S; if (!trim) q.drawImage(base, -EDGE, -EDGE); else { q.globalAlpha = 0.5; q.drawImage(base, -EDGE, -EDGE); } q.restore(); } };
});
/** Points along an SVG path, one every step */
export function along(d, step = 1) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const L = e.getTotalLength(); return Array.from({ length: floor(L / step) + 1 }, (_, i) => { const p = e.getPointAtLength(i * step); return [p.x, p.y]; }); }
const dash = (p, color, len, gap, w) => { const out = []; let d = 0, on = 1, a = p[0]; for (let k = 1; k < p.length; k++) { d += hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]); if (on && d >= len) { out.push(one(...a, ...p[k], color, w)); d = 0; on = gap ? 0 : 1; a = p[k]; } else if (!on && d >= gap) { d = 0; on = 1; a = p[k]; } } return out; };
/** Stitches along a path or a list of points. gap 0: back stitch, a continuous line */
export const line = (path, color, { len = 9, gap = 5, w = 2.3 } = {}) => piece(() => ({ list: dash(typeof path === 'string' ? along(path) : path, color, len, gap, w) }));
/** Loose stitches [x, y, X, Y, color, width] and French knots [x, y, radius, color], in order */
export const stitches = (items) => piece(() => ({ list: items.map((s) => s.length > 4 ? one(...s) : { x: s[0], y: s[1], r: s[2], c: s[3], a: rr(0, 6) }) }));
/** Fills a line that changes in every pose, such as the string of a kite. It is not a piece: it is sewn on the spot */
export function live(points, color, { len = 10, gap = 3, w = 2.4 } = {}) { sd = 77; dash(points, color, len, gap, w).forEach((s) => sewOne(g, s)); }

// ---- woven cloth ----
const weaves = {};
function weave(color, size, deco) {
  const key = [color, size, deco && deco.name, S].join(); if (weaves[key]) return weaves[key]; const n = 120, u = size * S, c = sheet(n * u, n * u), q = c.getContext('2d'), B = rgb(color), D = mix(B, [20, 10, 30], 0.45), L = mix(B, WARM, 0.32), vx = Array.from({ length: n }, () => rr(-1, 1)), vy = Array.from({ length: n }, () => rr(-1, 1)); q.fillStyle = css(D); q.fillRect(0, 0, c.width, c.height);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const over = (i + j) % 2, k = (over ? vx[j] : vy[i]) * 0.17 + rr(-0.09, 0.09), x = i * u, y = j * u, w = over ? u * 1.12 : u * 0.82, h = over ? u * 0.82 : u * 1.12; q.fillStyle = css(mix(B, k > 0 ? L : D, abs(k))); q.beginPath(); q.roundRect(x + (u - w) / 2, y + (u - h) / 2, w, h, u * 0.3); q.fill(); q.fillStyle = css(L, 0.3); if (over) q.fillRect(x + u * 0.1, y + u * 0.2, u * 0.8, u * 0.16); else q.fillRect(x + u * 0.2, y + u * 0.1, u * 0.16, u * 0.8); }
  if (deco) { q.globalAlpha = 0.85; deco(q, c.width); } return weaves[key] = c;
}
/** Patterns for cloth */
export const dots = (color = '#f7ead0', n = 9) => Object.defineProperty((q, s) => { q.fillStyle = color; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { q.beginPath(); q.arc((i + (j % 2) / 2 + 0.25) * s / n, (j + 0.5) * s / n, s * 0.15 / n, 0, 7); q.fill(); } }, 'name', { value: 'dots' + color + n });
export const stripes = (color = '#f7ead0', n = 8, turn = 0) => Object.defineProperty((q, s) => { q.fillStyle = color; for (let i = 0; i < n; i++) if (turn) q.fillRect(0, i * s / n, s, s * 0.4 / n); else q.fillRect(i * s / n, 0, s * 0.4 / n, s); }, 'name', { value: 'stripes' + color + n + turn });
const fill = (q, p, color, size, angle, deco) => { const t = q.createPattern(weave(color, size, deco), 'repeat'); t.setTransform(new DOMMatrix().rotate(angle * 180 / PI).scale(1 / S)); q.save(); q.clip(p); q.fillStyle = t; q.fillRect(-EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE); q.restore(); };
/** Patch of fabric with a frayed edge, sewn down with a running stitch if there is a hem colour. path: SVG path. deco: dots() or stripes() */
export const patch = (path, color, { size = 2.8, angle = 0, fray = 1, deco, hem, inset = 7, len = 8, gap = 5, shadow = 1 } = {}) => {
  const p = piece(() => {
    const P = new Path2D(path), { on } = maskOf(path), [a, b, c, d] = extent(on), pad = 26, x = a - pad, y = b - pad, w = c - a + 2 * pad, h = d - b + 2 * pad, img = sheet(w * S, h * S), q = img.getContext('2d'), B = rgb(color); q.setTransform(S, 0, 0, S, -x * S, -y * S);
    if (shadow) { q.save(); q.shadowColor = 'rgba(25,12,20,.5)'; q.shadowBlur = 8 * S * shadow; q.shadowOffsetX = 3 * S; q.shadowOffsetY = 5 * S * shadow; q.fillStyle = color; q.fill(P); q.restore(); } q.lineCap = 'round'; q.lineJoin = 'round';
    if (fray) for (let v = b - 1; v <= d + 1; v++) for (let u = a - 1; u <= c + 1; u++) { if (!on(u, v) || (on(u + 1, v) && on(u - 1, v) && on(u, v + 1) && on(u, v - 1)) || R() > 0.62) continue; const t = atan2((on(u, v - 2) ? 1 : 0) - (on(u, v + 2) ? 1 : 0), (on(u - 2, v) ? 1 : 0) - (on(u + 2, v) ? 1 : 0)) + rr(-0.5, 0.5), L = rr(2, 7) * fray; q.strokeStyle = css(mix(B, R() < 0.5 ? WARM : [20, 10, 30], rr(0, 0.3)), 0.9); q.lineWidth = rr(0.5, 1.1); q.beginPath(); q.moveTo(u, v); q.quadraticCurveTo(u + cos(t) * L * 0.6, v + sin(t) * L * 0.6, u + cos(t + rr(-0.6, 0.6)) * L, v + sin(t + rr(-0.6, 0.6)) * L); q.stroke(); }
    fill(q, P, color, size, angle, deco); q.save(); q.clip(P); for (const [k, o, i, j] of [[16, 0.12, -2, -3], [8, 0.16, -1, -2]]) { q.strokeStyle = `rgba(20,8,24,${o})`; q.lineWidth = k; q.translate(i, j); q.stroke(P); q.translate(-i, -j); } q.strokeStyle = 'rgba(255,250,235,.16)'; q.lineWidth = 7; q.translate(3, 5); q.stroke(P); q.restore();
    return { img, x, y, w, h };
  });
  if (hem) p.hem = piece(() => { const { on } = maskOf(path), pts = along(path), out = []; for (let i = 0; i < pts.length; i++) { const a = pts[max(0, i - 3)], b = pts[min(pts.length - 1, i + 3)], L = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, s = on(pts[i][0] + nx * 5, pts[i][1] + ny * 5) ? 1 : -1, x = pts[i][0] + nx * s * inset, y = pts[i][1] + ny * s * inset; if (on(x, y) && x > -EDGE + 8 && x < W + EDGE - 8 && y < H + 20) out.push([x, y]); } return { list: dash(out, hem, len, gap, 2.3).filter((s) => hypot(s.X - s.x, s.Y - s.y) < len * 2.2) }; });
  return p;
};
/** The cloth everything is sewn on. x: moves it sideways */
const grounds = {};
export function ground(color, { size = 3.4, deco, x = 0 } = {}) { const k = color + S; if (!grounds[k]) { const c = grounds[k] = sheet(W * S, H * S), q = c.getContext('2d'), P = new Path2D(); P.rect(-9, -9, W + 18, H + 18); q.scale(S, S); fill(q, P, color, size, 0, deco); } g.drawImage(grounds[k], x, 0, W, H); }

// ---- placing ----
/** Puts a piece on the cloth. k: how much of it is sewn, 0 to 1. hem: the same for the edge of a patch. x, y: how far it moves. r: turn, s, sx, sy: size, around (px, py) */
export function place(p, { k = 1, hem = 1, x = 0, y = 0, r = 0, s = 1, sx = 1, sy = 1, px, py } = {}) {
  ready(p); if (k <= 0 || s * sx <= 0.01 || s * sy <= 0.01) return; if (p.list) sewTo(p, k); px ??= p.px; py ??= p.py;
  g.save(); g.translate(px + x, py + y); g.rotate(r); g.scale(s * sx, s * sy); g.translate(-px, -py); g.drawImage(p.img, p.x, p.y, p.w, p.h); if (p.hem && hem > 0) { ready(p.hem); sewTo(p.hem, hem); g.drawImage(p.hem.img, p.hem.x, p.hem.y, p.hem.w, p.hem.h); } g.restore();
}
/** Moves, turns or sizes everything placed inside fn */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { if (s * sx <= 0.01 || s * sy <= 0.01) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); }
/** Where the thread comes out when a piece is sewn up to k: put the needle there */
export function tip(p, k) { ready(p); const l = p.list, s = l[max(0, min(l.length - 1, floor(l.length * k)))]; return [s.X ?? s.x, s.Y ?? s.y]; }
/** Needle with its thread. (x, y) is where it enters the cloth */
export function needle(x, y, color = '#d8433c', { r = 0.7, s = 1 } = {}) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.shadowColor = 'rgba(20,8,20,.45)'; g.shadowBlur = 7 * S; g.shadowOffsetX = 7 * S; g.shadowOffsetY = 10 * S; const m = g.createLinearGradient(-4, 0, 4, 0); m.addColorStop(0, '#76808c'); m.addColorStop(0.45, '#ffffff'); m.addColorStop(1, '#5d6670'); g.fillStyle = m; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(4.4, -40, 3.6, -118); g.quadraticCurveTo(0, -128, -3.6, -118); g.quadraticCurveTo(-4.4, -40, 0, 0); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#3a3340'; g.beginPath(); g.ellipse(0, -108, 1.4, 8, 0, 0, 7); g.fill();
  g.lineCap = 'round'; for (const [c, w] of [[css(mix(rgb(color), DARK, 0.4)), 3.4], [color, 2.2]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, -108); g.bezierCurveTo(34, -150, 60, -90, 40, -44); g.quadraticCurveTo(24, -8, 2, -2); g.stroke(); } g.restore();
}

// ---- shapes for satin ----
export const oval = (x, y, a, b = a, r = 0) => (q) => { q.beginPath(); q.ellipse(x, y, a, b, r, 0, 7); q.fill(); };
export const block = (x, y, w, h, r = 0) => (q) => { q.beginPath(); q.roundRect(x - w / 2, y - h / 2, w, h, r); q.fill(); };
export const roll = (d, width) => (q) => { q.lineWidth = width; q.lineCap = q.lineJoin = 'round'; q.stroke(new Path2D(d)); };
/** Rounded box as an SVG path, for patch() */
export const panel = (x, y, w, h, r) => `M${x - w / 2 + r} ${y - h / 2}H${x + w / 2 - r}Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + r}V${y + h / 2 - r}Q${x + w / 2} ${y + h / 2} ${x + w / 2 - r} ${y + h / 2}H${x - w / 2 + r}Q${x - w / 2} ${y + h / 2} ${x - w / 2} ${y + h / 2 - r}V${y - h / 2 + r}Q${x - w / 2} ${y - h / 2} ${x - w / 2 + r} ${y - h / 2}Z`;
export const disc = (x, y, r) => `M${x} ${y - r}A${r} ${r} 0 1 1 ${x - 0.01} ${y - r}Z`;
/** Letters in satin stitch, one piece each. dir: angle of the threads */
export function letters(text, cx, y, size, colors, { font = "'Archivo Black'", weight = '', gap = 0.05, dir = 0, tilt = 0.05, w = 2.7, trim = 1.6 } = {}) { const q = sheet(1, 1).getContext('2d'), F = `${weight} ${size}px ${font}`; q.font = F; const ws = [...text].map((c) => q.measureText(c).width + gap * size); let x = cx - ws.reduce((a, b) => a + b, 0) / 2, n = 0; const out = []; [...text].forEach((c, i) => { const X = x + ws[i] / 2, r = tilt * (i % 2 ? 1 : -1), Y = y + (tilt ? (i % 2 ? -3 : 3) : 0); x += ws[i]; if (c !== ' ') out.push(satin((z) => { z.translate(X, Y); z.rotate(r); z.font = F; z.textAlign = 'center'; z.fillText(c, 0, 0); }, colors[n++ % colors.length], { dir: dir + r, long: 60, w, trim })); }); return out; }
/** Flower: stem, a leaf and either a daisy or three French knots */
export function flower(x, y, h, color, { daisy = 1, stem = '#3f7a44', heart = '#f6c445' } = {}) { const l = [[x, y, x + 1, y - h * 0.5, stem, 2.6], [x + 1, y - h * 0.45, x, y - h, stem, 2.6], [x, y - h * 0.35, x + 10, y - h * 0.6, stem, 3.2]]; if (daisy) { for (let j = 0; j < 6; j++) { const a = j * PI / 3 + 0.3; l.push([x + cos(a) * 4, y - h + sin(a) * 4, x + cos(a) * 13, y - h + sin(a) * 13, color, 6]); } l.push([x, y - h, 4.6, heart]); } else for (const [a, b] of [[-5, 3], [5, 1], [0, -5]]) l.push([x + a, y - h + b, 4.8, color]); return stitches(l); }
