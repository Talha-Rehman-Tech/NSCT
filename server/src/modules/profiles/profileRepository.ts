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

  /**
   * Permanently removes all user profile data, dependent non-cascading battle records,
   * and the Supabase Auth user record.
   */
  async deleteAccountData(authUserId: string): Promise<void> {
    const supabase = getSupabaseAdmin();
    const profile = await this.findByAuthUserId(authUserId);

    if (profile) {
      // Clean up tables that reference profiles(id) without ON DELETE CASCADE
      await supabase
        .from("battle_invites")
        .delete()
        .or(`sender_profile_id.eq.${profile.id},sender_code.eq.${profile.room_code},receiver_code.eq.${profile.room_code}`);

      await supabase
        .from("battles")
        .update({ created_by: null })
        .eq("created_by", profile.id);

      await supabase.from("profiles").delete().eq("id", profile.id);
    }

    // Clean up legacy tables if present (ignore missing table errors cleanly)
    await supabase.from("test_attempts").delete().eq("user_id", authUserId);
    await supabase.from("student_profiles").delete().eq("user_id", authUserId);

    // Delete the canonical Supabase Auth user
    const { error: deleteAuthError } = await supabase.auth.admin.deleteUser(authUserId);
    if (deleteAuthError) {
      throw deleteAuthError;
    }
  }
}

export const profileRepository = new ProfileRepository();
