"""IG Viral Bot — daily run.

  python main.py --mock --dry-run   # test everything offline, prints to terminal
  python main.py --dry-run          # real Apify + Gemini, print instead of Telegram
  python main.py                    # full run → Telegram
"""
from __future__ import annotations

import argparse
import json
import logging
import os
import sys
from pathlib import Path

# On Windows console, default code page can cause UnicodeEncodeError on emojis/box characters
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="backslashreplace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="backslashreplace")

import yaml
from dotenv import load_dotenv

from src.analyzer import analyse
from src.scoring import pick_viral, score
from src.scraper import fetch_posts
from src.state import load_seen, save_seen
from src.telegram_sender import TelegramSender
from src.web_feed import write_feed

ROOT = Path(__file__).parent
SEEN_FILE = ROOT / "data" / "seen.json"
MOCK_FILE = ROOT / "data" / "sample_posts.json"


def main() -> None:
    ap = argparse.ArgumentParser(description="Find viral IG posts in your niche → Telegram")
    ap.add_argument("--mock", action="store_true", help="use data/sample_posts.json instead of Apify")
    ap.add_argument("--dry-run", action="store_true", help="print messages instead of sending")
    ap.add_argument("--config", default=str(ROOT / "config.yaml"))
    ap.add_argument("--export", help="also write scored posts to this JSON file")
    ap.add_argument("--web-feed", help="also write today's picks + AI briefs as dashboard JSON")
    args = ap.parse_args()

    load_dotenv(ROOT / ".env")
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
    cfg = yaml.safe_load(Path(args.config).read_text(encoding="utf-8"))

    posts = fetch_posts(cfg, os.getenv("APIFY_TOKEN"), MOCK_FILE if args.mock else None)
    score(posts)

    seen = {} if args.mock else load_seen(SEEN_FILE)
    picks = pick_viral(posts, cfg, set(seen))
    logging.info("Picked %d of %d posts", len(picks), len(posts))

    if args.export:
        ranked = sorted(posts, key=lambda p: p.virality, reverse=True)
        Path(args.export).write_text(json.dumps([p.to_dict() for p in ranked], indent=2), encoding="utf-8")

    tg_cfg = cfg.get("telegram", {})
    tg = TelegramSender(
        os.getenv("TELEGRAM_BOT_TOKEN"),
        os.getenv("TELEGRAM_CHAT_ID"),
        dry_run=args.dry_run,
        thumbnails=tg_cfg.get("send_thumbnails", True),
        include_description=tg_cfg.get("include_description", True),
        header_sticker=tg_cfg.get("header_sticker", ""),
        no_picks_sticker=tg_cfg.get("no_picks_sticker", ""),
    )
    tg.send_header(cfg["niche"], len(picks), len(posts))

    gemini_key = os.getenv("GEMINI_API_KEY")
    analyses = []
    for rank, p in enumerate(picks, 1):
        a = analyse(p, cfg, gemini_key)
        analyses.append(a)
        tg.send_pick(rank, p, a)

    if args.web_feed:
        write_feed(Path(args.web_feed), picks, analyses, cfg, len(posts), mock=args.mock)
        logging.info("Wrote dashboard feed -> %s", args.web_feed)

    if not args.mock and not args.dry_run:
        save_seen(SEEN_FILE, seen, [p.shortcode for p in picks])


if __name__ == "__main__":
    main()
