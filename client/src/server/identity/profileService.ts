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
    // Generate unique permanent shareable code like CUI-4829, FAST-1042
    const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    roomCode = `${cleanPrefix}-${randomSuffix}`;
  }

  const payload = {
    auth_user_id: authUserId,
    email: email || "",
    display_name: displayName,
    phone_number: phoneNumber || "",
    university: university || "HEC University",
    semester: semester || "7th Semester",
    room_code: roomCode,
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
