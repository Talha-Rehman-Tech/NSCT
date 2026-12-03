import { profileRepository, ProfileRecord } from "./profileRepository.js";
import { DEMO_AUTH_USER } from "../../middleware/auth.js";
import { cache } from "../../cache/redis.js";
import { getSupabaseAnon } from "../../database/client.js";
import { AppError } from "../../middleware/errorHandler.js";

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
    if (authUserId === DEMO_AUTH_USER.authUserId) {
      return DEMO_PROFILE_FALLBACK;
    }

    const cacheKey = `nsct:profile:${authUserId}`;
    return cache.getOrSet(cacheKey, 120, async () => {
      try {
        const existing = await profileRepository.findByAuthUserId(authUserId);
        if (existing) {
          return existing;
        }
      } catch (err) {
        // Fallback handled below
      }

      // Auto-create initial profile with random permanent room code
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const roomCode = `NSCT-${randomSuffix}`;
      const displayName = fallbackEmail ? fallbackEmail.split("@")[0] : "Student";

      return profileRepository.upsert({
        auth_user_id: authUserId,
        email: fallbackEmail || "",
        display_name: displayName,
        phone_number: "",
        university: "COMSATS University Islamabad",
        semester: "7th Semester",
        room_code: roomCode,
      });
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
      let attempts = 0;
      while (attempts < 5) {
        const randomSuffix = Math.floor(1000 + Math.random() * 9000);
        const candidate = `${prefix}-${randomSuffix}`;
        const collision = await profileRepository.findByRoomCode(candidate);
        if (!collision) {
          roomCode = candidate;
          break;
        }
        attempts++;
      }
      if (!roomCode) {
        roomCode = `${prefix}-${Date.now().toString().slice(-4)}`;
      }
    }

    try {
      const saved = await profileRepository.upsert({
        auth_user_id: authUserId,
        email: existing.email,
        display_name: data.displayName || data.fullName || existing.display_name,
        phone_number: data.phoneNumber || existing.phone_number,
        university: data.university || existing.university,
        semester: data.semester || existing.semester,
        room_code: roomCode,
      });

      // Invalidate cache
      await cache.del(`nsct:profile:${authUserId}`);
      return saved;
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

  async deleteAccount(
    authUserId: string,
    email: string,
    password: string,
    confirmText: string
  ): Promise<void> {
    if (!authUserId || authUserId === DEMO_AUTH_USER.authUserId) {
      throw new AppError("Demo accounts cannot be permanently deleted.", 403, "FORBIDDEN_DEMO_ACTION");
    }

    if (confirmText !== "DELETE") {
      throw new AppError('Please type "DELETE" to confirm account deletion.', 400, "INVALID_CONFIRMATION");
    }

    if (!password || !email) {
      throw new AppError("Current password is required to delete your account.", 400, "PASSWORD_REQUIRED");
    }

    // Re-authenticate with Supabase to prove current password ownership
    const supabase = getSupabaseAnon();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      throw new AppError("Incorrect password. Account deletion aborted.", 401, "INVALID_PASSWORD");
    }

    await profileRepository.deleteAccountData(authUserId);
    await cache.del(`nsct:profile:${authUserId}`);
  }
}

export const profileService = new ProfileService();
