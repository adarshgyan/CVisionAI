<div align="center">

# CVisionAI
### AI-Powered Resume Intelligence

**Know exactly how strong your resume is — before the recruiter does.**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_App-a855f7?style=for-the-badge&labelColor=1a0533)](https://c-vision-ai--adarshgyan.replit.app/)
[![GitHub](https://img.shields.io/badge/GitHub-View_Repo-24292e?style=for-the-badge&logo=github)](https://github.com/adarshgyan/CVisionAI)
[![Made with Gemini](https://img.shields.io/badge/AI-Gemini_2.5_Flash-4285F4?style=for-the-badge&logo=google)](https://ai.google.dev/)

</div>

---

## ✦ What is CVisionAI?

**CVisionAI** is a full-stack AI resume analyzer that gives job seekers instant, role-specific feedback on their resume — scored out of 100, with actionable insights to get past ATS filters and land more interviews.

Upload your resume. Pick your target role. Get brutally honest AI feedback in seconds.

---

## ✦ Features

| Feature | Description |
|---|---|
| 📄 **PDF Upload** | Drag and drop your resume — PDF parsed instantly |
| 🎯 **Role-Based Analysis** | Tailored feedback for your specific job target |
| 📊 **Resume Score** | Instant score out of 100 with animated visual ring |
| 💪 **Strengths Breakdown** | What's already working in your resume |
| ⚠️ **Missing Skills** | Gaps identified for your target role |
| 🤖 **ATS Feedback** | Know if your resume survives automated screening |
| 🏷️ **Keyword Recommendations** | Exact keywords to add for better visibility |
| 💡 **Improvement Suggestions** | Concrete, actionable steps to boost your score |

---

## ✦ Tech Stack
```
Frontend          React + Vite + TypeScript
Backend           Node.js + Express 5
AI Engine         Google Gemini 2.5 Flash
PDF Parsing       pdf-parse + multer
Validation        Zod + OpenAPI spec
Architecture      pnpm monorepo (workspaces)
UI Components     shadcn/ui + Tailwind CSS
```

---

## ✦ Supported Job Roles

- 🖥️ Backend Developer
- 🎨 Frontend Developer
- ⚡ Full Stack Developer
- 🤖 Data Scientist / ML Engineer
- 🎭 UI/UX Designer
- 👥 HR / Human Resources
- 📦 Product Manager
- ✏️ Other (custom input)
- 🌐 General (no role — AI uses best practices)

---

## ✦ Local Setup

### Prerequisites
- Node.js 18+
- pnpm — `npm install -g pnpm`

### 1. Clone the repo
```bash
git clone https://github.com/adarshgyan/CVisionAI.git
cd CVisionAI
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Set up environment variables
Create a `.env` file inside `artifacts/api-server/`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

> Get a free Gemini API key at [aistudio.google.com](https://aistudio.google.com)

### 4. Run the app

**Terminal 1 — Backend:**
```bash
cd artifacts/api-server
pnpm dev
```

**Terminal 2 — Frontend:**
```bash
cd artifacts/resumeiq
pnpm dev
```

Open **http://localhost:5173** 🎉

---

## ✦ How It Works
```
1. User uploads PDF resume
        ↓
2. Backend extracts text via pdf-parse
        ↓
3. Text + job role sent to Gemini 2.5 Flash
        ↓
4. AI returns structured JSON (score, strengths,
   missing skills, ATS feedback, keywords)
        ↓
5. Frontend animates results onto screen
        ↓
6. User gets full breakdown instantly ✅
```

---

## ✦ Project Structure
```
CVisionAI/
├── artifacts/
│   ├── api-server/              # Express backend
│   │   └── src/
│   │       ├── routes/          # API route handlers
│   │       └── services/
│   │           ├── aiAnalyzer.ts    # Gemini AI integration
│   │           └── pdfParser.ts     # PDF text extraction
│   └── resumeiq/                # React frontend
│       └── src/
│           ├── components/      # UI components
│           ├── pages/           # App pages
│           └── hooks/           # Custom React hooks
├── lib/
│   ├── api-spec/                # OpenAPI specification
│   ├── api-zod/                 # Generated Zod schemas
│   └── api-client-react/        # Generated React Query hooks
├── README.md
└── pnpm-workspace.yaml
```

---

## ✦ Target Users

- 🎓 **Students** preparing for campus placements
- 💼 **Job Seekers** applying for new roles
- 🌱 **Freshers** entering the job market
- 👨‍💻 **Developers** prepping for technical interviews

---

## ✦ Author

**Adarsh Gyan**

[![GitHub](https://img.shields.io/badge/GitHub-adarshgyan-24292e?style=flat-square&logo=github)](https://github.com/adarshgyan)

---

<div align="center">

Made with 💜 and way too much caffeine

⭐ **Star this repo if CVisionAI helped you!**

</div>
