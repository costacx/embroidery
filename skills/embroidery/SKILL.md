---
name: embroidery
description: >-
  Builds embroidery animations, videos, lettering and illustrations in code: patches of woven fabric with frayed edges,
  satin stitch, running stitch, French knots and a needle that sews the picture stitch by stitch, exported as MP4 (vertical
  9:16 or any size). Use when something should look embroidered, sewn, stitched, like appliqué, textile art, a fabric badge
  or patchwork, or when the user asks for bordado, punto de satén, costura o retales. Not for machine embroidery files or
  cross-stitch charts.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Embroidery

An embroidery is **cloth on cloth, held by thread**. Big shapes are patches of fabric, small shapes are filled with satin stitch, and lines are stitches. `assets/stitch.js` weaves and sews, `assets/stage.js` is the clock and the camera, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Big shapes are cloth, small shapes are thread.** Over 150 units wide, use `patch()`. Below that, `satin()`. Lines and textures, `line()`.
2. **The weave shows everywhere,** also in the background. Change its size or its angle from one patch to the next.
3. **Patches fray and are sewn down.** Give the important ones a `hem` in a contrasting colour.
4. **Threads have a direction.** Across the short side of a shape, and different in each neighbour, so that the light separates them.
5. **Rows of running stitch draw the land:** hills, waves and wind are lines that follow the shape.
6. **Few colours of thread,** eight or so, used again and again. Add one patterned cloth: `dots()` or `stripes()`.
7. **It gets sewn in front of you.** Patches land, their hem runs around them, letters fill up row by row, and the needle is always where the thread is.

## Steps

1. **List the pieces** from back to front, with cloth or thread for each one, and its direction.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Make the pieces once** at the top of the file, in the position they have in the finished picture (720x1280).
4. **Place them in every pose** with `place()`. `k` is how much is sewn, and `hem` the same for the edge. Move whole characters with `at()`.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/elephant.js` is a second, shorter scene.

## How it moves

- **Sewing:** `k: ramp(t, start, length)`. A letter takes a quarter of a second, a big shape half a second.
- **Patches** slide in from an edge, or drop with `s: pop(t, start)` and a small turn. The hem starts when they have landed.
- **The needle** goes to `tip(piece, k)` of the piece in progress, with thread of its colour.
- **Finished things come alive:** strips of sea slide in opposite directions, flowers lean, arms turn at the shoulder (`px`, `py`).
- **Lines that change shape,** such as a string or a tail, are sewn on the spot with `live()`.
- **Change scene** with a big piece of another cloth, denim or felt, that slides over everything.

## Before rendering

- [ ] The weave can be seen in every patch, and the threads in every letter.
- [ ] Two neighbours in satin stitch have different directions.
- [ ] Letters do not touch: raise `gap` or `trim` if they do.
- [ ] The needle is over the piece that is being sewn, and leaves when nothing is.
- [ ] Strips that slide are longer than the picture: their ends never show.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Put a fabric texture over a flat drawing. Hems, frayed edges and the direction of the threads are what makes it embroidery.
- Reproduce the work of a known textile artist, or a character from a film. Create the user's own.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The fonts are included, so it works offline.
