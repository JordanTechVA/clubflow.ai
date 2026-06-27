// scripts/seed-demo-data.js
// Seeds HubSpot with realistic fake prospects for portfolio demo
// Run once: node scripts/seed-demo-data.js
// WARNING: Creates real HubSpot contacts. Run in a sandbox org if possible.

import 'dotenv/config';

const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY?.trim();
if (!HUBSPOT_API_KEY) {
  console.error('Missing HUBSPOT_API_KEY in .env');
  process.exit(1);
}

const BASE = 'https://api.hubapi.com/crm/v3/objects/contacts';
const HEADERS = {
  'Authorization': `Bearer ${HUBSPOT_API_KEY}`,
  'Content-Type': 'application/json'
};

const sports = ['Basketball', 'Soccer', 'Tennis', 'Swimming', 'Gym', 'Boxing', 'Yoga', 'Cycling'];
const stages = ['New Lead', 'Trial Scheduled', 'Trial Attended', 'Member Won', 'Lost', 'No Show'];
const scores = ['hot', 'warm', 'cold'];
const intents = ['join_club', 'just_asking', 'pricing', 'schedule_trial', 'unknown'];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

const firstNames = [
  'James', 'Maria', 'Alex', 'Sofia', 'Chris', 'Aisha', 'Jordan', 'Priya',
  'Marcus', 'Elena', 'Tyler', 'Fatima', 'Nathan', 'Yuki', 'Diego', 'Chloe',
  'Liam', 'Zara', 'Oscar', 'Nina', 'Ethan', 'Layla', 'Ryan', 'Amara'
];
const lastNames = [
  'Smith', 'Chen', 'Johnson', 'Patel', 'Williams', 'Garcia', 'Brown', 'Kim',
  'Jones', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas'
];

function makeContact(i) {
  const first = rand(firstNames);
  const last = rand(lastNames);
  const score = rand(scores);
  const stage = score === 'cold'
    ? rand(['New Lead', 'Lost'])
    : rand(stages);
  const sport = rand(sports);
  const intent = score === 'hot' ? rand(['join_club', 'schedule_trial']) : rand(intents);
  const followUpCount = stage === 'New Lead' ? Math.floor(Math.random() * 5) : 0;
  const chatId = String(100000000 + i);

  const props = {
    firstname: first,
    lastname: last,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@demo.clubflow.ai`,
    telegram_chat_id: chatId,
    ai_score: score,
    lead_intent: intent,
    sport_interest: sport,
    lead_source: 'telegram',
    clubflow_stage: stage,
    follow_up_count: String(followUpCount),
    last_contacted_at: daysAgo(Math.floor(Math.random() * 14))
  };

  if (stage === 'Trial Scheduled') {
    props.trial_date = daysFromNow(Math.floor(Math.random() * 7) + 1);
  }
  if (stage === 'Trial Attended' || stage === 'Member Won') {
    props.trial_date = daysAgo(Math.floor(Math.random() * 14) + 1);
  }

  return { properties: props };
}

const contacts = Array.from({ length: 87 }, (_, i) => makeContact(i + 1));

let created = 0;
let failed = 0;

for (const contact of contacts) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify(contact)
  });

  if (res.ok) {
    const data = await res.json();
    console.log(`  ✓ Created: ${contact.properties.firstname} ${contact.properties.lastname} (${data.id})`);
    created++;
  } else {
    const err = await res.json();
    console.error(`  ✗ Failed: ${contact.properties.firstname} — ${err.message}`);
    failed++;
  }

  // Avoid HubSpot rate limit (10 req/s)
  await new Promise(r => setTimeout(r, 120));
}

console.log(`\nDone. Created: ${created} | Failed: ${failed}`);
