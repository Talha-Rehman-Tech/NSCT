import { Router } from "express";
import { authController } from "./authController.js";
import { requireStrictAuth } from "../../middleware/auth.js";
import { rateLimiter } from "../../middleware/rateLimiter.js";

const otpRateLimit = rateLimiter({ windowMs: 15 * 60 * 1000, max: 30, prefix: "auth-otp" });

export const authRouter = Router();

authRouter.post("/send-otp", otpRateLimit, (req, res, next) => authController.sendOtp(req, res, next));
authRouter.post("/verify-otp", otpRateLimit, (req, res, next) => authController.verifyOtp(req, res, next));
authRouter.get("/google", (req, res, next) => authController.googleOAuth(req, res, next));
authRouter.get("/callback", (req, res, next) => authController.oauthCallback(req, res, next));
authRouter.get("/me", requireStrictAuth, (req, res, next) => authController.getMe(req, res, next));
