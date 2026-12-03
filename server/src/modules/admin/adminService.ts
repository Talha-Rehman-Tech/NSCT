import { getSupabaseAdmin } from "../../database/client.js";
import { profileRepository } from "../profiles/profileRepository.js";
import { cache } from "../../cache/redis.js";
import { AppError } from "../../middleware/errorHandler.js";
import { config } from "../../config/index.js";

export interface AudienceUserSummary {
  id: string;
  email: string;
  displayName: string;
  roomCode: string | null;
  university: string | null;
  semester: string | null;
  phoneNumber: string | null;
  role: "super_admin" | "student";
  emailConfirmed: boolean;
  attemptsCount: number;
  createdAt: string;
  lastSignInAt: string | null;
}

export interface CreateAdminUserInput {
  email: string;
  password: string;
  displayName: string;
  phoneNumber?: string;
  university?: string;
  semester?: string;
  uniPrefix?: string;
  role?: "student" | "super_admin";
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;

export class AdminService {
  private async generateUniqueRoomCode(prefixRaw: string): Promise<string> {
    const cleanPrefix = (prefixRaw || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "") || "NSCT";
    for (let i = 0; i < 6; i++) {
      const suffix = Math.floor(1000 + Math.random() * 9000);
      const candidate = `${cleanPrefix}-${suffix}`;
      const existing = await profileRepository.findByRoomCode(candidate);
      if (!existing) return candidate;
    }
    return `${cleanPrefix}-${Date.now().toString().slice(-4)}`;
  }

  async listAudienceUsers(search?: string, roleFilter?: string): Promise<AudienceUserSummary[]> {
    const supabase = getSupabaseAdmin();

    const [{ data: usersPage, error: authErr }, { data: profiles }, { data: sessionCounts }, { data: legacyAttempts }] =
      await Promise.all([
        supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
        supabase.from("profiles").select("*"),
        supabase.from("test_sessions").select("student_id"),
        supabase.from("test_attempts").select("user_id"),
      ]);

    if (authErr) {
      throw new AppError(authErr.message || "Failed to fetch Supabase users.", 500, "ADMIN_USERS_FETCH_FAILED");
    }

    const profileByAuthId = new Map<string, any>();
    for (const p of profiles || []) {
      profileByAuthId.set(p.auth_user_id, p);
    }

    const attemptCountByProfile = new Map<string, number>();
    for (const s of sessionCounts || []) {
      attemptCountByProfile.set(s.student_id, (attemptCountByProfile.get(s.student_id) || 0) + 1);
    }

    const legacyAttemptByUser = new Map<string, number>();
    for (const a of legacyAttempts || []) {
      legacyAttemptByUser.set(a.user_id, (legacyAttemptByUser.get(a.user_id) || 0) + 1);
    }

    const merged: AudienceUserSummary[] = (usersPage?.users || []).map((u) => {
      const prof = profileByAuthId.get(u.id);
      const email = (u.email || "").toLowerCase();
      const isSuperAdmin = u.app_metadata?.role === "super_admin" || config.adminEmails.includes(email);
      const totalAttempts =
        (prof ? attemptCountByProfile.get(prof.id) || 0 : 0) + (legacyAttemptByUser.get(u.id) || 0);

      return {
        id: u.id,
        email: u.email || "",
        displayName:
          prof?.display_name ||
          (u.user_metadata?.full_name as string) ||
          u.email?.split("@")[0] ||
          "Candidate",
        roomCode: prof?.room_code || null,
        university: prof?.university || null,
        semester: prof?.semester || null,
        phoneNumber: prof?.phone_number || null,
        role: isSuperAdmin ? "super_admin" : "student",
        emailConfirmed: Boolean(u.email_confirmed_at),
        attemptsCount: totalAttempts,
        createdAt: u.created_at,
        lastSignInAt: u.last_sign_in_at || null,
      };
    });

    merged.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const q = search?.trim().toLowerCase();
    return merged.filter((item) => {
      if (roleFilter && roleFilter !== "all" && item.role !== roleFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.email.toLowerCase().includes(q) ||
        item.displayName.toLowerCase().includes(q) ||
        (item.roomCode || "").toLowerCase().includes(q) ||
        (item.university || "").toLowerCase().includes(q)
      );
    });
  }

  async getOverviewStats() {
    const supabase = getSupabaseAdmin();
    const users = await this.listAudienceUsers();

    const [{ count: sessionsCount }, { count: legacyAttemptsCount }, { count: battlesCount }, { count: questionsCount }] =
      await Promise.all([
        supabase.from("test_sessions").select("*", { count: "exact", head: true }),
        supabase.from("test_attempts").select("*", { count: "exact", head: true }),
        supabase.from("battles").select("*", { count: "exact", head: true }),
        supabase.from("questions").select("*", { count: "exact", head: true }),
      ]);

    const uniCounts = new Map<string, number>();
    let totalProfiles = 0;
    let verifiedUsers = 0;
    let superAdminCount = 0;

    for (const u of users) {
      if (u.emailConfirmed) verifiedUsers++;
      if (u.role === "super_admin") superAdminCount++;
      if (u.roomCode) totalProfiles++;
      const uniName = u.university || "Unassigned / Pending Onboarding";
      uniCounts.set(uniName, (uniCounts.get(uniName) || 0) + 1);
    }

    const universityDistribution = Array.from(uniCounts.entries())
      .map(([university, count]) => ({ university, count }))
      .sort((a, b) => b.count - a.count);

    return {
      metrics: {
        totalAuthUsers: users.length,
        verifiedUsers,
        totalProfiles,
        superAdminCount,
        totalAttempts: (sessionsCount || 0) + (legacyAttemptsCount || 0),
        totalBattles: battlesCount || 0,
        totalQuestions: questionsCount || 0,
      },
      universityDistribution,
      recentUsers: users.slice(0, 6),
    };
  }

  async createUserAccount(input: CreateAdminUserInput): Promise<AudienceUserSummary> {
    const email = (input.email || "").trim().toLowerCase();
    if (!email || !EMAIL_REGEX.test(email)) {
      throw new AppError("Please provide a valid email address.", 400, "INVALID_EMAIL");
    }

    const password = input.password || "";
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
      throw new AppError(
        "Password must be at least 8 characters and include uppercase, lowercase, and a number.",
        400,
        "WEAK_PASSWORD"
      );
    }

    const displayName = (input.displayName || "").trim() || email.split("@")[0];
    const role: "student" | "super_admin" = input.role === "super_admin" ? "super_admin" : "student";
    const university = (input.university || "").trim() || "COMSATS University Islamabad";
    const semester = (input.semester || "").trim() || "7th Semester";
    const phoneNumber = (input.phoneNumber || "").trim() || "+92 300 0000000";
    const uniPrefix = input.uniPrefix || (university.includes("COMSATS") ? "CUI" : "NSCT");

    const supabase = getSupabaseAdmin();
    const { data: created, error: createErr } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: displayName },
      app_metadata: { role },
    });

    if (createErr || !created?.user) {
      throw new AppError(createErr?.message || "Failed to create Supabase Auth user.", 400, "USER_CREATE_FAILED");
    }

    const roomCode = await this.generateUniqueRoomCode(uniPrefix);
    try {
      await profileRepository.upsert({
        auth_user_id: created.user.id,
        email,
        display_name: displayName,
        phone_number: phoneNumber,
        university,
        semester,
        room_code: roomCode,
      });
    } catch (profErr: any) {
      // Rollback auth user if profile creation fails so DB stays consistent
      await supabase.auth.admin.deleteUser(created.user.id).catch(() => {});
      throw new AppError(profErr?.message || "Failed to create student profile.", 500, "PROFILE_CREATE_FAILED");
    }

    return {
      id: created.user.id,
      email,
      displayName,
      roomCode,
      university,
      semester,
      phoneNumber,
      role,
      emailConfirmed: true,
      attemptsCount: 0,
      createdAt: created.user.created_at,
      lastSignInAt: null,
    };
  }

  async updateUserRole(
    targetUserId: string,
    role: "student" | "super_admin",
    actingAdminId?: string
  ): Promise<{ id: string; role: "student" | "super_admin" }> {
    if (!targetUserId) {
      throw new AppError("Target user ID is required.", 400, "MISSING_USER_ID");
    }
    if (actingAdminId && actingAdminId === targetUserId && role !== "super_admin") {
      throw new AppError("You cannot remove your own Super Admin role.", 400, "CANNOT_DEMOTE_SELF");
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.auth.admin.updateUserById(targetUserId, {
      app_metadata: { role },
    });

    if (error || !data?.user) {
      throw new AppError(error?.message || "Failed to update user role.", 400, "ROLE_UPDATE_FAILED");
    }

    return { id: data.user.id, role };
  }

  async deleteUserAccount(targetUserId: string, actingAdminId?: string): Promise<void> {
    if (!targetUserId) {
      throw new AppError("Target user ID is required.", 400, "MISSING_USER_ID");
    }
    if (actingAdminId && actingAdminId === targetUserId) {
      throw new AppError("Super Admins cannot delete their own currently active account from this panel.", 400, "CANNOT_DELETE_SELF");
    }

    await profileRepository.deleteAccountData(targetUserId);
    await cache.del(`nsct:profile:${targetUserId}`);
  }
}

export const adminService = new AdminService();
