# Mini manual

## 1. Make your first embroidery

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.7 2.1 3.6`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Pieces may reach 130 units out of it on every side. Angles are in radians.

## 2. The tools

**Make a piece** (once, outside `paint`)

| Tool | What it makes |
|---|---|
| `patch('M…Z', color, {hem, inset, size, angle, fray, deco, shadow})` | piece of fabric. `hem`: colour of the stitches around it. `size`: how coarse the weave is |
| `satin(shape, color, {dir, long, w, tint, trim})` | shape filled with threads. `dir`: their angle. `long`: longest stitch. `trim`: shortens the ends, for small shapes |
| `line('M…', color, {len, gap, w})` | running stitch. `gap: 0` makes a continuous line |
| `stitches([[x, y, X, Y, color, width], [x, y, r, color], …])` | loose stitches, and French knots when there are only four values |
| `letters(text, x, y, size, colors, {gap, dir, tilt})` | words in satin stitch, one piece per letter |
| `flower(x, y, height, color, {daisy})` | daisy, or three knots on a stem |

**Shapes for `satin`:** `oval(x, y, a, b, turn)` · `block(x, y, w, h, corner)` · `roll('M…', width)` for arms and tails · any SVG path · or your own `(q) => { … }` that paints on a canvas.

**Paths for `patch`:** `disc(x, y, r)` · `panel(x, y, w, h, corner)` · any SVG path.

**Patterns:** `dots(color, n)` · `stripes(color, n, turn)`

**Place it** (in every pose)

| Tool | What it does |
|---|---|
| `ground(color)` | the cloth everything is sewn on. Always first |
| `place(piece, {k, hem, x, y, r, s, sx, sy, px, py})` | `k` and `hem`: how much is sewn, 0 to 1. The rest moves, turns and sizes it around (`px`, `py`) |
| `at(x, y, fn, {r, s, sx, sy})` | the same for everything placed inside `fn` |
| `live(points, color, {len, gap, w})` | line that changes in every pose |
| `needle(x, y, color)` · `tip(piece, k)` | needle with its thread · where it has to be |

In `run()`, `light` is brightness, contrast and saturation.

## 3. Choose the stitch

| For | Use |
|---|---|
| Sky, land, sea, walls, bodies | `patch`, with rows of `line` on top |
| Eyes, hands, roofs, hearts, letters | `satin` |
| Outlines, paths, waves, wind, ropes | `line` |
| Sun rays, grass, stars, whiskers | `stitches` |
| Berries, flower hearts, pupils | French knots |
| Clothes, boats, kites | `patch` with `dots()` or `stripes()` |

**Sizes.** Threads are 2 to 3 units thick; 4 to 6 for rays and petals. Stitches of a hem are 8 long and 5 apart. Letters under 60 units high lose their holes.

## 4. Prompts to copy

**A story**
> Use the embroidery skill. Vertical 8-second video: a needle sews a small elephant on dark blue linen under a cloth moon. When it is finished, it closes its eyes. Title "GOOD NIGHT".

**A logo**
> Use the embroidery skill. Sew my logo on a round badge of felt, on denim, with an orange hem. The needle leaves at the end. 4 seconds, 1080x1920.

**A shop**
> Use the embroidery skill. I sell children's clothes. Patches of dotted and striped cloth fall and become a hot-air balloon that flies over stitched hills. End with the words "NEW SEASON".

**A greeting**
> Use the embroidery skill. A wreath of French-knot flowers grows around the words "HAPPY BIRTHDAY, ANA". 6 seconds, cream linen, soft colours.

**A still**
> Use the embroidery skill. One vertical picture for a recipe book cover: a teapot and three lemons in patchwork, with the title "SUNDAY KITCHEN".

To correct a result, name the piece and the change: "thicker thread in the letters", "hem in white", "turn the threads of the leaf", "coarser linen".

## 5. If it does not look right

| You see | Do this |
|---|---|
| A flat drawing with a texture | More hems and rows of `line`, and different `dir` in each shape |
| Plastic stripes instead of thread | Lower `w` to 2.5, and shorten `long` to 25 or 35 |
| Letters stuck together | Raise `gap` and `trim` |
| Small letters that close up | Lower `w` to 2, raise `trim`, or make them bigger |
| Moiré in the weave | Give the patch another `angle` or a bigger `size` |
| It takes minutes to render | A piece is being made inside `paint`. Take it out |
