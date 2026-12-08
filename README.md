<div align="center">

# Virality — Creator Onboarding & Outlier Intelligence

**A creator operating system engineered to find outlier videos in your niche, reverse-engineer viral hooks, and turn them into scripts.**

[![License](https://img.shields.io/badge/license-MIT-2b7a8f?style=for-the-badge)](#license)
[![Backend](https://img.shields.io/badge/backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](vercel.json)

[Explore Features](#features) &bull; [Project Architecture](#project-architecture) &bull; [Backend REST API](#backend-rest-api) &bull; [Getting Started](#getting-started-locally)

---

</div>

## Overview

**Virality** (`Virality OS`) is a creator intelligence workspace for finding what is breaking out in your niche and turning those patterns into your next video. It supports **YouTube Long-form, YouTube Shorts, Instagram Reels, TikTok, Podcasts, and X**, pairing a zero-dependency Node.js backend (and Vercel serverless functions) with live creator data, AI hook/script tooling, and an automated Instagram viral radar (`go-viral/`).

---

## Project Architecture

```
Virality/
├── index.html                        # Main Creator Dashboard UI
├── style.css                         # Dashboard design system & responsive layout
├── app.js                            # Client application engine, state & UI controller
├── favicon.svg                       # Brand icon
├── vendor/                           # Vendored client assets (ECharts)
├── package.json                      # NPM scripts & test dependencies
├── vercel.json                       # Vercel static + serverless routing config
├── .env.example                      # Environment variable & OAuth template
├── playwright.config.cjs             # Playwright UI & accessibility test config
│
├── server/                           # Node.js Backend Service
│   ├── server.js                     # HTTP server, API router & static file server
│   ├── db.js                         # Embedded JSON database engine & token signing
│   ├── ai-engine.js                  # Multi-provider AI ideation, scoring & scripts
│   ├── live.js                       # Live YouTube, Apify IG & Gemini video analysis
│   ├── oauth.js                      # Google, YouTube, GitHub & Instagram OAuth
│   └── routes/                       # Modular REST API route handlers
│       ├── health.js                 # GET /api/health
│       ├── auth.js                   # /api/auth/* (login, register, guest, OAuth)
│       ├── profile.js                # GET/POST /api/profile
│       ├── library.js                # GET/POST/DELETE /api/library
│       ├── ai.js                     # POST /api/ai/* & /api/score
│       ├── trends.js                 # GET/POST /api/trends/*
│       └── live.js                   # /api/live/* (creator stats, analysis, image proxy)
│
├── api/                              # Vercel Serverless Function entry points
│   ├── ai.js, auth.js, health.js, library.js, live.js, profile.js, score.js, trends.js
│
├── data/                             # Local persistent JSON store (gitignored)
│   └── virality_database.json        # Auto-created users, profiles, library & keys
│
├── go-viral/                         # Automated Python IG viral radar & Telegram digest
│   ├── main.py                       # Daily scraper, outlier scorer & Gemini brief generator
│   ├── config.yaml                   # Accounts, hashtags & scoring thresholds
│   ├── data/live_feed.json           # Live IG picks surfaced in the dashboard
│   └── README.md                     # Setup guide for go-viral & GitHub Actions
│
└── tests/                            # Automated unit & browser tests
    ├── auth.test.cjs                 # Auth, token & library isolation tests
    ├── live.test.cjs                 # Live YouTube/Apify/Gemini integration tests
    ├── ui.spec.cjs                   # Playwright layout & responsive UI checks
    ├── a11y.spec.cjs                 # Axe accessibility checks
    └── live.spec.cjs                 # Playwright live data UI checks
```

---

## Features

- **Creator Calibration Wizard**: 5-step onboarding tailored by platform, niche, age range, country, language, and content goals.
- **Outliers & Live Trend Radar**: Surfaces outlier videos across niches, combining seed benchmarks with live YouTube Data API v3, Apify public Instagram scraping, and daily `go-viral` Instagram picks (`go-viral/data/live_feed.json`).
- **AI Ideas & 12-Angle Studio**: Generates tailored video concepts and hooks across 12 creative angles plus full production scripts in Script Studio.
- **Competitor Radar & Channel Scanner**: Tracks creator baselines and flags posts outperforming a channel's median views.
- **Hook Scorer & Video Analyzer**: Scores hooks in real time and analyzes video URLs with Gemini for transcripts, hooks, and pacing structure.
- **6-Stage Content Library**: Manage ideas through Ideas, Researching, Scripted, Filming, Editing, and Published stages with per-user persistence and JSON backup.
- **Multi-User Auth & OAuth**: Email/password sign-in, isolated Guest sessions, and OAuth support for Google, YouTube, GitHub, and Instagram.

---

## Backend REST API

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service status, uptime, and timestamp |
| `GET` / `POST` | `/api/auth/*` | Auth providers, login, register, guest session, `/api/auth/me`, and OAuth flows |
| `GET` / `POST` | `/api/profile` | Retrieve or update the signed-in creator profile |
| `GET` / `POST` / `DELETE` | `/api/library` | Retrieve, upsert/sync, or delete content library items |
| `POST` | `/api/ai/generate-angles` | Generate multi-angle content ideas for a topic and niche |
| `POST` | `/api/ai/score-hook` | Score a hook (also aliased at `POST /api/score`) |
| `POST` | `/api/ai/generate-script` | Generate a structured video script |
| `GET` / `POST` | `/api/trends/*` | Trend feed and channel outlier endpoints |
| `GET` / `POST` | `/api/live/*` | Live source status, creator lookup, video analysis, and image proxy |

---

## Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org) (v18+ recommended)

### 1. Configure Environment (Optional)
Copy `.env.example` to `.env` and add your keys (`SESSION_SECRET`, `YOUTUBE_API_KEY`, `APIFY_TOKEN`, `GEMINI_API_KEY` / `LLM_API_KEY`, and any OAuth credentials). Without external API keys, the dashboard runs in demo/offline mode with built-in seed data.

```bash
cp .env.example .env
```

### 2. Start the Server
```bash
# Start backend & frontend on http://localhost:3000
npm run dev
# or
node server/server.js
```

### 3. Run Tests
```bash
# Unit & API tests (Node test runner)
npm test

# Browser UI & accessibility tests (Playwright + Chrome)
npm run test:ui
```

For the automated Instagram-to-Telegram radar, see [go-viral/README.md](go-viral/README.md).

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>⌘</kbd> + <kbd>K</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> | Focus global search |
| <kbd>⌘</kbd> + <kbd>B</kbd> / <kbd>Ctrl</kbd> + <kbd>B</kbd> | Toggle sidebar |
| <kbd>N</kbd> | Open Hook Scorer modal |
| <kbd>Esc</kbd> | Close active modal or drawer |

---

## License

This project is licensed under the MIT License (`package.json`).
