import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import { createTestSession } from "@/server/practice/sessionService";

export async function POST(req: NextRequest) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const body = await req.json();
    const session = await createTestSession({
      studentId: student.id,
      mode: body.mode || "practice",
      topicId: body.topicId,
      difficulty: body.difficulty,
      count: body.count || 10,
      settings: body.settings || {},
    });

    return apiSuccess(session, 201);
  } catch (err: any) {
    return apiError(err.message || "Failed to create test session", 400);
  }
}
