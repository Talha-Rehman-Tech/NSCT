# NSCT-Pulse — Full-Stack Monorepo

> **Exam Preparation & Cognitive Telemetry Platform for Pakistan's HEC National Skills Competency Test (NSCT).**

The project is structured as a modular full-stack monorepo featuring a **Next.js 14** client, an independent **Express.js** TypeScript server, and a local **Supabase** (PostgreSQL 17 + Realtime) Docker stack.

---

## 📁 Repository Structure

```
Learn with Talha/
├── client/                     # Next.js 14 (App Router) Frontend
│   ├── src/                    # Pages, components, context, styling
│   ├── .env                    # Client environment configuration
│   ├── package.json            # Frontend dependencies
│   ├── tailwind.config.ts      # Editorial Warm Cream / Obsidian theme
│   └── tsconfig.json
│
├── server/                     # Express.js + TypeScript Backend
│   ├── src/
│   │   ├── server.ts           # Central Express app & middleware
│   │   ├── config/supabase.ts  # Supabase client / admin initialization
│   │   ├── routes/             # Profile, Battle, Attempts, Health
│   │   └── data/               # Battle sprint questions
│   ├── .env                    # Server environment configuration
│   ├── package.json            # Express & Node dependencies
│   └── tsconfig.json
│
├── supabase/                   # Local Supabase Docker & Database
│   ├── docker-compose.yml      # Local stack (Postgres, Kong, Studio, Realtime)
│   ├── migrations/             # Schema definitions & table migrations
│   └── schema.sql              # Clean SQL schema
│
├── package.json                # Root convenience scripts
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Start Local Supabase (Docker)
Ensure Docker Desktop is running, then start the local database stack:
```bash
cd supabase
docker compose up -d
```
- **Supabase Studio (Dashboard):** [http://localhost:54323](http://localhost:54323)
- **REST / Realtime API (Kong):** [http://localhost:54321](http://localhost:54321)
- **PostgreSQL Database:** `localhost:54322` (`postgres:postgres`)

---

### 2. Run the Express Backend Server
Open a terminal in `server/` or run from root:
```bash
# From root:
npm run dev:server

# Or directly in server/:
cd server
npm install
npm run dev
```
Server runs on **`http://localhost:5000`** with live hot reloading (`tsx watch`).
Check health at: [http://localhost:5000/health](http://localhost:5000/health)

---

### 3. Run the Next.js Frontend Client
Open a second terminal in `client/` or run from root:
```bash
# From root:
npm run dev:client

# Or directly in client/:
cd client
npm install
npm run dev
```
Client runs on **`http://localhost:8080`** (or `http://localhost:3000`).

---

## 📡 Express Server Endpoints (`server/`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server and Supabase status check |
| `GET` | `/api/v1/health` | System uptime & health |
| `GET` | `/api/profile?userId=...` | Retrieve student profile by user ID |
| `POST` | `/api/profile` | Create profile & generate unique Student Room Code (e.g. `CUI-4829`) |
| `POST` | `/api/battle` | 1v1 Arena challenges (`INVITE_FRIEND`, `ACCEPT_INVITE`, `GET_ROOM`) |
| `GET` | `/api/attempts?userId=...` | Fetch user test attempts history |
| `POST` | `/api/attempts` | Save completed quiz / test attempt |

---

## 🛠️ Root Convenience Commands

| Command | Action |
|---|---|
| `npm run dev:client` | Launch Next.js 14 frontend |
| `npm run dev:server` | Launch Express.js backend |
| `npm run build:client` | Build Next.js frontend for production |
| `npm run build:server` | Compile Express.js backend to `dist/` |
| `npm run start:client` | Start production Next.js server |
| `npm run start:server` | Start production Express server (`node dist/server.js`) |
