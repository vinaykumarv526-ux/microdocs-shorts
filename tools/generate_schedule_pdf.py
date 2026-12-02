"""Generate a clean 3-Week (21-Day, 42-Slot) YouTube Shorts Upload Schedule PDF."""
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

sys.path.insert(0, str(Path(__file__).parent))
import catalog
from generate_topic_project import CUSTOM_KIT_MAP

IST = timezone(timedelta(hours=5, minutes=30))
EST = timezone(timedelta(hours=-5))

OUT_PDF = Path("MicroDocs_3_Week_Upload_Schedule.pdf")


def clean_title(title: str) -> str:
    title = title.replace("¢", " cents")
    cleaned = title.encode("ascii", "ignore").decode("ascii")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def build_slots(start_utc: datetime, total_slots: int = 42):
    slots = []
    cur_date = start_utc.date()
    # Two daily slots in UTC order: 16:30 UTC (10:00 PM IST), 23:30 UTC (05:00 AM IST next day)
    # Since start_utc is 2026-12-02T23:30:00Z, start right there
    cand = start_utc
    while len(slots) < total_slots:
        slots.append(cand)
        if cand.hour == 16:
            cand = cand.replace(hour=23, minute=30)
        else:
            cand = (cand + timedelta(days=1)).replace(hour=16, minute=30)
    return slots


def main():
    with open("queue.json", "r", encoding="utf-8") as f:
        queue = json.load(f)

    q_map = {x["id"]: x for x in queue}

    # Future scheduled items starting Dec 2 23:30 UTC
    start_utc = datetime(2026, 12, 2, 23, 30, tzinfo=timezone.utc)
    scheduled_items = sorted(
        [
            x
            for x in queue
            if x.get("status") == "scheduled"
            and x.get("publish_at")
            and datetime.fromisoformat(x["publish_at"].replace("Z", "+00:00")) >= start_utc
        ],
        key=lambda x: x["publish_at"],
    )
    ready_items = [x for x in queue if x.get("status") == "ready"]
    upcoming_topics = [t for t in catalog.TOPICS if t["id"] not in q_map]

    slots_utc = build_slots(start_utc, total_slots=42)

    # Map items to slots cleanly
    ordered_entries = []
    for item in scheduled_items:
        ordered_entries.append(
            {
                "id": item["id"],
                "title": item["title"],
                "status": "Scheduled",
                "url": item.get("youtube_url", ""),
                "kit": CUSTOM_KIT_MAP.get(item["id"], ("Custom", ""))[0],
                "publish_utc": datetime.fromisoformat(item["publish_at"].replace("Z", "+00:00")),
            }
        )

    used_count = len(ordered_entries)
    remaining_items = []
    for ready_idx, item in enumerate(ready_items):
        upload_day = 2 + (ready_idx // 6)
        upload_utc = datetime(2026, 12, 3, 9, 0, tzinfo=timezone.utc) + timedelta(days=ready_idx // 6)
        remaining_items.append(
            {
                "id": item["id"],
                "title": item["title"],
                "status": f"Ready (Day {upload_day})",
                "url": f"Upload {upload_utc.strftime('%b %d')} 09:00 Z",
                "kit": CUSTOM_KIT_MAP.get(item["id"], ("Custom", ""))[0],
                "upload_utc": upload_utc,
                "publish_utc": datetime.fromisoformat(item["publish_at"].replace("Z", "+00:00")) if item.get("publish_at") else None,
            }
        )
    for t in upcoming_topics:
        has_kit = t["id"] in CUSTOM_KIT_MAP
        remaining_items.append(
            {
                "id": t["id"],
                "title": t["title"],
                "status": "Needs Bespoke Kit" if not has_kit else "Ready (Kit)",
                "url": "Pending Kit + Render",
                "kit": CUSTOM_KIT_MAP[t["id"]][0] if has_kit else "To Build",
            }
        )

    for idx in range(used_count, len(slots_utc)):
        entry = remaining_items[idx - used_count]
        if not entry.get("publish_utc"):
            entry["publish_utc"] = slots_utc[idx]
        ordered_entries.append(entry)

    # Build PDF
    doc = SimpleDocTemplate(
        str(OUT_PDF),
        pagesize=landscape(A4),
        leftMargin=10 * mm,
        rightMargin=10 * mm,
        topMargin=9 * mm,
        bottomMargin=9 * mm,
        title="MicroDocs Official - 3-Week Upload & Publishing Schedule",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "DocTitle",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=15,
        leading=18,
        textColor=colors.HexColor("#0F172A"),
        spaceAfter=2,
    )
    subtitle_style = ParagraphStyle(
        "DocSub",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#475569"),
        spaceAfter=5,
    )
    week_style = ParagraphStyle(
        "WeekHeader",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=11,
        leading=14,
        textColor=colors.HexColor("#0284C7"),
        spaceBefore=3,
        spaceAfter=3,
    )
    cell_style = ParagraphStyle(
        "CellText",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.4,
        leading=9.2,
        textColor=colors.HexColor("#0F172A"),
    )
    cell_bold = ParagraphStyle(
        "CellBold",
        parent=cell_style,
        fontName="Helvetica-Bold",
    )
    cell_mono = ParagraphStyle(
        "CellMono",
        parent=cell_style,
        fontName="Helvetica",
        fontSize=7.0,
        leading=8.8,
        textColor=colors.HexColor("#334155"),
    )
    note_style = ParagraphStyle(
        "NoteStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=7.8,
        leading=10.5,
        textColor=colors.HexColor("#334155"),
    )

    elements = []
    elements.append(Paragraph("MicroDocs Official (@MicroDocsOfficial) — 3-Week Upload & Publishing Schedule", title_style))
    elements.append(
        Paragraph(
            "21 Days | 42 Shorts (2 Videos/Day) | Daily Slots: 05:00 AM IST (23:30 UTC / 06:30 PM EST) & 10:00 PM IST (16:30 UTC / 11:30 AM EST) | Style: Inside Out 2D Architectural",
            subtitle_style,
        )
    )

    # Summary bar table
    summary_data = [
        [
            Paragraph("<b>Window:</b> Dec 03 – Dec 23, 2026 (IST)", cell_style),
            Paragraph("<b>Publish Pace:</b> 2 Shorts/Day (42 Total)", cell_style),
            Paragraph("<b>Slot 1:</b> 05:00 AM IST (23:30 UTC / 06:30 PM EST)", cell_style),
            Paragraph("<b>Slot 2:</b> 10:00 PM IST (16:30 UTC / 11:30 AM EST)", cell_style),
            Paragraph("<b>Upload Cron:</b> 6/Day @ 09:00 UTC (Done Day 7)", cell_style),
        ]
    ]
    sum_table = Table(summary_data, colWidths=[46 * mm, 46 * mm, 64 * mm, 64 * mm, 56 * mm])
    sum_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F1F5F9")),
                ("BOX", (0, 0), (-1, -1), 0.75, colors.HexColor("#CBD5E1")),
                ("INNERGRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
                ("TOPPADDING", (0, 0), (-1, -1), 3),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    elements.append(sum_table)
    elements.append(Spacer(1, 2 * mm))

    col_widths = [9 * mm, 37 * mm, 34 * mm, 24 * mm, 39 * mm, 67 * mm, 29 * mm, 37 * mm]
    headers = ["#", "Publish Time (IST)", "Publish (UTC / EST)", "Upload Batch", "Topic ID", "Video Title", "Status", "YouTube URL / Pipeline"]

    for week_idx in range(3):
        start_i = week_idx * 14
        end_i = start_i + 14
        week_slice = ordered_entries[start_i:end_i]
        w_start_ist = week_slice[0]["publish_utc"].astimezone(IST).strftime("%b %d")
        w_end_ist = week_slice[-1]["publish_utc"].astimezone(IST).strftime("%b %d, %Y")

        if week_idx > 0:
            elements.append(PageBreak())

        elements.append(Paragraph(f"Week {week_idx + 1}: {w_start_ist} – {w_end_ist} (Slots {start_i + 1}–{end_i})", week_style))

        rows = [[Paragraph(f"<b>{h}</b>", ParagraphStyle("Hdr", parent=cell_bold, textColor=colors.white, fontSize=7.4)) for h in headers]]
        table_styles = [
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0F172A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("BOX", (0, 0), (-1, -1), 0.75, colors.HexColor("#CBD5E1")),
            ("INNERGRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#E2E8F0")),
            ("TOPPADDING", (0, 0), (-1, -1), 2.5),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5),
            ("LEFTPADDING", (0, 0), (-1, -1), 3.5),
            ("RIGHTPADDING", (0, 0), (-1, -1), 3.5),
        ]

        for r_i, item in enumerate(week_slice, start=1):
            global_num = start_i + r_i
            pub_utc = item["publish_utc"]
            pub_ist = pub_utc.astimezone(IST)
            pub_est = pub_utc.astimezone(EST)
            cron_utc = pub_utc - timedelta(hours=1)

            ist_str = pub_ist.strftime("%a %b %d · %I:%M %p")
            utc_str = pub_utc.strftime("%Y-%m-%d %H:%M Z") + "\n" + pub_est.strftime("(%b %d %I:%M %p EST)")
            status = item["status"]
            if item.get("upload_utc"):
                cron_str = item["upload_utc"].strftime("%b %d 09:00 Z")
            elif status == "Scheduled":
                cron_str = "Day 1 (Uploaded)"
            else:
                cron_str = (pub_utc - timedelta(hours=1)).strftime("%b %d %H:%M Z")

            if status == "Scheduled":
                status_color = "#047857"
                bg_badge = "#D1FAE5"
            elif status.startswith("Ready"):
                status_color = "#0369A1"
                bg_badge = "#E0F2FE"
            else:
                status_color = "#B45309"
                bg_badge = "#FEF3C7"

            rows.append(
                [
                    Paragraph(str(global_num), cell_bold),
                    Paragraph(ist_str, cell_bold),
                    Paragraph(utc_str.replace("\n", "<br/>"), cell_mono),
                    Paragraph(cron_str, cell_mono),
                    Paragraph(item["id"], cell_mono),
                    Paragraph(clean_title(item["title"]), cell_style),
                    Paragraph(f"<font color='{status_color}'><b>{status}</b></font>", cell_style),
                    Paragraph(item["url"], cell_mono),
                ]
            )

            if r_i % 2 == 0:
                table_styles.append(("BACKGROUND", (0, r_i), (-1, r_i), colors.HexColor("#F8FAFC")))
            table_styles.append(("BACKGROUND", (6, r_i), (6, r_i), colors.HexColor(bg_badge)))

        t = Table(rows, colWidths=col_widths, repeatRows=1)
        t.setStyle(TableStyle(table_styles))
        elements.append(t)
        elements.append(Spacer(1, 3 * mm))

        if week_idx == 2:
            elements.append(
                Paragraph(
                    "<b>7-Day Completion Plan (All 42 Videos Have Bespoke Visual Kits):</b> Slots 1–6 uploaded on Day 1 (Dec 02–03). Daily GitHub Actions cron at 09:00 UTC (01:00 AM PST / 02:30 PM IST) uploads 6 ready bespoke shorts per day across Days 2–7 (Dec 03–08), completing all 42 scheduled YouTube Shorts for the full 3-week horizon by Day 7.",
                    note_style,
                )
            )

    doc.build(elements)
    print(f"Generated {OUT_PDF.resolve()} ({OUT_PDF.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
