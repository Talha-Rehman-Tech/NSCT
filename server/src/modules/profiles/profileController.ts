import { Request, Response, NextFunction } from "express";
import { profileService } from "./profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class ProfileController {
  async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user) {
        throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      }

      const profile = await profileService.getProfile(user.authUserId, user.email);
      res.json({
        profile: {
          id: profile.id,
          authUserId: profile.auth_user_id,
          roomCode: profile.room_code,
          displayName: profile.display_name,
          email: profile.email,
          phoneNumber: profile.phone_number,
          university: profile.university,
          semester: profile.semester,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  async patchMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user) {
        throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      }

      const updated = await profileService.updateProfile(user.authUserId, req.body);
      res.json({
        profile: {
          id: updated.id,
          authUserId: updated.auth_user_id,
          roomCode: updated.room_code,
          displayName: updated.display_name,
          email: updated.email,
          phoneNumber: updated.phone_number,
          university: updated.university,
          semester: updated.semester,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  async deleteMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user || user.isDemo) {
        throw new AppError("Strict authenticated session required to delete an account.", 401, "UNAUTHORIZED");
      }

      const { password, confirmText } = req.body || {};
      await profileService.deleteAccount(user.authUserId, user.email, password, confirmText);

      res.json({
        success: true,
        message: "Your account and all associated telemetry have been permanently deleted.",
      });
    } catch (err) {
      next(err);
    }
  }

  // Legacy compatibility for /api/profile (strictly bound to authenticated user — prevents IDOR)
  async legacyGetOrPost(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user) {
        throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      }
      const targetAuthId = user.authUserId;

      if (req.method === "POST") {
        const updated = await profileService.updateProfile(targetAuthId, req.body);
        res.json({
          profile: {
            ...updated,
            student_code: updated.room_code,
            full_name: updated.display_name,
          },
        });
        return;
      }

      const profile = await profileService.getProfile(targetAuthId, user.email);
      res.json({
        profile: {
          ...profile,
          student_code: profile.room_code,
          full_name: profile.display_name,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  async checkEmail(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const email = (req.query.email as string)?.trim().toLowerCase();
      if (!email) {
        throw new AppError("Email parameter is required", 400, "MISSING_EMAIL");
      }

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        res.json({
          valid: false,
          isUnique: false,
          message: "Invalid email format. Please provide a complete email (e.g. candidate@domain.edu.pk).",
        });
        return;
      }

      const { getSupabaseAdmin } = await import("../../database/client.js");
      const supabase = getSupabaseAdmin();

      const { data: existingProfile } = await supabase
        .from("profiles")
        .select("id")
        .ilike("email", email)
        .maybeSingle();

      if (existingProfile) {
        res.json({
          valid: true,
          isUnique: false,
          message: "An account with this email is already registered. Please Sign In.",
        });
        return;
      }

      const { data: usersData } = await supabase.auth.admin.listUsers();
      const userExists = usersData?.users?.some((u) => u.email?.toLowerCase() === email);

      if (userExists) {
        res.json({
          valid: true,
          isUnique: false,
          message: "An account with this email is already registered. Please Sign In.",
        });
        return;
      }

      res.json({
        valid: true,
        isUnique: true,
        message: "Email is available.",
      });
    } catch (err) {
      next(err);
    }
  }
}

export const profileController = new ProfileController();
