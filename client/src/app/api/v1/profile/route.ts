import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent, getVerifiedAuthUser, isDemoRequest, DEMO_STUDENT_PROFILE } from "@/server/common/authHelper";
import { createOrUpdateProfile } from "@/server/identity/profileService";

export async function GET(req: NextRequest) {
  try {
    const student = await getAuthenticatedStudent(req);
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
    const user = await getVerifiedAuthUser(req);

    // Strictly bind DB writes to the verified Supabase Auth user — never trust client-supplied userId
    if (!user) {
      if (isDemoRequest(req)) {
        return apiSuccess({
          ...DEMO_STUDENT_PROFILE,
          display_name: body.displayName || body.display_name || body.fullName || DEMO_STUDENT_PROFILE.display_name,
          university: body.university || DEMO_STUDENT_PROFILE.university,
          semester: body.semester || DEMO_STUDENT_PROFILE.semester,
        });
      }
      return apiError("Unauthorized", 401);
    }

    const profile = await createOrUpdateProfile({
      authUserId: user.id,
      displayName: body.displayName || body.display_name || body.fullName || "Student",
      email: user.email || "",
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
