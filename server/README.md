# NSCT Pulse - Express.js Backend Server

Dedicated Express.js + TypeScript backend for the **NSCT Pulse** preparation portal.

## 🛠️ Tech Stack
- **Runtime:** Node.js (v18+)
- **Framework:** Express.js 4
- **Language:** TypeScript 5
- **Database:** Supabase (PostgreSQL 17 + Realtime)
- **Dev Runner:** `tsx watch` (instant TypeScript execution and hot reloading)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (already pre-configured for local Docker Supabase):
```env
PORT=5000
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
CLIENT_URL=http://localhost:8080,http://localhost:3000
```

### 3. Run the Development Server
```bash
npm run dev
```
The server will start on `http://localhost:5000`.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 📡 API Endpoints

### 🩺 Health & Status
- **`GET /health`** - Basic server and Supabase status.
- **`GET /api/v1/health`** - System uptime and status.

### 👤 Student Profile & Room Code
- **`GET /api/profile?userId=<USER_ID>`** - Fetch student profile by Supabase user id.
- **`POST /api/profile`** - Create/update profile and generate unique Student Room Code (e.g. `CUI-4829`, `FAST-1042`).
  - **Body:** `{ userId, fullName, email, phoneNumber, university, semester, uniPrefix }`

### ⚔️ 1v1 Peer Battle Arena
- **`POST /api/battle`** - Manage 1v1 challenges and rooms.
  - **Invite Friend:** `{ action: "INVITE_FRIEND", senderCode, senderName, senderUni, receiverCode, subjectName }`
  - **Accept Invite:** `{ action: "ACCEPT_INVITE", inviteId, roomCode }`
  - **Decline Invite:** `{ action: "DECLINE_INVITE", inviteId }`
  - **Get Room:** `{ action: "GET_ROOM", roomCode }`

### 📝 Test Attempts & Progress
- **`GET /api/attempts?userId=<USER_ID>`** - Fetch history of completed test & sprint attempts.
- **`POST /api/attempts`** - Save completed quiz/test attempt.
  - **Body:** `{ userId, subjectName, scorePercent, weightedAccuracy, avgPaceSec, results }`
