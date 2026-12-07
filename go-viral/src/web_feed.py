"""Writes the day's viral picks as JSON for the Vantage dashboard.

The dashboard (repo root) reads go-viral/data/live_feed.json and shows each pick
as a trend card, so field names here follow its trend schema (see app.js).
"""
from __future__ import annotations

import json
import math
from datetime import datetime, timezone
from pathlib import Path

from .models import Post


def _short(n: float) -> str:
    if n >= 1_000_000:
        return f"{n / 1_000_000:.1f}M"
    if n >= 1_000:
        return f"{n / 1_000:.0f}K"
    return str(int(n))


def _ago(hours: float) -> str:
    if hours < 24:
        return f"{int(hours)} hours ago"
    days = int(hours // 24)
    return "1 day ago" if days == 1 else f"{days} days ago"


def _pct(x: float, lo: float, hi: float) -> int:
    """Map a value onto a 0-100 bar, log-scaled between lo and hi."""
    if x <= lo:
        return 5
    return max(5, min(99, round(100 * math.log(x / lo) / math.log(hi / lo))))


def _card(p: Post, a: dict, niche_id: str, niche_name: str) -> dict:
    perf = p.views or p.interactions
    baseline = perf / p.outlier_score if p.outlier_score else perf
    first_line = (p.caption.splitlines() or [""])[0].strip()
    hooks = [h for h in a.get("hooks") or [] if h]
    return {
        "id": f"ig-{p.shortcode}",
        "live": True,
        "source": "go-viral",
        "url": p.url,
        "channel": p.owner,
        "channel_handle": f"@{p.owner}",
        "topic": a.get("summary") or first_line[:90] or f"@{p.owner} {p.kind}",
        "title": hooks[0] if hooks else (first_line[:140] or p.url),
        "niche": niche_id,
        "nicheName": niche_name,
        "platform": "reels" if p.kind == "reel" else "instagram",
        "platformName": "Instagram Reels" if p.kind == "reel" else "Instagram Post",
        "status": "exploding",
        "statusLabel": "LIVE",
        "views": _short(perf),
        "viewsNum": perf,
        "baseline": _short(baseline),
        "growth": f"+{round((p.outlier_score - 1) * 100)}%",
        "outlierMultiplier": f"{p.outlier_score}×",
        "outlierText": f"{p.outlier_score}× above @{p.owner}'s median",
        "outlierScore": min(99, round(p.virality * 6)),
        "virality": p.virality,
        "engagementRate": f"{p.engagement_rate * 100:.1f}%",
        "published": _ago(p.age_hours),
        "thumbnail": p.thumbnail,
        "signals": {
            "momentum": _pct(p.velocity, 1, 20_000),
            "engagement": _pct(p.engagement_rate * 100, 0.5, 30),
            "searchDemand": _pct(p.reach_ratio * 100, 1, 1_000) if p.reach_ratio else 50,
            "freshFactor": max(5, 100 - int(p.age_hours / 24 * 7)),
            "competition": 30,
        },
        "whyTrending": a.get("why_viral") or [],
        "tags": [f"#{t.lstrip('#')}" for t in (p.hashtags or a.get("hashtags") or [])[:4]],
        "brief": {k: a.get(k) for k in (
            "format", "hook_analysis", "twist_angle", "hooks", "script",
            "shot_list", "caption", "audio_tip", "difficulty")},
    }


def write_feed(path: Path, picks: list[Post], analyses: list[dict], cfg: dict,
               total_scanned: int, mock: bool) -> None:
    web = cfg.get("web_feed", {})
    niche_id = web.get("niche_id", "design")
    niche_name = web.get("niche_name", cfg.get("niche", ""))
    feed = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "niche": cfg.get("niche", ""),
        "mock": mock,
        "scanned": total_scanned,
        "trends": [_card(p, a, niche_id, niche_name) for p, a in zip(picks, analyses)],
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(feed, indent=2, ensure_ascii=False), encoding="utf-8")
