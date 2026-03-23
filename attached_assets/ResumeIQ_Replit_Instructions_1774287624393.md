# 🎯 ResumeIQ — AI-Powered Resume Analyzer
### Full-Stack Replit Build Prompt (Node.js + React)

---

## 🧠 Project Overview

Build **ResumeIQ** — a sleek, AI-powered resume analyzer that lets users upload their resume (PDF), select a target job role, and instantly receive a detailed AI-generated score and improvement report. The full report is also automatically delivered to the user's inbox via Gmail.

The app should feel premium, fast, and intelligent — built for students, freshers, and job seekers who want an edge in their job hunt.

---

## 🎨 UI Design System

> Implement this design language **consistently across every screen and component.**

### Color Palette
```
Background:     #0a0a0f  (deep black)
Primary Grad:   linear-gradient(135deg, #6c22bd → #9b4dca → #1a0533)
Accent:         #a855f7  (vivid purple)
Glow:           rgba(168, 85, 247, 0.25)
Surface Glass:  rgba(255, 255, 255, 0.05)
Border Glass:   rgba(168, 85, 247, 0.2)
Text Primary:   #f0e6ff
Text Muted:     #9b87b8
Success:        #22d3a5
Error:          #f87171
```

### Visual Style
- **Theme:** Dark glassmorphism with deep purple gradients
- **Cards & Panels:** Frosted glass effect — `backdrop-filter: blur(20px)`, semi-transparent backgrounds, purple-tinted borders
- **Backgrounds:** Layered mesh gradients with subtle animated orbs/blobs drifting in the background (CSS keyframe animations)
- **Typography:** Use `Sora` or `Plus Jakarta Sans` for headings, `DM Sans` for body — import from Google Fonts
- **Inputs & Buttons:** Glass-styled inputs with glowing purple borders on focus; primary CTA button with full gradient fill + subtle glow shadow on hover
- **Score Display:** Large circular progress ring (SVG-based) with animated fill, showing score out of 100 in vivid purple
- **Micro-interactions:** Smooth transitions on all state changes (upload → loading → results); subtle hover lift effects on cards
- **Loading State:** Full-screen frosted overlay with animated pulsing spinner and rotating status messages
- **Overall Feel:** Think: premium SaaS product meets futuristic AI tool — not a student project, but something you'd pay for

---

## 🧩 Core Features

### 1. 📄 Resume Upload
- Drag-and-drop upload zone styled as a glassy dashed-border card
- Accepts **PDF files only** (validate on frontend and backend)
- Show filename and file size after selection
- Extract full resume text server-side using `pdf-parse`

---

### 2. 🎯 Role-Based Evaluation
Dropdown with these options:
- Backend Developer
- Frontend Developer
- Full Stack Developer
- Data Scientist / ML Engineer
- UI/UX Designer
- HR / Human Resources
- Product Manager
- Other (triggers a custom text input field)
- *(Leave blank for general evaluation)*

If no role is selected → AI uses general resume best practices to evaluate.

---

### 3. 📧 Email Input
- User provides their email address to receive the full report
- Validate format on frontend before submission

---

### 4. 🤖 AI Resume Analysis (OpenAI or Gemini)

Send extracted resume text + selected role to the LLM. Ask the AI to return a structured JSON response containing:

```json
{
  "score": 78,
  "role_evaluated_for": "Frontend Developer",
  "strengths": ["..."],
  "missing_skills": ["..."],
  "improvement_suggestions": ["..."],
  "ats_feedback": "...",
  "keyword_recommendations": ["..."],
  "final_recommendation": "..."
}
```

Craft a detailed system prompt that instructs the AI to:
- Be specific to the job role (or general if none selected)
- Evaluate ATS compatibility, structure, keywords, impact, and clarity
- Return **only valid JSON** (no markdown, no prose outside JSON)

---

### 5. ⏳ Processing Experience
Show a full-screen frosted glass overlay with:
- Animated purple spinner
- Rotating status messages every 2–3 seconds:
  - "📄 Reading your resume..."
  - "🤖 Analyzing for the selected role..."
  - "📊 Scoring your resume out of 100..."
  - "✉️ Preparing your report..."
  - "🚀 Almost there..."

---

### 6. 📊 Results Display (In-App)

After analysis completes, display on the results screen:
- **Score Ring** — large animated circular SVG showing score/100 with color coding:
  - 0–49: red, 50–74: amber, 75–89: green, 90–100: vivid purple glow
- **Role Badge** — pill showing role evaluated for
- **Strengths Panel** — glass card with green checkmark icons
- **Missing Skills Panel** — glass card with warning icons
- **Improvement Suggestions** — numbered list in glass card
- **ATS Feedback** — dedicated section with ATS score insight
- **Keyword Recommendations** — tag-style pill chips
- **Final Recommendation** — highlighted callout box at the bottom

---

### 7. 📩 Email Report via Gmail

After analysis:
1. Generate a **clean, well-structured HTML email** using the AI response
2. Send it automatically to the user's email via **Gmail (Nodemailer + OAuth2 or App Password)**
3. Email format:
   - Subject: `📊 Your ResumeIQ Report — [Role] | Score: [X]/100`
   - Styled HTML with resume score, strengths, improvements, ATS notes, and final recommendation
4. Show in-app confirmation banner:
   > ✅ *"Your detailed resume report has been sent to your inbox!"*

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| PDF Parsing | `pdf-parse` |
| File Upload | `multer` |
| AI | OpenAI GPT-4o or Google Gemini 1.5 Pro |
| Email | Nodemailer (Gmail SMTP or OAuth2) |
| Fonts | Google Fonts (Sora + DM Sans) |
| Charts/Score | Custom SVG progress ring |

---

## 🔁 End-to-End Flow

```
User uploads PDF + selects role + enters email
        ↓
Frontend sends multipart form to /api/analyze
        ↓
Backend: multer receives file → pdf-parse extracts text
        ↓
Backend: sends text + role to OpenAI/Gemini → receives JSON response
        ↓
Backend: generates HTML email → sends via Nodemailer
        ↓
Backend: returns JSON to frontend
        ↓
Frontend: hides loader → animates results onto screen
        ↓
User sees score, feedback, and email confirmation ✅
```

---

## 📁 Suggested Project Structure

```
resumeiq/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadForm.jsx
│   │   │   ├── LoadingOverlay.jsx
│   │   │   ├── ResultsPanel.jsx
│   │   │   ├── ScoreRing.jsx
│   │   │   └── Navbar.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
│
├── server/                    # Express backend
│   ├── routes/
│   │   └── analyze.js         # /api/analyze route
│   ├── services/
│   │   ├── pdfParser.js       # PDF text extraction
│   │   ├── aiAnalyzer.js      # OpenAI/Gemini call
│   │   └── emailSender.js     # Nodemailer email
│   ├── uploads/               # Temp upload storage
│   └── index.js               # App entry point
│
├── .env                       # API keys (never commit)
└── package.json
```

---

## 🔐 Environment Variables

```env
OPENAI_API_KEY=your_openai_key
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your_gmail_app_password
PORT=3001
```

---

## 🧪 Edge Cases to Handle

- PDF upload fails or is corrupted → show user-friendly error
- AI returns malformed JSON → catch and retry or show graceful error
- Email sending fails → still show results in UI, show warning instead
- No role selected → pass "General" to AI, still works perfectly
- File too large → limit to 5MB, show clear message

---

## ✅ Definition of Done

- [ ] User can upload a PDF resume
- [ ] User can select a job role (or leave blank)
- [ ] User enters email
- [ ] Loading overlay shows with rotating messages
- [ ] AI returns score + structured feedback
- [ ] Score animates in via circular ring
- [ ] All feedback sections render cleanly in UI
- [ ] Report email is sent and confirmed in UI
- [ ] Design matches the purple/black glassmorphism spec
- [ ] App runs end-to-end on Replit without errors

---

> **Build this like a product, not a project. Every screen should feel polished, every interaction intentional, and every user — whether a fresher or a senior engineer — should feel like the tool was built just for them.**
