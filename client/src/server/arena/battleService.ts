import { supabaseAdmin } from "@/lib/supabase/admin";

export interface InviteFriendInput {
  hostStudentId: string;
  receiverRoomCode: string;
  topicIds?: string[];
  questionCount?: number;
}

export interface SubmitBattleAnswerInput {
  battleId: string;
  studentId: string;
  questionId: string;
  selectedOptionId: string;
  elapsedSec: number;
}

export async function inviteFriendToBattle(input: InviteFriendInput) {
  const { hostStudentId, receiverRoomCode, topicIds, questionCount = 5 } = input;

  // 1. Get host profile
  const { data: hostProfile, error: hostErr } = await supabaseAdmin
    .from("profiles")
    .select("id, display_name, university, room_code")
    .eq("id", hostStudentId)
    .single();

  if (hostErr || !hostProfile) {
    throw new Error("Host student profile not found.");
  }

  // 2. Find opponent by room code
  const cleanCode = receiverRoomCode.trim().toUpperCase();
  const { data: receiverProfile, error: recErr } = await supabaseAdmin
    .from("profiles")
    .select("id, display_name, university, room_code")
    .eq("room_code", cleanCode)
    .maybeSingle();

  if (recErr || !receiverProfile) {
    throw new Error(`Student with room code "${cleanCode}" was not found.`);
  }

  if (receiverProfile.id === hostProfile.id) {
    throw new Error("You cannot invite yourself to a 1v1 duel.");
  }

  // 3. Create battle room
  const battleRoomCode = `BTL-${Math.floor(1000 + Math.random() * 9000)}`;
  const { data: battle, error: bErr } = await supabaseAdmin
    .from("battles")
    .insert({
      room_code: battleRoomCode,
      created_by: hostProfile.id,
      topic_id: topicIds?.[0] || null,
      status: "waiting",
    })
    .select()
    .single();

  if (bErr || !battle) {
    throw new Error(`Failed to create battle room: ${bErr?.message}`);
  }

  // 4. Register both participants
  await supabaseAdmin.from("battle_participants").insert([
    { battle_id: battle.id, student_id: hostProfile.id, role: "host", score: 0 },
    { battle_id: battle.id, student_id: receiverProfile.id, role: "opponent", score: 0 },
  ]);

  // 5. Query unseen questions via fn_next_battle_questions
  const { data: battleQuestions, error: rpcErr } = await supabaseAdmin.rpc("fn_next_battle_questions", {
    p_battle_id: battle.id,
    p_topic_ids: topicIds && topicIds.length > 0 ? topicIds : null,
    p_count: questionCount,
  });

  let selectedQuestions = battleQuestions;
  if (rpcErr || !selectedQuestions || selectedQuestions.length === 0) {
    // Fallback: pick random published questions if topic questions aren't abundant
    const { data: fallbackQuestions } = await supabaseAdmin
      .from("questions")
      .select("id")
      .eq("status", "published")
      .limit(questionCount);

    selectedQuestions = fallbackQuestions || [];
  }

  if (selectedQuestions.length > 0) {
    const battleQInserts = selectedQuestions.map((q: any, idx: number) => ({
      battle_id: battle.id,
      question_id: q.question_id || q.id,
      position: idx + 1,
    }));
    // Database trigger trg_battle_questions_exposure will log exposure for both participants automatically
    await supabaseAdmin.from("battle_questions").insert(battleQInserts);
  }

  // 6. Create Realtime invite record
  const { data: invite, error: invErr } = await supabaseAdmin
    .from("battle_invites")
    .insert({
      sender_profile_id: hostProfile.id,
      sender_code: hostProfile.room_code,
      sender_name: hostProfile.display_name,
      sender_uni: hostProfile.university,
      receiver_code: cleanCode,
      subject_name: topicIds?.[0] ? "Specialized Topic" : "General NSCT Duel",
      room_code: battleRoomCode,
      status: "PENDING",
    })
    .select()
    .single();

  if (invErr || !invite) {
    throw new Error(`Failed to dispatch battle invite: ${invErr?.message}`);
  }

  return {
    battleId: battle.id,
    roomCode: battleRoomCode,
    inviteId: invite.id,
    opponent: {
      name: receiverProfile.display_name,
      university: receiverProfile.university,
      roomCode: receiverProfile.room_code,
    },
  };
}

export async function acceptBattleInvite(inviteId: string, receiverStudentId: string) {
  // Find pending invite
  const { data: invite, error: invErr } = await supabaseAdmin
    .from("battle_invites")
    .select("*")
    .eq("id", inviteId)
    .single();

  if (invErr || !invite) {
    throw new Error("Battle invite not found.");
  }

  // Mark invite accepted
  await supabaseAdmin
    .from("battle_invites")
    .update({ status: "ACCEPTED" })
    .eq("id", inviteId);

  // Update battle status to active
  await supabaseAdmin
    .from("battles")
    .update({ status: "active" })
    .eq("room_code", invite.room_code);

  return {
    roomCode: invite.room_code,
    status: "active",
  };
}

export async function getBattleRoom(roomCodeOrId: string) {
  // Check whether query is UUID or Room Code
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(roomCodeOrId);
  const query = supabaseAdmin.from("battles").select(`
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
        difficulty,
        question_text,
        code_snippet,
        target_sec,
        question_options (id, option_order, option_text)
      )
    )
  `);

  const { data: battle, error } = isUuid
    ? await query.eq("id", roomCodeOrId).single()
    : await query.eq("room_code", roomCodeOrId.toUpperCase()).single();

  if (error || !battle) {
    throw new Error(`Battle room "${roomCodeOrId}" not found.`);
  }

  // Sort questions by position
  const sortedQuestions = (battle.battle_questions || [])
    .sort((a: any, b: any) => a.position - b.position)
    .map((bq: any) => ({
      battleQuestionId: bq.id,
      position: bq.position,
      question: bq.questions,
    }));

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
      profile: p.profiles,
    })),
    questions: sortedQuestions,
  };
}

export async function submitBattleAnswer(input: SubmitBattleAnswerInput) {
  const { battleId, studentId, questionId, selectedOptionId, elapsedSec } = input;

  // 1. Locate participant
  const { data: participant, error: pErr } = await supabaseAdmin
    .from("battle_participants")
    .select("id, score")
    .eq("battle_id", battleId)
    .eq("student_id", studentId)
    .single();

  if (pErr || !participant) {
    throw new Error("Participant not registered in this battle.");
  }

  // 2. Locate battle question
  const { data: bq, error: bqErr } = await supabaseAdmin
    .from("battle_questions")
    .select("id")
    .eq("battle_id", battleId)
    .eq("question_id", questionId)
    .single();

  if (bqErr || !bq) {
    throw new Error("Question is not part of this battle.");
  }

  // 3. Check correct option from server-only answer key
  const { data: answerKey } = await supabaseAdmin
    .from("question_answer_keys")
    .select("correct_option_id, curated_explanation")
    .eq("question_id", questionId)
    .single();

  const isCorrect = answerKey?.correct_option_id === selectedOptionId;
  const pointsAwarded = isCorrect ? Math.max(10, 100 - elapsedSec * 2) : 0;

  // 4. Insert battle answer
  await supabaseAdmin.from("battle_answers").upsert({
    battle_question_id: bq.id,
    participant_id: participant.id,
    selected_option_id: selectedOptionId,
    is_correct: isCorrect,
    elapsed_sec: elapsedSec,
  }, { onConflict: "battle_question_id,participant_id" });

  // 5. Update score
  if (pointsAwarded > 0) {
    const newScore = (participant.score || 0) + pointsAwarded;
    await supabaseAdmin
      .from("battle_participants")
      .update({ score: newScore })
      .eq("id", participant.id);
  }

  return {
    isCorrect,
    pointsAwarded,
    curatedExplanation: answerKey?.curated_explanation,
  };
}
