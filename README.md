# Embroidery

**An embroidery animation skill for AI agents.** Patches of woven cloth with frayed edges, satin stitch, French knots and a needle that sews the picture in front of you. All in code: no image generator, no filter, no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="A needle sews colourful letters on linen, patches of cloth become a seaside with a lighthouse, and an embroidered robot flies a kite"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A needle fills the title on bare linen, letter by letter. Strips of cloth slide in for the sea and the hills, rows of stitches run over them, and a robot is put together from two patches and a few colours of thread. In the second row it lets go of a kite, and the whole seaside starts to move. A piece of denim slides over it, and the signature is sewn on a round badge.

## Install

```bash
npx skills add costacx/embroidery
```

Or copy `skills/embroidery/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the embroidery skill. Vertical 8-second video: a needle sews a small elephant on dark blue linen under a cloth moon. When it is finished, it closes its eyes. Title "GOOD NIGHT".

> Use the embroidery skill. Sew my logo on a round badge of felt, on denim, with an orange hem. The needle leaves at the end. 4 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/embroidery/MANUAL.md).

## What it does

- **Woven cloth,** thread by thread, in any colour, plain, dotted or striped.
- **Patches** with frayed edges, a soft shadow and a hem that sews itself around them.
- **Satin stitch** for any silhouette, with the direction, the length and the thickness of the threads you choose.
- **Running stitch, back stitch, daisies and French knots.**
- **Everything can be sewn in time,** stitch by stitch, with a needle that follows the thread.
- **Lettering in satin stitch,** letter by letter.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The needle sewing the face of the robot](media/frame-1.jpg) | ![The robot flying its kite by the sea](media/frame-2.jpg) | ![The signature, sewn on denim](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/embroidery/scripts/requirements.txt
python3 skills/embroidery/scripts/capture.py skills/embroidery/assets sheet   # contact sheet
python3 skills/embroidery/scripts/capture.py skills/embroidery/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/embroidery/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.
