import { Router, Request, Response } from "express";
import { dbStore } from "../data/dbStore.js";

export const profileRouter = Router();

// GET /api/profile?userId=...
profileRouter.get("/", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;

    if (!userId) {
      return res.status(400).json({ error: "userId query parameter is required" });
    }

    const profile = dbStore.getProfileByUserId(userId);
    return res.json({ profile: profile || null });
  } catch (err: any) {
    console.error("[Profile API Exception]:", err);
    return res.status(500).json({ profile: null, error: err.message });
  }
});

// POST /api/profile
profileRouter.post("/", async (req: Request, res: Response) => {
  try {
    const {
      userId,
      fullName,
      email,
      phoneNumber,
      university,
      semester,
      uniPrefix = "NSCT",
    } = req.body;

    if (!userId || !fullName) {
      return res.status(400).json({ error: "Missing required fields: userId, fullName" });
    }

    // Check if profile already exists
    const existing = dbStore.getProfileByUserId(userId);
    let studentCode = existing?.student_code;

    if (!studentCode) {
      // Generate unique permanent Student Room Code, e.g. CUI-4829, FAST-9124, NUST-3482
      const cleanPrefix = (uniPrefix || "NSCT").toUpperCase().replace(/[^A-Z0-9]/g, "");
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      studentCode = `${cleanPrefix}-${randomSuffix}`;
    }

    const savedProfile = dbStore.upsertProfile({
      user_id: userId,
      full_name: fullName,
      email: email || "",
      phone_number: phoneNumber || "",
      university: university || "HEC University",
      semester: semester || "7th Semester",
      student_code: studentCode,
    });

    return res.json({ profile: savedProfile });
  } catch (err: any) {
    console.error("[Profile POST Exception]:", err);
    return res.status(500).json({ error: err.message });
  }
});
