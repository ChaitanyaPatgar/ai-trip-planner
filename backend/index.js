// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
// const fetch = require('node-fetch'); // or global fetch
const Database = require('better-sqlite3');
const app = express();
app.use(cors());
app.use(express.json());


const db = new Database('./trips.db');
// create simple table to store saved plans
db.exec(
`CREATE TABLE IF NOT EXISTS plans (
id INTEGER PRIMARY KEY,
title TEXT,
input_json TEXT,
result_json TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const PORT = process.env.PORT || 4000;


// helper: call OpenAI (generic)
async function callOpenAI(prompt) {
const url = 'https://api.openai.com/v1/chat/completions';
const body = {
model: 'gpt-4o-mini', // change if you don't have access; use 'gpt-4' or 'gpt-3.5-turbo'
messages: [
{ role: 'system', content: 'You are an expert travel planner. Produce structured JSON itinerary.' },
{ role: 'user', content: prompt }
],
temperature: 0.2,
max_tokens: 1200
};
const res = await fetch(url, {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Authorization': `Bearer ${OPENAI_API_KEY}`
},
body: JSON.stringify(body)
});
if (!res.ok) {
const txt = await res.text();
throw new Error(`OpenAI error: ${res.status} ${txt}`);
}
const data = await res.json();
return data.choices[0].message.content;
}
// POST /api/plan — create a plan
app.post('/api/plan', async (req, res) => {
try {
const { destination, startDate, endDate, interests, travelers, budget } = req.body;


// Build a clear prompt asking for structured JSON output
const prompt = `Create a travel plan JSON for destination: ${destination}. Start: ${startDate}, End: ${endDate}. Interests: ${interests}. Travelers: ${travelers}. Budget: ${budget}. Respond ONLY with a JSON object with keys: title, overview, daily_itinerary (array of days with activities), packing_list (array), budget_breakdown (object with estimates), maps (array of links).`;


const aiText = await callOpenAI(prompt);

// Try to parse JSON from AI response (common issue: extra text). We'll attempt to locate the first { ... }
let json;
try {
json = JSON.parse(aiText);
} catch (e) {
// attempt to extract JSON substring
const start = aiText.indexOf('{');
const end = aiText.lastIndexOf('}');
if (start !== -1 && end !== -1) {
const substr = aiText.slice(start, end + 1);
json = JSON.parse(substr);
} else throw e;
}
const stmt = db.prepare('INSERT INTO plans (title, input_json, result_json) VALUES (?, ?, ?)');
const info = stmt.run(json.title || `Plan for ${destination}`, JSON.stringify(req.body), JSON.stringify(json));


res.json({ id: info.lastInsertRowid, plan: json });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.message });
}
});


// GET /api/plans — list saved plans
app.get('/api/plans', (req, res) => {
const rows = db.prepare('SELECT id, title, created_at FROM plans ORDER BY created_at DESC').all();
res.json(rows);
});
// GET /api/plan/:id — get plan by id
app.get('/api/plan/:id', (req, res) => {
const row = db.prepare('SELECT * FROM plans WHERE id = ?').get(req.params.id);
if (!row) return res.status(404).json({ error: 'Not found' });
res.json({ id: row.id, title: row.title, input: JSON.parse(row.input_json), plan: JSON.parse(row.result_json), created_at: row.created_at });
});


app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));