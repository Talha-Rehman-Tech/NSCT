import { getSupabaseAdmin } from "../../database/client.js";

export interface BlueprintDto {
  id: string;
  label: string;
  isActive: boolean;
  competencies: Array<{
    id: string;
    code: string;
    title: string;
    weightage: number;
    topics: Array<{
      id: string;
      code: string;
      title: string;
    }>;
  }>;
}

export interface SafeQuestionDto {
  id: string;
  topicId: string;
  difficulty: "easy" | "medium" | "hard";
  stem: string;
  codeSnippet?: string;
  targetSeconds: number;
  contentVersion: number;
  options: Array<{
    id: string;
    optionOrder: number;
    optionText: string;
  }>;
}

export class ContentRepository {
  async getActiveBlueprint(): Promise<BlueprintDto | null> {
    const supabase = getSupabaseAdmin();
    const { data: bp, error: bpErr } = await supabase
      .from("blueprint_versions")
      .select(`
        id,
        label,
        is_active,
        competencies (
          id,
          code,
          title,
          weightage,
          display_order,
          topics (
            id,
            code,
            title,
            display_order
          )
        )
      `)
      .eq("is_active", true)
      .maybeSingle();

    if (bpErr || !bp) return null;

    return {
      id: bp.id,
      label: bp.label,
      isActive: bp.is_active,
      competencies: (bp.competencies || []).map((c: any) => ({
        id: c.id,
        code: c.code,
        title: c.title,
        weightage: Number(c.weightage),
        topics: (c.topics || []).map((t: any) => ({
          id: t.id,
          code: t.code,
          title: t.title,
        })),
      })),
    };
  }

  async getSafeQuestion(questionId: string): Promise<SafeQuestionDto | null> {
    const supabase = getSupabaseAdmin();
    // CRITICAL: NEVER query or join question_answer_keys here
    const { data, error } = await supabase
      .from("questions")
      .select(`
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
      `)
      .eq("id", questionId)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;

    const options = (data.question_options || []).sort((a: any, b: any) => a.option_order - b.option_order);

    return {
      id: data.id,
      topicId: data.topic_id,
      difficulty: data.difficulty,
      stem: data.question_text,
      codeSnippet: data.code_snippet,
      targetSeconds: data.target_sec || 60,
      contentVersion: data.version || 1,
      options: options.map((o: any) => ({
        id: o.id,
        optionOrder: o.option_order,
        optionText: o.option_text,
      })),
    };
  }
}

export const contentRepository = new ContentRepository();
