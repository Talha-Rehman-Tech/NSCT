import { getSupabaseAdmin } from "../../database/client.js";
import { config } from "../../config/index.js";
import { AppError } from "../../middleware/errorHandler.js";

export interface ExplanationResponseDto {
  questionId: string;
  source: "curated" | "cache" | "gemini" | "fallback";
  explanation: {
    steps: Array<{ title: string; body: string }>;
    whyCorrect: string;
    whyYourChoiceWasWrong: string;
    shortcut: {
      text: string;
      targetSeconds: number;
    };
  };
  model: string | null;
}

export class ExplanationService {
  async explainMistake(params: {
    studentId: string;
    attemptId?: string;
    questionId?: string;
    selectedOptionId?: string;
  }): Promise<ExplanationResponseDto> {
    const supabase = getSupabaseAdmin();
    let qId = params.questionId;
    let selOptId = params.selectedOptionId;

    // 1. If attemptId is provided, verify ownership and get details
    if (params.attemptId) {
      const { data: attempt, error: aErr } = await supabase
        .from("attempts")
        .select("student_id, question_id, selected_option_id, is_correct")
        .eq("id", params.attemptId)
        .maybeSingle();

      if (aErr || !attempt) {
        throw new AppError("Attempt record not found.", 404, "ATTEMPT_NOT_FOUND");
      }

      if (attempt.student_id !== params.studentId) {
        throw new AppError("Access denied: You do not own this attempt.", 403, "FORBIDDEN");
      }

      qId = attempt.question_id;
      selOptId = attempt.selected_option_id;
    }

    if (!qId || !selOptId) {
      throw new AppError("questionId and selectedOptionId (or attemptId) are required.", 400, "VALIDATION_ERROR");
    }

    // 2. Fetch question, options, and answer key
    const { data: questionData, error: qErr } = await supabase
      .from("questions")
      .select(`
        id,
        version,
        question_text,
        code_snippet,
        question_options (id, option_order, option_text),
        question_answer_keys (correct_option_id, curated_explanation)
      `)
      .eq("id", qId)
      .maybeSingle();

    if (qErr || !questionData) {
      throw new AppError(`Question ${qId} not found.`, 404, "QUESTION_NOT_FOUND");
    }

    const answerKey = Array.isArray(questionData.question_answer_keys)
      ? questionData.question_answer_keys[0]
      : questionData.question_answer_keys;

    const correctOptionId = answerKey?.correct_option_id || "";
    const curatedExplanation = answerKey?.curated_explanation || "Follow official NSCT syllabus principles.";
    const selectedOpt = (questionData.question_options || []).find((o: any) => o.id === selOptId);
    const correctOpt = (questionData.question_options || []).find((o: any) => o.id === correctOptionId);

    const isCorrect = selOptId === correctOptionId;
    const version = questionData.version || 1;

    // If already correct, return curated explanation directly
    if (isCorrect) {
      return {
        questionId: qId,
        source: "curated",
        explanation: {
          steps: [
            { title: "Validation", body: "Your chosen answer satisfies all core problem conditions." },
            { title: "Key Principle", body: curatedExplanation },
          ],
          whyCorrect: `"${correctOpt?.option_text || "This option"}" is mathematically and syntactically correct.`,
          whyYourChoiceWasWrong: "None. You answered correctly.",
          shortcut: {
            text: "Direct pattern recognition matches this solution in < 45 seconds.",
            targetSeconds: 45,
          },
        },
        model: null,
      };
    }

    // 3. Tier 2: Check ai_explanation_cache
    try {
      const { data: cached } = await supabase
        .from("ai_explanation_cache")
        .select("response_json")
        .eq("question_id", qId)
        .eq("question_version", version)
        .eq("selected_option_id", selOptId)
        .maybeSingle();

      if (cached?.response_json?.explanation) {
        return {
          questionId: qId,
          source: "cache",
          explanation: cached.response_json.explanation,
          model: "cached",
        };
      }
    } catch {}

    // 4. Tier 3: Call Gemini AI Provider if API key is present
    if (config.geminiApiKey) {
      try {
        const prompt = `You are an elite Computer Science examiner for the official Pakistani HEC National Standardized Computer Test (NSCT).
Analyze this incorrect student attempt and output valid JSON matching this schema:
{
  "steps": [
    { "title": "Identify the concept", "body": "concise explanation" },
    { "title": "Work through the options", "body": "concise explanation" },
    { "title": "Find the misconception", "body": "concise explanation" }
  ],
  "whyCorrect": "why the correct option is true",
  "whyYourChoiceWasWrong": "why the selected distractor fails",
  "shortcut": {
    "text": "actionable rule-of-thumb to solve in < 60 seconds",
    "targetSeconds": 45
  }
}

Question: ${questionData.question_text}
${questionData.code_snippet ? `Code Snippet:\n${questionData.code_snippet}` : ""}
Student Selected: "${selectedOpt?.option_text || selOptId}"
Correct Answer: "${correctOpt?.option_text || correctOptionId}"
Curated Explanation: "${curatedExplanation}"

Respond ONLY with valid JSON without markdown fences.`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.geminiApiKey}`,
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
          const json: any = await res.json();
          const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.shortcut && (!parsed.shortcut.targetSeconds || parsed.shortcut.targetSeconds >= 60)) {
              parsed.shortcut.targetSeconds = 50; // enforce < 60s rule
            }

            // Asynchronously save to cache
            Promise.resolve(
              supabase.from("ai_explanation_cache").insert({
                question_id: qId,
                question_version: version,
                selected_option_id: selOptId,
                prompt_version: "v1",
                response_json: { explanation: parsed },
              })
            ).catch(() => {});

            return {
              questionId: qId,
              source: "gemini",
              explanation: parsed,
              model: "gemini-1.5-flash",
            };
          }
        }
      } catch (err) {
        console.warn("[Gemini Explainer Warning]:", err);
      }
    }

    // 5. Tier 4: Deterministic structured fallback
    return {
      questionId: qId,
      source: "fallback",
      explanation: {
        steps: [
          {
            title: "Identify the concept",
            body: `This question evaluates key CS fundamentals. The correct solution is: "${correctOpt?.option_text || "Option"}".`,
          },
          {
            title: "Work through the options",
            body: curatedExplanation,
          },
          {
            title: "Find the misconception",
            body: `You selected "${selectedOpt?.option_text || "this option"}", which overlooks problem constraints or boundary rules.`,
          },
        ],
        whyCorrect: curatedExplanation,
        whyYourChoiceWasWrong: `Selected option "${selectedOpt?.option_text || "choice"}" does not satisfy the core requirement.`,
        shortcut: {
          text: "Look for base cases and invariants first before tracing complex branches.",
          targetSeconds: 50,
        },
      },
      model: null,
    };
  }
}

export const explanationService = new ExplanationService();
