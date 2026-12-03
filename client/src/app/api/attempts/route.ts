import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { getVerifiedAuthUser, isDemoRequest } from "@/server/common/authHelper";

export async function POST(req: NextRequest) {
  try {
    const user = await getVerifiedAuthUser(req);
    const isDemo = isDemoRequest(req);

    if (!user && !isDemo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const {
      subjectName = "Subject Practice",
      scorePercent = 0,
      weightedAccuracy = 0,
      avgPaceSec = 0,
      results = {},
    } = body;

    if (!user && isDemo) {
      return NextResponse.json({
        success: true,
        attempt: {
          id: `attempt-${Date.now()}`,
          user_id: "usr-demo-01",
          subject_name: subjectName,
          score_percent: scorePercent,
          weighted_accuracy: weightedAccuracy,
          avg_pace_sec: avgPaceSec,
          results,
          created_at: new Date().toISOString(),
        },
      });
    }

    // Strictly bind attempts to authenticated user.id — prevents forging attempts for other users
    if (user && isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("test_attempts")
          .insert({
            user_id: user.id,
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

    return NextResponse.json({
      success: true,
      attempt: {
        id: `attempt-${Date.now()}`,
        user_id: user?.id || "usr-demo-01",
        subject_name: subjectName,
        score_percent: scorePercent,
        weighted_accuracy: weightedAccuracy,
        avg_pace_sec: avgPaceSec,
        results,
        created_at: new Date().toISOString(),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to save attempt" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await getVerifiedAuthUser(req);
    const isDemo = isDemoRequest(req);

    if (!user && !isDemo) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!user && isDemo) {
      return NextResponse.json({ attempts: [] });
    }

    // Strictly fetch only the verified user's attempts
    if (user && isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("test_attempts")
          .select("*")
          .eq("user_id", user.id)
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
