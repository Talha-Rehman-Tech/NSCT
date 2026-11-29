import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import { submitAnswer } from "@/server/practice/sessionService";

export async function POST(
  req: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const body = await req.json();
    const { questionId, selectedOptionId, elapsedSec, idempotencyKey } = body;

    if (!questionId || !selectedOptionId || !idempotencyKey) {
      return apiError("Missing required answer submission fields", 400);
    }

    const result = await submitAnswer({
      studentId: student.id,
      sessionId: params.sessionId,
      questionId,
      selectedOptionId,
      elapsedSec: Number(elapsedSec) || 0,
      idempotencyKey,
    });

    return apiSuccess(result);
  } catch (err: any) {
    return apiError(err.message || "Failed to submit answer", 400);
  }
}
