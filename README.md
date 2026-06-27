# ClubFlow AI

Automated prospect lifecycle management for sports clubs. Zero manual follow-up.

**Stack:** n8n · Telegram Bot API · HubSpot CRM · Google Calendar · OpenAI GPT-4o · React

---

## What it does

A prospect messages the Telegram bot → GPT-4o qualifies them instantly → HubSpot contact is created → booking link sent → Google Calendar trial scheduled → 24-hour reminder sent automatically → no-shows recovered → cold leads nurtured with personalised AI follow-ups → full pipeline visible on a real-time analytics dashboard.

---

## System

```
Telegram → WF1 (AI qualification) → HubSpot
                                   → WF2 (booking + reminder)
                                   → WF3 (no-show recovery, daily)
                                   → WF4 (follow-up sequences, daily)
                                   → WF5 (dashboard sync, hourly)
                                   → React dashboard
```

---

## Key metrics

| Metric | Value |
|--------|-------|
| Speed-to-lead | < 5 seconds (instant AI reply) |
| Follow-up coverage | 100% of leads sequenced |
| No-show recovery | Automated re-engagement within 24 hours |
| Pipeline stages | New Lead → Trial Scheduled → Trial Attended → Member Won |

---

## Project structure

```
clubflow-ai/
├── workflows/          ← n8n workflow reference docs (5 workflows)
├── dashboard/          ← React analytics dashboard (Vite + Tailwind + Recharts)
│   └── src/
│       ├── components/ ← 8 dashboard components
│       └── data/       ← demo-data.json for portfolio mode
├── scripts/
│   ├── setup-hubspot.js  ← creates 9 custom HubSpot properties (run once)
│   └── seed-demo-data.js ← seeds 87 fake contacts for demos
└── docs/
    ├── SETUP.md
    ├── SYSTEM-OVERVIEW.md
    └── WORKFLOW-GUIDE.md
```

---

## Quick start

```bash
# 1. Install dependencies
npm install
cd dashboard && npm install

# 2. Configure environment
cp .env.example .env
# Fill in HUBSPOT_API_KEY, OPENAI_API_KEY, TELEGRAM_BOT_TOKEN

# 3. Create HubSpot properties
node scripts/setup-hubspot.js

# 4. Run dashboard locally
cd dashboard && npm run dev
```

See [docs/SETUP.md](docs/SETUP.md) for full setup instructions.

---

## Dashboard

Dark brutalist design, orange accent, real-time pipeline data.

8 components: KPI cards, pipeline funnel, weekly trend, lead source breakdown, AI score distribution, follow-up effectiveness, top sports, live activity feed.

Runs in demo mode with `src/data/demo-data.json` — wire `SYNC_URL` in `App.jsx` to the WF5 endpoint for live data.

---

Built as a portfolio project to demonstrate AI automation for freelance positioning.
