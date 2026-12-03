import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase";
import { createOrUpdateProfile, getProfileByAuthId } from "@/server/identity/profileService";
import { getVerifiedAuthUser, isDemoRequest, DEMO_STUDENT_PROFILE } from "@/server/common/authHelper";

export async function GET(request: NextRequest) {
  try {
    const user = await getVerifiedAuthUser(request);
    if (!user) {
      if (isDemoRequest(request)) {
        return NextResponse.json({
          profile: {
            ...DEMO_STUDENT_PROFILE,
            user_id: DEMO_STUDENT_PROFILE.auth_user_id,
            student_code: DEMO_STUDENT_PROFILE.room_code,
            full_name: DEMO_STUDENT_PROFILE.display_name,
          },
          mockMode: true,
        });
      }
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ profile: null, mockMode: true });
    }

    // Always resolve profile using authenticated user.id — prevents IDOR
    const profile = await getProfileByAuthId(user.id);

    return NextResponse.json({
      profile: profile
        ? {
            ...profile,
            user_id: profile.auth_user_id,
            student_code: profile.room_code,
            full_name: profile.display_name,
          }
        : null,
    });
  } catch (err: any) {
    console.error("[Profile API Exception]:", err);
    return NextResponse.json({ profile: null, error: err.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const user = await getVerifiedAuthUser(request);

    if (!user) {
      if (isDemoRequest(request)) {
        return NextResponse.json({
          profile: {
            ...DEMO_STUDENT_PROFILE,
            full_name: body.fullName || DEMO_STUDENT_PROFILE.display_name,
            student_code: DEMO_STUDENT_PROFILE.room_code,
          },
          mockMode: true,
        });
      }
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      fullName,
      phoneNumber,
      university,
      semester,
      uniPrefix = "NSCT",
    } = body;

    if (!fullName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ profile: null, mockMode: true });
    }

    const data = await createOrUpdateProfile({
      authUserId: user.id,
      displayName: fullName,
      email: user.email || "",
      phoneNumber: phoneNumber || "",
      university: university || "COMSATS University Islamabad",
      semester: semester || "7th Semester",
      uniPrefix: cleanPrefix,
    });

    return NextResponse.json({
      profile: {
        ...data,
        user_id: data.auth_user_id,
        student_code: data.room_code,
        full_name: data.display_name,
      },
    });
  } catch (err: any) {
    console.error("[Profile POST Exception]:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
