import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const fullName = typeof body?.fullName === "string" && body.fullName.trim()
      ? body.fullName.trim()
      : "Candidate";

    if (!email || !EMAIL_REGEX.test(email)) {
      return apiError("Please enter a valid email address.", "INVALID_EMAIL", 400);
    }

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      return apiError(
        "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a number.",
        "WEAK_PASSWORD",
        400
      );
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return apiError("Direct signup service key not configured.", "SERVICE_UNAVAILABLE", 503);
    }

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
      },
    });

    if (error || !data?.user) {
      const msg = error?.message || "Failed to register account.";
      const lower = msg.toLowerCase();
      if (lower.includes("already") || lower.includes("exists") || lower.includes("duplicate")) {
        return apiError("An account with this email is already registered. Please Sign In.", "EMAIL_EXISTS", 409);
      }
      return apiError(msg, "SIGNUP_FAILED", 400);
    }

    return apiSuccess(
      {
        user: {
          id: data.user.id,
          email: data.user.email,
        },
      },
      201
    );
  } catch (err: any) {
    console.error("[Direct Signup API Error]:", err);
    return apiError(err?.message || "Signup failed", "INTERNAL_ERROR", 500);
  }
}
