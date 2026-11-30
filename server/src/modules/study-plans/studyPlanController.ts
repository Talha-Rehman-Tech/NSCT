import { Request, Response, NextFunction } from "express";
import { studyPlanService } from "./studyPlanService.js";
import { profileService } from "../profiles/profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class StudyPlanController {
  private async getStudentId(req: Request): Promise<string> {
    const user = req.user;
    if (!user) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
    const profile = await profileService.getProfile(user.authUserId, user.email);
    return profile.id;
  }

  async getCurrentPlan(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const plan = await studyPlanService.getOrCreatePlan(studentId, false);
      res.json(plan);
    } catch (err) {
      next(err);
    }
  }

  async createOrRefreshPlan(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const plan = await studyPlanService.getOrCreatePlan(studentId, true);
      res.status(201).json(plan);
    } catch (err) {
      next(err);
    }
  }

  async patchPlanItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const completed = Boolean(req.body.completed);
      const updated = await studyPlanService.markItemCompleted(id, completed);
      res.json({ item: updated });
    } catch (err) {
      next(err);
    }
  }
}

export const studyPlanController = new StudyPlanController();
