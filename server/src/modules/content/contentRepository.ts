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
          name,
          weightage,
          sort_order,
          topics (
            id,
            code,
            name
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
        title: c.name || c.title,
        weightage: Number(c.weightage),
        topics: (c.topics || []).map((t: any) => ({
          id: t.id,
          code: t.code,
          title: t.name || t.title,
        })),
      })),
    };
  }

  async getQuestions(filter: {
    subjectId?: string;
    difficulty?: string;
    count?: number;
  }): Promise<any[]> {
    const supabase = getSupabaseAdmin();
    const count = Math.min(Math.max(filter.count || 20, 1), 100);

    const compCodeMap: Record<string, string> = {
      "ai-data": "AI",
      "networks-cloud": "NET",
      "cybersecurity": "SEC",
      "software-eng": "SE",
      "databases": "DB",
      "dsa": "DSA",
      "os": "OS",
      "prog-fund": "PF",
      "web-dev": "WEB",
      "problem-solving": "PS",
    };

    let query = supabase
      .from("questions")
      .select(`
        id,
        topic_id,
        difficulty,
        question_text,
        code_snippet,
        target_sec,
        version,
        topics!inner (
          id,
          code,
          name,
          competencies!inner (
            id,
            code,
            name
          )
        ),
        question_options (
          id,
          option_order,
          option_text
        )
      `)
      .eq("status", "published");

    // Filter by subject/competency
    if (filter.subjectId && filter.subjectId !== "all") {
      const targetCode = compCodeMap[filter.subjectId] || filter.subjectId.toUpperCase();
      query = query.eq("topics.competencies.code", targetCode);
    }

    // Filter by difficulty if not Mixed
    if (filter.difficulty && filter.difficulty.toLowerCase() !== "mixed") {
      const diff = filter.difficulty.toLowerCase();
      const normDiff = diff === "moderate" ? "medium" : diff === "difficult" ? "hard" : diff;
      query = query.eq("difficulty", normDiff);
    }

    // Fetch up to 150 candidates to allow random slice
    query = query.limit(150);

    const { data, error } = await query;
    if (error || !data) return [];

    // Shuffle results for variety
    const shuffled = [...data].sort(() => 0.5 - Math.random()).slice(0, count);

    return shuffled.map((q: any) => {
      const opts = (q.question_options || []).sort(
        (a: any, b: any) => a.option_order - b.option_order
      );

      return {
        id: q.id,
        subjectId: filter.subjectId || "all",
        subjectName: q.topics?.competencies?.name || "HEC NSCT",
        competencyCode: q.topics?.competencies?.code || "GEN",
        topicId: q.topic_id,
        topicName: q.topics?.name || "General Topic",
        difficulty: q.difficulty,
        question: q.question_text,
        codeSnippet: q.code_snippet,
        targetSec: q.target_sec || 60,
        options: opts.map((o: any) => o.option_text),
        optionIds: opts.map((o: any) => o.id),
      };
    });
  }

  async evaluateAnswers(submissions: Array<{ questionId: string; selectedOptionIndex: number }>): Promise<any> {
    const supabase = getSupabaseAdmin();
    if (!submissions || submissions.length === 0) return { results: {}, accuracy: 0, correctCount: 0 };

    const qIds = submissions.map((s) => s.questionId);
    const { data: keys } = await supabase
      .from("question_answer_keys")
      .select(`
        question_id,
        correct_option_id,
        curated_explanation,
        question_options!question_answer_keys_correct_option_id_fkey (
          id,
          option_order
        )
      `)
      .in("question_id", qIds);

    const keyMap = new Map<string, { correctOptionId: string; correctOrder: number; explanation: string }>();
    (keys || []).forEach((k: any) => {
      keyMap.set(k.question_id, {
        correctOptionId: k.correct_option_id,
        correctOrder: k.question_options?.option_order ?? 0,
        explanation: k.curated_explanation,
      });
    });

    let correctCount = 0;
    const evaluated: Record<string, any> = {};

    submissions.forEach((sub) => {
      const key = keyMap.get(sub.questionId);
      const isCorrect = key ? key.correctOrder === sub.selectedOptionIndex : false;
      if (isCorrect) correctCount++;

      evaluated[sub.questionId] = {
        questionId: sub.questionId,
        selectedOptionIndex: sub.selectedOptionIndex,
        isCorrect,
        correctOptionIndex: key?.correctOrder ?? 0,
        curatedExplanation: key?.explanation || "Explanation available.",
      };
    });

    return {
      evaluated,
      correctCount,
      totalCount: submissions.length,
      accuracy: Math.round((correctCount / submissions.length) * 100),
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
