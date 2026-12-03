import { createClient } from "@/lib/supabase/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { getProfileByAuthId } from "@/server/identity/profileService";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

export const DEMO_STUDENT_PROFILE = {
  id: "00000000-0000-0000-0000-000000000001",
  auth_user_id: "00000000-0000-0000-0000-000000000000",
  display_name: "Talha Rehman",
  email: "talha.demo@cui.edu.pk",
  phone_number: "+92 300 1234567",
  university: "COMSATS University Islamabad (CUI)",
  semester: "7th",
  room_code: "CUI-2026",
  created_at: new Date().toISOString(),
};

/**
 * Resolves the real authenticated Supabase user from either Authorization Bearer JWT
 * or SSR session cookies. Never accepts demo bypasses.
 */
export async function getVerifiedAuthUser(req?: NextRequest) {
  const authHeader = req?.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7).trim();
    if (token) {
      try {
        const supabaseUrl = normalizeSupabaseUrl(
          process.env.SUPABASE_INTERNAL_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
        );
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";
        const client = createSupabaseClient(supabaseUrl, supabaseAnonKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const { data, error } = await client.auth.getUser(token);
        if (!error && data?.user) {
          return data.user;
        }
        return null;
      } catch {
        return null;
      }
    }
  }

  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user || null;
  } catch {
    return null;
  }
}

export function isDemoRequest(req?: NextRequest): boolean {
  const cookieStore = cookies();
  return (
    req?.headers.get("x-demo-bypass") === "true" ||
    cookieStore.get("nsct_demo_mode")?.value === "true"
  );
}

export async function getAuthenticatedStudent(req?: NextRequest) {
  const user = await getVerifiedAuthUser(req);
  if (user) {
    const profile = await getProfileByAuthId(user.id);
    if (profile) return profile;
  }

  if (isDemoRequest(req)) {
    return DEMO_STUDENT_PROFILE;
  }

  return null;
}
