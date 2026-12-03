import { Router } from "express";
import { profileController } from "./profileController.js";
import { requireAuth, requireStrictAuth } from "../../middleware/auth.js";
import { rateLimiter } from "../../middleware/rateLimiter.js";

const checkEmailRateLimit = rateLimiter({ windowMs: 15 * 60 * 1000, max: 60, prefix: "check-email" });
const deleteAccountRateLimit = rateLimiter({ windowMs: 15 * 60 * 1000, max: 20, prefix: "delete-account" });

export const profileV1Router = Router();

profileV1Router.get("/auth/check-email", checkEmailRateLimit, (req, res, next) => profileController.checkEmail(req, res, next));
profileV1Router.get("/me", requireAuth, (req, res, next) => profileController.getMe(req, res, next));
profileV1Router.patch("/me", requireAuth, (req, res, next) => profileController.patchMe(req, res, next));
profileV1Router.delete("/me", deleteAccountRateLimit, requireStrictAuth, (req, res, next) => profileController.deleteMe(req, res, next));

// Legacy router for /api/profile — protected by requireAuth to prevent IDOR
export const legacyProfileRouter = Router();
legacyProfileRouter.all("/", requireAuth, (req, res, next) => profileController.legacyGetOrPost(req, res, next));
