import { API_CONFIG } from "./config";
import { Question } from "@/types";
import { QUESTION_BANK } from "@/data/questions";

export interface AIExplanationRequest {
  questionId: string;
  questionText: string;
  options: string[];
  userSelectedIndex: number;
  correctOptionIndex: number;
}

export interface AIExplanationResponse {
  whyCorrect: string;
  distractorsAnalysis: Record<number, string>;
  modelUsed: string;
  confidenceScore?: number;
}

/**
 * Service to request AI-generated explanations from the Python model or AWS Bedrock.
 * Gracefully falls back to pre-seeded pedagogical explanations if the model server is offline.
 */
export async function getAiExplanation(request: AIExplanationRequest): Promise<AIExplanationResponse> {
  // 1. If Python / AWS backend mode is enabled, attempt remote inference
  if (API_CONFIG.features.enableAiExplanations && API_CONFIG.pythonModelUrl) {
    try {
      const response = await fetch(`${API_CONFIG.pythonModelUrl}/predict/explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(3500),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          whyCorrect: data.why_correct,
          distractorsAnalysis: data.distractors || {},
          modelUsed: data.model_name || "python-nsct-llm-v1",
          confidenceScore: data.confidence,
        };
      }
    } catch (e) {
      console.warn("Python model serving endpoint unreachable. Falling back to local dataset.", e);
    }
  }

  // 2. Local Fallback: Find matching question from bank
  const matched = QUESTION_BANK.find((q) => q.id === request.questionId);
  if (matched) {
    return {
      whyCorrect: matched.explanation.whyCorrect,
      distractorsAnalysis: (matched.explanation.whyIncorrect as Record<number, string>) || {},
      modelUsed: "local-dataset-engine",
    };
  }

  // 3. Generic pedagogical fallback
  return {
    whyCorrect: `Option ${String.fromCharCode(65 + request.correctOptionIndex)} accurately satisfies the core computer science principles outlined in the HEC curriculum.`,
    distractorsAnalysis: {},
    modelUsed: "fallback-template-engine",
  };
}
