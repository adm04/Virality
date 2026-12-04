from __future__ import annotations

from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone
from typing import Optional


@dataclass
class Post:
    """One Instagram post or reel, normalised from Apify output."""

    id: str
    shortcode: str
    url: str
    owner: str
    kind: str                      # "reel" | "post" | "carousel"
    caption: str
    hashtags: list[str]
    likes: int
    comments: int
    views: int                     # 0 for image posts
    timestamp: datetime
    thumbnail: str = ""
    duration_sec: float = 0.0
    audio: str = ""
    transcript: str = ""
    source: str = ""               # "account" | "hashtag:<tag>"
    owner_followers: Optional[int] = None

    # filled in by scoring
    outlier_score: float = 0.0
    reach_ratio: float = 0.0
    engagement_rate: float = 0.0
    velocity: float = 0.0          # interactions per hour since posting
    virality: float = 0.0

    @property
    def age_hours(self) -> float:
        return max((datetime.now(timezone.utc) - self.timestamp).total_seconds() / 3600, 1)

    @property
    def interactions(self) -> int:
        return self.likes + self.comments

    def to_dict(self) -> dict:
        d = asdict(self)
        d["timestamp"] = self.timestamp.isoformat()
        return d
