# ClubFlow AI — System Overview

## What It Does

ClubFlow AI automates the full prospect lifecycle for a sports club — from the first Telegram message to a signed membership — with zero manual follow-up.

---

## Architecture

```
Telegram message
  │
  ▼
WF1: Lead Intake + AI Qualification
  │  OpenAI GPT-4o qualifies the message
  │  HubSpot contact created/updated
  │  Hot/warm → booking link sent
  │  Cold → soft nurture reply
  │  BOOK command → direct booking link
  │  YES/NO reply → confirmation or reschedule
  │
  ├─► WF2: Booking + Confirmation + Reminder
  │     Gmail trigger detects calendar booking
  │     HubSpot updated (Trial Scheduled + pending_confirmation=yes)
  │     Telegram: "Reply YES to confirm"
  │     YES via WF1 → start-reminder webhook fired
  │     24h wait → reminder Telegram sent
  │
  ├─► WF3: No-Show Recovery (daily 10 AM)
  │     Detects yesterday's missed trials
  │     Marks HubSpot: No Show
  │     Sends recovery Telegram message
  │     After 3 days: second attempt or → Lost
  │
  ├─► WF4: Follow-up Sequences (daily 9 AM)
  │     Fetches stale New Leads (no contact 2+ days)
  │     GPT-4o generates personalised follow-up
  │     Telegram sent, HubSpot logged
  │     After 5 unanswered → Lost
  │
  └─► WF5: Dashboard Data Sync (hourly)
        Fetches all HubSpot contacts
        Aggregates KPIs, funnel, scores, sports, trends
        POSTs JSON to dashboard endpoint
```

---

## Data Flow

| Data | Source | Destination |
|------|--------|-------------|
| Prospect message | Telegram | WF1 via webhook |
| Lead score + intent | OpenAI GPT-4o | HubSpot custom properties |
| Trial booking | Google Calendar form | WF2 via Gmail trigger |
| Trial confirmation | Telegram (YES reply) | WF2 via `/start-reminder` webhook |
| No-show detection | HubSpot query (daily) | WF3 |
| Follow-up trigger | HubSpot query (daily) | WF4 |
| Dashboard data | HubSpot aggregate | React dashboard |

---

## HubSpot as State Store

HubSpot is the single source of truth for all contact state. Key properties:

| Property | Values | Set By |
|----------|--------|--------|
| `clubflow_stage` | New Lead → Trial Scheduled → Trial Attended → Member Won / Lost / No Show | All workflows |
| `ai_score` | hot / warm / cold | WF1 |
| `pending_confirmation` | "yes" / "" | WF2 (set), WF1 (cleared) |
| `trial_date` | ISO datetime | WF2 |
| `follow_up_count` | 0–5+ | WF3, WF4 |
| `last_contacted_at` | ISO datetime | WF1, WF3, WF4 |

---

## Key Design Decisions

**Telegram as the only channel** — Prospects interact entirely via Telegram. No web forms, no email threads. Instant AI responses keep engagement high.

**OpenAI for qualification and follow-up** — GPT-4o scores intent and generates personalised follow-up copy. Temperature 0.7 for qualification (consistent), 0.9 for follow-ups (varied).

**HubSpot as CRM backbone** — Standard CRM v3 API, no third-party integrations required. All state is queryable for the dashboard.

**n8n as orchestration layer** — No custom backend. All logic lives in n8n workflows. Portable, auditable, no server to maintain.

**Google Calendar for booking** — Built-in scheduling UI, zero custom form code. The "Booking Code" field bridges the calendar booking back to the Telegram user.
