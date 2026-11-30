import { getSupabaseAdmin } from "../../database/client.js";

export interface BattleRecord {
  id: string;
  room_code: string;
  created_by: string;
  topic_id: string | null;
  status: "waiting" | "active" | "completed" | "expired";
  created_at: string;
}

export class BattleRepository {
  async createBattle(hostProfileId: string, topicId?: string): Promise<BattleRecord> {
    const supabase = getSupabaseAdmin();
    const battleRoomCode = `BTL-${Math.floor(1000 + Math.random() * 9000)}`;

    const { data, error } = await supabase
      .from("battles")
      .insert({
        room_code: battleRoomCode,
        created_by: hostProfileId,
        topic_id: topicId || null,
        status: "waiting",
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async addParticipant(battleId: string, studentId: string, role: "host" | "opponent"): Promise<any> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("battle_participants")
      .insert({
        battle_id: battleId,
        student_id: studentId,
        role,
        score: 0,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async attachQuestions(battleId: string, questionIds: string[]): Promise<void> {
    const supabase = getSupabaseAdmin();
    const rows = questionIds.map((question_id, index) => ({
      battle_id: battleId,
      question_id,
      position: index + 1,
    }));

    await supabase.from("battle_questions").insert(rows);
  }

  async createInvite(
    hostProfile: any,
    receiverCode: string,
    battleRoomCode: string,
    subjectName = "General NSCT Duel"
  ): Promise<any> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("battle_invites")
      .insert({
        sender_profile_id: hostProfile.id,
        sender_code: hostProfile.room_code,
        sender_name: hostProfile.display_name,
        sender_uni: hostProfile.university,
        receiver_code: receiverCode.trim().toUpperCase(),
        subject_name: subjectName,
        room_code: battleRoomCode,
        status: "PENDING",
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async findByIdOrCode(idOrCode: string): Promise<any> {
    const supabase = getSupabaseAdmin();
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrCode);

    const query = supabase.from("battles").select(`
      id,
      room_code,
      status,
      created_at,
      battle_participants (
        id,
        student_id,
        role,
        score,
        profiles (id, display_name, university, room_code)
      ),
      battle_questions (
        id,
        position,
        questions (
          id,
          topic_id,
          difficulty,
          question_text,
          code_snippet,
          target_sec,
          question_options (id, option_order, option_text)
        )
      )
    `);

    const { data, error } = isUuid
      ? await query.eq("id", idOrCode).maybeSingle()
      : await query.eq("room_code", idOrCode.trim().toUpperCase()).maybeSingle();

    if (error) throw error;
    return data;
  }

  async updateStatus(battleId: string, status: string): Promise<void> {
    const supabase = getSupabaseAdmin();
    await supabase.from("battles").update({ status }).eq("id", battleId);
  }

  async submitAnswer(params: {
    battleQuestionId: string;
    participantId: string;
    selectedOptionId: string;
    isCorrect: boolean;
    elapsedSec: number;
    points: number;
  }): Promise<void> {
    const supabase = getSupabaseAdmin();

    await supabase.from("battle_answers").upsert({
      battle_question_id: params.battleQuestionId,
      participant_id: params.participantId,
      selected_option_id: params.selectedOptionId,
      is_correct: params.isCorrect,
      elapsed_sec: params.elapsedSec,
    }, { onConflict: "battle_question_id,participant_id" });

    if (params.points > 0) {
      const { data: p } = await supabase
        .from("battle_participants")
        .select("score")
        .eq("id", params.participantId)
        .single();

      const newScore = (p?.score || 0) + params.points;
      await supabase
        .from("battle_participants")
        .update({ score: newScore })
        .eq("id", params.participantId);
    }
  }
}

export const battleRepository = new BattleRepository();
