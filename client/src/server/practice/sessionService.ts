import { supabaseAdmin } from "@/lib/supabase/admin";

export interface CreateSessionInput {
  studentId: string;
  mode: "practice" | "mock_exam" | "topic_drill";
  topicId?: string;
  difficulty?: "easy" | "medium" | "hard";
  count?: number;
  settings?: Record<string, any>;
}

export interface SubmitAnswerInput {
  studentId: string;
  sessionId: string;
  questionId: string;
  selectedOptionId: string;
  elapsedSec: number;
  idempotencyKey: string;
}

export async function createTestSession(input: CreateSessionInput) {
  const { studentId, mode, topicId, difficulty, count = 10, settings = {} } = input;

  // 1. Get active blueprint version
  const { data: activeBp } = await supabaseAdmin
    .from("blueprint_versions")
    .select("id")
    .eq("is_active", true)
    .maybeSingle();

  // 2. Select questions via SQL ranking function fn_next_questions
  const { data: rankedQuestions, error: rpcErr } = await supabaseAdmin.rpc("fn_next_questions", {
    p_student_id: studentId,
    p_topic_id: topicId || null,
    p_difficulty: difficulty || null,
    p_count: count,
  });

  if (rpcErr || !rankedQuestions || rankedQuestions.length === 0) {
    // Fallback query if RPC has no results or topic not seeded yet
    const { data: fallbackQuestions } = await supabaseAdmin
      .from("questions")
      .select("id, topic_id, difficulty, question_text, code_snippet, target_sec")
      .eq("status", "published")
      .limit(count);

    if (!fallbackQuestions || fallbackQuestions.length === 0) {
      throw new Error("No published questions available for this criteria.");
    }

    return initializeSession(studentId, mode, activeBp?.id || null, settings, fallbackQuestions);
  }

  return initializeSession(studentId, mode, activeBp?.id || null, settings, rankedQuestions);
}

async function initializeSession(
  studentId: string,
  mode: string,
  blueprintVersionId: string | null,
  settings: Record<string, any>,
  questions: any[]
) {
  // 1. Create test_session
  const { data: session, error: sessErr } = await supabaseAdmin
    .from("test_sessions")
    .insert({
      student_id: studentId,
      blueprint_version_id: blueprintVersionId,
      mode,
      settings,
      status: "in_progress",
    })
    .select()
    .single();

  if (sessErr || !session) {
    throw new Error(sessErr?.message || "Failed to create test session");
  }

  // 2. Insert session_questions (triggers trg_session_questions_exposure automatically)
  const sessionQuestionRows = questions.map((q: any, idx: number) => ({
    session_id: session.id,
    question_id: q.question_id || q.id,
    position: idx + 1,
  }));

  const { error: sqErr } = await supabaseAdmin
    .from("session_questions")
    .insert(sessionQuestionRows);

  if (sqErr) {
    console.error("[sessionService] session_questions insert error:", sqErr);
  }

  // 3. Fetch question details & options WITHOUT answer keys (server-only security!)
  const questionIds = sessionQuestionRows.map((r) => r.question_id);
  const { data: fullQuestions } = await supabaseAdmin
    .from("questions")
    .select("id, topic_id, difficulty, question_text, code_snippet, target_sec, question_options(id, option_order, option_text)")
    .in("id", questionIds);

  return {
    sessionId: session.id,
    mode: session.mode,
    questions: fullQuestions || [],
  };
}

export async function submitAnswer(input: SubmitAnswerInput) {
  const {
    studentId,
    sessionId,
    questionId,
    selectedOptionId,
    elapsedSec,
    idempotencyKey,
  } = input;

  // 1. Idempotency Check: if already submitted, return the persisted result
  const { data: existingAttempt } = await supabaseAdmin
    .from("attempts")
    .select("id, is_correct, selected_option_id")
    .eq("idempotency_key", idempotencyKey)
    .maybeSingle();

  if (existingAttempt) {
    // Lookup explanation
    const { data: key } = await supabaseAdmin
      .from("question_answer_keys")
      .select("correct_option_id, curated_explanation")
      .eq("question_id", questionId)
      .single();

    return {
      attemptId: existingAttempt.id,
      isCorrect: existingAttempt.is_correct,
      correctOptionId: key?.correct_option_id,
      curatedExplanation: key?.curated_explanation || "Verified response.",
      idempotentReplay: true,
    };
  }

  // 2. Verify session ownership
  const { data: session } = await supabaseAdmin
    .from("test_sessions")
    .select("id, student_id, status")
    .eq("id", sessionId)
    .single();

  if (!session || session.student_id !== studentId) {
    throw new Error("Unauthorized: Test session does not belong to this student.");
  }

  // 3. Server looks up ground-truth answer key (protected by RLS, read via supabaseAdmin)
  const { data: answerKey, error: keyErr } = await supabaseAdmin
    .from("question_answer_keys")
    .select("correct_option_id, curated_explanation")
    .eq("question_id", questionId)
    .single();

  if (keyErr || !answerKey) {
    throw new Error("Answer key not found for this question.");
  }

  const isCorrect = selectedOptionId === answerKey.correct_option_id;

  // 4. Record attempt in database (fires trg_attempts_mark_exposure automatically!)
  const { data: newAttempt, error: attErr } = await supabaseAdmin
    .from("attempts")
    .insert({
      student_id: studentId,
      session_id: sessionId,
      question_id: questionId,
      selected_option_id: selectedOptionId,
      is_correct: isCorrect,
      elapsed_sec: Math.max(0, elapsedSec),
      idempotency_key: idempotencyKey,
    })
    .select()
    .single();

  if (attErr || !newAttempt) {
    throw new Error(attErr?.message || "Failed to persist attempt");
  }

  return {
    attemptId: newAttempt.id,
    isCorrect,
    correctOptionId: answerKey.correct_option_id,
    curatedExplanation: answerKey.curated_explanation,
    idempotentReplay: false,
  };
}

export async function completeTestSession(studentId: string, sessionId: string) {
  // 1. Verify session
  const { data: session } = await supabaseAdmin
    .from("test_sessions")
    .select("id, student_id")
    .eq("id", sessionId)
    .single();

  if (!session || session.student_id !== studentId) {
    throw new Error("Unauthorized: Test session does not belong to this student.");
  }

  // 2. Fetch all attempts for this session
  const { data: attempts } = await supabaseAdmin
    .from("attempts")
    .select("is_correct, elapsed_sec")
    .eq("session_id", sessionId);

  const total = attempts?.length || 0;
  const correct = attempts?.filter((a) => a.is_correct).length || 0;
  const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const totalElapsed = attempts?.reduce((acc, a) => acc + (a.elapsed_sec || 0), 0) || 0;
  const avgPaceSec = total > 0 ? Math.round(totalElapsed / total) : 0;

  // 3. Mark session as completed
  const { data: updatedSession, error } = await supabaseAdmin
    .from("test_sessions")
    .update({
      status: "completed",
      score_percent: scorePercent,
      weighted_accuracy: scorePercent,
      avg_pace_sec: avgPaceSec,
      completed_at: new Date().toISOString(),
    })
    .eq("id", sessionId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    session: updatedSession,
    totalAnswered: total,
    correctCount: correct,
    scorePercent,
    avgPaceSec,
  };
}
