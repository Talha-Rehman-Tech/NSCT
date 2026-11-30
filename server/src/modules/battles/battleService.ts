import { getSupabaseAdmin } from "../../database/client.js";
import { battleRepository } from "./battleRepository.js";
import { profileRepository } from "../profiles/profileRepository.js";
import { AppError } from "../../middleware/errorHandler.js";

export class BattleService {
  async createBattle(params: {
    hostStudentId: string;
    receiverRoomCode: string;
    topicId?: string;
    questionCount?: number;
  }) {
    const { hostStudentId, receiverRoomCode, topicId, questionCount = 5 } = params;

    // 1. Fetch host profile
    let hostProfile = await profileRepository.findById(hostStudentId);
    if (!hostProfile && (hostStudentId === "00000000-0000-0000-0000-000000000001" || hostStudentId === "usr-demo-01")) {
      hostProfile = {
        id: "00000000-0000-0000-0000-000000000001",
        auth_user_id: "00000000-0000-0000-0000-000000000000",
        room_code: "CUI-2026",
        display_name: "Talha Rehman",
        email: "talha.demo@cui.edu.pk",
        university: "COMSATS University Islamabad",
        semester: "7th Semester",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    if (!hostProfile) {
      throw new AppError("Host profile not found.", 404, "PROFILE_NOT_FOUND");
    }

    // 2. Fetch opponent profile
    const cleanCode = receiverRoomCode.trim().toUpperCase();
    let receiverProfile = await profileRepository.findByRoomCode(cleanCode);
    if (!receiverProfile && cleanCode === "CUI-2026") {
      receiverProfile = {
        id: "00000000-0000-0000-0000-000000000001",
        auth_user_id: "00000000-0000-0000-0000-000000000000",
        room_code: "CUI-2026",
        display_name: "Talha Rehman",
        email: "talha.demo@cui.edu.pk",
        university: "COMSATS University Islamabad",
        semester: "7th Semester",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    if (!receiverProfile) {
      throw new AppError(`Student with room code "${cleanCode}" was not found.`, 404, "OPPONENT_NOT_FOUND");
    }

    if (receiverProfile.id === hostProfile.id || receiverProfile.room_code === hostProfile.room_code) {
      throw new AppError("You cannot invite yourself to a 1v1 duel.", 400, "INVALID_OPPONENT");
    }

    // 3. Create battle room
    const battle = await battleRepository.createBattle(hostProfile.id, topicId);

    // 4. Attach participants
    await battleRepository.addParticipant(battle.id, hostProfile.id, "host");
    await battleRepository.addParticipant(battle.id, receiverProfile.id, "opponent");

    // 5. Query unseen questions for both participants via fn_next_battle_questions
    const supabase = getSupabaseAdmin();
    let questionIds: string[] = [];

    try {
      const { data: bq, error: bqErr } = await supabase.rpc("fn_next_battle_questions", {
        p_battle_id: battle.id,
        p_topic_id: topicId || null,
        p_difficulty: "medium",
        p_count: questionCount,
      });

      if (!bqErr && Array.isArray(bq) && bq.length > 0) {
        questionIds = bq.map((q: any) => q.question_id || q.id).filter(Boolean);
      }
    } catch {}

    if (questionIds.length === 0) {
      try {
        const { data: fallback } = await supabase
          .from("questions")
          .select("id")
          .eq("status", "published")
          .limit(questionCount);

        if (fallback) questionIds = fallback.map((q) => q.id);
      } catch {}
    }

    if (questionIds.length > 0) {
      await battleRepository.attachQuestions(battle.id, questionIds);
    }

    // 6. Create Realtime invite
    const invite = await battleRepository.createInvite(
      hostProfile,
      cleanCode,
      battle.room_code,
      topicId ? "Specialized Topic Duel" : "General NSCT Duel"
    );

    return {
      battleId: battle.id,
      roomCode: battle.room_code,
      inviteId: invite.id,
      opponent: {
        id: receiverProfile.id,
        displayName: receiverProfile.display_name,
        university: receiverProfile.university,
        roomCode: receiverProfile.room_code,
      },
    };
  }

  async acceptInvite(inviteIdOrRoomCode: string, studentId: string) {
    const supabase = getSupabaseAdmin();

    const { data: invite } = await supabase
      .from("battle_invites")
      .select("*")
      .or(`id.eq.${inviteIdOrRoomCode},room_code.eq.${inviteIdOrRoomCode.toUpperCase()}`)
      .maybeSingle();

    if (invite) {
      await supabase
        .from("battle_invites")
        .update({ status: "ACCEPTED" })
        .eq("id", invite.id);

      await supabase
        .from("battles")
        .update({ status: "active" })
        .eq("room_code", invite.room_code);

      return { roomCode: invite.room_code, status: "active" };
    }

    // Fallback: update battle directly by id or room code
    const battle = await battleRepository.findByIdOrCode(inviteIdOrRoomCode);
    if (!battle) {
      throw new AppError("Battle invite or room not found.", 404, "BATTLE_NOT_FOUND");
    }

    await battleRepository.updateStatus(battle.id, "active");
    return { roomCode: battle.room_code, status: "active" };
  }

  async getBattleRoom(idOrCode: string) {
    const battle = await battleRepository.findByIdOrCode(idOrCode);
    if (!battle) {
      throw new AppError(`Battle "${idOrCode}" not found.`, 404, "BATTLE_NOT_FOUND");
    }

    const sortedQuestions = (battle.battle_questions || [])
      .sort((a: any, b: any) => a.position - b.position)
      .map((bq: any) => {
        const q = bq.questions;
        return {
          battleQuestionId: bq.id,
          position: bq.position,
          questionId: q.id,
          difficulty: q.difficulty,
          stem: q.stem || q.question_text,
          codeSnippet: q.code_snippet,
          targetSeconds: q.target_sec || 60,
          options: (q.question_options || [])
            .sort((a: any, b: any) => a.option_order - b.option_order)
            .map((o: any) => ({
              id: o.id,
              optionOrder: o.option_order,
              optionText: o.option_text,
            })),
        };
      });

    return {
      id: battle.id,
      roomCode: battle.room_code,
      status: battle.status,
      createdAt: battle.created_at,
      participants: (battle.battle_participants || []).map((p: any) => ({
        participantId: p.id,
        studentId: p.student_id,
        role: p.role,
        score: p.score,
        profile: p.profiles ? {
          displayName: p.profiles.display_name,
          university: p.profiles.university,
          roomCode: p.profiles.room_code,
        } : null,
      })),
      questions: sortedQuestions,
    };
  }

  async submitAnswer(params: {
    battleId: string;
    studentId: string;
    questionId: string;
    selectedOptionId: string;
    elapsedSec: number;
  }) {
    const { battleId, studentId, questionId, selectedOptionId, elapsedSec } = params;
    const supabase = getSupabaseAdmin();

    // 1. Locate participant
    const { data: participant } = await supabase
      .from("battle_participants")
      .select("id, score")
      .eq("battle_id", battleId)
      .eq("student_id", studentId)
      .maybeSingle();

    if (!participant) {
      throw new AppError("Participant is not registered in this battle.", 403, "FORBIDDEN");
    }

    // 2. Locate battle question
    const { data: bq } = await supabase
      .from("battle_questions")
      .select("id")
      .eq("battle_id", battleId)
      .eq("question_id", questionId)
      .maybeSingle();

    if (!bq) {
      throw new AppError("Question does not belong to this battle.", 400, "INVALID_QUESTION");
    }

    // 3. Evaluate correctness against server-only answer key
    const { data: keyData } = await supabase
      .from("question_answer_keys")
      .select("correct_option_id, curated_explanation")
      .eq("question_id", questionId)
      .maybeSingle();

    const isCorrect = keyData?.correct_option_id === selectedOptionId;
    const pointsAwarded = isCorrect ? Math.max(10, 100 - elapsedSec * 2) : 0;

    await battleRepository.submitAnswer({
      battleQuestionId: bq.id,
      participantId: participant.id,
      selectedOptionId,
      isCorrect,
      elapsedSec,
      points: pointsAwarded,
    });

    return {
      isCorrect,
      pointsAwarded,
      curatedExplanation: keyData?.curated_explanation || "Follow official NSCT syllabus principles.",
    };
  }

  async completeBattle(battleId: string) {
    await battleRepository.updateStatus(battleId, "completed");
    return this.getBattleRoom(battleId);
  }
}

export const battleService = new BattleService();
