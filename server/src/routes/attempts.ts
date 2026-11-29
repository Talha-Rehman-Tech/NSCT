import { Router, Request, Response } from "express";
import { dbStore } from "../data/dbStore.js";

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

    const savedAttempt = dbStore.addAttempt({
      user_id: userId,
      subject_name: subjectName,
      score_percent: scorePercent,
      weighted_accuracy: weightedAccuracy,
      avg_pace_sec: avgPaceSec,
      results: results,
    });

    return res.json({ success: true, attempt: savedAttempt });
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

    const attempts = dbStore.getAttempts(userId);
    return res.json({ attempts });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to fetch attempts" });
  }
});
