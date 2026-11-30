import { profileRepository, ProfileRecord } from "./profileRepository.js";
import { DEMO_AUTH_USER } from "../../middleware/auth.js";

export const DEMO_PROFILE_FALLBACK: ProfileRecord = {
  id: "00000000-0000-0000-0000-000000000001",
  auth_user_id: DEMO_AUTH_USER.authUserId,
  room_code: "CUI-2026",
  display_name: "Talha Rehman",
  email: "talha.demo@cui.edu.pk",
  phone_number: "+92 300 1234567",
  university: "COMSATS University Islamabad",
  semester: "7th Semester",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export class ProfileService {
  async getProfile(authUserId: string, fallbackEmail?: string): Promise<ProfileRecord> {
    try {
      const existing = await profileRepository.findByAuthUserId(authUserId);
      if (existing) {
        return existing;
      }
    } catch (err) {
      // In development or when local supabase table is not initialized yet
      if (authUserId === DEMO_AUTH_USER.authUserId) {
        return DEMO_PROFILE_FALLBACK;
      }
    }

    if (authUserId === DEMO_AUTH_USER.authUserId) {
      return DEMO_PROFILE_FALLBACK;
    }

    // Auto-create initial profile with random permanent room code
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const roomCode = `NSCT-${randomSuffix}`;
    const displayName = fallbackEmail ? fallbackEmail.split("@")[0] : "Student";

    return profileRepository.upsert({
      auth_user_id: authUserId,
      email: fallbackEmail || "",
      display_name: displayName,
      university: "COMSATS University Islamabad",
      semester: "7th Semester",
      room_code: roomCode,
    });
  }

  async updateProfile(
    authUserId: string,
    data: {
      displayName?: string;
      fullName?: string;
      phoneNumber?: string;
      university?: string;
      semester?: string;
      uniPrefix?: string;
    }
  ): Promise<ProfileRecord> {
    const existing = await this.getProfile(authUserId);

    let roomCode = existing.room_code;
    if (!roomCode || roomCode.startsWith("NSCT-")) {
      const prefix = (data.uniPrefix || (data.university?.includes("COMSATS") ? "CUI" : "NSCT")).toUpperCase();
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      roomCode = `${prefix}-${randomSuffix}`;
    }

    try {
      return await profileRepository.upsert({
        auth_user_id: authUserId,
        email: existing.email,
        display_name: data.displayName || data.fullName || existing.display_name,
        phone_number: data.phoneNumber || existing.phone_number,
        university: data.university || existing.university,
        semester: data.semester || existing.semester,
        room_code: roomCode,
      });
    } catch (err) {
      if (authUserId === DEMO_AUTH_USER.authUserId) {
        return {
          ...DEMO_PROFILE_FALLBACK,
          display_name: data.displayName || data.fullName || DEMO_PROFILE_FALLBACK.display_name,
          university: data.university || DEMO_PROFILE_FALLBACK.university,
          semester: data.semester || DEMO_PROFILE_FALLBACK.semester,
        };
      }
      throw err;
    }
  }

  async findByRoomCode(roomCode: string): Promise<ProfileRecord | null> {
    if (roomCode.trim().toUpperCase() === "CUI-2026") {
      return DEMO_PROFILE_FALLBACK;
    }
    return profileRepository.findByRoomCode(roomCode);
  }
}

export const profileService = new ProfileService();
