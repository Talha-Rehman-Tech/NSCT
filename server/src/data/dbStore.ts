import fs from "fs";
import path from "path";

const DATA_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "database.json");


export interface StoredProfile {
  user_id: string;
  full_name: string;
  email: string;
  phone_number: string;
  university: string;
  semester: string;
  student_code: string;
  created_at: string;
}

export interface StoredAttempt {
  id: string;
  user_id: string;
  subject_name: string;
  score_percent: number;
  weighted_accuracy: number;
  avg_pace_sec: number;
  results: any;
  created_at: string;
}

export interface StoredBattleRoom {
  room_code: string;
  subject_name: string;
  host_code: string;
  host_name: string;
  questions: any[];
  status: "WAITING" | "ACTIVE" | "COMPLETED";
  created_at: string;
}

export interface StoredBattleInvite {
  id: string;
  sender_code: string;
  sender_name: string;
  sender_uni: string;
  receiver_code: string;
  subject_name: string;
  room_code: string;
  status: "PENDING" | "ACCEPTED" | "DECLINED";
  created_at: string;
}

interface DatabaseSchema {
  profiles: Record<string, StoredProfile>; // key: user_id
  attempts: Record<string, StoredAttempt[]>; // key: user_id
  battle_rooms: Record<string, StoredBattleRoom>; // key: room_code
  battle_invites: Record<string, StoredBattleInvite>; // key: id
}

const defaultDatabase: DatabaseSchema = {
  profiles: {
    "demo-user-1": {
      user_id: "demo-user-1",
      full_name: "Talha Rehman",
      email: "talharehman2567@gmail.com",
      phone_number: "+92 300 1234567",
      university: "COMSATS University Islamabad (CUI)",
      semester: "7th Semester",
      student_code: "CUI-2026",
      created_at: new Date().toISOString(),
    },
  },
  attempts: {},
  battle_rooms: {},
  battle_invites: {},
};

class ExpressDbStore {
  private db: DatabaseSchema = defaultDatabase;

  constructor() {
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, "utf-8");
        this.db = { ...defaultDatabase, ...JSON.parse(raw) };
      } else {
        this.save();
      }
    } catch (err) {
      console.warn("[ExpressDbStore] Falling back to memory database:", err);
      this.db = defaultDatabase;
    }
  }

  private save() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.db, null, 2), "utf-8");
    } catch (err) {
      console.error("[ExpressDbStore] Save error:", err);
    }
  }

  // --- Profiles ---
  getProfileByUserId(userId: string): StoredProfile | null {
    return this.db.profiles[userId] || null;
  }

  getProfileByStudentCode(code: string): StoredProfile | null {
    const formatted = code.trim().toUpperCase();
    return (
      Object.values(this.db.profiles).find(
        (p) => p.student_code.toUpperCase() === formatted
      ) || null
    );
  }

  upsertProfile(profile: Omit<StoredProfile, "created_at">): StoredProfile {
    const existing = this.db.profiles[profile.user_id];
    const saved: StoredProfile = {
      ...profile,
      created_at: existing ? existing.created_at : new Date().toISOString(),
    };
    this.db.profiles[profile.user_id] = saved;
    this.save();
    return saved;
  }

  // --- Attempts ---
  addAttempt(attempt: Omit<StoredAttempt, "id" | "created_at">): StoredAttempt {
    const newAttempt: StoredAttempt = {
      ...attempt,
      id: `att-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      created_at: new Date().toISOString(),
    };
    if (!this.db.attempts[attempt.user_id]) {
      this.db.attempts[attempt.user_id] = [];
    }
    this.db.attempts[attempt.user_id].unshift(newAttempt);
    this.save();
    return newAttempt;
  }

  getAttempts(userId: string): StoredAttempt[] {
    return this.db.attempts[userId] || [];
  }

  // --- Battle Rooms ---
  upsertRoom(room: StoredBattleRoom) {
    this.db.battle_rooms[room.room_code] = room;
    this.save();
  }

  getRoom(roomCode: string): StoredBattleRoom | null {
    return this.db.battle_rooms[roomCode] || null;
  }

  updateRoomStatus(roomCode: string, status: StoredBattleRoom["status"]) {
    if (this.db.battle_rooms[roomCode]) {
      this.db.battle_rooms[roomCode].status = status;
      this.save();
    }
  }

  // --- Battle Invites ---
  createInvite(invite: Omit<StoredBattleInvite, "id" | "created_at">): StoredBattleInvite {
    const newInvite: StoredBattleInvite = {
      ...invite,
      id: `inv-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      created_at: new Date().toISOString(),
    };
    this.db.battle_invites[newInvite.id] = newInvite;
    this.save();
    return newInvite;
  }

  updateInviteStatus(inviteId: string, status: StoredBattleInvite["status"]) {
    if (this.db.battle_invites[inviteId]) {
      this.db.battle_invites[inviteId].status = status;
      this.save();
    }
  }

  getInvitesForReceiver(receiverCode: string): StoredBattleInvite[] {
    const formatted = receiverCode.trim().toUpperCase();
    return Object.values(this.db.battle_invites).filter(
      (inv) => inv.receiver_code.toUpperCase() === formatted && inv.status === "PENDING"
    );
  }
}

export const dbStore = new ExpressDbStore();
