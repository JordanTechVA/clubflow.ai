# ClubFlow AI — Setup Guide

## Prerequisites

- n8n cloud account (or self-hosted n8n)
- Telegram Bot (via @BotFather)
- HubSpot account with API access
- Google Calendar appointment scheduling link
- Gmail account (for booking email trigger)
- OpenAI API key (GPT-4o access)

---

## 1. Clone & Install

```bash
git clone <repo-url>
cd clubflow-ai
npm install               # installs dotenv for scripts
cd dashboard && npm install  # installs React + Vite + Recharts
```

---

## 2. Environment Variables

Copy `.env.example` to `.env` and fill in all values:

```env
HUBSPOT_API_KEY=pat-na2-xxxxxxxxxxxx
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxx
TELEGRAM_BOT_TOKEN=xxxxxxxxxx:xxxxxxxxxxxx
GOOGLE_CALENDAR_ID=your-calendar-id@group.calendar.google.com
N8N_BASE_URL=https://your-instance.app.n8n.cloud
```

---

## 3. HubSpot Setup

Run the property setup script once:

```bash
node scripts/setup-hubspot.js
```

This creates 9 custom contact properties:
- `telegram_chat_id`, `ai_score`, `lead_intent`, `sport_interest`
- `clubflow_stage`, `follow_up_count`, `last_contacted_at`
- `trial_date`, `pending_confirmation`

---

## 4. Telegram Bot

1. Message @BotFather → `/newbot`
2. Copy the bot token into `.env` as `TELEGRAM_BOT_TOKEN`
3. Set the webhook URL to point at your n8n Workflow 1 webhook:
   ```
   https://your-n8n-instance/webhook/telegram-intake
   ```
   Or use n8n's Telegram Bot Trigger node (it sets the webhook automatically).

---

## 5. n8n Workflows

Import or recreate all 5 workflows. See `workflows/` for reference docs and live n8n IDs.

For each workflow, set credentials:
- **HubSpot calls**: HTTP Header Auth — `Authorization: Bearer <HUBSPOT_API_KEY>`
- **OpenAI calls**: HTTP Header Auth — `Authorization: Bearer <OPENAI_API_KEY>`
- **Telegram calls**: URL includes bot token directly
- **Gmail trigger (WF2)**: Gmail OAuth2 credential in n8n Settings → Credentials

Activate all 5 workflows after credentials are set.

---

## 6. Google Calendar Booking Form

1. Open your Google Calendar appointment link
2. Add a required field: **"Booking Code"** (short answer)
3. Instruct prospects to enter the code displayed in the Telegram BOOK reply (= their `chat_id`)

This is how WF2's Gmail trigger links a calendar booking back to the Telegram user.

---

## 7. Seed Demo Data (optional)

To populate HubSpot with 87 realistic fake contacts for portfolio demos:

```bash
node scripts/seed-demo-data.js
```

---

## 8. Dashboard

```bash
cd dashboard
npm run dev     # local dev — http://localhost:5173
npm run build   # production build → dist/
```

The dashboard runs in demo mode by default (using `src/data/demo-data.json`).
To wire live data, set `SYNC_URL` in `src/App.jsx` to the WF5 GET endpoint once deployed.
