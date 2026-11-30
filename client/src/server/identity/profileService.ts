import { supabaseAdmin } from "@/lib/supabase/admin";

export interface CreateProfileInput {
  authUserId: string;
  email: string;
  displayName: string;
  phoneNumber: string;
  university: string;
  semester: string;
  uniPrefix?: string;
}

export async function getProfileByAuthId(authUserId: string) {
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("auth_user_id", authUserId)
    .maybeSingle();

  if (error) {
    console.error("[profileService.getProfileByAuthId] Error:", error);
    throw new Error(error.message);
  }

  return data;
}

export async function getProfileById(profileId: string) {
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("id", profileId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getProfileByRoomCode(roomCode: string) {
  const formatted = roomCode.trim().toUpperCase();
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("room_code", formatted)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createOrUpdateProfile(input: CreateProfileInput) {
  const {
    authUserId,
    email,
    displayName,
    phoneNumber,
    university,
    semester,
    uniPrefix = "NSCT",
  } = input;

  // Check if profile exists
  const existing = await getProfileByAuthId(authUserId);
  let roomCode = existing?.room_code;

  if (!roomCode) {
    // Generate unique permanent shareable code like CUI-4829, FAST-1042 with collision check
    const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    let attempts = 0;
    while (attempts < 5) {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const candidate = `${cleanPrefix}-${randomSuffix}`;
      const { data: collision } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .eq("room_code", candidate)
        .maybeSingle();
      if (!collision) {
        roomCode = candidate;
        break;
      }
      attempts++;
    }
    if (!roomCode) {
      roomCode = `${cleanPrefix}-${Date.now().toString().slice(-4)}`;
    }
  }

  // Verify auth_user_id exists in auth.users before inserting to prevent foreign key errors
  try {
    const { data: userCheck } = await supabaseAdmin.auth.admin.getUserById(authUserId);
    if (!userCheck?.user) {
      // In demo mode or if user not in auth.users, return structured profile gracefully
      return {
        id: "00000000-0000-0000-0000-000000000001",
        auth_user_id: authUserId,
        email: email || "",
        display_name: displayName,
        phone_number: phoneNumber || "",
        university: university || "COMSATS University Islamabad",
        semester: semester || "7th Semester",
        room_code: roomCode,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
  } catch (authErr) {
    console.warn("[profileService] Auth user check skipped:", authErr);
  }

  const payload = {
    auth_user_id: authUserId,
    email: email || "",
    display_name: displayName,
    phone_number: phoneNumber || "",
    university: university || "HEC University",
    semester: semester || "7th Semester",
    room_code: roomCode,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabaseAdmin
    .from("profiles")
    .upsert(payload, { onConflict: "auth_user_id" })
    .select()
    .single();

  if (error) {
    console.error("[profileService.createOrUpdateProfile] Error:", error);
    throw new Error(error.message);
  }

  return data;
}
