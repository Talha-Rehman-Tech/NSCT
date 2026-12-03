import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const origin = requestUrl.origin;

  if (code && isSupabaseConfigured()) {
    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data?.user) {
        // Check if student profile exists in profiles table
        const { data: profile } = await supabase
          .from("profiles")
          .select("room_code")
          .eq("auth_user_id", data.user.id)
          .maybeSingle();

        if (profile?.room_code) {
          return NextResponse.redirect(`${origin}/dashboard`);
        } else {
          return NextResponse.redirect(`${origin}/onboarding`);
        }
      }
    } catch (err) {
      console.error("[Auth Callback Exception]:", err);
    }
  }

  return NextResponse.redirect(`${origin}/onboarding`);
}
