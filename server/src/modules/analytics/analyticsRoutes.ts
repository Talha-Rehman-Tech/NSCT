import { Router } from "express";
import { analyticsController } from "./analyticsController.js";
import { requireAuth } from "../../middleware/auth.js";

export const analyticsV1Router = Router();

analyticsV1Router.get("/topics", requireAuth, (req, res, next) =>
  analyticsController.getTopicAnalytics(req, res, next)
);
