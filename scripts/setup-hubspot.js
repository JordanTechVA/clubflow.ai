// scripts/setup-hubspot.js
// Creates all 9 custom contact properties required by ClubFlow AI
// Run once: node scripts/setup-hubspot.js

import 'dotenv/config';

const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY?.trim();
if (!HUBSPOT_API_KEY) {
  console.error('Missing HUBSPOT_API_KEY in .env');
  process.exit(1);
}

const BASE = 'https://api.hubapi.com/crm/v3/properties/contacts';
const HEADERS = {
  'Authorization': `Bearer ${HUBSPOT_API_KEY}`,
  'Content-Type': 'application/json'
};

const properties = [
  {
    name: 'telegram_chat_id',
    label: 'Telegram Chat ID',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Telegram chat ID used to send messages back to the prospect'
  },
  {
    name: 'ai_score',
    label: 'AI Score',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Lead qualification score from GPT-4o: hot, warm, or cold'
  },
  {
    name: 'lead_intent',
    label: 'Lead Intent',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Detected intent: join_club, just_asking, pricing, schedule_trial, unknown'
  },
  {
    name: 'sport_interest',
    label: 'Sport Interest',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Sport the prospect mentioned in their first message'
  },
  {
    name: 'clubflow_stage',
    label: 'ClubFlow Stage',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Pipeline stage: New Lead, Trial Scheduled, Trial Attended, Member Won, Lost'
  },
  {
    name: 'follow_up_count',
    label: 'Follow Up Count',
    type: 'number',
    fieldType: 'number',
    groupName: 'contactinformation',
    description: 'Number of automated follow-up messages sent'
  },
  {
    name: 'last_contacted_at',
    label: 'Last Contacted At',
    type: 'datetime',
    fieldType: 'date',
    groupName: 'contactinformation',
    description: 'Timestamp of last automated Telegram message sent'
  },
  {
    name: 'trial_date',
    label: 'Trial Date',
    type: 'datetime',
    fieldType: 'date',
    groupName: 'contactinformation',
    description: 'Scheduled trial session date and time'
  },
  {
    name: 'pending_confirmation',
    label: 'Pending Confirmation',
    type: 'string',
    fieldType: 'text',
    groupName: 'contactinformation',
    description: 'Set to "yes" when awaiting YES/NO reply from prospect for trial confirmation'
  }
];

let created = 0;
let skipped = 0;
let failed = 0;

for (const prop of properties) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify(prop)
  });

  if (res.ok) {
    console.log(`  ✓ Created: ${prop.name}`);
    created++;
  } else {
    const err = await res.json();
    if (err.category === 'VALIDATION_ERROR' && err.message?.includes('already exists')) {
      console.log(`  – Skipped (already exists): ${prop.name}`);
      skipped++;
    } else {
      console.error(`  ✗ Failed: ${prop.name} — ${err.message}`);
      failed++;
    }
  }
}

console.log(`\nDone. Created: ${created} | Skipped: ${skipped} | Failed: ${failed}`);
