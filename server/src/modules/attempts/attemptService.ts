import { getSupabaseAdmin } from "../../database/client.js";
import { attemptRepository } from "./attemptRepository.js";
import { sessionRepository } from "../practice/sessionRepository.js";
import { AppError } from "../../middleware/errorHandler.js";

export interface SubmitAnswerInput {
  studentId: string;
  sessionId: string;
  sessionQuestionId?: string;
  questionId?: string;
  selectedOptionId: string;
  elapsedMs?: number;
  elapsedSec?: number;
  idempotencyKey: string;
}

export class AttemptService {
  async submitAnswer(input: SubmitAnswerInput) {
    const {
      studentId,
      sessionId,
      sessionQuestionId,
      selectedOptionId,
      idempotencyKey,
    } = input;

    if (!idempotencyKey) {
      throw new AppError("idempotencyKey is required for submitting answers.", 400, "MISSING_IDEMPOTENCY_KEY");
    }

    // 1. Idempotency Check: if already recorded with this key, return without re-evaluating
    const existing = await attemptRepository.findByIdempotencyKey(idempotencyKey);
    if (existing) {
      const supabase = getSupabaseAdmin();
      const { data: keyData } = await supabase
        .from("question_answer_keys")
        .select("correct_option_id, curated_explanation")
        .eq("question_id", existing.question_id)
        .maybeSingle();

      return {
        attemptId: existing.id,
        isCorrect: existing.is_correct,
        correctOptionId: keyData?.correct_option_id || "",
        curatedExplanation: keyData?.curated_explanation || "",
        idempotentReplay: true,
      };
    }

    // 2. Validate session ownership
    const session = await sessionRepository.findById(sessionId);
    if (!session) {
      throw new AppError("Test session not found.", 404, "SESSION_NOT_FOUND");
    }

    if (session.student_id !== studentId) {
      throw new AppError("Access denied: You do not own this session.", 403, "FORBIDDEN");
    }

    if (session.status === "completed") {
      throw new AppError("Cannot submit answers to a completed session.", 409, "SESSION_ALREADY_COMPLETED");
    }

    // 3. Resolve question ID
    let resolvedQuestionId = input.questionId;
    const supabase = getSupabaseAdmin();

    if (sessionQuestionId && !resolvedQuestionId) {
      const { data: sq } = await supabase
        .from("session_questions")
        .select("question_id")
        .eq("id", sessionQuestionId)
        .eq("session_id", sessionId)
        .maybeSingle();

      if (sq) {
        resolvedQuestionId = sq.question_id;
      }
    }

    if (!resolvedQuestionId) {
      throw new AppError("Unable to locate question for this session item.", 400, "QUESTION_NOT_FOUND");
    }

    // 4. Verify selected option belongs to the question
    const { data: opt } = await supabase
      .from("question_options")
      .select("id")
      .eq("id", selectedOptionId)
      .eq("question_id", resolvedQuestionId)
      .maybeSingle();

    if (!opt) {
      throw new AppError("Invalid option: Selected option does not belong to this question.", 400, "INVALID_OPTION");
    }

    // 5. Query server-only answer key
    const { data: answerKey, error: keyErr } = await supabase
      .from("question_answer_keys")
      .select("correct_option_id, curated_explanation")
      .eq("question_id", resolvedQuestionId)
      .maybeSingle();

    if (keyErr || !answerKey) {
      throw new AppError("Answer key not available for this question.", 500, "MISSING_ANSWER_KEY");
    }

    const isCorrect = selectedOptionId === answerKey.correct_option_id;
    const elapsedSec = input.elapsedSec ?? Math.round((input.elapsedMs || 35000) / 1000);
    const elapsedMs = input.elapsedMs ?? elapsedSec * 1000;

    // 6. Record append-only attempt
    const attempt = await attemptRepository.insertAttempt({
      student_id: studentId,
      session_id: sessionId,
      question_id: resolvedQuestionId,
      selected_option_id: selectedOptionId,
      is_correct: isCorrect,
      elapsed_sec: elapsedSec,
      elapsed_ms: elapsedMs,
      idempotency_key: idempotencyKey,
      source: session.mode === "mock_exam" ? "mock_exam" : "practice",
    });

    return {
      attemptId: attempt.id,
      isCorrect,
      correctOptionId: answerKey.correct_option_id,
      curatedExplanation: answerKey.curated_explanation,
      idempotentReplay: false,
    };
  }

  async getStudentAttempts(studentId: string, limit = 50) {
    return attemptRepository.listStudentAttempts(studentId, limit);
  }
}

export const attemptService = new AttemptService();
