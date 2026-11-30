import { Router } from "express";
import { profileController } from "./profileController.js";
import { requireAuth, optionalAuth } from "../../middleware/auth.js";

export const profileV1Router = Router();

profileV1Router.get("/auth/check-email", (req, res, next) => profileController.checkEmail(req, res, next));
profileV1Router.get("/me", requireAuth, (req, res, next) => profileController.getMe(req, res, next));
profileV1Router.patch("/me", requireAuth, (req, res, next) => profileController.patchMe(req, res, next));

// Legacy router for /api/profile
export const legacyProfileRouter = Router();
legacyProfileRouter.all("/", optionalAuth, (req, res, next) => profileController.legacyGetOrPost(req, res, next));
