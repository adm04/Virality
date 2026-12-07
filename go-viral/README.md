# IG Viral Bot 🚀

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Daily Viral Digest](https://img.shields.io/github/actions/workflow/status/adm04/go-viral/daily.yml?label=Daily%20Digest&style=for-the-badge&logo=githubactions&logoColor=white)
![Apify](https://img.shields.io/badge/Scraper-Apify-00C2B2?style=for-the-badge&logo=apify&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini%20Flash-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Telegram](https://img.shields.io/badge/Delivery-Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)
![Copyright](https://img.shields.io/badge/Copyright-%C2%A9%202026%20Arkadeb%20Mondal-black?style=for-the-badge)

Automated Instagram virality radar & AI recreation-brief generator. Every morning it scrapes reels and posts in your niche via Apify, finds the ones that **broke out** against each creator's baseline, uses Gemini to explain why they worked, and sends a recreation brief **with your own twist** (plus optional stickers, thumbnails, and original captions) to Telegram.

```
GitHub Actions (daily cron)
   └─ main.py
       ├─ scraper.py         Apify → posts from your accounts + hashtags (+ follower counts)
       ├─ scoring.py         outlier score, reach ratio, engagement, velocity → virality
       ├─ analyzer.py        Gemini → why it went viral + hooks, script, shots, caption
       ├─ telegram_sender.py sticker + thumbnail card + original description + brief → Telegram
       └─ state.py           data/seen.json so you never get the same pick twice
```

## 1. Test it offline (no keys needed)

```bash
pip install -r requirements.txt
python scripts/make_sample_data.py
python main.py --mock --dry-run
```

## 2. Get your free keys

| Secret | Where |
|---|---|
| `APIFY_TOKEN` | apify.com → Settings → API & Integrations |
| `TELEGRAM_BOT_TOKEN` | Telegram → **@BotFather** → `/newbot` |
| `TELEGRAM_CHAT_ID` | Telegram → **@userinfobot** → copy your ID, then open your bot and press **Start** |
| `GEMINI_API_KEY` | aistudio.google.com → Get API key |

For local runs, copy `.env.example` to `.env` and fill in the values. **Never commit `.env`.**

## 3. Real run (terminal preview)

```bash
python main.py --dry-run --export scored.json
```

Runs Apify + Gemini and prints the output instead of messaging Telegram, exporting all scores to `scored.json`.

## 4. Run daily on GitHub Actions

go-viral now lives inside the **Virality** repo, so the workflow and secrets belong to that repo.

1. Virality repo → **Settings → Secrets and variables → Actions → New repository secret**: add all four keys.
2. Virality repo → **Settings → Actions → General → Workflow permissions**: enable **Read and write permissions**.
3. **Actions** tab → **Daily viral digest (go-viral) → Run workflow** to test immediately.
4. Runs automatically every day at **08:47 IST** (`03:17 UTC` in `.github/workflows/go-viral-daily.yml` at the repo root).

Each run also writes `data/live_feed.json` (`--web-feed`). The Vantage dashboard reads it and shows the picks
as **LIVE** cards at the top of "Trending For You", with the AI brief, and the workflow redeploys the site.
Set `web_feed.niche_id` in `config.yaml` to the dashboard genre the picks should appear under.
Feeds from `--mock` runs are never shown as live.

## Tuning (`config.yaml`)

- **Too few / too many picks:** adjust `min_outlier_score` (try `1.8`–`4.0`) or `min_views`.
- **Stickers & original description (`telegram` section):**
  - `telegram.header_sticker` / `telegram.no_picks_sticker`: set a Telegram sticker `file_id` (forward any sticker to `@idbot` or `@JsonDumpBot`) or a `.webp`/`.tgs` URL.
  - `telegram.include_description: true`: includes the original Instagram post's caption/description in the Telegram brief.
- **Apify budget:** `fetch_follower_counts: false` skips the extra profile call; adjust `posts_per_account` or the cron schedule to stay within the $5 monthly free credit.

## How "viral" is scored

| Signal | Meaning |
|---|---|
| **Outlier score** | views ÷ creator's median views (main signal) |
| **Reach ratio** | views ÷ followers |
| **Engagement** | (likes + comments) ÷ views |
| **Velocity** | interactions per hour since posting |

Blended on a log scale in `src/scoring.py`.

## Copyright

Copyright © 2026 **Arkadeb Mondal** ([@adm04](https://github.com/adm04)). All rights reserved.
Personal research tool — recreate formats with your own angle and do not redistribute others' content.
