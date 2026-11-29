import { supabaseAdmin } from "@/lib/supabase/admin";

export interface ExplainMistakeInput {
  questionId: string;
  selectedOptionId: string;
  questionVersion?: number;
  studentId?: string;
}

export interface AiDiagnostic {
  distractorAnalysis: string;
  conceptualFlaw: string;
  quickTip: string;
}

export interface ExplanationResponse {
  isCorrect: boolean;
  correctOptionId: string;
  curatedExplanation: string;
  aiDiagnostic?: AiDiagnostic;
  source: "curated" | "cache" | "gemini" | "rule_fallback";
}

export async function getOrGenerateExplanation(input: ExplainMistakeInput): Promise<ExplanationResponse> {
  const { questionId, selectedOptionId, questionVersion = 1 } = input;

  // 1. Fetch question details, options, and server-only answer key
  const { data: questionData, error: qErr } = await supabaseAdmin
    .from("questions")
    .select(`
      id,
      version,
      question_text,
      code_snippet,
      question_options (id, option_order, option_text),
      question_answer_keys (correct_option_id, curated_explanation)
    `)
    .eq("id", questionId)
    .maybeSingle();

  if (qErr || !questionData) {
    throw new Error(`Question ${questionId} not found.`);
  }

  // question_answer_keys might be an array or single object depending on Supabase relations
  const answerKey = Array.isArray(questionData.question_answer_keys)
    ? questionData.question_answer_keys[0]
    : questionData.question_answer_keys;

  const correctOptionId = answerKey?.correct_option_id || "";
  const curatedExplanation = answerKey?.curated_explanation || "No explanation registered for this question.";
  const isCorrect = selectedOptionId === correctOptionId;

  // If the student got it right, return the curated explanation directly
  if (isCorrect) {
    return {
      isCorrect: true,
      correctOptionId,
      curatedExplanation,
      source: "curated",
    };
  }

  const effectiveVersion = questionData.version || questionVersion || 1;
  const promptVersion = "v1";

  // 2. Check AI explanation cache for this specific distractor
  const { data: cached } = await supabaseAdmin
    .from("ai_explanation_cache")
    .select("response_json")
    .eq("question_id", questionId)
    .eq("question_version", effectiveVersion)
    .eq("selected_option_id", selectedOptionId)
    .eq("prompt_version", promptVersion)
    .maybeSingle();

  if (cached?.response_json) {
    return {
      isCorrect: false,
      correctOptionId,
      curatedExplanation,
      aiDiagnostic: cached.response_json as AiDiagnostic,
      source: "cache",
    };
  }

  const selectedOpt = questionData.question_options?.find((o: any) => o.id === selectedOptionId);
  const correctOpt = questionData.question_options?.find((o: any) => o.id === correctOptionId);

  // 3. If GEMINI_API_KEY is present, request LLM distractor analysis
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (geminiApiKey) {
    try {
      const prompt = `You are an elite Computer Science examiner for the official Pakistani HEC National Standardized Computer Test (NSCT).
The student made a mistake on the following multiple-choice question:

Question: ${questionData.question_text}
${questionData.code_snippet ? `Code Snippet:\n${questionData.code_snippet}` : ""}

All Options:
${(questionData.question_options || [])
  .map((o: any) => `- [${o.id === correctOptionId ? "CORRECT" : "DISTRACTOR"}] ${o.option_text}`)
  .join("\n")}

Student Selected: "${selectedOpt?.option_text || selectedOptionId}"
Correct Answer: "${correctOpt?.option_text || correctOptionId}"
Curated Explanation: "${curatedExplanation}"

Analyze why the student likely selected this specific wrong option and diagnose the underlying conceptual gap.
Respond ONLY with a valid JSON object matching this TypeScript interface, without markdown fences or additional commentary:
{
  "distractorAnalysis": "1-2 sentences explaining why this distractor is tempting but fundamentally incorrect",
  "conceptualFlaw": "1 concise sentence naming the core CS concept or rule misunderstood",
  "quickTip": "1 memorable rule-of-thumb tip to prevent this mistake on the exam"
}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed: AiDiagnostic = JSON.parse(rawText);

          // Save to ai_explanation_cache asynchronously
          await supabaseAdmin.from("ai_explanation_cache").insert({
            question_id: questionId,
            question_version: effectiveVersion,
            selected_option_id: selectedOptionId,
            prompt_version: promptVersion,
            response_json: parsed,
          });

          return {
            isCorrect: false,
            correctOptionId,
            curatedExplanation,
            aiDiagnostic: parsed,
            source: "gemini",
          };
        }
      }
    } catch (err) {
      console.warn("Gemini explanation generation failed, falling back to rule-based diagnostic:", err);
    }
  }

  // 4. Deterministic fallback if Gemini is not configured or fails
  const fallbackDiagnostic: AiDiagnostic = {
    distractorAnalysis: `You selected "${selectedOpt?.option_text || "this option"}", which overlooks key problem requirements or syntax constraints.`,
    conceptualFlaw: `The correct answer is "${correctOpt?.option_text || "the marked option"}". Review the relevant competency domain to solidify this concept.`,
    quickTip: `Always trace code step-by-step and verify base conditions before finalizing your choice.`,
  };

  return {
    isCorrect: false,
    correctOptionId,
    curatedExplanation,
    aiDiagnostic: fallbackDiagnostic,
    source: "rule_fallback",
  };
}
