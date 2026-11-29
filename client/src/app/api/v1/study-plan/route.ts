import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import { getOrCreateStudyPlan } from "@/server/planner/studyPlanService";

export async function GET() {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const plan = await getOrCreateStudyPlan(student.id);
    return apiSuccess(plan);
  } catch (err: any) {
    return apiError(err.message || "Failed to load study plan", 500);
  }
}

export async function POST(_req: NextRequest) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const plan = await getOrCreateStudyPlan(student.id);
    return apiSuccess(plan);
  } catch (err: any) {
    return apiError(err.message || "Failed to generate study plan", 500);
  }
}
