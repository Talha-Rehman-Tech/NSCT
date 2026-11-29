import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const origin = requestUrl.origin;

  if (code && isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data?.user) {
        const userId = data.user.id;

        // Check if student profile exists in student_profiles
        const { data: profile } = await supabaseAdmin
          .from("student_profiles")
          .select("student_code")
          .eq("user_id", userId)
          .maybeSingle();

        if (profile?.student_code) {
          return NextResponse.redirect(`${origin}/dashboard`);
        } else {
          return NextResponse.redirect(`${origin}/onboarding`);
        }
      }
    } catch (err) {
      console.error("[Auth Callback Exception]:", err);
    }
  }

  // Fallback to onboarding or dashboard
  return NextResponse.redirect(`${origin}/onboarding`);
}
