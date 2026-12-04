# Episode workflow

`assets/renderer` is a pinned Remotion starter. It has reusable scenery for road, lab, scholarship, shop, boxes, books, delivery, print, library, sport, robot and files. Modify the illustrations if the labels and movement alone do not show the mechanism. Use another renderer if it better matches an established project, but preserve the trace and its timing.

## Episode JSON

- `id`: module number; `title`: episode title; `theme`: one of the named themes; `accent`: six-digit CSS hex.
- `code`: one string per source line, with real indentation, no tabs, at most 42 characters per line. The panel follows active lines in a long example.
- `stdin` and `stdout`: exact test input (optional) and expected output including line breaks. Verify examples before rendering.
- `beats`: three to twelve objects with `heading`, `narration`, `caption`, `action`, `items` (one to three short labels), `active` (one-based nonblank code lines to focus in order, or empty for a pure hook), `result`, and draft `seconds`. Keep captions in spoken order and use the positive result or error that truly occurs.
- `--cues` takes a JSON array of boundary seconds cut against an approved narration, starting with zero and ending after the last narrated beat. Include one more boundary than beats. Do not estimate narration sync from text length if the audio has already been generated.

## Commands

From the repository root, set `SKILL=.agents/skills/python-case-motion`, or set it to your installed skill folder. Use Python 3, Node compatible with the locked dependencies, FFmpeg and ffprobe.

```bash
npm --prefix "$SKILL/assets/renderer" ci
python3 "$SKILL/scripts/render.py" episode.json --validate-only --verify-code
python3 "$SKILL/scripts/render.py" episode.json --frame 240 --out test.png
python3 "$SKILL/scripts/render.py" episode.json --voice approved.wav --cues cues.json --poster --out python-08.mp4
```

Pass `--verify-code` only on examples you've inspected. Omit it for untrusted source until reviewed. Pass `--browser /path/to/chrome-headless-shell` if the environment uses an existing Chromium installation. Use `--draft` only for a silent visual review. If voice needs music and effects, pre-mix a safe narration track and supply it as `--voice`; do not commit original licensed stock tracks.

For the Python course website, use `public/videos/python-NN.mp4` and `public/videos/python-NN.webp`, then add the exact module ID, title and duration to `src/data/moduleVideos.json` only after those files pass verification. Test that clicking the poster loads the player and seeking works on the published URL. No video should start or download before the user asks to play it.

## Narration without a paid API

For this course, [Tutur v1](https://github.com/faisalburhanudin/tutur/releases/tag/v1) runs on CPU through Piper. Speaker 2 (`1271_1831`) is the tested female voice. For a softer delivery, audition a slightly slower speed (e.g. `--length-scale 1.13`), punctuation for natural pauses, and a small treble cut. Synthesize each beat separately, concatenate with short pauses, and use the cumulative lengths as scene cues. Audition pronunciation of English code terms and verify the reveal timing separately. Credit the model as documented in the course; do not add model weights or unlicensed raw tracks to the site.
