import { getSupabaseAdmin } from "../../database/client.js";

export interface SessionRecord {
  id: string;
  student_id: string;
  blueprint_version_id: string | null;
  mode: "practice" | "mock_exam" | "timed_drill";
  status: "in_progress" | "completed" | "abandoned";
  settings: Record<string, any>;
  score_percent?: number;
  weighted_accuracy?: number;
  avg_pace_sec?: number;
  started_at: string;
  completed_at?: string;
}

export interface SessionQuestionRecord {
  id: string;
  session_id: string;
  question_id: string;
  position: number;
}

export class SessionRepository {
  async createSession(
    studentId: string,
    mode: string,
    blueprintVersionId: string | null,
    settings: Record<string, any>
  ): Promise<SessionRecord> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("test_sessions")
      .insert({
        student_id: studentId,
        blueprint_version_id: blueprintVersionId,
        mode,
        status: "in_progress",
        settings,
        started_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async attachTopics(sessionId: string, topicIds: string[]): Promise<void> {
    if (topicIds.length === 0) return;
    const supabase = getSupabaseAdmin();
    const rows = topicIds.map((topic_id) => ({
      session_id: sessionId,
      topic_id,
    }));
    await supabase.from("session_topics").upsert(rows, { onConflict: "session_id,topic_id" });
  }

  async attachQuestions(sessionId: string, questionIds: string[]): Promise<SessionQuestionRecord[]> {
    const supabase = getSupabaseAdmin();
    const validIds = questionIds.filter((id) => id && typeof id === "string");
    if (validIds.length === 0) return [];

    const rows = validIds.map((question_id, index) => ({
      session_id: sessionId,
      question_id,
      position: index + 1,
    }));

    const { data, error } = await supabase
      .from("session_questions")
      .insert(rows)
      .select();

    if (error) throw error;
    return data || [];
  }

  async findById(sessionId: string): Promise<SessionRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("test_sessions")
      .select("*")
      .eq("id", sessionId)
      .maybeSingle();

    if (error) throw error;
    return data;
  }

  async findQuestionsForSession(sessionId: string): Promise<any[]> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("session_questions")
      .select(`
        id,
        position,
        question_id,
        questions (
          id,
          topic_id,
          difficulty,
          question_text,
          code_snippet,
          target_sec,
          version,
          question_options (
            id,
            option_order,
            option_text
          )
        )
      `)
      .eq("session_id", sessionId)
      .order("position", { ascending: true });

    if (error) throw error;
    return data || [];
  }

  async completeSession(
    sessionId: string,
    scorePercent: number,
    weightedAccuracy: number,
    avgPaceSec: number
  ): Promise<SessionRecord> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("test_sessions")
      .update({
        status: "completed",
        score_percent: scorePercent,
        weighted_accuracy: weightedAccuracy,
        avg_pace_sec: avgPaceSec,
        completed_at: new Date().toISOString(),
      })
      .eq("id", sessionId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async listStudentSessions(studentId: string, limit = 20, offset = 0): Promise<SessionRecord[]> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("test_sessions")
      .select("*")
      .eq("student_id", studentId)
      .order("started_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return data || [];
  }
}

export const sessionRepository = new SessionRepository();
