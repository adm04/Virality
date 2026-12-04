"""Generates fake Apify-shaped data for --mock runs. Run: python scripts/make_sample_data.py"""
import json
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

random.seed(7)
OUT = Path(__file__).resolve().parent.parent / "data"

creators = {
    "uxdesignmastery": (410_000, 38_000),   # (followers, typical reel views)
    "uiadrian": (95_000, 9_000),
    "designwithtom": (12_000, 2_500),
    "jordanhughesdesign": (180_000, 15_000),
    "figma": (1_200_000, 60_000),
}
captions = [
    "Stop doing this in your portfolio 🚫 (clients notice in 3 seconds)",
    "I redesigned a ₹500 client website into a ₹50,000 one. Here's the process 👇",
    "3 Figma shortcuts that saved me 10 hours this week",
    "POV: the client says 'make the logo bigger' for the 4th time",
    "Before vs after: fixing a checkout page that lost 40% of users",
    "Why your landing page isn't converting (it's not the colours)",
    "The UX law every junior designer ignores",
    "How I price UI/UX projects as a freelancer in 2026",
]
now = datetime.now(timezone.utc)
items = []
for owner, (followers, base) in creators.items():
    for i in range(12):
        is_reel = random.random() < 0.75
        boost = random.choice([1] * 10 + [6, 9]) if i < 6 else 1   # a couple of breakouts
        views = int(base * random.uniform(0.5, 1.6) * boost) if is_reel else 0
        likes = int((views or base) * random.uniform(0.03, 0.09) * (1 if is_reel else boost))
        sc = f"{owner[:3].upper()}{i:02d}x{random.randint(100, 999)}"
        items.append({
            "id": str(random.randint(10**17, 10**18)),
            "shortCode": sc,
            "url": f"https://www.instagram.com/{'reel' if is_reel else 'p'}/{sc}/",
            "type": "Video" if is_reel else random.choice(["Image", "Sidecar"]),
            "productType": "clips" if is_reel else "feed",
            "ownerUsername": owner,
            "caption": random.choice(captions) + " #uxdesign #uidesign #freelance",
            "hashtags": ["uxdesign", "uidesign", "freelance"],
            "likesCount": likes,
            "commentsCount": int(likes * random.uniform(0.02, 0.08)),
            "videoPlayCount": views or None,
            "videoDuration": round(random.uniform(12, 55), 1) if is_reel else None,
            "timestamp": (now - timedelta(hours=random.randint(6, 300))).isoformat().replace("+00:00", "Z"),
            "displayUrl": "",
            "musicInfo": {"artist_name": "Original audio", "song_name": owner} if is_reel else None,
            "_source": "account",
        })

OUT.mkdir(exist_ok=True)
(OUT / "sample_posts.json").write_text(json.dumps(items, indent=2))
(OUT / "sample_followers.json").write_text(json.dumps({k: v[0] for k, v in creators.items()}, indent=2))
print(f"Wrote {len(items)} sample posts")
