import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { createOrUpdateProfile, getProfileByAuthId } from "@/server/identity/profileService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId parameter required" }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ profile: null, mockMode: true });
    }

    const profile = await getProfileByAuthId(userId);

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
    const {
      userId,
      fullName,
      email,
      phoneNumber,
      university,
      semester,
      uniPrefix = "NSCT",
    } = body;

    if (!userId || !fullName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const studentCode = `${cleanPrefix}-${randomSuffix}`;

    const profileData = {
      user_id: userId,
      full_name: fullName,
      email: email || "",
      phone_number: phoneNumber || "",
      university: university || "COMSATS University Islamabad",
      semester: semester || "7th Semester",
      student_code: studentCode,
    };

    if (!isSupabaseConfigured() || userId.startsWith("usr-")) {
      return NextResponse.json({ profile: profileData, mockMode: true });
    }

    try {
      const data = await createOrUpdateProfile({
        authUserId: userId,
        displayName: fullName,
        email: email || "",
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
    } catch (dbErr: any) {
      console.warn("[Profile POST DB Fallback]:", dbErr.message);
      return NextResponse.json({ profile: profileData, warning: dbErr.message });
    }
  } catch (err: any) {
    console.error("[Profile POST Exception]:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
