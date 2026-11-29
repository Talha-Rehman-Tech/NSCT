import { Router, Request, Response } from "express";
import { isSupabaseConfigured } from "../config/supabase.js";

export const healthRouter = Router();

healthRouter.get("/", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "NSCT Pulse Express API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    supabaseConfigured: isSupabaseConfigured(),
  });
});

healthRouter.get("/v1/health", (_req: Request, res: Response) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});
