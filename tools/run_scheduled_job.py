"""Autonomously executed by GitHub Actions twice daily (11:30 AM EST and 6:30 PM EST).
Ensures YouTube is always ahead scheduled for 2 days (rolling 48h buffer / 4 future scheduled slots).
Creates the video project, renders it headlessly with Three.js WebGL & FFmpeg,
and uploads & schedules it on YouTube using OAuth refresh token credentials.
"""
import os, sys, json, time
from datetime import datetime, timezone, timedelta
from pathlib import Path

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

sys.path.insert(0, str(Path(__file__).parent))
from youtube_upload import upload_video, get_authenticated_service
from catalog import TOPICS
from generate_topic_project import create_project_for_topic, render_project, CUSTOM_KIT_MAP

QUEUE_FILE = Path("queue.json")
STATE_FILE = Path("strategy_state.json")
MIN_FUTURE_BUFFER = 7  # 7 slots = 7 full days ahead (1 peak Short per day)

# Flagship Top-Performing Styles (tall-tale 1,035 | inside-out-architectural 553 avg | deep-dive 287 avg)
STYLE_ROTATION = [
    "deep-dive",
    "tall-tale",
    "inside-out-architectural",
]

# High-performing human-body & extreme-survival priority IDs
PRIORITY_BODY_SURVIVAL_IDS = [
    "swallow-button-battery",
    "drink-six-liters-water",
    "eat-ghost-pepper-capsaicin",
    "crack-neck-risk",
    "venom-inside-bloodstream",
    "struck-by-lightning",
    "anesthesia-brain-shutdown",
    "loud-jet-tears-eardrum",
    "hold-breath-until-blackout",
    "upside-down-24-hours",
    "no-water-4-days",
    "never-blink-24-hours",
    "liquid-nitrogen-touch",
    "freezer-minus-40-body",
    "breathe-pure-oxygen",
    "falling-elevator-jump",
    "triple-gravity-earth",
    "inside-300mph-tornado",
    "nuclear-blast-close",
    "submarine-implosion-depth",
]

def _get_active_style_rotation():
    if STATE_FILE.exists():
        try:
            st = json.loads(STATE_FILE.read_text(encoding="utf-8"))
            m = st.get("active_method")
            pref = st.get("method_styles", {}).get(m)
            if pref:
                return [pref] + [s for s in STYLE_ROTATION if s != pref]
        except Exception:
            pass
    return STYLE_ROTATION

# 1 peak global daily slot: 14:00 UTC (07:30 PM IST / 09:00 AM EST / 02:00 PM GMT)
# Gives every Short an uncontested 24-hour Shorts Shelf test window without self-competition.
DAILY_SLOTS = [
    (14, 0),
]

def get_next_slot(latest_str):
    now = datetime.now(timezone.utc)
    if not latest_str:
        # Pick the next upcoming daily slot at least 20 mins from now
        for day_offset in range(0, 3):
            target_date = now.date() + timedelta(days=day_offset)
            for h, m in DAILY_SLOTS:
                cand = datetime(target_date.year, target_date.month, target_date.day, h, m, tzinfo=timezone.utc)
                if cand > now + timedelta(minutes=20):
                    return cand.strftime('%Y-%m-%dT%H:%M:%SZ')

    dt = datetime.fromisoformat(latest_str.replace('Z', '+00:00'))
    curr_h, curr_m = dt.hour, dt.minute

    # Find the next slot on the same day
    for h, m in DAILY_SLOTS:
        if (h > curr_h) or (h == curr_h and m > curr_m):
            next_dt = dt.replace(hour=h, minute=m, second=0, microsecond=0)
            if next_dt > now + timedelta(minutes=20):
                return next_dt.strftime('%Y-%m-%dT%H:%M:%SZ')

    # Otherwise roll over to first future slot
    first_h, first_m = DAILY_SLOTS[0]
    next_dt = (dt + timedelta(days=1)).replace(hour=first_h, minute=first_m, second=0, microsecond=0)
    while next_dt <= now + timedelta(minutes=20):
        next_dt += timedelta(days=1)
    return next_dt.strftime('%Y-%m-%dT%H:%M:%SZ')

def fetch_channel_existing():
    """Fetch recent titles and scheduled slots from YouTube to prevent duplicate uploads."""
    titles, slots = {}, {}
    try:
        yt = get_authenticated_service()
        ch = yt.channels().list(part="contentDetails", mine=True).execute()
        items = ch.get("items", [])
        if not items:
            return titles, slots
        upl = items[0]["contentDetails"]["relatedPlaylists"]["uploads"]
        pl = yt.playlistItems().list(part="contentDetails", playlistId=upl, maxResults=50).execute()
        vids = [x["contentDetails"]["videoId"] for x in pl.get("items", [])]
        if not vids:
            return titles, slots
        det = yt.videos().list(part="snippet,status", id=",".join(vids)).execute()
        for v in det.get("items", []):
            vid = v["id"]
            t = v.get("snippet", {}).get("title", "").strip().lower()
            if t and t not in titles:
                titles[t] = vid
            pat = v.get("status", {}).get("publishAt")
            if pat and pat not in slots:
                slots[pat] = vid
    except Exception as e:
        print(f"Warning: could not fetch existing YouTube videos ({e})")
    return titles, slots


def main():
    run_start_mono = time.monotonic()
    max_run_minutes = float(os.environ.get("MAX_RUN_MINUTES", "36"))
    if not QUEUE_FILE.exists():
        print("No queue.json found. Creating new queue...")
        queue = []
    else:
        with open(QUEUE_FILE, "r", encoding="utf-8") as f:
            queue = json.load(f)

    now_utc = datetime.now(timezone.utc)
    print(f"Current UTC time: {now_utc.isoformat()}")

    future_scheduled = [
        x for x in queue
        if x.get("publish_at") and datetime.fromisoformat(x["publish_at"].replace("Z", "+00:00")) > now_utc
    ]
    latest_slot = max((x["publish_at"] for x in future_scheduled), default=None)

    # 1. Separate daily YouTube API quota cap (6/day) from per-run render cap (default 2/run to beat 55m GH timeout)
    daily_upload_cap = int(os.environ.get("DAILY_UPLOAD_CAP", "6"))
    max_per_run = int(os.environ.get("MAX_UPLOADS_PER_RUN", "2"))

    # Daily quota-window guard: YouTube API quota resets at 08:00 UTC (midnight PST).
    reset_today = now_utc.replace(hour=8, minute=0, second=0, microsecond=0)
    last_reset_utc = reset_today if now_utc >= reset_today else (reset_today - timedelta(days=1))
    uploaded_today = sum(
        1 for x in queue
        if x.get("uploaded_at") and datetime.fromisoformat(x["uploaded_at"].replace("Z", "+00:00")) >= last_reset_utc
    )
    remaining_today = max(0, daily_upload_cap - uploaded_today)
    print(f"Uploads since last 08:00 UTC reset ({last_reset_utc.strftime('%Y-%m-%d %H:%MZ')}): {uploaded_today}/{daily_upload_cap}")
    if remaining_today == 0:
        print("Daily quota batch already completed for this quota day. Exiting cleanly.")
        return

    existing_titles, existing_slots = fetch_channel_existing()
    print(f"Channel guard loaded {len(existing_titles)} unique titles and {len(existing_slots)} scheduled slots from YouTube.")

    def _ready_priority_key(x):
        is_long = 1 if (x.get("format") == "long" or x.get("style") == "deep-dive-long") else 0
        tid = x.get("id", "")
        prio = PRIORITY_BODY_SURVIVAL_IDS.index(tid) if tid in PRIORITY_BODY_SURVIVAL_IDS else 999
        return (is_long, prio, x.get("publish_at") or "9999")

    ready_items = sorted([x for x in queue if x.get("status") == "ready"], key=_ready_priority_key)
    if ready_items:
        uploaded_count = 0
        target_batch = ready_items[:min(remaining_today, max_per_run)]
        for ready_item in target_batch:
            elapsed_min = (time.monotonic() - run_start_mono) / 60.0
            if elapsed_min >= max_run_minutes:
                print(f"\nSoft time budget reached ({elapsed_min:.1f}/{max_run_minutes:.1f}m); exiting cleanly so queue.json pushes before timeout.")
                break

            publish_at = ready_item.get("publish_at")
            if not publish_at or datetime.fromisoformat(publish_at.replace("Z", "+00:00")) <= now_utc + timedelta(minutes=20):
                publish_at = get_next_slot(latest_slot)

            norm_title = ready_item["title"].strip().lower()
            existing_vid = existing_titles.get(norm_title) or (existing_slots.get(publish_at) if publish_at else None)
            if existing_vid:
                print(f"\n[DUPLICATE GUARD] '{ready_item['title']}' / slot {publish_at} already on YouTube (https://youtu.be/{existing_vid}). Syncing queue.json and skipping upload.")
                ready_item["status"] = "scheduled" if publish_at else "uploaded"
                ready_item["publish_at"] = publish_at
                ready_item["youtube_url"] = f"https://youtu.be/{existing_vid}"
                latest_slot = max(latest_slot, publish_at) if latest_slot else publish_at
                with open(QUEUE_FILE, "w", encoding="utf-8") as f:
                    json.dump(queue, f, indent=2)
                continue

            print(f"\n[{uploaded_count + 1}/{len(target_batch)}] Processing ready bespoke item: {ready_item['id']} ('{ready_item['title']}')")
            folder = Path(ready_item["folder"])
            video_path = Path(ready_item["video_file"])
            if not video_path.exists():
                if not (folder / "generate_audio.py").exists():
                    match = next((t for t in TOPICS if t.get("id") == ready_item["id"]), None)
                    if match:
                        print(f"Generating missing project folder for '{ready_item['id']}' using upgraded 3-stage renderer...")
                        create_project_for_topic(match, style=ready_item.get("style", "deep-dive"), force=True)
                    else:
                        print(f"[SKIP] Missing source folder '{folder}' and topic '{ready_item['id']}' not in catalog.")
                        ready_item["status"] = "missing_source"
                        with open(QUEUE_FILE, "w", encoding="utf-8") as f:
                            json.dump(queue, f, indent=2)
                        continue
                render_project(folder, ready_item["id"])

            thumb_file = folder / "thumbnail.jpg"
            if not thumb_file.exists() and video_path.exists():
                try:
                    from generate_thumbnail import create_thumbnail_for_project
                    thumb_file = create_thumbnail_for_project(folder, ready_item["id"], video_path)
                except Exception as e:
                    print(f"Thumbnail generation warning: {e}")

            try:
                video_id = upload_video(
                    file_path=str(video_path),
                    title=ready_item["title"],
                    description=ready_item["description"],
                    tags=ready_item.get("tags", []),
                    privacy="private" if publish_at else "public",
                    publish_at=publish_at,
                    thumbnail_path=str(thumb_file) if thumb_file and thumb_file.exists() else None
                )
            except Exception as e:
                err_msg = str(e)
                print(f"! Upload paused at {ready_item['id']}: {err_msg}")
                if "quotaExceeded" in err_msg or "uploadLimitExceeded" in err_msg or "exceeded" in err_msg.lower():
                    print("Daily YouTube quota/upload cap reached; keeping remaining items 'ready' for tomorrow's run.")
                    break
                raise

            ready_item["status"] = "scheduled" if publish_at else "uploaded"
            ready_item["publish_at"] = publish_at
            ready_item["uploaded_at"] = datetime.now(timezone.utc).isoformat()
            ready_item["youtube_url"] = f"https://youtu.be/{video_id}"
            if thumb_file and thumb_file.exists():
                ready_item["thumbnail"] = f"videos/{ready_item['id']}/thumbnail.jpg"
            latest_slot = max(latest_slot, publish_at) if latest_slot else publish_at
            with open(QUEUE_FILE, "w", encoding="utf-8") as f:
                json.dump(queue, f, indent=2)
            uploaded_count += 1
            print(f"✓ Scheduled ready item -> https://youtu.be/{video_id} at {publish_at}")

        print(f"\nBatch complete: uploaded {uploaded_count} video(s). Remaining ready: {sum(1 for x in queue if x.get('status') == 'ready')}")
        return

    # 2. Check future scheduled items
    print(f"Future scheduled videos count: {len(future_scheduled)}")
    for item in future_scheduled:
        print(f"  • {item['publish_at']}: {item['title']} ({item.get('youtube_url', 'N/A')})")

    # Guard: NEVER fall back to generic template placeholders if a topic lacks a bespoke kit
    existing_ids = {x["id"] for x in queue}
    available_topics = [
        t for t in TOPICS
        if t["id"] not in existing_ids
        and (t["id"] in CUSTOM_KIT_MAP or (Path("videos") / t["id"] / "src" / "shots.js").exists())
    ]

    if not available_topics:
        print("No pre-built bespoke topics or 'ready' queue items left. Skipping to avoid generic fallback visuals.")
        return

    if len(future_scheduled) < MIN_FUTURE_BUFFER:
        target_slot = get_next_slot(latest_slot)
        active_rotation = _get_active_style_rotation()
        retry_count = 0
        for next_topic in available_topics:
            assigned_style = next_topic.get("style", active_rotation[len(queue) % len(active_rotation)])
            print(f"\n==========================================")
            print(f"AUTONOMOUS GENERATION INITIATED ON GIT SERVER")
            print(f"Topic: {next_topic['title']} (ID: {next_topic['id']})")
            print(f"Visual Style: {assigned_style.upper()} (Daily Rotation)")
            print(f"Scheduling Target Slot: {target_slot} (Rolling 2-Day Buffer)")
            print(f"==========================================\n")

            try:
                # Create project files with assigned rotating style
                project_dir = create_project_for_topic(next_topic, style=assigned_style)

                # Render video
                video_file = render_project(project_dir, next_topic["id"])

                # Locate or generate thumbnail
                thumb_file = project_dir / "thumbnail.jpg"
                if not thumb_file.exists():
                    try:
                        from generate_thumbnail import create_thumbnail_for_project
                        thumb_file = create_thumbnail_for_project(project_dir, next_topic["id"], video_file)
                    except Exception as e:
                        print(f"Thumbnail generation warning: {e}")

                # Upload and schedule on YouTube
                print(f"Uploading to YouTube and scheduling for {target_slot}...")
                video_id = upload_video(
                    file_path=str(video_file),
                    title=next_topic["title"],
                    description=next_topic["description"],
                    tags=next_topic["tags"],
                    privacy="private",
                    publish_at=target_slot,
                    thumbnail_path=str(thumb_file) if thumb_file and thumb_file.exists() else None
                )

                # Record in queue.json with style tag
                queue_entry = {
                    "id": next_topic["id"],
                    "style": assigned_style,
                    "folder": f"videos/{next_topic['id']}",
                    "video_file": f"videos/{next_topic['id']}/renders/{next_topic['id']}.mp4",
                    "thumbnail": f"videos/{next_topic['id']}/thumbnail.jpg" if thumb_file and thumb_file.exists() else None,
                    "title": next_topic["title"],
                    "description": next_topic["description"],
                    "tags": next_topic["tags"],
                    "status": "scheduled",
                    "youtube_url": f"https://youtu.be/{video_id}",
                    "publish_at": target_slot,
                    "uploaded_at": datetime.now(timezone.utc).isoformat()
                }
                queue.append(queue_entry)

                with open(QUEUE_FILE, "w", encoding="utf-8") as f:
                    json.dump(queue, f, indent=2)

                print(f"\nSUCCESS! Scheduled video on YouTube: https://youtu.be/{video_id} at {target_slot}\n")
                break # Successfully scheduled next slot
            except Exception as e:
                print(f"[SKIP] Model/topic '{next_topic['id']}' not available or failed ({e}). Skipping to next...")
                retry_count += 1
                if retry_count >= 2:
                    print("Reached maximum retry attempts for this scheduled run. Exiting to avoid timeout.")
                    raise e
                continue

if __name__ == "__main__":
    main()
