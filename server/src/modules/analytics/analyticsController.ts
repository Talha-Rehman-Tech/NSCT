import { Request, Response, NextFunction } from "express";
import { analyticsService } from "./analyticsService.js";
import { profileService } from "../profiles/profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class AnalyticsController {
  async getTopicAnalytics(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      const profile = await profileService.getProfile(user.authUserId, user.email);
      const analytics = await analyticsService.getTopicAnalytics(profile.id);
      res.json({ topics: analytics });
    } catch (err) {
      next(err);
    }
  }
}

export const analyticsController = new AnalyticsController();
