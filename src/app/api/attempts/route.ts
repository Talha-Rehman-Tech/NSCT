import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const {
      userId = "demo-user-1",
      subjectName = "Subject Practice",
      scorePercent = 0,
      weightedAccuracy = 0,
      avgPaceSec = 0,
      results = {},
    } = body;

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("test_attempts")
          .insert({
            user_id: userId,
            subject_name: subjectName,
            score_percent: scorePercent,
            weighted_accuracy: weightedAccuracy,
            avg_pace_sec: avgPaceSec,
            results: results,
          })
          .select()
          .single();

        if (!error && data) {
          return NextResponse.json({ success: true, attempt: data });
        }
      } catch (dbErr) {
        console.warn("Supabase attempts insert error, using fallback:", dbErr);
      }
    }

    // Offline / Demo fallback
    const mockAttempt = {
      id: `attempt-${Date.now()}`,
      user_id: userId,
      subject_name: subjectName,
      score_percent: scorePercent,
      weighted_accuracy: weightedAccuracy,
      avg_pace_sec: avgPaceSec,
      results,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, attempt: mockAttempt });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to save attempt" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("test_attempts")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data)) {
          return NextResponse.json({ attempts: data });
        }
      } catch (dbErr) {
        console.warn("Supabase attempts fetch error:", dbErr);
      }
    }

    return NextResponse.json({ attempts: [] });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to fetch attempts" },
      { status: 500 }
    );
  }
}
