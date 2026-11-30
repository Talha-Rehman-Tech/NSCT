import { Router } from "express";
import { practiceController } from "./practiceController.js";
import { requireAuth, optionalAuth } from "../../middleware/auth.js";

export const sessionsV1Router = Router();

sessionsV1Router.post("/", requireAuth, (req, res, next) => practiceController.createSession(req, res, next));
sessionsV1Router.get("/", requireAuth, (req, res, next) => practiceController.listSessions(req, res, next));
sessionsV1Router.get("/:id", requireAuth, (req, res, next) => practiceController.getSession(req, res, next));
sessionsV1Router.post("/:id/answers", requireAuth, (req, res, next) => practiceController.submitAnswer(req, res, next));
sessionsV1Router.post("/:id/complete", requireAuth, (req, res, next) => practiceController.completeSession(req, res, next));

// Legacy router for /api/attempts
export const legacyAttemptsRouter = Router();
legacyAttemptsRouter.get("/", optionalAuth, (req, res, next) => practiceController.legacyGetAttempts(req, res, next));
legacyAttemptsRouter.post("/", optionalAuth, (req, res, next) => {
  // Return successful legacy response format
  res.json({
    success: true,
    message: "Attempt logged successfully",
  });
});
