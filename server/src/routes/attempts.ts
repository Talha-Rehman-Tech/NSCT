import { Router, Request, Response } from "express";
import { supabaseAdmin, isSupabaseConfigured } from "../config/supabase.js";

export const attemptsRouter = Router();

// POST /api/attempts
attemptsRouter.post("/", async (req: Request, res: Response) => {
  try {
    const {
      userId = "demo-user-1",
      subjectName = "Subject Practice",
      scorePercent = 0,
      weightedAccuracy = 0,
      avgPaceSec = 0,
      results = {},
    } = req.body;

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
          return res.json({ success: true, attempt: data });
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

    return res.json({ success: true, attempt: mockAttempt });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to save attempt" });
  }
});

// GET /api/attempts?userId=...
attemptsRouter.get("/", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;

    if (!userId) {
      return res.status(400).json({ error: "userId query parameter is required" });
    }

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("test_attempts")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data)) {
          return res.json({ attempts: data });
        }
      } catch (dbErr) {
        console.warn("Supabase attempts fetch error:", dbErr);
      }
    }

    return res.json({ attempts: [] });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to fetch attempts" });
  }
});
