import { getSupabaseAdmin } from "../../database/client.js";

export interface AttemptRecord {
  id: string;
  student_id: string;
  session_id: string;
  question_id: string;
  selected_option_id: string;
  is_correct: boolean;
  elapsed_sec: number;
  elapsed_ms?: number;
  idempotency_key: string;
  source: "practice" | "mock_exam" | "battle";
  submitted_at: string;
}

export class AttemptRepository {
  async findByIdempotencyKey(key: string): Promise<AttemptRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("attempts")
      .select("*")
      .eq("idempotency_key", key)
      .maybeSingle();

    if (error) throw error;
    return data;
  }

  async insertAttempt(attempt: Omit<AttemptRecord, "id" | "submitted_at">): Promise<AttemptRecord> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("attempts")
      .insert({
        ...attempt,
        submitted_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async listStudentAttempts(studentId: string, limit = 50): Promise<AttemptRecord[]> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("attempts")
      .select("*")
      .eq("student_id", studentId)
      .order("submitted_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  }
}

export const attemptRepository = new AttemptRepository();
