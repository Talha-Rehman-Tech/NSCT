import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email")?.trim().toLowerCase();

    if (!email) {
      return apiError("Email parameter is required", 400);
    }

    // 1. Strict RFC 5322 compliant regex for email structure
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return apiSuccess({
        valid: false,
        isUnique: false,
        message: "Invalid email format. Please provide a complete email (e.g. candidate@domain.edu.pk).",
      });
    }

    // 2. Check if email already exists in profiles table
    const { data: existingProfile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .ilike("email", email)
      .maybeSingle();

    if (existingProfile) {
      return apiSuccess({
        valid: true,
        isUnique: false,
        message: "An account with this email is already registered. Please Sign In.",
      });
    }

    // 3. Check if email exists in auth.users
    const { data: usersData } = await supabaseAdmin.auth.admin.listUsers();
    const userExists = usersData?.users?.some((u) => u.email?.toLowerCase() === email);

    if (userExists) {
      return apiSuccess({
        valid: true,
        isUnique: false,
        message: "An account with this email is already registered. Please Sign In.",
      });
    }

    return apiSuccess({
      valid: true,
      isUnique: true,
      message: "Email is available.",
    });
  } catch (err: any) {
    console.error("[Check Email API Exception]:", err);
    return apiError(err.message || "Email validation failed", 500);
  }
}
