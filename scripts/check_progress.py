#!/usr/bin/env python3
"""
Analyze weekly learning progress from exported Borgo Magico Google Sheets analytics (.xlsx).
Outputs JSON summary matching Yumo's Isola di Carta analytics pipeline.

Usage:
  python3 scripts/check_progress.py /path/to/analytics.xlsx [--threshold 80]
"""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path

import openpyxl

SUBJECTS = ("matematica", "logica", "scienze", "arte")
GRADE3_TOTAL = 48


def as_bool(v) -> bool:
    if isinstance(v, bool):
        return v
    if isinstance(v, (int, float)):
        return v != 0
    if isinstance(v, str):
        return v.strip().lower() in {"true", "1", "yes", "si", "sì"}
    return False


def parse_dt(v):
    if isinstance(v, datetime):
        return v if v.tzinfo else v.replace(tzinfo=timezone.utc)
    if not v:
        return None
    try:
        return datetime.fromisoformat(str(v).replace("Z", "+00:00"))
    except ValueError:
        return None


def read_sheet_dicts(wb, sheet_name: str) -> list[dict]:
    if sheet_name not in wb.sheetnames:
        return []
    ws = wb[sheet_name]
    rows = ws.iter_rows(values_only=True)
    header = next(rows, None)
    if not header:
        return []
    keys = [str(c).strip() if c is not None else "" for c in header]
    out = []
    for row in rows:
        if not row or all(c is None or c == "" for c in row):
            continue
        out.append({keys[i]: row[i] for i in range(len(keys)) if keys[i]})
    return out


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("xlsx_path", type=Path)
    parser.add_argument("--threshold", type=float, default=80.0)
    args = parser.parse_args()

    wb = openpyxl.load_workbook(args.xlsx_path, data_only=True, read_only=True)
    attempts = read_sheet_dicts(wb, "Attempts")
    creations = read_sheet_dicts(wb, "Creations")
    wb.close()

    now = datetime.now(timezone.utc)
    week_start = now - timedelta(days=7)

    tw_attempts = [a for a in attempts if (d := parse_dt(a.get("timestamp"))) and d >= week_start]
    unique_g3 = {str(a.get("lessonId")) for a in attempts if int(a.get("grade") or 3) == 3 and a.get("lessonId")}
    pct = round(len(unique_g3) / GRADE3_TOTAL * 100, 1)

    sub_buckets: dict[str, list[dict]] = defaultdict(list)
    subj_stats: dict[str, dict] = {}
    for s in SUBJECTS:
        rows = [a for a in attempts if str(a.get("subject") or "").lower() == s]
        ft = sum(1 for r in rows if as_bool(r.get("firstTrySuccess")))
        zh = sum(1 for r in rows if as_bool(r.get("usedChineseHint")))
        subj_stats[s] = {
            "attempts": len(rows),
            "firstTryRatePct": round(ft / len(rows) * 100, 1) if rows else 0.0,
            "italianIndependencePct": round((len(rows) - zh) / len(rows) * 100, 1) if rows else 0.0,
        }
    for a in attempts:
        k = str(a.get("subSkill") or "").strip()
        if k:
            sub_buckets[k].append(a)

    weak = []
    for k, items in sub_buckets.items():
        ft = sum(1 for r in items if as_bool(r.get("firstTrySuccess")))
        weak.append({"subSkill": k, "attempts": len(items), "firstTryRatePct": round(ft / len(items) * 100, 1)})
    weak.sort(key=lambda x: (x["firstTryRatePct"], -x["attempts"]))

    indep_tw = (
        round(sum(1 for a in tw_attempts if not as_bool(a.get("usedChineseHint"))) / len(tw_attempts) * 100, 1)
        if tw_attempts
        else 0.0
    )

    print(json.dumps({
        "activeSeason": 1,
        "grade3Completed": len(unique_g3),
        "grade3Total": GRADE3_TOTAL,
        "seasonCompletionPct": pct,
        "needsNewSeason": pct >= args.threshold,
        "thisWeekAttempts": len(tw_attempts),
        "thisWeekItalianIndependencePct": indep_tw,
        "creationsCount": len(creations),
        "subjectStats": subj_stats,
        "weakSubSkills": weak[:3],
    }, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
