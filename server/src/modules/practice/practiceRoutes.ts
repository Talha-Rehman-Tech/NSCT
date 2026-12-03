import { Router } from "express";
import { practiceController } from "./practiceController.js";
import { requireAuth } from "../../middleware/auth.js";

export const sessionsV1Router = Router();

sessionsV1Router.post("/", requireAuth, (req, res, next) => practiceController.createSession(req, res, next));
sessionsV1Router.get("/", requireAuth, (req, res, next) => practiceController.listSessions(req, res, next));
sessionsV1Router.get("/:id", requireAuth, (req, res, next) => practiceController.getSession(req, res, next));
sessionsV1Router.post("/:id/answers", requireAuth, (req, res, next) => practiceController.submitAnswer(req, res, next));
sessionsV1Router.post("/:id/complete", requireAuth, (req, res, next) => practiceController.completeSession(req, res, next));

// Legacy router for /api/attempts — requireAuth enforces user session or explicit demo
export const legacyAttemptsRouter = Router();
legacyAttemptsRouter.get("/", requireAuth, (req, res, next) => practiceController.legacyGetAttempts(req, res, next));
legacyAttemptsRouter.post("/", requireAuth, (req, res) => {
  // Return successful legacy response format
  res.json({
    success: true,
    message: "Attempt logged successfully",
  });
});
