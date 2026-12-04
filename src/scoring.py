"""Virality scoring.

Raw view counts lie: 200k views is a flop for a 5M-follower account and a
monster hit for a 3k-follower one. So we score each post against its own
creator's baseline and blend in reach, engagement and speed.
"""
from __future__ import annotations

import math
from collections import defaultdict
from statistics import median

from .models import Post


def _performance(p: Post) -> float:
    """The number we compare against the baseline: views for reels, interactions otherwise."""
    return p.views if p.views else p.interactions


def score(posts: list[Post]) -> list[Post]:
    by_owner: dict[str, list[Post]] = defaultdict(list)
    for p in posts:
        by_owner[p.owner].append(p)

    pool_median = median([_performance(p) for p in posts]) if posts else 1

    for owner, items in by_owner.items():
        # Need a few posts to trust a creator baseline; otherwise fall back to the pool.
        baseline = median([_performance(p) for p in items]) if len(items) >= 4 else pool_median
        baseline = max(baseline, 1)
        for p in items:
            perf = _performance(p)
            p.outlier_score = round(perf / baseline, 2)
            p.reach_ratio = round(perf / p.owner_followers, 3) if p.owner_followers else 0.0
            denom = p.views or (p.owner_followers or 0)
            p.engagement_rate = round(p.interactions / denom, 4) if denom else 0.0
            p.velocity = round(p.interactions / p.age_hours, 1)

    for p in posts:
        # Log-scale so one monster outlier doesn't dwarf everything; weights are easy to tune.
        p.virality = round(
            3.0 * math.log1p(p.outlier_score)
            + 2.0 * math.log1p(p.reach_ratio * 10)
            + 1.5 * math.log1p(p.engagement_rate * 100)
            + 1.0 * math.log1p(p.velocity / 100),
            2,
        )
    return posts


def pick_viral(posts: list[Post], cfg: dict, seen: set[str]) -> list[Post]:
    s = cfg["scoring"]
    candidates = [
        p for p in posts
        if p.shortcode not in seen
        and _performance(p) >= (s["min_views"] if p.views else s["min_views"] // 20)
        and p.outlier_score >= s["min_outlier_score"]
    ]
    candidates.sort(key=lambda p: p.virality, reverse=True)

    # Max 2 picks per creator so one account doesn't take over the digest.
    picked, per_owner = [], defaultdict(int)
    for p in candidates:
        if per_owner[p.owner] < 2:
            picked.append(p)
            per_owner[p.owner] += 1
        if len(picked) >= s["top_n"]:
            break
    return picked
