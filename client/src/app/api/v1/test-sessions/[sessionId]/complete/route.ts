import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import { completeTestSession } from "@/server/practice/sessionService";

export async function POST(
  _req: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const summary = await completeTestSession(student.id, params.sessionId);
    return apiSuccess(summary);
  } catch (err: any) {
    return apiError(err.message || "Failed to complete session", 400);
  }
}
