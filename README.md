# NSCT-Pulse

> **AI-Powered Adaptive Exam Preparation & Cognitive Telemetry Platform for Pakistan's HEC National Skills Competency Test (NSCT).**

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **GSAP**. Designed with an editorial, high-contrast aesthetic and future-proofed for Node.js REST APIs, Python/FastAPI ML reasoning models, and AWS Cloud (Bedrock, DynamoDB, S3).

---

## 🚀 Key Features

- **Official Blueprint Weightage (100% Alignment)**: All 10 competency areas weighted strictly according to the official HEC NSCT syllabus:
  - Problem Solving & Analytical Ability (20%)
  - Programming Fundamentals (10%)
  - Data Structures & Algorithms (10%)
  - Software Engineering (10%)
  - Databases (10%)
  - Networks & Cloud (10%)
  - Web Development (10%)
  - AI, Machine Learning & Data (10%)
  - Operating Systems (5%)
  - Cyber Security (5%)
- **Adaptive Test Builder (`/practice`)**: Custom practice sets and full-length weighted mock exams with untimed or timed pacing.
- **Cognitive Exam Arena (`/quiz`)**: Millisecond-accurate hesitation tracking against benchmark pacing, with distraction-free single-question UI and keyboard shortcuts (`A-D`, `← →`).
- **Self-Healing 7-Day AI Routine (`/dashboard`)**: Dynamic routine timeline that automatically injects high-priority Rescue Blocks and outputs real-time terminal AI reasoning logs when struggling is detected.
- **Slide-to-Rescue Drawer**: Interactive lecture PDF synthesis, 5-bullet surgical cheat-sheets, and repair MCQs that heal mutated blocks.
- **1v1 Campus Peer Arena (`/arena`)**: Real-time speed sprint against peers and smart mentor matching with top campus scorers.
- **Curriculum & Syllabus Explorer (`/syllabus`)**: Deep breakdown of all 149 official topics with weightage indicators and collapsible subject cards.
- **Editorial Design System**: Warm Cream background (`#F7F5EE`), Obsidian Black containers (`#0D0F0C`), Electric Lime accents (`#C6F432`), and JetBrains Mono telemetry counters.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP
- **Icons & Telemetry UI**: Lucide React, Canvas Confetti
- **Backend & Model Ready**: Async data-access services in `src/services/nsctApi.ts` and modular adapters in `src/lib/api/` prepared for Node.js, Python (vLLM / Ollama), and AWS Bedrock/S3.
- **Database**: PostgreSQL / Supabase schema included in `supabase/schema.sql`.

---

## 📦 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Server
```bash
# Production server on port 8080
npm run build
npm run start

# Or development server
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

Frontend Prototype by **Talha Rehman**
