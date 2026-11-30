import { Router } from "express";
import { battleController } from "./battleController.js";
import { requireAuth, optionalAuth } from "../../middleware/auth.js";

export const battlesV1Router = Router();

battlesV1Router.post("/", requireAuth, (req, res, next) => battleController.createBattle(req, res, next));
battlesV1Router.get("/:id", requireAuth, (req, res, next) => battleController.getBattle(req, res, next));
battlesV1Router.post("/:id/accept", requireAuth, (req, res, next) => battleController.acceptBattle(req, res, next));
battlesV1Router.post("/:id/answers", requireAuth, (req, res, next) => battleController.submitAnswer(req, res, next));
battlesV1Router.post("/:id/complete", requireAuth, (req, res, next) => battleController.completeBattle(req, res, next));

// Legacy router for /api/battle
export const legacyBattleRouter = Router();
legacyBattleRouter.post("/", optionalAuth, (req, res, next) => battleController.legacyBattleAction(req, res, next));
legacyBattleRouter.get("/", optionalAuth, (req, res, next) => battleController.legacyBattleAction(req, res, next));
