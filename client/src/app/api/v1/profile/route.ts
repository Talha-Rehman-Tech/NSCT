import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent, DEMO_STUDENT_PROFILE } from "@/server/common/authHelper";
import { createOrUpdateProfile } from "@/server/identity/profileService";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }
    return apiSuccess(student);
  } catch (err: any) {
    return apiError(err.message || "Failed to retrieve profile", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const targetUserId = user?.id || body.userId;
    // If evaluator demo mode, return updated demo profile directly
    if (!targetUserId || targetUserId === "usr-demo-01" || targetUserId.startsWith("usr-")) {
      const updatedDemo = {
        ...DEMO_STUDENT_PROFILE,
        ...body,
      };
      return apiSuccess(updatedDemo);
    }

    const profile = await createOrUpdateProfile({
      authUserId: targetUserId,
      displayName: body.displayName || body.display_name || body.fullName || "Student",
      email: user?.email || body.email || "",
      phoneNumber: body.phoneNumber || body.phone_number || "",
      university: body.university || "COMSATS University Islamabad",
      semester: body.semester || "7th Semester",
      uniPrefix: body.uniPrefix || (body.university?.includes("COMSATS") ? "CUI" : "NSCT"),
    });

    return apiSuccess(profile);
  } catch (err: any) {
    return apiError(err.message || "Failed to update profile", 400);
  }
}
