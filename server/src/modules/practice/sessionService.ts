import { getSupabaseAdmin } from "../../database/client.js";
import { sessionRepository, SessionRecord } from "./sessionRepository.js";
import { contentService } from "../content/contentService.js";
import { AppError } from "../../middleware/errorHandler.js";

export interface CreateSessionInput {
  studentId: string;
  mode: "practice" | "mock_exam" | "timed_drill";
  questionCount?: number;
  topics?: Array<{
    topicId: string;
    difficulty?: "easy" | "medium" | "hard";
    count?: number;
  }>;
  settings?: Record<string, any>;
}

export class SessionService {
  /**
   * Deterministic Largest-Remainder method to allocate exact integer question quotas
   * proportional to competency blueprint weights (sums exactly to totalCount).
   */
  allocateWeightedQuotas(
    competencies: Array<{ id: string; weightage: number }>,
    totalCount: number
  ): Array<{ competencyId: string; count: number }> {
    const totalWeight = competencies.reduce((sum, c) => sum + c.weightage, 0) || 100;

    const allocations = competencies.map((c) => {
      const exactShare = (c.weightage / totalWeight) * totalCount;
      const integerPart = Math.floor(exactShare);
      const remainder = exactShare - integerPart;
      return {
        competencyId: c.id,
        count: integerPart,
        remainder,
      };
    });

    let allocatedSum = allocations.reduce((sum, a) => sum + a.count, 0);
    let shortfall = totalCount - allocatedSum;

    // Distribute shortfall to highest remainders
    allocations.sort((a, b) => b.remainder - a.remainder);
    for (let i = 0; i < shortfall; i++) {
      allocations[i].count += 1;
    }

    return allocations.map(({ competencyId, count }) => ({ competencyId, count }));
  }

  async createSession(input: CreateSessionInput): Promise<{
    session: SessionRecord;
    questions: any[];
  }> {
    const { studentId, mode, questionCount = 10, topics = [], settings = {} } = input;
    const supabase = getSupabaseAdmin();

    const activeBp = await contentService.getActiveBlueprint();
    let selectedQuestionIds: string[] = [];
    let attachedTopicIds: string[] = [];

    if (mode === "mock_exam") {
      // All-subject mock: allocate quotas across competency weights using largest-remainder method
      const quotas = this.allocateWeightedQuotas(activeBp.competencies, questionCount);

      for (const quota of quotas) {
        if (quota.count <= 0) continue;
        const comp = activeBp.competencies.find((c) => c.id === quota.competencyId);
        const topicId = comp?.topics[0]?.id;
        if (topicId) {
          attachedTopicIds.push(topicId);
          const qIds = await this.selectEligibleQuestions(studentId, topicId, "medium", quota.count);
          selectedQuestionIds.push(...qIds);
        }
      }
    } else if (topics.length > 0) {
      // Specific topics requested
      for (const t of topics) {
        attachedTopicIds.push(t.topicId);
        const count = t.count || Math.ceil(questionCount / topics.length);
        const qIds = await this.selectEligibleQuestions(studentId, t.topicId, t.difficulty || "medium", count);
        selectedQuestionIds.push(...qIds);
      }
    } else {
      // General practice fallback across top competency topics
      for (const comp of activeBp.competencies.slice(0, 5)) {
        const topicId = comp.topics[0]?.id;
        if (topicId) {
          attachedTopicIds.push(topicId);
          const qIds = await this.selectEligibleQuestions(studentId, topicId, "medium", 2);
          selectedQuestionIds.push(...qIds);
        }
      }
    }

    // Deduplicate question IDs and ensure valid non-null strings
    selectedQuestionIds = Array.from(new Set(selectedQuestionIds)).filter(Boolean);

    // Fallback if not enough questions in DB
    if (selectedQuestionIds.length === 0) {
      try {
        const { data: fallbackQuestions } = await supabase
          .from("questions")
          .select("id")
          .eq("status", "published")
          .limit(questionCount);

        if (fallbackQuestions && fallbackQuestions.length > 0) {
          selectedQuestionIds = fallbackQuestions.map((q) => q.id).filter(Boolean);
        }
      } catch {}
    }

    // Create session record
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(activeBp.id);
    const session = await sessionRepository.createSession(
      studentId,
      mode,
      isUuid ? activeBp.id : null,
      settings
    );

    // Attach topics
    await sessionRepository.attachTopics(session.id, attachedTopicIds);

    // Attach questions (triggers trg_session_questions_exposure to record exposure)
    if (selectedQuestionIds.length > 0) {
      await sessionRepository.attachQuestions(session.id, selectedQuestionIds);
    }

    // Load safe questions without answer keys
    const questions = await sessionRepository.findQuestionsForSession(session.id);

    const safeQuestions = questions.map((sq: any) => {
      const q = sq.questions;
      return {
        sessionQuestionId: sq.id,
        position: sq.position,
        questionId: q.id,
        topicId: q.topic_id,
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
      session,
      questions: safeQuestions,
    };
  }

  private async selectEligibleQuestions(
    studentId: string,
    topicId: string,
    difficulty: string,
    count: number
  ): Promise<string[]> {
    const supabase = getSupabaseAdmin();
    try {
      const { data, error } = await supabase.rpc("fn_next_questions", {
        p_student_id: studentId,
        p_topic_id: topicId,
        p_difficulty: difficulty,
        p_count: count,
      });

      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((q: any) => q.question_id || q.id).filter(Boolean);
      }
    } catch {}

    // Fallback: direct query on published questions for topic
    try {
      const { data } = await supabase
        .from("questions")
        .select("id")
        .eq("topic_id", topicId)
        .eq("status", "published")
        .limit(count);

      if (data && data.length > 0) {
        return data.map((q) => q.id);
      }
    } catch {}

    return [];
  }

  async getSession(sessionId: string, studentId: string): Promise<any> {
    const session = await sessionRepository.findById(sessionId);
    if (!session) {
      throw new AppError("Test session not found.", 404, "SESSION_NOT_FOUND");
    }

    if (session.student_id !== studentId) {
      throw new AppError("Access denied: You do not own this test session.", 403, "FORBIDDEN");
    }

    const questions = await sessionRepository.findQuestionsForSession(sessionId);

    return {
      session,
      questions: questions.map((sq: any) => {
        const q = sq.questions;
        return {
          sessionQuestionId: sq.id,
          position: sq.position,
          questionId: q.id,
          topicId: q.topic_id,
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
      }),
    };
  }

  async completeSession(sessionId: string, studentId: string): Promise<any> {
    const session = await sessionRepository.findById(sessionId);
    if (!session) {
      throw new AppError("Test session not found.", 404, "SESSION_NOT_FOUND");
    }

    if (session.student_id !== studentId) {
      throw new AppError("Access denied: You do not own this test session.", 403, "FORBIDDEN");
    }

    const supabase = getSupabaseAdmin();
    const { data: attempts } = await supabase
      .from("attempts")
      .select("is_correct, elapsed_sec, elapsed_ms")
      .eq("session_id", sessionId);

    const total = attempts?.length || 0;
    const correct = attempts?.filter((a: any) => a.is_correct).length || 0;
    const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const totalSec = attempts?.reduce((acc: number, a: any) => acc + (a.elapsed_sec || Math.round((a.elapsed_ms || 0) / 1000)), 0) || 0;
    const avgPaceSec = total > 0 ? Math.round(totalSec / total) : 0;

    const completed = await sessionRepository.completeSession(
      sessionId,
      scorePercent,
      scorePercent,
      avgPaceSec
    );

    return {
      session: completed,
      metrics: {
        totalQuestions: total,
        correctCount: correct,
        scorePercent,
        avgPaceSec,
      },
    };
  }

  async listSessions(studentId: string, limit = 20, offset = 0): Promise<SessionRecord[]> {
    return sessionRepository.listStudentSessions(studentId, limit, offset);
  }
}

export const sessionService = new SessionService();
