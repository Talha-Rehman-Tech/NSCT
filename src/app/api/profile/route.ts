import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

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

    const { data: profile, error } = await supabaseAdmin
      .from("student_profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("[Profile GET Error]:", error);
      return NextResponse.json({ profile: null, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ profile: profile || null });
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

    // Generate unique permanent Student Room Code, e.g. CUI-4829, FAST-9124, NUST-3482
    const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const studentCode = `${cleanPrefix}-${randomSuffix}`;

    const profileData = {
      user_id: userId,
      full_name: fullName,
      email: email || "",
      phone_number: phoneNumber || "",
      university: university || "HEC University",
      semester: semester || "7th Semester",
      student_code: studentCode,
    };

    if (!isSupabaseConfigured()) {
      // Mock / Offline mode fallback
      return NextResponse.json({ profile: profileData, mockMode: true });
    }

    const { data, error } = await supabaseAdmin
      .from("student_profiles")
      .upsert(profileData, { onConflict: "user_id" })
      .select()
      .single();

    if (error) {
      console.error("[Profile POST Upsert Error]:", error);
      // Still return profile data so onboarding completes gracefully
      return NextResponse.json({ profile: profileData, warning: error.message });
    }

    return NextResponse.json({ profile: data || profileData });
  } catch (err: any) {
    console.error("[Profile POST Exception]:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
