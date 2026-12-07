"""Formats picks as Telegram messages and sends them (or prints them in dry-run)."""
from __future__ import annotations

import html
import logging
import time

import requests

from .models import Post

log = logging.getLogger(__name__)

TG = "https://api.telegram.org/bot{token}/{method}"
CAPTION_LIMIT = 1024
MESSAGE_LIMIT = 4096
e = html.escape


def _n(x: int) -> str:
    for unit, div in (("M", 1_000_000), ("K", 1_000)):
        if x >= div:
            return f"{x / div:.1f}{unit}"
    return str(x)


def _bullets(items: list[str]) -> str:
    return "\n".join(f"• {e(str(i))}" for i in items)


def _numbered(items: list[str]) -> str:
    return "\n".join(f"{i}. {e(str(x))}" for i, x in enumerate(items, 1))


def card_caption(rank: int, p: Post, a: dict) -> str:
    kind = {"reel": "🎬 Reel", "carousel": "🖼 Carousel", "post": "📷 Post"}[p.kind]
    stats = f"👁 {_n(p.views)}  " if p.views else ""
    stats += f"❤️ {_n(p.likes)}  💬 {_n(p.comments)}"
    reach = f" · reach {p.reach_ratio:.1f}x followers" if p.reach_ratio else ""
    text = (
        f"<b>#{rank} · {kind} by @{e(p.owner)}</b>\n"
        f"{stats}\n"
        f"🔥 <b>{p.outlier_score}x</b> their usual{reach} · {int(p.age_hours)}h old\n\n"
        f"<i>{e(a.get('summary', ''))}</i>\n"
        f"Format: {e(a.get('format', ''))}\n\n"
        f'<a href="{e(p.url)}">Open on Instagram</a>'
    )
    return text[:CAPTION_LIMIT]


def brief_message(p: Post, a: dict, include_description: bool = True) -> str:
    parts = [f"<b>🧠 Why it went viral (@{e(p.owner)})</b>",
             e(a.get("hook_analysis", "")),
             _bullets(a.get("why_viral", []))]
    if include_description and p.caption:
        desc = p.caption.strip()
        if len(desc) > 600:
            desc = desc[:599] + "…"
        parts += ["", "<b>📄 Original description</b>", f"<i>{e(desc)}</i>"]
    if a.get("twist_angle"):
        parts += ["", "<b>🎯 Your twist</b>", e(a["twist_angle"])]
    if a.get("hooks"):
        parts += ["", "<b>🪝 Hook options</b>", _numbered(a["hooks"])]
    if a.get("script"):
        parts += ["", "<b>📝 Script</b>", _numbered(a["script"])]
    if a.get("shot_list"):
        parts += ["", "<b>🎥 Shots</b>", _bullets(a["shot_list"])]
    if a.get("caption"):
        parts += ["", "<b>✍️ Caption</b>", f"<code>{e(a['caption'])}</code>"]
    if a.get("hashtags"):
        parts += ["", " ".join(e("#" + h.lstrip("#")) for h in a["hashtags"])]
    if a.get("audio_tip"):
        parts += ["", f"🎵 {e(a['audio_tip'])}"]
    parts += ["", f"Difficulty: {e(a.get('difficulty', '?'))}"]
    text = "\n".join(parts)
    return text if len(text) <= MESSAGE_LIMIT else text[: MESSAGE_LIMIT - 1] + "…"


class TelegramSender:
    def __init__(
        self,
        token: str | None,
        chat_id: str | None,
        dry_run: bool,
        thumbnails: bool,
        include_description: bool = True,
        header_sticker: str = "",
        no_picks_sticker: str = "",
    ):
        self.token = token
        self.chat_id = chat_id
        self.dry_run = dry_run
        self.thumbnails = thumbnails
        self.include_description = include_description
        self.header_sticker = (header_sticker or "").strip()
        self.no_picks_sticker = (no_picks_sticker or "").strip()
        if not dry_run and not (token and chat_id):
            raise SystemExit("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID missing. Add them or use --dry-run.")

    def _call(self, method: str, payload: dict) -> None:
        if self.dry_run:
            print(f"\n──── [{method}] " + "─" * 50)
            print(payload.get("caption") or payload.get("text") or payload.get("sticker"))
            return
        body = {"chat_id": self.chat_id, **payload}
        if "text" in payload or "caption" in payload:
            body.setdefault("parse_mode", "HTML")
        r = requests.post(TG.format(token=self.token, method=method), json=body, timeout=30)
        if not r.ok:
            log.warning("Telegram %s failed: %s", method, r.text[:300])
            if method == "sendPhoto":  # bad/expired thumbnail URL → retry as text
                self._call("sendMessage", {"text": payload["caption"],
                                           "disable_web_page_preview": True})
        time.sleep(1)  # stay well under Telegram rate limits

    def send_sticker(self, sticker: str) -> None:
        if sticker:
            self._call("sendSticker", {"sticker": sticker})

    def send_header(self, niche: str, count: int, scanned: int) -> None:
        sticker = self.header_sticker if count else (self.no_picks_sticker or self.header_sticker)
        if sticker:
            self.send_sticker(sticker)
        if count:
            text = (f"<b>📈 Daily viral digest — {e(niche)}</b>\n"
                    f"Scanned {scanned} posts · {count} breakout picks below 👇")
        else:
            text = (f"<b>📈 {e(niche)}</b>\nScanned {scanned} posts — nothing broke out today. "
                    f"Try lowering <code>min_outlier_score</code> or adding accounts.")
        self._call("sendMessage", {"text": text})

    def send_pick(self, rank: int, p: Post, analysis: dict) -> None:
        cap = card_caption(rank, p, analysis)
        if self.thumbnails and p.thumbnail:
            self._call("sendPhoto", {"photo": p.thumbnail, "caption": cap})
        else:
            self._call("sendMessage", {"text": cap, "disable_web_page_preview": False})
        self._call("sendMessage", {
            "text": brief_message(p, analysis, include_description=self.include_description),
            "disable_web_page_preview": True,
        })
