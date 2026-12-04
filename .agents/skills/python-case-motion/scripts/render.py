#!/usr/bin/env python3
"""Validate and render a short teaching episode without calling paid services."""
import argparse
import ast
import json
import os
from decimal import Decimal
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

FPS = 24
THEMES = {"road", "lab", "scholarship", "shop", "boxes", "books", "delivery",
          "print", "library", "sport", "robot", "files"}
TIMEOUT = 4


def run(*args, **kwargs):
    return subprocess.run(args, check=True, **kwargs)


def prepare(file, execute=False):
    e = json.loads(file.read_text(encoding="utf-8"))
    assert type(e["id"]) is int and 1 <= e["id"] <= 99, "Invalid module ID"
    assert e["theme"] in THEMES, "Unknown visual theme"
    assert re.fullmatch(r"#[0-9A-Fa-f]{6}", e["accent"]), "Invalid accent"
    assert 1 <= len(e["code"]) <= 80 and all(len(s) <= 42 and "\t" not in s for s in e["code"]), "Check code width or count"
    code = "\n".join(e["code"])
    ast.parse(code)
    assert 3 <= len(e["beats"]) <= 12
    end = 0
    for b in e["beats"]:
        for key, size in {"heading": 45, "action": 52, "caption": 82, "result": 42, "narration": 240}.items():
            assert isinstance(b[key], str) and 0 < len(b[key]) <= size, f"{file}: {key} length"
        assert 1 <= len(b["items"]) <= 3 and all(1 <= len(x) <= 14 for x in b["items"]), "Labels must fit"
        assert isinstance(b["active"], list) and all(type(x) is int and 1 <= x <= len(e["code"]) and e["code"][x-1].strip() for x in b["active"]), "Invalid highlight line"
        assert 4 <= b["seconds"] <= 25, "Check beat duration"
        b["start"], end = end, end + b["seconds"]
        b["end"] = end
    if execute:
        import sys
        out = run(sys.executable, "-I", "-c", code, text=True, input=e.get("stdin", ""), capture_output=True, timeout=TIMEOUT)
        if out.stdout != e["stdout"]:
            raise ValueError(f"{file}: observed {out.stdout!r}, expected {e['stdout']!r}")
    return e


def main():
    a = argparse.ArgumentParser()
    a.add_argument("episode", type=Path)
    a.add_argument("--verify-code", action="store_true", help="Run only Python source already reviewed and trusted by you")
    a.add_argument("--validate-only", action="store_true")
    a.add_argument("--renderer", type=Path, default=Path(__file__).resolve().parents[1] / "assets" / "renderer")
    a.add_argument("--out", type=Path)
    a.add_argument("--browser", type=Path)
    a.add_argument("--voice", type=Path, help="One approved narration track")
    a.add_argument("--cues", type=Path, help="JSON array containing start/end boundary times of the supplied narration, length beats + 1")
    a.add_argument("--poster", action="store_true")
    a.add_argument("--draft", action="store_true", help="Preview only: allow a render without narration")
    a.add_argument("--frame", type=int, help="Test still, write PNG to --out and do not render MP4")
    a.add_argument("--workers", type=int, default=2)
    args = a.parse_args()
    e = prepare(args.episode, args.verify_code)
    if args.validate_only:
        print(f"Validated module {e['id']:02}")
        return
    if not args.out or (args.frame is None and not args.voice and not args.draft):
        a.error("Supply --out and either authorized --voice with --cues, --draft, or --frame")
    if bool(args.voice) != bool(args.cues):
        a.error("--voice and --cues must be supplied together")
    if args.voice:
        times = [float(Decimal(str(x))) for x in json.loads(args.cues.read_text())]
        assert len(times) == len(e["beats"]) + 1 and times[0] == 0 and all(l < r for l,r in zip(times,times[1:])), "Cue boundaries must be chronological, start at 0, and cover all beats"
        audio = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(args.voice), capture_output=True, text=True).stdout)
        assert audio <= times[-1] + .05 and times[-1] - audio <= 4, "Cue boundaries and audio duration disagree"
        for i,b in enumerate(e["beats"]):
            b["start"], b["end"] = times[i:i+2]
    e["draft"] = not bool(args.voice)
    r = args.renderer.resolve()
    root = r / "node_modules"
    exe = root / ".bin" / "remotion"
    assert exe.is_file(), "Install the pinned renderer's dependencies first"
    assert (r / "film.jsx").is_file()
    out = args.out.resolve()
    assert out.suffix == (".png" if args.frame is not None else ".mp4")
    out.parent.mkdir(parents=True, exist_ok=True)
    # Each invocation has a unique basename, and shared renderer is only a dependency source.
    with tempfile.TemporaryDirectory(prefix="case-render-", dir=os.environ.get("CASE_RENDER_SCRATCH") or r) as tmp:
        s = Path(tmp)
        shutil.copyfile(r / "film.jsx", s / "film.jsx")
        (s / "episode.local.json").write_text(json.dumps({"episode": e}, ensure_ascii=False), encoding="utf-8")
        (s / "node_modules").symlink_to(root, target_is_directory=True)
        opt = ["--log=error", "--props=" + str(s / "episode.local.json")]
        if args.browser:
            opt.append("--browser-executable=" + str(args.browser.resolve()))
        config = [str(exe), "still" if args.frame is not None else "render", str(s / "film.jsx"), "CaseCode"]
        if args.frame is not None:
            run(*config, str(out), "--frame=" + str(args.frame), *opt, cwd=s)
            return
        raw = s / "picture.mp4"
        run(*config, str(raw), "--codec=h264", "--crf=20", f"--concurrency={args.workers}", *opt, cwd=s)
        ff = ["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(raw)]
        if args.voice:
            ff += ["-i",str(args.voice.resolve()),"-map","0:v:0","-map","1:a:0","-af","apad","-c:a","aac","-b:a","128k","-shortest"]
        ff += ["-c:v","copy","-metadata","title="+e["title"],"-movflags","+faststart",str(out)]
        run(*ff)
        run("ffmpeg","-hide_banner","-loglevel","error","-xerror","-i",str(out),"-f","null","-")
        if args.poster:
            run("ffmpeg","-hide_banner","-loglevel","error","-y","-ss","3","-i",str(out),"-frames:v","1","-vf","scale=960:540","-quality","84",str(out.with_suffix(".webp")))
    print(out)


if __name__ == "__main__":
    main()
