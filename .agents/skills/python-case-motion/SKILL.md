---
name: python-case-motion
description: Create and render beginner Python teaching videos that match realistic everyday actions to highlighted executable code and visible results. Use for narrated Python module videos, revisions like Module 06, or adding verified videos to an existing course site.
---

# Python Case Motion

Produce a playable MP4, not only a storyboard, when a renderer is available. Use the existing course's module numbering and examples; default to Indonesian, landscape 16:9, and a short narrative.

1. Pick one concrete puzzle, then show the action, the Python instruction that causes it, and what visibly changes. Do not start with definitions. Make two input cases or show a transfer question, without revealing its answer before the cue.
2. Keep the real action on the left and complete, runnable Python on the right. Highlight the line being executed, not a decoration color chosen independently of the narration. Animate the object, quantity, path, or comparison itself. Use separate designs when a new concept warrants one. For footage, preserve proportions; do not stretch to fill.
3. Trace the code and run the reviewed example against the declared stdin/stdout. For new episodes, see [episode format and rendering](references/episodes.md). Render at least one representative still and check 3 checkpoints: hook, line-to-action match, and reveal. Use a timed narration track if requested; don't consume credits or swap the specified voice without authorization. Use music only with a license appropriate to the intended publication and keep speech intelligible.
4. Export H.264/AAC MP4; check the entire file decodes, code and captions are legible, and changes inside the story match the narration and actual output. A silent review draft is not the final narrated episode.
5. Publish only to the requested existing destination. For a web module use click-to-load controls, a lightweight poster, and a fallback link to the same verified file. Add only completed media to the live registry. Check playback, seek, and mobile layout; don't merge unrelated changes or infer a storage upgrade.

Example invocation: `$python-case-motion Buat video Modul 08: rak buku, list vs tuple, kode dan hasil berdampingan. Render MP4, jangan publish.`
