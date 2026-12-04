# IG Viral Bot 🚀

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Daily Viral Digest](https://img.shields.io/github/actions/workflow/status/adm04/go-viral/daily.yml?label=Daily%20Digest&style=for-the-badge&logo=githubactions&logoColor=white)
![Apify](https://img.shields.io/badge/Scraper-Apify-00C2B2?style=for-the-badge&logo=apify&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini%20Flash-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Telegram](https://img.shields.io/badge/Delivery-Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)

> **Description:** Automated Instagram virality radar & AI recreation-brief generator. Scrapes niche reels/posts via Apify, ranks breakout outliers against creator baselines, analyses hooks/angles with Gemini, and sends a daily digest (with stickers, thumbnails, and original captions) to Telegram.

Every morning it scrapes Instagram reels and posts in your niche (via Apify), finds the ones that
**broke out**, has Gemini explain why they worked, and sends you a recreation brief **with your own twist**
on Telegram.

```
GitHub Actions (daily cron)
   └─ main.py
       ├─ scraper.py         Apify → posts from your accounts + hashtags (+ follower counts)
       ├─ scoring.py         outlier score, reach ratio, engagement, velocity → virality
       ├─ analyzer.py        Gemini → why it went viral + hooks, script, shots, caption
       ├─ telegram_sender.py thumbnail card + brief → your Telegram
       └─ state.py           data/seen.json so you never get the same pick twice
```

## 1. Test it offline (no keys needed)

```bash
pip install -r requirements.txt
python scripts/make_sample_data.py
python main.py --mock --dry-run
```

Prints the full digest in your terminal using fake data.

## 2. Get your free keys

| Secret | Where |
|---|---|
| `APIFY_TOKEN` | apify.com → Settings → API & Integrations |
| `TELEGRAM_BOT_TOKEN` | Telegram → **@BotFather** → `/newbot` |
| `TELEGRAM_CHAT_ID` | Telegram → **@userinfobot** → it replies with your ID. **Then open your new bot and press Start**, or it can't message you. |
| `GEMINI_API_KEY` | aistudio.google.com → Get API key |

Local runs: copy `.env.example` to `.env` and fill it in. **Never commit `.env`.**

## 3. Real run, printed to terminal

```bash
python main.py --dry-run --export scored.json
```

Uses real Apify + Gemini but prints instead of sending. Open `scored.json` to see every post's
scores. Use this to tune `config.yaml`.

## 4. Run it daily on GitHub (free)

1. Create a **private** GitHub repo and push this folder.
2. Repo → **Settings → Secrets and variables → Actions → New repository secret**. Add all four keys.
3. Repo → **Actions** tab → enable workflows → **Daily viral digest → Run workflow** to test now.
4. After that it runs daily at **08:47 IST**. Change the cron in `.github/workflows/daily.yml`
   (cron is in UTC: IST − 5:30).

## Tuning (`config.yaml`)

- **Nothing coming through?** Lower `min_outlier_score` (try 1.8) or `min_views`.
- **Too much noise?** Raise `min_outlier_score` to 4+.
- **Stickers & original description (`telegram` section):**
  - Set `telegram.header_sticker` / `telegram.no_picks_sticker` to any Telegram sticker `file_id` (forward a sticker to `@idbot` or `@JsonDumpBot` on Telegram to get its ID) or `.webp`/`.tgs` URL.
  - `telegram.include_description: true` includes the original Instagram post's caption/description in the Telegram brief.
- **Apify cost** ≈ (accounts × `posts_per_account` + hashtags × `posts_per_hashtag`) per run.
  5 accounts × 20 + 2 × 20 = 140 results/day ≈ 4,200/month. That's near the $5 free credit, so
  run every 2 days (`cron: "17 3 */2 * *"`) or trim `posts_per_account` if you add more accounts.
- `fetch_follower_counts: false` saves a call (you lose the reach ratio).

## How "viral" is scored

| Signal | Meaning |
|---|---|
| **Outlier score** | views ÷ that creator's median views. 5x = a breakout *for them*. Main signal. |
| **Reach ratio** | views ÷ followers. Catches small accounts that blew up. |
| **Engagement** | (likes + comments) ÷ views |
| **Velocity** | interactions per hour since posting |

Blended on a log scale in `scoring.py`. Weights are at the bottom of `score()`.

## Notes / known limits

- Apify field names (`videoPlayCount`, `likesCount`, …) are normalised in `scraper.py → normalise()`.
  If an actor changes its output, that's the only place to fix.
- Hashtag posts usually have no creator baseline, so they're compared to the whole pool.
- Transcripts aren't fetched by the default actor, so Gemini works from the caption + stats.
  To fix this, swap in a reel actor that returns transcripts (e.g. Apify's Instagram Reel Scraper).
- For personal research only. Make your own version; don't repost other creators' content.

## Ideas for v2 (Antigravity)

- **Interactive bot** (`python-telegram-bot`, hosted on Render free tier): `/niche`, `/add @handle`,
  `/now`, and a **"Recreate"** button that generates the brief on demand instead of for every pick.
- Multiple niches per user → move `config.yaml` + `seen.json` into Supabase.
- Send the reel video to Gemini (it accepts video) for real hook and visual analysis.
- Weekly "format trends" summary: which formats/hooks are winning across the niche.
