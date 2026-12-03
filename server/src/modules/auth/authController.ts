import { Request, Response, NextFunction } from "express";
import { getSupabaseAnon, getSupabaseOAuth } from "../../database/client.js";
import { config } from "../../config/index.js";
import { AppError } from "../../middleware/errorHandler.js";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;

export class AuthController {
  /**
   * POST /auth/send-otp
   * Sends a 6-digit email OTP / magic login link via Supabase Auth.
   */
  async sendOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const rawEmail = req.body?.email;
      const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

      if (!email || !EMAIL_REGEX.test(email)) {
        throw new AppError("Please provide a valid email address.", 400, "INVALID_EMAIL");
      }

      const supabase = getSupabaseAnon();
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        throw new AppError(error.message || "Failed to send OTP.", 400, "OTP_SEND_FAILED");
      }

      res.json({
        success: true,
        message: `Verification OTP sent to ${email}.`,
        email,
        data,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * POST /auth/verify-otp
   * Verifies a 6-digit Email OTP and returns user + session tokens.
   */
  async verifyOtp(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const rawEmail = req.body?.email;
      const rawToken = req.body?.token;
      const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
      const token = typeof rawToken === "string" ? rawToken.trim() : "";

      if (!email || !EMAIL_REGEX.test(email)) {
        throw new AppError("Please provide a valid email address.", 400, "INVALID_EMAIL");
      }

      if (!/^\d{6}$/.test(token)) {
        throw new AppError("Please provide a valid 6-digit OTP token.", 400, "INVALID_OTP_TOKEN");
      }

      const supabase = getSupabaseAnon();
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: "email",
      });

      if (error || !data?.session || !data?.user) {
        throw new AppError(error?.message || "Invalid or expired OTP code.", 401, "OTP_VERIFY_FAILED");
      }

      res.json({
        success: true,
        user: data.user,
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_in: data.session.expires_in,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /auth/google
   * Initiates Google OAuth via Supabase and returns the provider authorization URL.
   */
  async googleOAuth(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const supabase = getSupabaseOAuth();
      const redirectTo = process.env.REDIRECT_URL || config.redirectUrl;

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data?.url) {
        throw new AppError(error?.message || "Failed to generate Google OAuth URL.", 400, "OAUTH_INIT_FAILED");
      }

      res.json({
        success: true,
        provider: "google",
        url: data.url,
        redirectTo,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /auth/callback
   * Exchanges OAuth PKCE authorization code for Supabase session tokens and user data.
   */
  async oauthCallback(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const code = typeof req.query.code === "string" ? req.query.code.trim() : "";

      if (!code) {
        throw new AppError("Authorization code query parameter is required.", 400, "MISSING_OAUTH_CODE");
      }

      const supabase = getSupabaseOAuth();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error || !data?.session || !data?.user) {
        throw new AppError(error?.message || "Failed to exchange OAuth code for session.", 401, "OAUTH_CALLBACK_FAILED");
      }

      res.json({
        success: true,
        user: data.user,
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_in: data.session.expires_in,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /auth/me
   * Protected route returning the authenticated Supabase user from req.user.
   */
  async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      }

      res.json({
        success: true,
        user: req.user,
      });
    } catch (err) {
      next(err);
    }
  }
}

export const authController = new AuthController();
