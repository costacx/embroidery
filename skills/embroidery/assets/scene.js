// scene.js: the example. A needle sews a seaside on linen, a robot flies its kite over it, and a piece of denim brings the signature.
import { run, ease, ramp, pop } from './stage.js';
import { ground, patch, satin, line, stitches, live, letters, flower, place, at, tip, needle, along, oval, block, roll, panel, disc, dots, stripes } from './stitch.js';
const { sin, cos, PI, abs, floor, max, min, hypot } = Math, DUR = 10.4, END = 7.25, rnd = (i, k = 1) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - floor(v); }, many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const CREAM = '#f4e4c1', ORANGE = '#ec7434', NAVY = '#26305c', RED = '#d8433c', TEAL = '#2f8f8a', YELLOW = '#f6b83a', BLUE = '#34509a', PINK = '#e0607e', WHITE = '#fbf3e2', BROWN = '#5a3626', MINT = '#7fe9dc', LIMB = '#e9d3a8';

// ---- the title, and the sky ----
const TITLE = letters('EMBROIDERY', 360, 176, 79, [RED, '#f0a02c', TEAL, BLUE, PINK], { gap: 0.045 }), UNDER = line('M52 206Q360 232 668 206', '#8a3f2a', { len: 11, gap: 7, w: 2.8 });
const SUN = [566, 430], SUNP = patch(disc(...SUN, 76), '#f7c243', { size: 2.6 }), RINGS = many(5, (i) => line(disc(...SUN, 66 - i * 13), '#e2862c', { len: 9, gap: 6, w: 2 })), RAYS = stitches(many(30, (i) => { const a = i / 30 * PI * 2, r = i % 2 ? 128 : 112; return [SUN[0] + cos(a) * 88, SUN[1] + sin(a) * 88, SUN[0] + cos(a) * r, SUN[1] + sin(a) * r, i % 2 ? '#f08a3c' : YELLOW, 4.4]; }));
const cloudAt = (x, y, k) => patch(`M${x - 86 * k} ${y + 26 * k}Q${x - 96 * k} ${y - 14 * k} ${x - 48 * k} ${y - 14 * k}Q${x - 34 * k} ${y - 52 * k} ${x + 8 * k} ${y - 40 * k}Q${x + 50 * k} ${y - 48 * k} ${x + 54 * k} ${y - 8 * k}Q${x + 98 * k} ${y - 8 * k} ${x + 84 * k} ${y + 26 * k}Z`, '#fbf6ea', { size: 2.6, hem: '#7fa9b8', inset: 6 });
const CLOUDS = [cloudAt(150, 420, 1), cloudAt(640, 606, 0.72)], GULLS = [[232, 566], [284, 540], [610, 690]].map(([x, y]) => [stitches([[x - 20, y - 9, x, y, '#fbf6ea', 4], [x, y, x + 20, y - 10, '#fbf6ea', 4]]), x, y]);

// ---- the sea: strips of cloth longer than the picture, so that they can slide ----
const wavy = (y, a, f, n) => { let d = `M-110 ${y}`; for (let x = -110; x <= 830; x += 10) d += `L${x} ${(y + a * sin(x * f + n)).toFixed(1)}`; return d; };
const SEA = [['#2f6f9e', 700, 6, 0.03, 0], ['#3f8fb5', 752, 8, 0.034, 2], ['#2b5f94', 806, 9, 0.03, 4], ['#57aebf', 862, 8, 0.036, 1]].map(([k, y, a, f, n], i) => [patch(wavy(y, a, f, n) + `V${y + 330}H-110Z`, k, { size: 3, angle: 0.04 * (i - 1) }), many(3, (j) => line(wavy(y + 14 + j * 13, a, f, n + j * 0.3), ['#a9dfe2', '#e9f4ec', '#1f4778'][(i + j) % 3], { len: 13, gap: 8, w: 2.1 }))]);

// ---- land, lighthouse, boat ----
const CAPE = patch('M-20 640Q60 600 130 640Q210 690 250 760L-20 780Z', '#6b9a4e', { size: 3 }), CAPES = many(4, (j) => line(`M-20 ${660 + j * 24}Q70 ${622 + j * 24} 140 ${664 + j * 20}Q190 ${690 + j * 18} 215 ${740 + j * 10}`, '#c5d98a', { len: 10, gap: 6, w: 2 }));
const TOWER = patch('M66 640L80 500L128 500L142 640Z', WHITE, { size: 2.4, hem: NAVY, inset: 4, gap: 4 }), BANDS = ['M72 580L75.5 548L132.5 548L136 580Z', 'M78 524L80 500L128 500L130 524Z'].map((d) => satin(d, RED, { long: 70 })), LAMP = [satin(block(104, 484, 40, 32, 4), '#f6c445', { dir: PI / 2 }), satin('M76 468L104 438L132 468Z', NAVY, { dir: PI / 2 }), satin(block(104, 622, 18, 32, 8), NAVY, { dir: PI / 2 })], BEAM = stitches(many(5, (i) => [134, 474 + i * 5, 186, 454 + i * 15, '#f6c445', 3]));
const BOAT = [patch('M470 742L470 622L402 734Z', '#f3e3c4', { size: 2.4, deco: stripes('#e8a08a', 14) }), patch('M480 742L480 646L530 734Z', RED, { size: 2.4 }), stitches([[475, 752, 475, 684, BROWN, 5], [475, 684, 475, 612, BROWN, 5]]), satin('M396 750L550 750L522 786L420 786Z', '#8a4a2e', { long: 44 }), line('M400 753L546 753', '#f3e3c4', { len: 9, gap: 5 })], FLAG = satin('M475 612L506 600L475 592Z', YELLOW);
const FAR = patch('M-20 1010Q140 930 330 950Q560 976 740 900L740 1300L-20 1300Z', '#4f8a4a', { size: 3.4, angle: 0.1 }), NEAR = patch('M-20 1130Q200 1050 420 1090Q600 1120 740 1060L740 1300L-20 1300Z', '#8fb552', { size: 3.4, angle: -0.08 }), PATH = patch('M330 1300Q400 1180 560 1150Q660 1130 740 1140L740 1300Z', '#e0a65a', { size: 3.2, deco: dots() });
const ROWS = many(6, (j) => line(`M-20 ${1030 + j * 17}Q140 ${952 + j * 17} 330 ${970 + j * 17}Q560 ${996 + j * 15} 740 ${922 + j * 15}`, ['#a9cc72', '#2f5f3a', '#d9e5a0'][j % 3], { len: 13, gap: 8, w: 2.2 })), ROWS2 = many(7, (j) => line(`M-20 ${1152 + j * 20}Q200 ${1074 + j * 20} ${400 - j * 12} ${1108 + j * 24}`, ['#4f8a4a', '#d9e5a0'][j % 2], { len: 12, gap: 8, w: 2.2 })), PATHS = line('M334 1300Q404 1186 562 1157Q660 1138 740 1147', '#8a3f2a', { len: 10, gap: 6 });
const COLS = ['#e84a6a', YELLOW, '#f28fae', WHITE, '#8a62c4', '#ee7a35'], FLOWERS = many(34, (i) => { const left = i < 18, x = left ? 12 + 16.5 * i + 8 * rnd(i) : 474 + 15 * (i - 18) + 8 * rnd(i), y = left ? 1176 + 88 * rnd(i, 2) : 1020 + 78 * rnd(i, 2); return [flower(x, y, 24 + 22 * rnd(i, 3), COLS[i % 6], { daisy: i % 3 === 0, heart: i % 6 === 1 ? ORANGE : '#f6c445' }), x, y, i]; }).sort((a, b) => a[2] - b[2]);
const GRASS = stitches(many(64, (i) => { const x = -4 + 11.6 * i, y = 1290 - 20 * rnd(i, 5); return [x, y, x + 18 * rnd(i, 6) - 9, y - 20 - 26 * rnd(i, 7), ['#2f5f3a', '#b9d56a', '#4f8a4a'][i % 3], 3]; }));

// ---- the robot: X is its middle. Each part is a piece in its place ----
const X = 262, LEGS = [[-39, 1], [42, 1]].map(([d]) => satin(roll(`M${X + d} 1030L${X + d * 1.05} 1088`, 28), LIMB)), SHOES = [-48, 54].map((d) => satin(oval(X + d, 1104, 42, 22), ORANGE, { dir: PI / 2 })), REST = [satin(roll(`M${X - 76} 926Q${X - 132} 958 ${X - 118} 1022`, 32), LIMB, { dir: 0.3 }), satin(oval(X - 116, 1034, 21), ORANGE, { dir: 0.3 })];
const TORSO = patch(`M${X - 80} 900Q${X} 872 ${X + 80} 900Q${X + 100} 970 ${X + 84} 1040Q${X} 1068 ${X - 84} 1040Q${X - 100} 970 ${X - 80} 900Z`, CREAM, { size: 2.4, hem: ORANGE, inset: 9 }), HEART = satin(`M${X} 1000C${X - 46} 966 ${X - 30} 936 ${X} 956C${X + 30} 936 ${X + 46} 966 ${X} 1000Z`, RED, { dir: 0.5 }), UPARM = [satin(roll(`M${X + 74} 926Q${X + 130} 880 ${X + 142} 740`, 32), LIMB, { dir: 0.1 }), satin(oval(X + 146, 716, 24), ORANGE, { dir: 0.4 })];
const EARS = [-146, 146].map((d) => satin(block(X + d, 768, 34, 78, 15), ORANGE)), HEAD = patch(panel(X, 768, 284, 208, 78), CREAM, { size: 2.4, hem: ORANGE, inset: 9 }), GLASS = satin(block(X, 770, 216, 134, 50), NAVY, { long: 46, tint: (x, y) => y < 742 ? '#34417a' : NAVY });
const EYES = [-50, 50].map((d) => satin(roll(`M${X + d - 26} 782Q${X + d} 734 ${X + d + 26} 782`, 15), MINT, { dir: PI / 2, w: 2.6 })), SHUT = [-50, 50].map((d) => satin(block(X + d, 772, 54, 11, 5), MINT, { dir: PI / 2, w: 2.6 })), CHEEKS = [-84, 84].map((d) => satin(oval(X + d, 812, 14, 9), '#f0949c')), MOUTH = line(`M${X - 16} 806Q${X} 822 ${X + 16} 806`, MINT, { len: 6, gap: 0, w: 3.4 });
const FEELER = line(`M${X} 664Q${X + 4} 640 ${X - 8} 618`, BROWN, { len: 7, gap: 0, w: 5 }), POM = stitches([...many(26, (i) => { const a = i / 26 * PI * 2; return [X - 8, 602, X - 8 + cos(a) * 20, 602 + sin(a) * 20, i % 2 ? ORANGE : '#f39a4a', 3.4]; }), [X - 8, 602, 5, '#f6c445']]);
/** made: 0..1, how much is sewn. arm: turn of the raised arm. Returns where the raised hand is */
function robot(t, { made = () => 1, arm = 0, tilt = 0, bob = 0 } = {}) {
  const m = made, up = ([a, b]) => ({ k: m(a, b), x: 0 }); LEGS.forEach((p) => place(p, up([0.4, 0.3]))); SHOES.forEach((p) => place(p, up([0.55, 0.3]))); const drop = (a) => { const k = m(a, 0.3, 1); return { s: k ? 1.35 - 0.35 * k : 0, r: 0.2 * (1 - k), hem: m(a + 0.3, 0.45) }; };
  at(0, bob, () => {
    REST.forEach((p, i) => place(p, { k: m(0.6 + i * 0.2, 0.3), px: X - 76, py: 926, r: 0.09 * sin(t * 4) })); place(TORSO, drop(0)); place(HEART, { k: m(1.35, 0.3), s: 1 + 0.06 * max(0, sin(t * 6)) }); UPARM.forEach((p, i) => place(p, { k: m(0.75 + i * 0.2, 0.3), px: X + 74, py: 926, r: arm }));
    at(X, 880, () => at(-X, -880, () => { const sway = 0.12 * sin(t * 5 - 0.6); place(FEELER, { k: m(1.3, 0.2), px: X, py: 664, r: sway }); place(POM, { k: m(1.45, 0.25), px: X, py: 664, r: sway }); EARS.forEach((p) => place(p, { k: m(0.7, 0.3) })); place(HEAD, drop(0.35)); place(GLASS, { k: m(0.8, 0.55) }); (t % 2.1 > 1.95 && t > 4 ? SHUT : EYES).forEach((p, i) => place(p, { k: m(1.32 + i * 0.12, 0.2) })); CHEEKS.forEach((p) => place(p, { k: m(1.5, 0.15) })); place(MOUTH, { k: m(1.6, 0.15) }); }), { r: tilt });
  }); const a = 146 - 74, b = 716 - 926; return [X + 74 + a * cos(arm) - b * sin(arm), 926 + a * sin(arm) + b * cos(arm) + bob];
}

// ---- the kite, drawn around (400, 366) ----
const KITE = [patch('M398 268L330 356L404 470L470 372Z', RED, { size: 2.4 }), patch('M398 268L330 356L401 366Z', YELLOW, { size: 2.4, deco: dots(WHITE, 16) }), patch('M404 470L470 372L401 366Z', TEAL, { size: 2.4 }), line('M398 268L404 470', WHITE, { len: 7, gap: 4 }), line('M330 356L470 372', WHITE, { len: 7, gap: 4 }), line('M398 268L330 356L404 470L470 372Z', '#5a2a30', { len: 8, gap: 4 })], BOWS = [YELLOW, RED, TEAL, YELLOW].map((c) => [satin('M0 0L-20 -11L-18 11Z', c, { dir: PI / 2 }), satin('M0 0L20 -9L18 12Z', c, { dir: PI / 2 })]);
const curve = (a, b, c, n = 60) => many(n + 1, (i) => { const k = i / n, u = 1 - k; return [0, 1].map((j) => u * u * a[j] + 2 * u * k * b[j] + k * k * c[j]); });
function kite(x, y, s, r, t, hand) {
  live(curve(hand, [(hand[0] + x) / 2 + 70 * s, (hand[1] + y) / 2 + 60 * s], [x, y]).flatMap((p, i, l) => { const q = l[i + 1] || p; return many(8, (j) => [p[0] + (q[0] - p[0]) * j / 8, p[1] + (q[1] - p[1]) * j / 8]); }), BROWN);
  at(x, y, () => { const T = many(200, (i) => [4 + 22 * sin(i * 0.034 - t * 6) * min(1, i / 60) - i * 0.12, 104 + i * 0.95]); live(T, BROWN, { len: 8, gap: 0, w: 2.6 }); BOWS.forEach((b, i) => { const p = T[36 + i * 50]; at(...p, () => b.forEach((q) => place(q)), { r: 0.35 * cos(i * 1.7 - t * 6) }); }); at(-400, -366, () => KITE.forEach((p) => place(p))); }, { s, r });
}

// ---- the signature, on denim ----
const DENIM = patch('M-10 -40H760V1330H-10Z', '#2f4a7d', { size: 3.6, angle: 0.5, hem: '#f0a53a', inset: 22, len: 12, gap: 7, shadow: 2.4 }), BADGE = patch(disc(360, 752, 262), '#d5e6df', { size: 3, hem: '#c2473c', inset: 13, len: 11, gap: 6 }), HILL = patch('M117 850Q250 800 380 828Q500 850 606 840Q560 1010 360 1014Q170 1010 117 850Z', '#8fb552', { size: 3 });
const BY = letters('MADE BY', 360, 190, 66, [CREAM], { tilt: 0.02 }), NAME = letters('COSTACX', 360, 330, 112, [ORANGE, YELLOW, '#4fb3a6', '#f28fae', ORANGE, YELLOW, '#4fb3a6'], { gap: 0.06 }), WEB = letters('costacx.com', 360, 1176, 82, [CREAM], { font: 'Poppins', weight: '800', tilt: 0, gap: 0.075, w: 2.1, trim: 2.6 }), SPRIGS = [[186, 940], [226, 964], [500, 956], [540, 930], [470, 976]].map(([x, y], i) => flower(x, y, 40 + 8 * (i % 2), COLS[i], { daisy: i % 2 }));

/** Sews a list of pieces one after another. Returns the piece in progress, for the needle */
const sewn = (list, t, start, each, gap) => { let now = null; list.forEach((p, i) => { const k = ramp(t, start + i * gap, each); place(p, { k }); if (k > 0 && k < 1) now = [p, k]; }); return now; };
const land = (t, a, d = 0.4) => { const k = pop(t, a, d); return { s: k <= 0 ? 0 : 1.3 - 0.3 * k, r: 0.12 * (1 - k) }; };
function paint(g, t) {
  let now = null, color = RED; if (t < END) {
    const go = ease(ramp(t, 4.2, 1)); ground('#cfe0dc');
    now = sewn(TITLE, t, 0.1, 0.24, 0.115); if (now) color = [RED, '#f0a02c', TEAL, BLUE, PINK][TITLE.indexOf(now[0]) % 5]; place(UNDER, { k: ramp(t, 1.2, 0.5) });
    place(RAYS, { k: ramp(t, 1.75, 0.6), r: 0.05 * t * go, px: SUN[0], py: SUN[1] }); place(SUNP, land(t, 1.4)); RINGS.forEach((p, i) => place(p, { k: ramp(t, 1.75 + i * 0.08, 0.35), px: SUN[0], py: SUN[1], r: (i % 2 ? 1 : -1) * 0.06 * t * go }));
    CLOUDS.forEach((p, i) => { const k = ease(ramp(t, 1.2 + i * 0.2, 0.6)); place(p, { x: (i ? 260 : -290) * (1 - k) + 12 * sin(t * 0.8 + i * 2), hem: ramp(t, 1.8 + i * 0.2, 0.5) }); }); GULLS.forEach(([p, x, y], i) => place(p, { k: ramp(t, 3.5 + i * 0.15, 0.25), sy: 1 + 0.5 * sin(t * 9 + i * 2), py: y, x: 18 * sin(t * 0.9 + i), y: 7 * sin(t * 1.7 + i * 2) }));
    const rise = (a, d = 0.55) => 700 * (1 - ease(ramp(t, a, d)));
    SEA.forEach(([p, l], i) => { const x = 34 * sin(t * 1.5 + i * 1.9), y = rise(0.75 + i * 0.12) + 5 * sin(t * 2.2 + i * 1.3); if (i === 2) { const c = land(t, 2.0), b = { r: 0.05 * sin(t * 2.2 + 1) }; at(475, 786 + 4 * sin(t * 2.2 + 1.8), () => at(-475, -786, () => { BOAT.forEach((q, j) => place(q, { ...(j < 2 ? c : { k: ramp(t, 2.1 + j * 0.1, 0.4) }) })); place(FLAG, { k: ramp(t, 2.6, 0.2), px: 475, py: 602, sx: 1 + 0.2 * sin(t * 12) }); }), b); } place(p, { x, y }); l.forEach((q, j) => place(q, { x, y, k: ramp(t, 1.35 + i * 0.12 + j * 0.1, 0.6) })); });
    { const y = rise(0.9); place(CAPE, { x: -y * 0.4 }); CAPES.forEach((q, j) => place(q, { k: ramp(t, 1.5 + j * 0.1, 0.4) })); place(TOWER, { ...land(t, 1.6), hem: ramp(t, 2.0, 0.5) }); BANDS.forEach((q, j) => place(q, { k: ramp(t, 2.0 + j * 0.15, 0.3) })); LAMP.forEach((q, j) => place(q, { k: ramp(t, 2.2 + j * 0.12, 0.25) })); const turn = cos(t * 2.6); if (t > 2.7) place(BEAM, { px: 104, py: 484, sx: turn, sy: 0.7 + 0.5 * abs(turn) }); }
    place(FAR, { y: rise(1.05) }); ROWS.forEach((q, j) => place(q, { k: ramp(t, 1.65 + j * 0.07, 0.6) })); place(NEAR, { y: rise(1.2) }); ROWS2.forEach((q, j) => place(q, { k: ramp(t, 1.8 + j * 0.07, 0.6) })); place(PATH, { y: rise(1.35) }); place(PATHS, { k: ramp(t, 2.0, 0.5) });
    const bloom = (l) => l.forEach(([p, x, y, i]) => place(p, { k: ramp(t, 2.9 + i * 0.035, 0.4), px: x, py: y, r: 0.09 * sin(t * 3 + x * 0.02) })); bloom(FLOWERS.filter((f) => f[2] < 1110));
    const begin = 2.05, made = (a, d, over) => over ? pop(t, begin + a, d) : ramp(t, begin + a, d), arm = 0.22 + 0.16 * sin(t * 2.1) * go, hand = [0, 0];
    const flying = t > 4.15, f = ease(ramp(t, 4.15, 0.95)), sketch = () => { const a = 72, b = -210; return [X + 74 + a * cos(arm) - b * sin(arm), 926 + a * sin(arm) + b * cos(arm) + 3 * sin(t * 4.2) * go]; }; [hand[0], hand[1]] = sketch();
    if (flying) kite(hand[0] + (400 - hand[0]) * f + 52 * sin(t * 1.7) * f * f, hand[1] + (372 - hand[1]) * f + 26 * sin(t * 3.4) * f * f, 0.12 + 0.88 * f, 0.18 * sin(t * 1.7 + 0.7) + 1.2 * (1 - f), t, hand);
    robot(t, { made, arm, tilt: 0.035 * sin(t * 2.1) * go, bob: 3 * sin(t * 4.2) * go }); bloom(FLOWERS.filter((f) => f[2] >= 1110)); place(GRASS, { k: ramp(t, 2.4, 1) });
    if (!now) for (const [p, a, d, c] of [[GLASS, 0.8, 0.55, NAVY], [EYES[0], 1.35, 0.15, MINT], [EYES[1], 1.5, 0.15, MINT], [MOUTH, 1.62, 0.15, MINT]]) { const k = ramp(t, begin + a, d); if (k > 0 && k < 1) { now = [p, k]; color = c; } }
  }
  const k = ease(ramp(t, END - 0.5, 0.5)), u = t - END; if (k > 0) {
    place(DENIM, { x: 800 * (1 - k), hem: k < 1 ? 0 : ramp(u, 0.05, 1.1) }); if (u >= 0) {
      place(BADGE, { ...land(u, 0.1), hem: ramp(u, 0.45, 0.7) }); if (u > 0.4) { place(HILL, land(u, 0.4, 0.3)); SPRIGS.forEach((p, i) => place(p, { k: ramp(u, 0.75 + i * 0.08, 0.3) })); const h = pop(u, 0.6, 0.4); at(360, 965, () => at(-262, -1126, () => robot(t, { arm: 0.36 + 0.24 * sin(t * 8), tilt: 0.05 * sin(t * 3), bob: 3 * sin(t * 4) })), { s: 0.8 * h }); }
      let a = sewn(BY, u, 0.35, 0.18, 0.05), c = CREAM; const b = sewn(NAME, u, 0.75, 0.28, 0.11); if (b) { a = b; c = ORANGE; } const w = sewn(WEB, u, 1.55, 0.16, 0.06); if (w) { a = w; c = CREAM; } now = a; color = c;
    }
  }
  if (now) needle(...tip(...now), color, { r: 0.7 + 0.12 * (floor(t * 12) % 2) });
}
const sounds = [...many(10, (i) => [0.12 + i * 0.115, 'tick', 0.55]), [0.8, 'whoosh', 0.6], [1.1, 'whoosh', 0.5], [1.45, 'pop', 0.6], [1.65, 'pop', 0.5], [2.05, 'pop', 0.7], [2.4, 'pop', 0.7], ...many(9, (i) => [2.85 + i * 0.1, 'tick', 0.45]), ...many(6, (i) => [3.0 + i * 0.18, 'pop', 0.25]), [4.15, 'whoosh', 0.8], [4.9, 'chime', 0.5], [4.6, 'wave', 0.5], [6.0, 'wave', 0.4], [END - 0.5, 'whoosh', 0.9], [END + 0.12, 'thud', 0.6], ...many(7, (i) => [END + 0.78 + i * 0.11, 'tick', 0.55]), [END + 0.65, 'pop', 0.6], ...many(11, (i) => [END + 1.56 + i * 0.06, 'tick', 0.4]), [END + 2.35, 'chime', 0.7]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
