import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { getProfileByAuthId } from "@/server/identity/profileService";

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

export async function getAuthenticatedStudent() {
  const cookieStore = cookies();
  const isDemo = cookieStore.get("nsct_demo_mode")?.value === "true";

  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const profile = await getProfileByAuthId(user.id);
      if (profile) return profile;
    }
  } catch (err) {
    // Unauthenticated or network issue
  }

  if (isDemo) {
    return DEMO_STUDENT_PROFILE;
  }

  return null;
}
