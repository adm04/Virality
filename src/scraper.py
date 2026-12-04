"""Pulls posts/reels from Instagram via Apify actors (no Instagram login needed)."""
from __future__ import annotations

import json
import logging
from datetime import datetime, timezone, timedelta
from pathlib import Path

import requests

from .models import Post

log = logging.getLogger(__name__)

APIFY_BASE = "https://api.apify.com/v2/acts/{actor}/run-sync-get-dataset-items"
ACTOR_POSTS = "apify~instagram-scraper"
ACTOR_HASHTAG = "apify~instagram-hashtag-scraper"
ACTOR_PROFILE = "apify~instagram-profile-scraper"
TIMEOUT = 300  # Apify sync runs can take a few minutes


class ApifyClient:
    def __init__(self, token: str):
        self.token = token

    def run(self, actor: str, payload: dict) -> list[dict]:
        url = APIFY_BASE.format(actor=actor)
        log.info("Apify %s ← %s", actor, json.dumps(payload)[:200])
        r = requests.post(url, params={"token": self.token}, json=payload, timeout=TIMEOUT)
        if r.status_code >= 400:
            raise RuntimeError(f"Apify {actor} failed [{r.status_code}]: {r.text[:300]}")
        items = r.json()
        log.info("Apify %s → %d items", actor, len(items))
        return items


# ── normalisation ────────────────────────────────────────────

def _parse_ts(value) -> datetime:
    if not value:
        return datetime.now(timezone.utc)
    if isinstance(value, (int, float)):
        # If timestamp is in milliseconds (13 digits), convert to seconds
        ts = value / 1000.0 if value > 1e11 else value
        return datetime.fromtimestamp(ts, tz=timezone.utc)
    try:
        return datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except (ValueError, TypeError):
        return datetime.now(timezone.utc)


def _kind(item: dict) -> str:
    t = str(item.get("type") or "").lower()
    product = str(item.get("productType") or "").lower()
    if t == "video" or product in ("clips", "reels") or item.get("isVideo"):
        return "reel"
    if t in ("sidecar", "carousel"):
        return "carousel"
    return "post"


def normalise(item: dict, source: str) -> Post | None:
    if not isinstance(item, dict) or item.get("error"):
        return None

    shortcode = item.get("shortCode") or item.get("code") or item.get("shortcode")
    if not shortcode:
        return None

    owner = item.get("ownerUsername") or item.get("username") or ""
    if not owner and isinstance(item.get("owner"), dict):
        owner = item["owner"].get("username") or ""

    views = (
        item.get("videoPlayCount")
        or item.get("videoViewCount")
        or item.get("playsCount")
        or item.get("playCount")
        or item.get("viewCount")
        or item.get("viewsCount")
        or 0
    )

    likes_val = item.get("likesCount") if item.get("likesCount") is not None else item.get("likeCount", 0)
    try:
        likes = int(likes_val or 0)
    except (ValueError, TypeError):
        likes = 0

    comments_val = item.get("commentsCount") if item.get("commentsCount") is not None else item.get("commentCount", 0)
    try:
        comments = int(comments_val or 0)
    except (ValueError, TypeError):
        comments = 0

    music = item.get("musicInfo") or {}
    audio_str = ""
    if isinstance(music, dict):
        artist = music.get("artist_name") or music.get("artistName") or ""
        song = music.get("song_name") or music.get("songName") or ""
        audio_str = f"{artist} – {song}".strip(" –")
    elif isinstance(music, str):
        audio_str = music

    thumbnail = (
        item.get("displayUrl")
        or item.get("imageUrl")
        or item.get("thumbnailUrl")
        or item.get("thumbnail")
        or ""
    )
    raw_ts = item.get("timestamp") or item.get("takenAt") or item.get("takenAtTimestamp") or item.get("date")

    return Post(
        id=str(item.get("id") or shortcode),
        shortcode=shortcode,
        url=item.get("url") or f"https://www.instagram.com/p/{shortcode}/",
        owner=str(owner).lower(),
        kind=_kind(item),
        caption=(item.get("caption") or "").strip(),
        hashtags=item.get("hashtags") or [],
        likes=max(likes, 0),                         # Apify uses -1 for hidden likes
        comments=max(comments, 0),
        views=int(views or 0),
        timestamp=_parse_ts(raw_ts),
        thumbnail=thumbnail,
        duration_sec=float(item.get("videoDuration") or 0.0),
        audio=audio_str,
        transcript=item.get("transcript") or "",
        source=source,
    )


# ── public API ───────────────────────────────────────────────

def fetch_posts(cfg: dict, token: str | None, mock_file: Path | None = None) -> list[Post]:
    """Return de-duplicated, age-filtered posts for the configured niche."""
    sc = cfg["scrape"]
    cutoff = datetime.now(timezone.utc) - timedelta(days=sc["max_age_days"])

    if mock_file:
        raw = json.loads(mock_file.read_text(encoding="utf-8"))
        posts = [normalise(i, i.get("_source", "account")) for i in raw]
        followers = {k.lower(): v for k, v in json.loads(
            (mock_file.parent / "sample_followers.json").read_text(encoding="utf-8")).items()}
    else:
        if not token:
            raise SystemExit("APIFY_TOKEN missing. Add it to .env or run with --mock.")
        client = ApifyClient(token)
        posts = []

        if cfg.get("accounts"):
            items = client.run(ACTOR_POSTS, {
                "directUrls": [f"https://www.instagram.com/{a}/" for a in cfg["accounts"]],
                "resultsType": "posts",
                "resultsLimit": sc["posts_per_account"],
                "onlyPostsNewerThan": f"{sc['max_age_days']} days",
                "addParentData": False,
            })
            posts += [normalise(i, "account") for i in items]

        if cfg.get("hashtags"):
            items = client.run(ACTOR_HASHTAG, {
                "hashtags": cfg["hashtags"],
                "resultsLimit": sc["posts_per_hashtag"],
            })
            posts += [normalise(i, f"hashtag:{','.join(cfg['hashtags'])}") for i in items]

        followers = {}
        if sc.get("fetch_follower_counts"):
            owners = sorted({p.owner for p in posts if p and p.owner})
            if owners:
                items = client.run(ACTOR_PROFILE, {"usernames": owners})
                followers = {(i.get("username") or "").lower(): i.get("followersCount")
                             for i in items if i.get("username")}

    allowed = {"reels": {"reel"}, "posts": {"post", "carousel"}}
    kinds = set().union(*(allowed[c] for c in sc["content_types"]))

    unique: dict[str, Post] = {}
    for p in posts:
        if p and p.kind in kinds and p.timestamp >= cutoff:
            p.owner_followers = followers.get(p.owner)
            unique.setdefault(p.shortcode, p)
    log.info("Kept %d posts after filtering", len(unique))
    return list(unique.values())
