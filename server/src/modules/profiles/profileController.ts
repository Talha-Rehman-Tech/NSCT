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

  // Legacy compatibility for /api/profile
  async legacyGetOrPost(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      const targetAuthId = user?.authUserId || (req.query.userId as string) || "00000000-0000-0000-0000-000000000000";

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

      const profile = await profileService.getProfile(targetAuthId);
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
}

export const profileController = new ProfileController();
