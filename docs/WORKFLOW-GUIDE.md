# ClubFlow AI — Workflow Guide

## WF1: Lead Intake + AI Qualification

**ID:** lA7C9FvVv0IxoHwB  
**Trigger:** Telegram Webhook POST `/webhook/telegram-intake`  
**Active:** Yes

### What it handles

Every Telegram message goes through WF1. It's the router for the entire system:

| Message type | Routing |
|-------------|---------|
| Any message (new lead) | → OpenAI qualification → HubSpot create/update → reply |
| `BOOK` command | → Direct booking link with Booking Code |
| `YES` (pending confirmation) | → Confirmation message → `/start-reminder` webhook |
| `NO` (pending confirmation) | → Reschedule link |

### OpenAI scoring rules

- **hot** — mentions joining, membership, signing up, specific sport
- **warm** — asking about options, pricing, programs; casual farewells/thanks
- **cold** — just saying hi, not interested

Warm farewells get a short goodbye reply only — no booking push.

### HubSpot upsert pattern

WF1 searches for an existing contact by `telegram_chat_id` before creating. If found, updates; if not, creates. This prevents duplicate contacts.

---

## WF2: Booking + Confirmation + Reminder

**ID:** pK52FPj0euh7Pf4V  
**Triggers:** Gmail (new booking email) + Webhook `/webhook/start-reminder`  
**Active:** Yes

### Gmail chain (booking detected)

When a prospect books via Google Calendar:
1. Gmail trigger detects the confirmation email
2. Extracts the "Booking Code" (= `telegram_chat_id`)
3. Looks up HubSpot contact
4. Sets `trial_date` + `pending_confirmation = "yes"`
5. Sends Telegram: "We've got a slot for you — reply YES to confirm or NO to reschedule"

### Reminder chain (YES confirmed)

When WF1 routes a YES reply:
1. WF1 posts to `/webhook/start-reminder` with `{telegram_chat_id, trial_date, name}`
2. WF2 calculates reminder time (trial_date − 24 hours)
3. Waits until that time
4. Sends Telegram reminder

### Edge case: trial_date empty

WF1 guards against calling `/start-reminder` when `trial_date` is blank (can happen if YES is sent before the Gmail booking flow runs). The `IF Trial Date Set` node in WF1 skips the reminder call and goes directly to HubSpot cleanup.

---

## WF3: No-Show Recovery

**ID:** 6Fkknej2kkEYy2zT  
**Trigger:** Schedule, daily 10:00 AM  
**Active:** Yes

### Chain A — New no-shows

Fetches contacts where `clubflow_stage = Trial Scheduled` AND `trial_date = yesterday`. Marks them `No Show`, sends a recovery Telegram, logs the activity.

### Chain B — Follow-up on existing no-shows

Fetches contacts where `clubflow_stage = No Show` AND `last_contacted_at <= 3 days ago`.
- `follow_up_count < 2` → sends second recovery message, increments count
- `follow_up_count >= 2` → marks `Lost`

---

## WF4: Follow-up Sequences

**ID:** 6uOWA8VwuRKBEiBZ  
**Trigger:** Schedule, daily 9:00 AM  
**Active:** Yes

Fetches `New Lead` contacts not contacted in 2+ days. For each:
1. Builds a personalised GPT-4o prompt using `firstname`, `lead_intent`, `sport_interest`, `follow_up_count`
2. Sends the generated message via Telegram
3. Updates `last_contacted_at` + increments `follow_up_count`
4. If `follow_up_count >= 5` → marks `Lost`

---

## WF5: Dashboard Data Sync

**ID:** nEwCgMWyDZyypy3o  
**Trigger:** Schedule, every hour  
**Active:** Yes

Fetches all ClubFlow contacts from HubSpot and computes:
- KPIs (total leads, hot leads, trial rate, conversion rate, members won, lost)
- Funnel stage counts
- Score distribution (hot/warm/cold)
- Top sports by frequency
- 30-day weekly trend (leads per day)
- Follow-up effectiveness (conversion rate by touchpoint)
- Recent activity feed (last 10 contacts)

POSTs the aggregated JSON to the dashboard endpoint.

**Manual setup required:**
- Patch `HUBSPOT_PAT_PLACEHOLDER` in `Fetch HubSpot Contacts` node
- Patch `DASHBOARD_URL_PLACEHOLDER` once dashboard is deployed
