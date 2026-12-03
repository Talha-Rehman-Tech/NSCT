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
 * Self-contained pedagogical explanation resolver backed by curated question bank telemetry.
 */
export async function getAiExplanation(request: AIExplanationRequest): Promise<AIExplanationResponse> {
  const matched = QUESTION_BANK.find((q) => q.id === request.questionId);
  if (matched) {
    return {
      whyCorrect: matched.explanation.whyCorrect,
      distractorsAnalysis: (matched.explanation.whyIncorrect as Record<number, string>) || {},
      modelUsed: "curated-nsct-engine",
    };
  }

  return {
    whyCorrect: `Option ${String.fromCharCode(65 + request.correctOptionIndex)} accurately satisfies the core computer science principles outlined in the HEC curriculum.`,
    distractorsAnalysis: {},
    modelUsed: "fallback-template-engine",
  };
}
