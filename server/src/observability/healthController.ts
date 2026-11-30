import { Request, Response } from "express";
import { isDatabaseConfigured, getSupabaseAdmin } from "../database/client.js";

export class HealthController {
  getLive(_req: Request, res: Response): void {
    res.status(200).json({
      status: "ok",
      uptimeSec: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  }

  async getReady(_req: Request, res: Response): Promise<void> {
    try {
      if (!isDatabaseConfigured()) {
        res.status(503).json({
          status: "degraded",
          database: "not_configured",
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const supabase = getSupabaseAdmin();
      const { count, error } = await supabase
        .from("blueprint_versions")
        .select("*", { count: "exact", head: true });

      if (error) {
        res.status(503).json({
          status: "degraded",
          database: "unreachable",
          error: error.message,
          timestamp: new Date().toISOString(),
        });
        return;
      }

      res.status(200).json({
        status: "ready",
        database: "connected",
        activeBlueprintsCount: count ?? 0,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      res.status(503).json({
        status: "degraded",
        database: "error",
        error: err.message,
        timestamp: new Date().toISOString(),
      });
    }
  }
}

export const healthController = new HealthController();
