import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import { getOrGenerateExplanation } from "@/server/explainer/explanationService";

export async function POST(req: NextRequest) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const body = await req.json();
    const { questionId, selectedOptionId, questionVersion } = body;

    if (!questionId || !selectedOptionId) {
      return apiError("questionId and selectedOptionId are required", 400);
    }

    const explanation = await getOrGenerateExplanation({
      questionId,
      selectedOptionId,
      questionVersion: questionVersion || 1,
      studentId: student.id,
    });

    return apiSuccess(explanation);
  } catch (err: any) {
    return apiError(err.message || "Failed to analyze mistake", 500);
  }
}
