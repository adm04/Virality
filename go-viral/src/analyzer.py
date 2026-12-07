"""LLM analysis: why did it go viral + a recreation brief with the user's twist."""
from __future__ import annotations

import json
import logging

import requests

from .models import Post

log = logging.getLogger(__name__)

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

PROMPT = """You are a short-form content strategist for Instagram.

NICHE: {niche}

CREATOR PROFILE (the person who will recreate this):
- Who they are: {who_i_am}
- Audience: {audience}
- Tone: {tone}
- Language: {language}
- Rules: {extra_rules}

VIRAL POST TO ANALYSE:
- Creator: @{owner} ({followers} followers)
- Type: {kind}, {duration}
- Views: {views:,} | Likes: {likes:,} | Comments: {comments:,}
- Performed {outlier}x better than this creator's usual posts
- Audio: {audio}
- Caption: \"\"\"{caption}\"\"\"
- Hashtags: {hashtags}
- Transcript: \"\"\"{transcript}\"\"\"

Analyse WHY it worked, then write a recreation brief so the creator can make
their OWN version with their twist. Do not copy lines word for word; keep the
format/structure that worked and change the angle, examples and voice.

Return ONLY valid JSON with exactly these keys:
{{
  "summary": "1 sentence: what the post is",
  "format": "e.g. talking head, POV skit, listicle, before/after, tutorial, meme",
  "hook_analysis": "what the first 1-3 seconds / first line does and why it stops the scroll",
  "why_viral": ["3-4 short bullet reasons"],
  "twist_angle": "1-2 sentences: the creator's unique angle on this",
  "hooks": ["3 hook options for the first 3 seconds"],
  "script": ["5-8 beats/lines of the script in order"],
  "shot_list": ["4-6 shots or on-screen text cards"],
  "caption": "ready-to-post caption with a CTA",
  "hashtags": ["6-10 hashtags"],
  "audio_tip": "trending sound / original audio suggestion",
  "difficulty": "easy | medium | hard"
}}"""


def _fallback(p: Post, reason: str) -> dict:
    return {
        "summary": (p.caption[:140] + "…") if len(p.caption) > 140 else p.caption or "No caption",
        "format": p.kind,
        "hook_analysis": f"(AI analysis unavailable: {reason})",
        "why_viral": [f"{p.outlier_score}x the creator's usual performance"],
        "twist_angle": "", "hooks": [], "script": [], "shot_list": [],
        "caption": "", "hashtags": [], "audio_tip": "", "difficulty": "?",
    }


def build_prompt(p: Post, cfg: dict) -> str:
    t = cfg["my_twist"]
    return PROMPT.format(
        niche=cfg["niche"], **t,
        owner=p.owner,
        followers=f"{p.owner_followers:,}" if p.owner_followers else "unknown",
        kind=p.kind,
        duration=f"{int(p.duration_sec)}s" if p.duration_sec else "n/a",
        views=p.views, likes=p.likes, comments=p.comments,
        outlier=p.outlier_score,
        audio=p.audio or "unknown",
        caption=p.caption[:2000],
        hashtags=" ".join(f"#{h}" for h in p.hashtags[:20]),
        transcript=(p.transcript or "not available")[:3000],
    )


def analyse(p: Post, cfg: dict, api_key: str | None) -> dict:
    if not api_key:
        return _fallback(p, "no GEMINI_API_KEY set")

    model = cfg["ai"]["model"]
    body = {
        "contents": [{"parts": [{"text": build_prompt(p, cfg)}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.8},
    }
    try:
        r = requests.post(GEMINI_URL.format(model=model), params={"key": api_key},
                          json=body, timeout=90)
        r.raise_for_status()
        text = r.json()["candidates"][0]["content"]["parts"][0]["text"]
        return json.loads(text)
    except Exception as e:  # never let one bad post kill the digest
        log.warning("Gemini failed for %s: %s", p.shortcode, e)
        return _fallback(p, type(e).__name__)
