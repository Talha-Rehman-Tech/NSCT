import { Router, Request, Response } from "express";
import { supabaseAdmin, isSupabaseConfigured } from "../config/supabase.js";

export const profileRouter = Router();

// GET /api/profile?userId=...
profileRouter.get("/", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;

    if (!userId) {
      return res.status(400).json({ error: "userId query parameter is required" });
    }

    if (!isSupabaseConfigured()) {
      return res.json({ profile: null, mockMode: true });
    }

    const { data: profile, error } = await supabaseAdmin
      .from("student_profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("[Profile GET Error]:", error);
      return res.status(500).json({ profile: null, error: error.message });
    }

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
      return res.json({ profile: profileData, mockMode: true });
    }

    const { data, error } = await supabaseAdmin
      .from("student_profiles")
      .upsert(profileData, { onConflict: "user_id" })
      .select()
      .single();

    if (error) {
      console.error("[Profile POST Upsert Error]:", error);
      return res.json({ profile: profileData, warning: error.message });
    }

    return res.json({ profile: data || profileData });
  } catch (err: any) {
    console.error("[Profile POST Exception]:", err);
    return res.status(500).json({ error: err.message });
  }
});
