# -*- coding: utf-8 -*-
"""Verify all 10 Deep Dive 3D shorts: cue names, audio generation, cues, mix, and capture check."""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IDS = [
    "stand-on-venus",
    "deepest-ocean",
    "thinner-atmosphere-earth",
    "what-lives-deepest-ocean",
    "volcano-climate-change",
    "why-space-silent",
    "drink-seawater-only",
    "ten-g-force-body",
    "space-suit-rip",
    "eat-nothing-7-days",
]
VALID_CUES = {
    "inhale", "heartbeat", "whoosh", "slide", "pop", "plop", "gulp", "boing",
    "bubbles", "sizzle", "sparkle", "thud", "slam", "tock", "zip", "alarm",
}


def main():
    failures = []
    for tid in IDS:
        vdir = ROOT / "videos" / tid
        shots_txt = (vdir / "src/shots.js").read_text(encoding="utf-8")
        s_ids = re.findall(r"id:\s*['\"](S\d+)['\"]", shots_txt)
        cue_types = set(re.findall(r"cue\([^,]+,\s*['\"]([a-zA-Z0-9_]+)['\"]", shots_txt))
        bad_cues = cue_types - VALID_CUES
        print(f"\n=== {tid} | shots={len(s_ids)} {s_ids} | bad_cues={sorted(bad_cues)} ===")
        if bad_cues:
            failures.append((tid, f"Invalid cue types: {bad_cues}"))
            continue

        # 1. Audio (skip if already generated)
        if not (vdir / "data/lines.json").exists() or not (vdir / "data/narration.wav").exists():
            r1 = subprocess.run([sys.executable, "generate_audio.py"], cwd=str(vdir), capture_output=True, text=True)
            if r1.returncode != 0:
                failures.append((tid, f"generate_audio failed:\n{r1.stderr}\n{r1.stdout}"))
                continue
        lines_info = json.loads((vdir / "data/lines.json").read_text(encoding="utf-8"))
        dur = lines_info.get("duration")
        print(f"  audio ok: {dur}s ({len(lines_info.get('lines', []))} lines)")

        # 2. Cues
        r2 = subprocess.run(["node", "tools/capture.mjs", "cues"], cwd=str(vdir), capture_output=True, text=True)
        if r2.returncode != 0:
            failures.append((tid, f"capture cues failed:\n{r2.stderr}\n{r2.stdout}"))
            continue

        # Verify cues generated
        cues_data = json.loads((vdir / "data/cues.json").read_text(encoding="utf-8"))
        cues_list = cues_data.get("cues", [])
        if not cues_list:
            failures.append((tid, "No cues emitted in data/cues.json"))
            continue
        print(f"  cues ok: {len(cues_list)} sound cues emitted")

        # 3. Mix
        r3 = subprocess.run([sys.executable, "tools/mix.py"], cwd=str(vdir), capture_output=True, text=True)
        mix_out = (r3.stdout or "") + (r3.stderr or "")
        if r3.returncode != 0 or "unknown cue type" in mix_out.lower():
            failures.append((tid, f"mix.py failed/warned:\n{mix_out}"))
            continue
        print("  mix ok (zero skipped cues)")

        # 4. Check (headless WebGL screenshot sanity check)
        r4 = subprocess.run(["node", "tools/capture.mjs", "check"], cwd=str(vdir), capture_output=True, text=True)
        chk_out = (r4.stdout or "") + (r4.stderr or "")
        if r4.returncode != 0 or "CHECK OK" not in chk_out:
            failures.append((tid, f"capture check failed:\n{chk_out}"))
            continue
        print(f"  check ok: {chk_out.strip().splitlines()[-1]}")

    print("\n" + ("=" * 60))
    if failures:
        print(f"FAILED {len(failures)}/{len(IDS)}:")
        for tid, err in failures:
            print(f"--- {tid} ---\n{err}")
        sys.exit(1)
    else:
        print(f"ALL {len(IDS)} DEEP DIVE 3D SHORTS PASSED AUDIO + CUES + MIX + CHECK!")


if __name__ == "__main__":
    main()
