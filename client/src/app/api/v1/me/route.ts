import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { apiSuccess, apiError } from "@/server/common/response";
import { getVerifiedAuthUser, isDemoRequest } from "@/server/common/authHelper";
import { createOrUpdateProfile, deleteStudentAccount } from "@/server/identity/profileService";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const user = await getVerifiedAuthUser(req);
    const isDemo = isDemoRequest(req);

    if (!user && isDemo) {
      return apiSuccess({
        profile: {
          id: "00000000-0000-0000-0000-000000000001",
          authUserId: "00000000-0000-0000-0000-000000000000",
          roomCode: "CUI-2026",
          displayName: "Talha Rehman",
          email: "talha.demo@cui.edu.pk",
          phoneNumber: "+92 300 1234567",
          university: "COMSATS University Islamabad",
          semester: "7th Semester",
        },
      });
    }

    if (!user) {
      return apiError("Unauthorized", 401);
    }

    // Query profiles using admin client to bypass RLS edge cases
    const { data: profile, error } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    if (error) {
      console.error("[GET /api/v1/me] DB Error:", error);
      return apiError("Database lookup failed", 500);
    }

    if (!profile) {
      return apiSuccess({
        profile: null,
        needsOnboarding: true,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.user_metadata?.full_name || user.email?.split("@")[0] || "Candidate",
        },
      });
    }

    return apiSuccess({
      profile: {
        id: profile.id,
        authUserId: profile.auth_user_id,
        roomCode: profile.room_code,
        displayName: profile.display_name,
        email: profile.email,
        phoneNumber: profile.phone_number,
        university: profile.university,
        semester: profile.semester,
        createdAt: profile.created_at,
        updatedAt: profile.updated_at,
      },
    });
  } catch (err: any) {
    console.error("[GET /api/v1/me] Exception:", err);
    return apiError(err.message || "Failed to retrieve user profile", 500);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getVerifiedAuthUser(req);
    if (!user) {
      if (isDemoRequest(req)) {
        const body = await req.json().catch(() => ({}));
        return apiSuccess({
          profile: {
            id: "00000000-0000-0000-0000-000000000001",
            authUserId: "00000000-0000-0000-0000-000000000000",
            roomCode: "DEMO-2026",
            displayName: body.displayName || body.name || "Demo Candidate",
            email: "demo@nsctpulse.edu.pk",
            phoneNumber: body.phoneNumber || "+92 300 0000000",
            university: body.university || "COMSATS University",
            semester: body.semester || "7th Semester",
          },
          demoMode: true,
        });
      }
      return apiError("Unauthorized", 401);
    }

    const body = await req.json().catch(() => ({}));
    const updated = await createOrUpdateProfile({
      authUserId: user.id,
      email: user.email || "",
      displayName: body.displayName || body.name || user.user_metadata?.full_name || "Student",
      phoneNumber: body.phoneNumber || "",
      university: body.university || "COMSATS University Islamabad",
      semester: body.semester || "7th Semester",
      uniPrefix: body.uniPrefix || (body.university?.includes("COMSATS") ? "CUI" : "NSCT"),
    });

    return apiSuccess({
      profile: {
        id: updated.id,
        authUserId: updated.auth_user_id,
        roomCode: updated.room_code,
        displayName: updated.display_name,
        email: updated.email,
        phoneNumber: updated.phone_number,
        university: updated.university,
        semester: updated.semester,
      },
    });
  } catch (err: any) {
    console.error("[PATCH /api/v1/me] Exception:", err);
    return apiError(err.message || "Failed to update profile", 400);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    // Reject demo bypasses — only real authenticated Supabase sessions can permanently delete an account
    const user = await getVerifiedAuthUser(req);
    if (!user) {
      return apiError("Authentication required to permanently delete an account.", 401);
    }

    const body = await req.json().catch(() => ({}));
    const { password, confirmText } = body;

    if (confirmText !== "DELETE") {
      return apiError('Please type "DELETE" to confirm account deletion.', 400);
    }

    if (!password || typeof password !== "string") {
      return apiError("Your current password is required to confirm account deletion.", 400);
    }

    if (!user.email) {
      return apiError("Unable to verify account email for deletion.", 400);
    }

    // Re-authenticate password via Supabase Auth to verify ownership
    const supabaseUrl = normalizeSupabaseUrl(
      process.env.SUPABASE_INTERNAL_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
    );
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    const verifyClient = createSupabaseClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error: verifyErr } = await verifyClient.auth.signInWithPassword({
      email: user.email,
      password,
    });

    if (verifyErr) {
      return apiError("Incorrect password. Account deletion aborted.", 401);
    }

    await deleteStudentAccount(user.id);

    const res = NextResponse.json({
      success: true,
      message: "Account and all associated telemetry permanently deleted.",
    });

    // Clear all Supabase & demo cookies
    res.cookies.delete("nsct_demo_mode");
    req.cookies.getAll().forEach((c) => {
      if (c.name.startsWith("sb-")) {
        res.cookies.delete(c.name);
      }
    });

    return res;
  } catch (err: any) {
    console.error("[DELETE /api/v1/me] Exception:", err);
    return apiError(err.message || "Failed to delete account", 500);
  }
}
