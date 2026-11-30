import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Check for demo bypass header or cookie
    const isDemo =
      req.headers.get("x-demo-bypass") === "true" ||
      req.cookies.get("nsct_demo_mode")?.value === "true";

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
