# -*- coding: utf-8 -*-
"""Update queue.json and cleanly scaffold the 10 Deep Dive 3D folders (Dec 19 - Dec 28)."""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from deep_dive_10 import DEEP_DIVE_10
import catalog  # noqa: F401 - verifies patch applies cleanly

DD_MAP = {t["id"]: t for t in DEEP_DIVE_10}
PAUSE_IDS = {
    "northern-lights-aurora",
    "bird-migration-navigation",
    "trees-mycorrhizal-network",
    "why-sunset-red",
}
DATES = {
    "stand-on-venus": "2026-12-19T14:00:00Z",
    "deepest-ocean": "2026-12-20T14:00:00Z",
    "thinner-atmosphere-earth": "2026-12-21T14:00:00Z",
    "what-lives-deepest-ocean": "2026-12-22T14:00:00Z",
    "volcano-climate-change": "2026-12-23T14:00:00Z",
    "why-space-silent": "2026-12-24T14:00:00Z",
    "drink-seawater-only": "2026-12-25T14:00:00Z",
    "ten-g-force-body": "2026-12-26T14:00:00Z",
    "space-suit-rip": "2026-12-27T14:00:00Z",
    "eat-nothing-7-days": "2026-12-28T14:00:00Z",
}

EMOJI_TITLES = {
    "stand-on-venus": "What If You Stood on Venus for 1 Second? 🪐🔥 #Shorts",
    "deepest-ocean": "What Happens to Your Body at the Bottom of the Ocean? 🌊💀 #Shorts",
    "thinner-atmosphere-earth": "What If Earth Suddenly Lost Half Its Air? 🌬️💀 #Shorts",
    "what-lives-deepest-ocean": "Alien Creatures Living 5 Miles Underwater 🐟👾 #Shorts",
    "volcano-climate-change": "How One Super Volcano Froze the Entire World 🌋❄️ #Shorts",
    "why-space-silent": "Why Explosions in Space Make ZERO Sound 🤫🚀 #Shorts",
    "drink-seawater-only": "What Happens If You Only Drink Ocean Water? 🧂💀 #Shorts",
    "ten-g-force-body": "What 10G Acceleration Does to the Human Body 🚀🩸 #Shorts",
    "space-suit-rip": "What Happens If Your Spacesuit Rips in Space? 👨‍🚀⚠️ #Shorts",
    "eat-nothing-7-days": "What Happens If You Eat Nothing for 7 Days? 🩻⏳ #Shorts",
}

GEN_AUDIO_TEMPLATE = '''import asyncio, json, re
from pathlib import Path
import edge_tts
import numpy as np
import soundfile as sf
import soxr

VOICE = "en-US-ChristopherNeural"
RATE = "+15%"
PITCH = "+1Hz"

BASE_DIR = Path(__file__).resolve().parent
SCRIPT_FILE = BASE_DIR / "script.json"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

with open(SCRIPT_FILE, "r", encoding="utf-8") as f:
    script = json.load(f)

lines_def = script["lines"]
lead = script.get("lead", 0.25)
gap = script.get("gap", 0.16)
outro = script.get("outro", 0.70)


async def generate():
    temp_wavs = []
    lines_out = []
    words_out = []
    cur_t = lead

    print("Generating speech lines with edge-tts...")
    for idx, item in enumerate(lines_def):
        text = item["text"]
        mp3_path = DATA_DIR / f"line_{idx}.mp3"
        wav_path = DATA_DIR / f"line_{idx}.wav"

        comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
        await comm.save(str(mp3_path))

        data, sr = sf.read(str(mp3_path))
        if len(data.shape) > 1:
            data = data.mean(axis=1)

        thr = 0.008
        active = np.where(np.abs(data) > thr)[0]
        if len(active):
            a = max(0, active[0] - int(0.015 * sr))
            b = min(len(data), active[-1] + int(0.03 * sr))
            data = data[a:b]

        data_24k = soxr.resample(data, sr, 24000)
        dur = len(data_24k) / 24000.0

        sf.write(str(wav_path), data_24k, 24000, subtype="PCM_16")
        temp_wavs.append((data_24k, cur_t, cur_t + dur))

        lines_out.append({
            "i": idx,
            "text": text,
            "start": round(cur_t, 3),
            "end": round(cur_t + dur, 3),
        })

        words = re.findall(r"\\b[\\w']+\\b", text)
        w_dur = dur / max(1, len(words))
        for w_idx, w in enumerate(words):
            words_out.append({
                "w": w,
                "line": idx,
                "s": round(cur_t + w_idx * w_dur, 3),
                "e": round(cur_t + (w_idx + 1) * w_dur - 0.02, 3),
            })

        line_gap = item.get("gap", gap)
        cur_t += dur + line_gap

    last_gap = lines_def[-1].get("gap", gap) if lines_def else gap
    total_dur = cur_t - last_gap + outro
    total_samples = int(total_dur * 24000) + 1
    full_audio = np.zeros(total_samples, dtype=np.float32)

    for data, st, _en in temp_wavs:
        s_idx = int(st * 24000)
        e_idx = min(total_samples, s_idx + len(data))
        if e_idx > s_idx:
            full_audio[s_idx:e_idx] = data[: e_idx - s_idx]

    sf.write(str(DATA_DIR / "narration.wav"), full_audio, 24000, subtype="PCM_16")

    with open(DATA_DIR / "lines.json", "w", encoding="utf-8") as f:
        json.dump({
            "duration": round(total_dur, 3),
            "voice": VOICE,
            "speed": 1.0,
            "lines": lines_out,
        }, f, indent=1)

    with open(DATA_DIR / "words.json", "w", encoding="utf-8") as f:
        json.dump(words_out, f, indent=1)

    print(f"Generated {len(lines_out)} lines, duration: {total_dur:.2f}s")


asyncio.run(generate())
'''


def update_queue():
    q_path = ROOT / "queue.json"
    with open(q_path, "r", encoding="utf-8") as f:
        q = json.load(f)

    out = []
    seen = set()
    for x in q:
        tid = x["id"]
        if tid in PAUSE_IDS:
            x["status"] = "paused"
            x.pop("publish_at", None)
            out.append(x)
            seen.add(tid)
        elif tid in DD_MAP:
            t = DD_MAP[tid]
            x["style"] = "deep-dive"
            x["status"] = "ready"
            x["publish_at"] = DATES[tid]
            x["title"] = EMOJI_TITLES[tid]
            x["description"] = (
                f"{t['description']}\n\nWatch the full breakdown in 3D!\n\n"
                "Subscribe to @MicroDocsOfficial for daily 3D science explainers!\n\n"
                "#Shorts #Science #MicroDocs #3DAnimation #HumanBody"
            )
            x["tags"] = t["tags"]
            x.pop("youtube_url", None)
            x.pop("uploaded_at", None)
            x.pop("thumbnail", None)
            out.append(x)
            seen.add(tid)
        else:
            out.append(x)
            seen.add(tid)

    insert_idx = next(i for i, x in enumerate(out) if x["id"] == "why-space-silent") + 1
    for tid in [
        "drink-seawater-only",
        "ten-g-force-body",
        "space-suit-rip",
        "eat-nothing-7-days",
    ]:
        if tid not in seen:
            t = DD_MAP[tid]
            out.insert(
                insert_idx,
                {
                    "id": tid,
                    "style": "deep-dive",
                    "folder": f"videos/{tid}",
                    "video_file": f"videos/{tid}/renders/{tid}.mp4",
                    "title": EMOJI_TITLES[tid],
                    "description": (
                        f"{t['description']}\n\nWatch the full breakdown in 3D!\n\n"
                        "Subscribe to @MicroDocsOfficial for daily 3D science explainers!\n\n"
                        "#Shorts #Science #MicroDocs #3DAnimation #HumanBody"
                    ),
                    "tags": t["tags"],
                    "status": "ready",
                    "publish_at": DATES[tid],
                },
            )
            insert_idx += 1

    with open(q_path, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    print("Updated queue.json ready slots:")
    for x in out:
        if x["status"] == "ready":
            print(" ", x["id"], "|", x["style"], "|", x["publish_at"])


def scaffold_folders():
    tpl = ROOT / "template_deep_dive"
    for tid, t in DD_MAP.items():
        vdir = ROOT / "videos" / tid
        if vdir.exists():
            shutil.rmtree(vdir)
        vdir.mkdir(parents=True, exist_ok=True)
        for item in ["index.html", "sheet.html", "src", "vendor", "fonts", "tools"]:
            src = tpl / item
            dst = vdir / item
            if src.is_dir():
                shutil.copytree(src, dst)
            elif src.is_file():
                shutil.copy2(src, dst)
        with open(vdir / "script.json", "w", encoding="utf-8") as f:
            json.dump(t["script"], f, indent=2)
        with open(vdir / "generate_audio.py", "w", encoding="utf-8") as f:
            f.write(GEN_AUDIO_TEMPLATE)
        print(f"Scaffolded {tid} -> {vdir}")


if __name__ == "__main__":
    update_queue()
    scaffold_folders()
