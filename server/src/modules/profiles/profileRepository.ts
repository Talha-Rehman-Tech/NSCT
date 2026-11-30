import { getSupabaseAdmin } from "../../database/client.js";

export interface ProfileRecord {
  id: string;
  auth_user_id: string;
  room_code: string;
  display_name: string;
  email: string;
  phone_number?: string;
  university: string;
  semester: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export class ProfileRepository {
  async findByAuthUserId(authUserId: string): Promise<ProfileRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("auth_user_id", authUserId)
      .maybeSingle();

    if (error) {
      throw error;
    }
    return data;
  }

  async findById(profileId: string): Promise<ProfileRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", profileId)
      .maybeSingle();

    if (error) {
      throw error;
    }
    return data;
  }

  async findByRoomCode(roomCode: string): Promise<ProfileRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("room_code", roomCode.trim().toUpperCase())
      .maybeSingle();

    if (error) {
      throw error;
    }
    return data;
  }

  async upsert(profile: Partial<ProfileRecord> & { auth_user_id: string }): Promise<ProfileRecord> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("profiles")
      .upsert(
        {
          ...profile,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "auth_user_id" }
      )
      .select()
      .single();

    if (error) {
      throw error;
    }
    return data;
  }
}

export const profileRepository = new ProfileRepository();
