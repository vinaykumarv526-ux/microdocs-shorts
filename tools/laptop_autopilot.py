# -*- coding: utf-8 -*-
"""Laptop Autopilot for MicroDocs Official:
1. Maintains a rolling 30-day schedule buffer in queue.json:
   - 1 Deep Dive 3D Short/day at a randomized peak time (12:00-17:55 UTC)
   - 4 Long-Form 16:9 Deep Dive 3D videos/month on 4 spaced random days
   (Total ~34-35 future scheduled/queued videos per month.)
2. Generates & pre-renders all missing MP4s + thumbnails 100% OFFLINE whenever the laptop is open.
3. Checks live YouTube slots & daily upload capacity (5/day -> 35/week), prompting OAuth refresh once
   when the 7-day Testing-mode token expires, then burst-schedules available videos onto empty slots.
"""
import argparse
import hashlib
import json
import os
import random
import socket
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from monthly_topics_30 import MONTHLY_SHORTS_30, MONTHLY_LONGS_4
from deep_dive_builder import scaffold_deep_dive_project
from generate_thumbnail import create_thumbnail_for_project
from youtube_upload import get_authenticated_service, upload_video
from run_scheduled_job import fetch_channel_existing

QUEUE_FILE = ROOT / "queue.json"
LOCK_FILE = ROOT / ".autopilot.lock"

DAILY_UPLOAD_CAP = 5        # 5 uploads/day * 7 days = 35/week burst capacity
BUFFER_DAYS = 30            # 1 month ahead
MONTHLY_LONG_TARGET = 4     # 4 long-form 16:9 videos/month on random days


def _is_pid_running(pid: int) -> bool:
    if pid <= 0:
        return False
    try:
        if os.name == "nt":
            out = subprocess.check_output(
                ["tasklist", "/FI", f"PID eq {pid}", "/NH"],
                text=True, stderr=subprocess.DEVNULL,
            )
            return str(pid) in out
        os.kill(pid, 0)
        return True
    except Exception:
        return False


def acquire_lock() -> bool:
    if LOCK_FILE.exists():
        try:
            old_pid = int(LOCK_FILE.read_text().strip())
            if old_pid != os.getpid() and _is_pid_running(old_pid):
                print(f"[Autopilot] Another instance is already running (PID {old_pid}). Exiting.")
                return False
        except Exception:
            pass
    LOCK_FILE.write_text(str(os.getpid()), encoding="utf-8")
    return True


def release_lock():
    try:
        if LOCK_FILE.exists() and LOCK_FILE.read_text().strip() == str(os.getpid()):
            LOCK_FILE.unlink()
    except Exception:
        pass


def _seed_rng(salt: str) -> random.Random:
    h = int(hashlib.sha256(salt.encode("utf-8")).hexdigest()[:12], 16)
    return random.Random(h)


def _random_short_time_for_date(date_obj) -> datetime:
    """Deterministic random peak minute between 12:00 UTC and 17:55 UTC (5:30 PM - 11:25 PM IST)."""
    rng = _seed_rng(f"short-{date_obj.isoformat()}")
    minute_offset = rng.randint(0, 355)
    base = datetime(date_obj.year, date_obj.month, date_obj.day, 12, 0, tzinfo=timezone.utc)
    return base + timedelta(minutes=minute_offset)


def _random_long_time_for_date(date_obj, short_dt: datetime | None) -> datetime:
    """Pick a random daytime/evening UTC minute for a long-form video, >=3h clear of that day's Short."""
    rng = _seed_rng(f"long-{date_obj.isoformat()}")
    for _ in range(25):
        hour = rng.randint(13, 20)
        minute = rng.randint(0, 55)
        cand = datetime(date_obj.year, date_obj.month, date_obj.day, hour, minute, tzinfo=timezone.utc)
        if short_dt is None or abs((cand - short_dt).total_seconds()) >= 3 * 3600:
            return cand
    return datetime(date_obj.year, date_obj.month, date_obj.day, 19, 30, tzinfo=timezone.utc)


def load_queue() -> list:
    if not QUEUE_FILE.exists():
        return []
    return json.loads(QUEUE_FILE.read_text(encoding="utf-8"))


def save_queue(q: list):
    QUEUE_FILE.write_text(json.dumps(q, indent=2), encoding="utf-8")


def ensure_monthly_queue() -> dict:
    """Fill queue.json up to 30 days ahead with 1 random-time Short/day + 4 random-day Longs/month."""
    q = load_queue()
    now_utc = datetime.now(timezone.utc)
    horizon_end = (now_utc + timedelta(days=BUFFER_DAYS)).date()

    # Map existing active future items by UTC date & format
    existing_ids = {x["id"] for x in q}
    short_dates = {}
    long_dates = set()

    for x in q:
        pat = x.get("publish_at")
        if not pat or x.get("status") == "paused":
            continue
        dt = datetime.fromisoformat(pat.replace("Z", "+00:00"))
        if dt.date() < now_utc.date():
            continue
        fmt = x.get("format") or ("long" if x.get("style") == "deep-dive-long" else "short")
        if fmt == "long":
            long_dates.add(dt.date())
        else:
            short_dates[dt.date()] = dt

    # 1. Fill missing Short dates across [today .. today + 30 days]
    available_shorts = [t for t in MONTHLY_SHORTS_30 if t["id"] not in existing_ids]
    added_shorts = 0
    for day_off in range(1, BUFFER_DAYS + 1):
        d = (now_utc + timedelta(days=day_off)).date()
        if d > horizon_end or d in short_dates:
            continue
        if not available_shorts:
            break
        topic = available_shorts.pop(0)
        pub_dt = _random_short_time_for_date(d)
        if pub_dt <= now_utc + timedelta(minutes=30):
            pub_dt = now_utc + timedelta(days=1)
        q.append({
            "id": topic["id"],
            "style": "deep-dive",
            "format": "short",
            "folder": f"videos/{topic['id']}",
            "video_file": f"videos/{topic['id']}/renders/{topic['id']}.mp4",
            "title": topic["title"],
            "description": topic["description"],
            "tags": topic["tags"],
            "status": "ready",
            "publish_at": pub_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
        })
        existing_ids.add(topic["id"])
        short_dates[d] = pub_dt
        added_shorts += 1

    # 2. Ensure 4 random-day Long-Form videos exist inside the next 30 days (1 per week bucket)
    available_longs = [t for t in MONTHLY_LONGS_4 if t["id"] not in existing_ids]
    needed_longs = max(0, MONTHLY_LONG_TARGET - len(long_dates))
    added_longs = 0
    if needed_longs > 0 and available_longs:
        # Spread 4 longs randomly across 4 weekly buckets starting from day +3 .. day +28
        rng = _seed_rng(f"long-month-{now_utc.strftime('%Y-%m-%d')}")
        buckets = [(3, 8), (10, 15), (17, 22), (24, 29)]
        for lo, hi in buckets:
            if added_longs >= needed_longs or not available_longs:
                break
            cands = [(now_utc + timedelta(days=k)).date() for k in range(lo, hi + 1)]
            cands = [d for d in cands if d not in long_dates]
            if not cands:
                continue
            chosen_date = rng.choice(cands)
            topic = available_longs.pop(0)
            pub_dt = _random_long_time_for_date(chosen_date, short_dates.get(chosen_date))
            q.append({
                "id": topic["id"],
                "style": "deep-dive-long",
                "format": "long",
                "folder": f"videos/{topic['id']}",
                "video_file": f"videos/{topic['id']}/renders/{topic['id']}.mp4",
                "title": topic["title"],
                "description": topic["description"],
                "tags": topic["tags"],
                "status": "ready",
                "publish_at": pub_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
            })
            existing_ids.add(topic["id"])
            long_dates.add(chosen_date)
            added_longs += 1

    if added_shorts or added_longs:
        save_queue(q)
    ready_count = sum(1 for x in q if x.get("status") == "ready")
    print(f"[Plan] Monthly buffer checked: +{added_shorts} Shorts, +{added_longs} Longs added. Total ready={ready_count}")
    return {"added_shorts": added_shorts, "added_longs": added_longs, "ready": ready_count}


def render_item_offline(item: dict) -> Path:
    """Scaffold (if needed), generate audio/cues/mix, render MP4 + thumbnail 100% OFFLINE."""
    tid = item["id"]
    topic_map = {t["id"]: t for t in (MONTHLY_SHORTS_30 + MONTHLY_LONGS_4)}
    vdir = ROOT / item["folder"]
    mp4_path = ROOT / item["video_file"]

    if not (vdir / "src/shots.js").exists():
        if tid not in topic_map:
            raise RuntimeError(f"Missing shots.js and topic recipe for {tid}")
        vdir = scaffold_deep_dive_project(topic_map[tid], force=False)

    env = os.environ.copy()
    env.setdefault("FPS", "24")
    env.setdefault("QS", "&res=0.75&aa=0&shadow=512")

    if not (vdir / "data/lines.json").exists() or not (vdir / "data/narration.wav").exists():
        print(f"  [Offline Audio] {tid}...")
        subprocess.run([sys.executable, "generate_audio.py"], cwd=str(vdir), env=env, check=True)

    if not (vdir / "data/cues.json").exists():
        print(f"  [Offline Cues] {tid}...")
        subprocess.run(["node", "tools/capture.mjs", "cues"], cwd=str(vdir), env=env, check=True)

    if not (vdir / "data/mix.wav").exists():
        print(f"  [Offline Mix] {tid}...")
        subprocess.run([sys.executable, "tools/mix.py"], cwd=str(vdir), env=env, check=True)

    if not mp4_path.exists():
        mp4_path.parent.mkdir(parents=True, exist_ok=True)
        print(f"  [Offline Render MP4] {tid} ({item.get('format', 'short')})...")
        subprocess.run(["node", "tools/capture.mjs", "video", f"renders/{tid}.mp4"], cwd=str(vdir), env=env, check=True)

    thumb_path = vdir / "thumbnail.jpg"
    if not thumb_path.exists() and mp4_path.exists():
        create_thumbnail_for_project(vdir, tid, mp4_path)

    return mp4_path


def offline_render_buffer(max_renders: int | None = None, deadline_min: float | None = None):
    """Pre-render all ready queue items offline, earliest publish_at first."""
    t0 = time.monotonic()
    q = load_queue()
    ready = sorted(
        [x for x in q if x.get("status") == "ready"],
        key=lambda x: x.get("publish_at") or "9999",
    )
    rendered = 0
    for item in ready:
        mp4_path = ROOT / item["video_file"]
        if mp4_path.exists() and (ROOT / item["folder"] / "thumbnail.jpg").exists():
            continue
        if max_renders is not None and rendered >= max_renders:
            break
        if deadline_min is not None and (time.monotonic() - t0) / 60.0 >= deadline_min:
            print(f"[Offline Render] Stopping cleanly at {deadline_min:.1f}m budget.")
            break
        print(f"\n[Offline Factory] Building {item['id']} ({item.get('publish_at')})...")
        try:
            render_item_offline(item)
            rendered += 1
        except Exception as e:
            print(f"! Offline build error on {item['id']}: {e}")
    print(f"[Offline Factory] Pass finished: {rendered} new video(s) rendered offline.")


def is_online() -> bool:
    try:
        socket.create_connection(("www.googleapis.com", 443), timeout=3).close()
        return True
    except Exception:
        return False


def check_or_refresh_oauth(allow_prompt: bool = True) -> bool:
    """Verify OAuth token works; if 7-day Testing token expired and interactive, launch setup_yt_auth.py."""
    try:
        yt = get_authenticated_service()
        yt.channels().list(part="id", mine=True).execute()
        return True
    except Exception as e:
        msg = str(e)
        print(f"[YouTube Auth] Token unavailable or expired: {msg}")
        if not allow_prompt:
            return False
        if "invalid_grant" in msg or "Missing YouTube credentials" in msg or "expired" in msg.lower():
            print("\n>>> Opening browser to refresh 7-day YouTube OAuth token (1 click Allow)...")
            res = subprocess.run([sys.executable, str(ROOT / "tools/setup_yt_auth.py")], cwd=str(ROOT))
            if res.returncode == 0:
                # Sync refreshed secret to GitHub if gh CLI is installed
                try:
                    tok = json.loads((ROOT / "yt_token.json").read_text(encoding="utf-8"))
                    subprocess.run(["gh", "secret", "set", "YOUTUBE_REFRESH_TOKEN", "--body", tok["refresh_token"]], check=False)
                except Exception:
                    pass
                return True
        return False


def schedule_available_slots(allow_auth_prompt: bool = True, max_uploads: int = DAILY_UPLOAD_CAP):
    """Upload up to 5 pre-rendered videos/day onto empty future YouTube slots."""
    if not is_online():
        print("[Scheduler] Offline right now — pre-rendered MP4s saved safely for next online boot.")
        return 0

    if not check_or_refresh_oauth(allow_prompt=allow_auth_prompt):
        print("[Scheduler] YouTube auth needed before scheduling. Pre-rendered videos remain ready.")
        return 0

    q = load_queue()
    now_utc = datetime.now(timezone.utc)
    reset_today = now_utc.replace(hour=8, minute=0, second=0, microsecond=0)
    last_reset_utc = reset_today if now_utc >= reset_today else (reset_today - timedelta(days=1))

    uploaded_today = sum(
        1 for x in q
        if x.get("uploaded_at") and datetime.fromisoformat(x["uploaded_at"].replace("Z", "+00:00")) >= last_reset_utc
    )
    remaining = max(0, max_uploads - uploaded_today)
    print(f"[Scheduler] Daily quota since {last_reset_utc.strftime('%m-%d %H:%MZ')}: {uploaded_today}/{max_uploads} used ({remaining} slot(s) open).")
    if remaining == 0:
        return 0

    existing_titles, existing_slots = fetch_channel_existing()

    ready_rendered = sorted(
        [
            x for x in q
            if x.get("status") == "ready" and (ROOT / x["video_file"]).exists()
        ],
        key=lambda x: (1 if x.get("format") == "long" else 0, x.get("publish_at") or "9999"),
    )
    if not ready_rendered:
        print("[Scheduler] No pre-rendered MP4s awaiting upload right now.")
        return 0

    uploaded = 0
    for item in ready_rendered:
        if uploaded >= remaining:
            break
        pub_at = item.get("publish_at")
        if pub_at:
            dt = datetime.fromisoformat(pub_at.replace("Z", "+00:00"))
            if dt <= now_utc + timedelta(minutes=25):
                # Shift past missed date forward onto first free future day at random hour
                occupied = {
                    datetime.fromisoformat(x["publish_at"].replace("Z", "+00:00")).date()
                    for x in q if x.get("publish_at") and x.get("status") in ("scheduled", "ready") and x["id"] != item["id"]
                }
                cand_d = (now_utc + timedelta(days=1)).date()
                while cand_d in occupied:
                    cand_d += timedelta(days=1)
                dt = _random_short_time_for_date(cand_d) if item.get("format") != "long" else _random_long_time_for_date(cand_d, None)
                pub_at = dt.strftime("%Y-%m-%dT%H:%M:%SZ")
                item["publish_at"] = pub_at

        norm_title = item["title"].strip().lower()
        dup_vid = existing_titles.get(norm_title) or (existing_slots.get(pub_at) if pub_at else None)
        if dup_vid:
            print(f"[Duplicate Guard] {item['id']} already on YouTube ({dup_vid}). Syncing queue.")
            item["status"] = "scheduled"
            item["youtube_url"] = f"https://youtu.be/{dup_vid}"
            save_queue(q)
            continue

        thumb = ROOT / item["folder"] / "thumbnail.jpg"
        try:
            vid = upload_video(
                file_path=str(ROOT / item["video_file"]),
                title=item["title"],
                description=item["description"],
                tags=item.get("tags", []),
                privacy="private" if pub_at else "public",
                publish_at=pub_at,
                thumbnail_path=str(thumb) if thumb.exists() else None,
            )
            item["status"] = "scheduled"
            item["uploaded_at"] = datetime.now(timezone.utc).isoformat()
            item["youtube_url"] = f"https://youtu.be/{vid}"
            if thumb.exists():
                item["thumbnail"] = f"videos/{item['id']}/thumbnail.jpg"
            existing_titles[norm_title] = vid
            if pub_at:
                existing_slots[pub_at] = vid
            save_queue(q)
            uploaded += 1
            print(f"[Scheduled] {item['id']} -> https://youtu.be/{vid} @ {pub_at}")
        except Exception as e:
            err = str(e)
            print(f"! Upload paused on {item['id']}: {err}")
            if any(k in err.lower() for k in ("quota", "limit", "exceeded")):
                break

    if uploaded > 0:
        try:
            subprocess.run([sys.executable, str(ROOT / "tools/generate_schedule_pdf.py")], cwd=str(ROOT), check=False)
            subprocess.run(["git", "add", "queue.json", "MicroDocs_3_Week_Upload_Schedule.pdf", "videos/"], cwd=str(ROOT), check=False)
            subprocess.run(["git", "commit", "-m", f"chore: schedule {uploaded} offline-rendered videos onto YouTube [skip ci]"], cwd=str(ROOT), check=False)
            subprocess.run(["git", "pull", "--rebase", "origin", "main"], cwd=str(ROOT), check=False)
            subprocess.run(["git", "push", "origin", "main"], cwd=str(ROOT), check=False)
        except Exception as e:
            print(f"Note: git sync skipped ({e})")
    return uploaded


def main():
    parser = argparse.ArgumentParser(description="MicroDocs Offline Monthly Generator & Slot Scheduler")
    parser.add_argument("--plan-only", action="store_true", help="Only populate 30-day queue.json plan")
    parser.add_argument("--render-only", action="store_true", help="Only pre-render offline MP4s (no upload)")
    parser.add_argument("--upload-only", action="store_true", help="Only upload already-rendered MP4s to empty slots")
    parser.add_argument("--max-renders", type=int, default=None, help="Cap renders per invocation")
    parser.add_argument("--no-auth-prompt", action="store_true", help="Do not open browser if OAuth expired")
    args = parser.parse_args()

    if not acquire_lock():
        return
    try:
        os.chdir(ROOT)
        subprocess.run(["git", "pull", "--rebase", "origin", "main"], cwd=str(ROOT), check=False)
        ensure_monthly_queue()
        if args.plan_only:
            return
        if not args.upload_only:
            # First upload any already-rendered MP4s immediately if slots + token exist,
            # so waiting for 20 offline renders doesn't delay today's 5 uploads!
            if not args.render_only:
                schedule_available_slots(allow_auth_prompt=not args.no_auth_prompt)
            offline_render_buffer(max_renders=args.max_renders)
        if not args.render_only:
            schedule_available_slots(allow_auth_prompt=not args.no_auth_prompt)
    finally:
        release_lock()


if __name__ == "__main__":
    main()
