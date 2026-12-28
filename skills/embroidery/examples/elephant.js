// elephant.js: second example. A needle sews an elephant under the moon. Copy it over assets/scene.js to see it.
import { run, ramp, ease, pop } from './stage.js';
import { ground, patch, satin, line, stitches, letters, flower, place, at, tip, needle, oval, roll, disc, dots } from './stitch.js';
const { sin, PI } = Math, RED = '#d8433c', CREAM = '#f4e4c1', GREY = '#5c6b8a';

// 1. the pieces, made once, where they go in the finished picture
const HILL = patch('M-20 930Q200 850 420 900Q600 940 740 880V1300H-20Z', '#7fae55', { size: 3.4 }), ROWS = [0, 1, 2, 3].map((i) => line(`M-20 ${960 + i * 34}Q200 ${880 + i * 34} 420 ${930 + i * 34}Q600 ${970 + i * 34} 740 ${910 + i * 34}`, ['#d9e5a0', '#3f7a44'][i % 2], { len: 13, gap: 8 }));
const MOON = patch(disc(560, 380, 74), '#fbf3e2', { hem: '#e0a83a', inset: 10 });
const BODY = patch('M190 800Q190 640 350 640Q520 640 530 790Q532 900 470 916H240Q190 900 190 800Z', GREY, { deco: dots('#8fa0c0', 11), hem: CREAM, inset: 10 });
const HEAD = satin(oval(520, 660, 92, 84), '#73829f', { dir: 0.4 }), EARS = [satin(oval(456, 600, 34, 40, 0.3), GREY, { dir: 0.4 }), satin(oval(574, 588, 28, 34, -0.2), GREY, { dir: 0.4 })];
const TRUNK = satin(roll('M590 690Q650 730 636 810Q630 850 664 852', 34), '#73829f', { dir: PI / 2 }), EYE = stitches([[530, 640, 8, '#1f2338']]), CHEEK = satin(oval(560, 700, 17, 11), '#f0949c');
const FEET = [230, 330, 430].map((x) => satin(roll(`M${x + 20} 890L${x + 20} 940`, 50), '#4b5876')), TAIL = line('M194 740Q150 750 156 810', GREY, { len: 7, gap: 0, w: 5 });
const TITLE = letters('GOOD NIGHT', 360, 210, 88, [RED, '#f6b83a', CREAM], { gap: 0.05 }), FLOWERS = [60, 130, 560, 640, 690].map((x, i) => flower(x, 1130 + 20 * (i % 2), 60, [RED, '#f6b83a', '#f28fae'][i % 3], { daisy: i % 2 }));
const STARS = stitches([[120, 420], [250, 330], [400, 470], [660, 520], [90, 560]].flatMap(([x, y]) => [0, 1, 2, 3].map((k) => [x - 11 * Math.cos(k * PI / 4), y - 11 * sin(k * PI / 4), x + 11 * Math.cos(k * PI / 4), y + 11 * sin(k * PI / 4), '#f6d77a', 2.6])));

// 2. every pose: place them, back to front. k says how much of a piece is sewn
function paint(g, t) {
  ground('#2c3a6e'); place(STARS, { k: ramp(t, 0.6, 1) }); place(MOON, { s: pop(t, 0.5), hem: ramp(t, 0.9, 0.6) }); place(HILL, { y: 420 * (1 - ease(ramp(t, 0, 0.5))) }); ROWS.forEach((p, i) => place(p, { k: ramp(t, 0.5 + i * 0.15, 0.6) }));
  let now = null; const sew = (p, a, d, o = {}) => { const k = ramp(t, a, d); place(p, { ...o, k }); if (k > 0 && k < 1) now = [p, k]; };
  TITLE.forEach((p, i) => sew(p, 0.3 + i * 0.12, 0.25));
  const breathe = 1 + 0.015 * sin(t * 4);
  sew(TAIL, 1.7, 0.2); FEET.forEach((p, i) => sew(p, 1.5 + i * 0.1, 0.3)); place(BODY, { s: pop(t, 1.2) * breathe, hem: ramp(t, 1.6, 0.6) });
  at(500, 720, () => at(-500, -720, () => { EARS.forEach((p, i) => sew(p, 1.8 + i * 0.1, 0.3, { r: 0.06 * sin(t * 5 + i) })); sew(TRUNK, 2.0, 0.4, { px: 590, py: 690, r: 0.1 * sin(t * 3) }); sew(HEAD, 1.9, 0.5); place(EYE, { k: ramp(t, 2.4, 0.1) }); sew(CHEEK, 2.4, 0.2); }), { r: 0.03 * sin(t * 3) });
  FLOWERS.forEach((p, i) => place(p, { k: ramp(t, 2 + i * 0.1, 0.4) }));
  if (now) needle(...tip(...now), RED);
}
run({ paint, dur: 4, sounds: [[0, 'whoosh'], [0.5, 'pop'], [1.2, 'pop'], [2.6, 'chime']].concat([0.3, 0.5, 0.7, 0.9, 1.1, 1.3].map((a) => [a, 'tick', 0.6])) });
