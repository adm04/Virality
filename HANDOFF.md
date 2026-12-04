# Handoff: IG Viral Bot → Antigravity

Read this first. It covers what exists, how to get it running, what's unverified, and what to build next.

---

## 0. Paste this into Antigravity's agent first

> This is an MVP Python project called IG Viral Bot. Read `HANDOFF.md` and `README.md` fully before
> changing anything. It scrapes Instagram posts/reels via Apify, scores virality, analyses top picks
> with Gemini, and sends a digest to Telegram, run daily by GitHub Actions. Keep the module structure
> in `src/`. Never commit `.env` or print secret values. First task: help me get `python main.py
> --mock --dry-run` running, then do a real `--dry-run` and fix any Apify field mismatches in
> `src/scraper.py → normalise()`.

---

## 1. Status

| Part | Status |
|---|---|
| Pipeline end to end (scrape → score → analyse → send) | ✅ Works with mock data |
| Virality scoring | ✅ Tested on 60 sample posts |
| Telegram message formatting (HTML, length limits, escaping) | ✅ Tested |
| Apify calls | ⚠️ **Not yet run against real Apify.** Field names follow Apify's documented output but need confirming |
| Gemini calls | ⚠️ **Not yet run with a real key.** Model name may need updating |
| Telegram sending | ⚠️ **Not yet run with a real bot** |
| GitHub Actions daily run | ⚠️ Written, not yet run |

---

## 2. Setup in Antigravity (≈20 min)

### Step 1: Open the project
1. Unzip `ig-viral-bot.zip`.
2. Antigravity → **Open Folder** → select `ig-viral-bot`.

### Step 2: Python environment
In the Antigravity terminal:

```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

pip install -r requirements.txt
```

Needs Python 3.10+. Check with `python --version`.

### Step 3: Offline test (no keys)

```bash
python scripts/make_sample_data.py
python main.py --mock --dry-run
```

✅ Expected: a digest header plus 3 picks printed in the terminal. The AI section says
"analysis unavailable" because there's no Gemini key yet. That's fine.

### Step 4: Get keys (all free)

| Key | How to get it |
|---|---|
| `APIFY_TOKEN` | Sign up at apify.com → **Settings → API & Integrations** → copy Personal API token |
| `TELEGRAM_BOT_TOKEN` | Telegram → search **@BotFather** → `/newbot` → pick name + username ending in `bot` → copy token |
| `TELEGRAM_CHAT_ID` | Telegram → **@userinfobot** → send any message → copy the number it returns |
| `GEMINI_API_KEY` | aistudio.google.com → **Get API key** → Create |

⚠️ **Open your new bot in Telegram and press Start.** Bots can't message you until you do.

### Step 5: Add keys locally

```bash
cp .env.example .env      # Windows: copy .env.example .env
```

Fill in the 4 values in `.env`. `.env` is git-ignored. Don't paste keys into the agent chat.

### Step 6: Set your niche
Edit `config.yaml`. The current values are **placeholders**:
- `niche`, `accounts` (10–20 handles), `hashtags` (2–5)
- `my_twist`: who you are, audience, tone, language. This drives the quality of the briefs.

Start small (3–5 accounts) for the first real test to save Apify credit.

### Step 7: First real run, printed only

```bash
python main.py --dry-run --export scored.json
```

Check:
- [ ] Apify returned items (log line `Apify ... → N items`)
- [ ] `scored.json` has real `views`, `likes`, `comments`, not zeros everywhere
- [ ] Gemini briefs appear (not "analysis unavailable")
- [ ] At least 1 pick. If none, lower `min_outlier_score` to 1.8

### Step 8: Real Telegram run

```bash
python main.py
```

✅ Expected: the digest arrives in your Telegram chat, and `data/seen.json` gets entries.

### Step 9: Automate on GitHub

1. Create a **private** repo on GitHub.
2. In the terminal:
   ```bash
   git init && git add . && git commit -m "IG viral bot MVP"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
3. Repo → **Settings → Secrets and variables → Actions → New repository secret**. Add the same 4 keys
   (names must match exactly).
4. Repo → **Settings → Actions → General → Workflow permissions** → select **Read and write**
   (lets the job save `seen.json`).
5. **Actions** tab → **Daily viral digest** → **Run workflow**. Check Telegram.
6. After that it runs daily at 08:47 IST.

---

## 3. Troubleshooting

| Symptom | Likely cause / fix |
|---|---|
| `Apify ... failed [401]` | Wrong `APIFY_TOKEN` |
| `Apify ... failed [402]` | Free credit used up. Reduce accounts/`posts_per_account` or run every 2 days |
| Apify returns 0 items | Account is private/renamed, or actor input changed. Check the actor's Input tab on apify.com |
| All `views` are 0 | Field name changed. Inspect raw output and update `normalise()` in `src/scraper.py` |
| `Gemini failed ... 404` | Model renamed. Update `ai.model` in `config.yaml` (check aistudio.google.com for current names) |
| `Gemini failed ... JSONDecodeError` | Model returned non-JSON. Retry, or add a retry loop in `analyzer.py` |
| Telegram `chat not found` | You didn't press **Start** on the bot, or wrong chat ID |
| Telegram `can't parse entities` | HTML escaping bug. Check `telegram_sender.py`; all dynamic text must go through `e()` |
| No picks found | Lower `min_outlier_score` / `min_views`, or add more accounts |
| GitHub Action can't push | Workflow permissions not set to **Read and write** (Step 9.4) |

---

## 4. Code map

| File | Responsibility | Change it when… |
|---|---|---|
| `config.yaml` | Niche, accounts, hashtags, your twist, thresholds | Tuning |
| `main.py` | Orchestration + CLI flags (`--mock`, `--dry-run`, `--export`) | Adding new steps |
| `src/scraper.py` | Apify calls + `normalise()` to the `Post` model | Apify output changes, new actors |
| `src/models.py` | `Post` dataclass | Adding fields |
| `src/scoring.py` | Outlier/reach/engagement/velocity → `virality`; `pick_viral()` | Changing what "viral" means |
| `src/analyzer.py` | Gemini prompt + call, fallback if it fails | Improving briefs, switching LLM |
| `src/telegram_sender.py` | Message formatting + sending | Changing digest layout |
| `src/state.py` | `data/seen.json` dedupe (30-day memory) | Moving state to a DB |
| `.github/workflows/daily.yml` | Daily cron | Changing schedule |
| `scripts/make_sample_data.py` | Fake data for `--mock` | — |

**Design rules to keep:**
- One failed post (Apify oddity, Gemini error) must never kill the digest. Fall back and continue.
- Secrets only from env vars.
- `normalise()` is the only place that knows Apify's field names.

---

## 5. Known gaps (fix after first real run)

1. **Verify Apify field names** against real output (`videoPlayCount`, `likesCount`, `ownerUsername`,
   `displayUrl`, `musicInfo`).
2. **Hashtag actor input** (`hashtags`, `resultsLimit`). Confirm on the actor's Input tab.
3. **No transcripts**, so Gemini only sees the caption + stats. Biggest quality upgrade available (see 6.3).
4. **Thumbnails**: Instagram CDN URLs expire. If `sendPhoto` fails it falls back to text automatically.
5. **No retries** on Apify/Gemini network errors.
6. **No tests.** Add pytest for `scoring.py` and `normalise()` first.

---

## 6. Roadmap (suggested order)

### 6.1 Harden (½ day)
- Retries with backoff for Apify + Gemini.
- pytest for scoring and normalisation using a saved real Apify response as a fixture.
- Log an Apify cost estimate per run.

### 6.2 Interactive Telegram bot (1–2 days)
- `python-telegram-bot` app, hosted on Render (free tier) or Railway.
- Commands: `/now` (run digest), `/add @handle`, `/remove @handle`, `/niche <text>`, `/twist <text>`.
- Digest sends cards only. An inline **"✨ Recreate"** button generates the Gemini brief on tap
  (saves AI calls).
- Inline **"⭐ Save"** button builds a swipe file of ideas.

### 6.3 Better analysis (1 day)
- Download the reel MP4 (URL from Apify) and send it to Gemini as video input → real hook, pacing and
  on-screen text analysis.
- Or use an Apify reel actor that returns transcripts.

### 6.4 Multi-niche / multi-user (2–3 days)
- Move config + `seen` into **Supabase**: tables `niches`, `accounts`, `seen_posts`, `saved_ideas`.
- One Telegram chat per niche, or a `/switch` command.

### 6.5 Insights
- Weekly summary: which formats, hook types and lengths are winning in the niche.
- Track your own posts to compare against the niche baseline.

---

## 7. Costs at default settings

| Item | Cost |
|---|---|
| Apify (5 accounts + 2 hashtags daily ≈ 4,200 results/mo) | ~at the $5 free monthly credit |
| Gemini Flash (5 briefs/day) | Free tier |
| Telegram, GitHub Actions (private repo, ~3 min/day) | Free |

---

## 8. Ground rules

- Personal research tool. Recreate formats with your own angle; don't repost others' content.
- Scraping is against Instagram's terms even via Apify. Keep volume modest and don't redistribute raw data.
