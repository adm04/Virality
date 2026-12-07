"""Remembers which posts were already sent so you never get the same pick twice."""
from __future__ import annotations

import json
from datetime import datetime, timezone, timedelta
from pathlib import Path

KEEP_DAYS = 30


def load_seen(path: Path) -> dict[str, str]:
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8") or "{}")
    cutoff = (datetime.now(timezone.utc) - timedelta(days=KEEP_DAYS)).isoformat()
    return {k: v for k, v in data.items() if v >= cutoff}


def save_seen(path: Path, seen: dict[str, str], new_ids: list[str]) -> None:
    now = datetime.now(timezone.utc).isoformat()
    seen.update({i: now for i in new_ids})
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(seen, indent=2, sort_keys=True), encoding="utf-8")
