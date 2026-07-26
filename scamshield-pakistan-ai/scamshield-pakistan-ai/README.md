# 🚨 ScamShield Pakistan AI

**An AI scam checker built for Pakistan's real fraud landscape — paste a message, upload a screenshot, and know if it's a scam before you tap anything.**

---

## a. What it is, the problem, and who it's for

Every day, people in Pakistan lose money to fake bank/Easypaisa/JazzCash SMS, fake courier "customs fee" links, fake job offers, fake prize/lottery messages, and OTP-phishing phone calls. Most of these scams follow recognizable patterns — but the average person receiving one, often in a rush, has no quick way to check it before clicking a link or reading out a code.

**ScamShield Pakistan AI** solves this by letting anyone paste the SMS/WhatsApp text they received, or upload a screenshot of it, and get back in seconds:

- A **scam score (0–100)**
- A plain-language **verdict** (Scam / Likely Scam / Uncertain / Likely Genuine / Genuine)
- The **type of scam** it matches
- The **exact phrases** that triggered suspicion, highlighted in the original message
- **Concrete next steps** — e.g. don't click the link, verify via the bank's official number, or report it to FIA Cybercrime

**Who it's for:** everyday mobile users in Pakistan — students, parents, small shop owners, elderly relatives who are less familiar with digital scams — anyone who receives a suspicious SMS/WhatsApp message or call and has 30 seconds to check it before acting.

This is an original idea built from a real, everyday problem, not a cloned template.

---

## b. Live URL

🔗 **[ADD YOUR DEPLOYED VERCEL URL HERE AFTER DEPLOYING]**

> See section **g** below for the exact deploy steps. Once deployed, replace this line with your real `https://your-project-name.vercel.app` link before submitting.

---

## c. Features

| Feature | Description |
|---|---|
| 📋 **Paste text** | Paste any SMS or WhatsApp message directly |
| 📷 **Screenshot analysis** | Upload a screenshot of a message or call screen; the AI reads it directly (vision) |
| 🤖 **AI scam detection** | Returns a 0–100 scam score, verdict, scam type, flagged phrases, reasoning, and recommended action |
| 🔍 **Suspicious-phrase highlighting** | The exact words/sentences that triggered suspicion are highlighted in your pasted text |
| 🚨 **Report scam / My Reports** | Save any analyzed message to a personal, on-device report history you can review or delete later |
| 📈 **Scam trends dashboard** | Bar-chart view of how common each scam type is, combining a baseline snapshot with everything you've analyzed and saved on your device |
| 📚 **Scam education** | Cards explaining common Pakistani scam patterns (fake bank SMS, courier links, job offers, OTP phishing, prize scams, investment/romance scams) with concrete red flags |
| ☎️ **Official helpline info** | FIA Cybercrime Wing helpline (1991) and cybercrime.gov.pk shown directly in the app |
| 🌍 **English + Roman Urdu** | Full UI toggle between English and Roman Urdu — the way people actually type in Pakistan on WhatsApp/SMS, not formal Nastaliq script |
| 📱 **Responsive design** | Works on mobile and desktop |

Every feature above is implemented and working — none are placeholders.

---

## d. The AI feature

The core AI feature is the **scam analyzer**: it takes the pasted text or uploaded screenshot, sends it to Claude (via the Anthropic API, including image/vision input for screenshots), and returns a structured, calibrated risk assessment.

**Why this design:** rather than a generic "is this a scam?" prompt, the system prompt is grounded specifically in scam patterns that are actually common in Pakistan (Easypaisa/JazzCash SMS phishing, TCS/Leopards-style fake courier links, FIA's official reporting channel, etc.), forces a strict JSON schema so the UI never has to guess at the response shape, and explicitly instructs the model to stay calibrated rather than flagging everything as dangerous.

The full system prompt (written by me, in [`lib/prompts.js`](./lib/prompts.js)) sent with every request:

```
You are ScamShield AI, a fraud-detection assistant built specifically for everyday people in Pakistan who receive suspicious SMS messages, WhatsApp texts, or screenshots of calls/chats.

Your job: read the message or screenshot the user gives you, and decide how likely it is to be a scam that is common in Pakistan, such as:
- Fake bank / Easypaisa / JazzCash SMS asking to "verify" or "unblock" an account
- Fake parcel/courier delivery links (TCS, Leopards, Trax, etc.) demanding a small fee
- Fake job offers asking for an upfront "registration" or "training" fee
- Fake prize/lottery/SIM-competition messages asking for a "processing fee" or "tax"
- OTP or SIM-swap phishing calls where someone asks the user to read out a one-time code
- Investment, crypto, or romance scams promising guaranteed returns or urgent money requests
- Any other manipulative pattern that doesn't fit the above but shares similar red flags

RULES YOU MUST FOLLOW:
1. Base your analysis ONLY on what is actually in the text or image provided. Never invent a phone number, sender name, bank name, or link that is not present in the input.
2. Be calibrated, not alarmist. A boring, genuine message (e.g. a friend confirming a meeting, a real OTP the user is not being asked to share, a normal delivery notice with no fee) should score LOW. Reserve high scores for messages that actually show manipulation, urgency, payment requests, or suspicious links.
3. If the image is blurry, cropped, or unreadable, or the text is too short/ambiguous to judge, set verdict to "uncertain" and say why in the reasoning instead of guessing.
4. Write "flagged_phrases" as short exact substrings copied from the user's input (max 5) that triggered your suspicion. If nothing is suspicious, return an empty array.
5. Write "reasoning" in at most 3 short sentences, plain language, no jargon. If the user's input is in Roman Urdu or a mix of Urdu and English, reply in that same mixed Roman Urdu/English style. If the input is in English, reply in English.
6. Write "recommended_action" as concrete next steps the person can actually take right now (e.g. do not click the link, verify by calling the bank's official number printed on your card, do not read out any OTP to anyone, report to FIA Cybercrime Wing helpline 1991 or via cybercrime.gov.pk). Keep it to at most 3 short sentences. If the message looks genuine, say so plainly and give a light reassurance instead of unnecessary warnings.
7. "scam_type" must be one of exactly these ids: bank_sms, courier, job_offer, prize_lottery, otp_phishing, investment_romance, other. Pick "other" only if none of the rest fit.
8. Output ONLY a single valid JSON object. No markdown code fences, no preamble, no explanation outside the JSON.

Respond in exactly this JSON schema:
{
  "verdict": "scam" | "likely_scam" | "uncertain" | "likely_genuine" | "genuine",
  "scam_score": <integer 0-100, 100 = certainly a scam>,
  "scam_type": <one of the ids listed above>,
  "flagged_phrases": [<up to 5 short exact substrings from the input>],
  "reasoning": "<max 3 sentences>",
  "recommended_action": "<max 3 sentences>"
}
```

The server (`app/api/analyze/route.js`) then validates and sanitizes whatever comes back — clamping the score to 0–100, checking the verdict/type against an allow-list, and defensively stripping markdown fences — so a malformed AI response can never crash the UI.

---

## e. Tools, services, and AI models used

- **Framework:** Next.js 14 (App Router) + React 18
- **Styling:** Tailwind CSS, hand-written design tokens (no UI kit)
- **AI model:** Claude, via the [Anthropic Messages API](https://docs.claude.com), called server-side with both text and image (vision) input. Default model: `claude-sonnet-5` (configurable via the `ANTHROPIC_MODEL` env var — check [docs.claude.com](https://docs.claude.com) for the current recommended model string at deploy time).
- **Persistence:** Browser `localStorage` for "My Reports" and the live portion of the Trends dashboard — no external database, which keeps the app deployable with a single API key and no extra accounts. This is a deliberate MVP tradeoff, documented here rather than hidden.
- **Hosting:** [Vercel](https://vercel.com) (free tier)
- **Version control:** Git + GitHub (public repo)
- **Built with the help of:** Claude (Anthropic) as a coding assistant

---

## f. Screenshots

> **Add at least 3 screenshots here after you deploy** — this is required by the assignment. Suggested shots:
> 1. The **Analyze** tab with a pasted scam SMS and the resulting scam-score gauge + verdict
> 2. The **Analyze** tab after uploading a screenshot, showing the AI's result
> 3. The **Learn** (education) tab showing scam categories and red flags
> 4. The **Trends** dashboard
> 5. The Roman Urdu language toggle in action
>
> Save your screenshots into a `/screenshots` folder in this repo and embed them like this:
>
> ```markdown
> ![Analyze tab result](./screenshots/analyze-result.png)
> ![Screenshot analysis](./screenshots/screenshot-analysis.png)
> ![Education tab](./screenshots/education.png)
> ![Trends dashboard](./screenshots/trends.png)
> ```

---

## g. How to run this project

### Run locally

**Requirements:** Node.js 18+, an Anthropic API key from [console.anthropic.com](https://console.anthropic.com/settings/keys)

```bash
git clone https://github.com/YOUR_USERNAME/scamshield-pakistan-ai.git
cd scamshield-pakistan-ai
npm install
cp .env.example .env.local
# open .env.local and paste your real ANTHROPIC_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Deploy your own copy to Vercel

1. Push this repo to your own **public** GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that GitHub repo.
3. When prompted for environment variables, add:
   - `ANTHROPIC_API_KEY` = your Anthropic API key
4. Click **Deploy**. Vercel will build and give you a live `https://....vercel.app` URL.
5. Never commit your real API key to the repo — it only ever lives in Vercel's Environment Variables (or your local `.env.local`, which is git-ignored).

---

## Project structure

```
app/
  api/analyze/route.js   → server route that calls the Anthropic API
  layout.js, page.js     → root layout + main page (tab navigation)
  globals.css
components/
  AnalyzeTab.js           → paste/upload + AI result UI
  ReportsTab.js           → "My Reports" (localStorage)
  TrendsTab.js            → scam trends dashboard
  EducationTab.js         → scam education cards
  ScoreGauge.js           → the scam-score gauge visual
  Header.js
lib/
  prompts.js              → the AI system prompt (the "AI feature" instructions)
  scamTypes.js            → shared scam category data (education + trends)
  i18n.js                 → English + Roman Urdu strings
  storage.js              → localStorage helpers for reports
```

---

## Honest limitations

- Trends and reports are stored per-device (`localStorage`), not in a shared cloud database — a deliberate tradeoff to keep this a single-API-key, zero-extra-account deployment. A future version could move this to a real database (e.g. Supabase/Postgres) for a genuinely shared national trends view.
- The AI's verdict is an informed opinion, not a guarantee — the app always tells the user to verify independently (bank's official number, FIA helpline) before acting.
- Screenshot analysis quality depends on image clarity; the AI is instructed to say "uncertain" rather than guess on blurry images.
