import { Request, Response, NextFunction } from "express";
import { explanationService } from "./explanationService.js";
import { profileService } from "../profiles/profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class ExplanationController {
  async explainMistake(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      if (!user) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
      const profile = await profileService.getProfile(user.authUserId, user.email);

      const result = await explanationService.explainMistake({
        studentId: profile.id,
        attemptId: req.body.attemptId,
        questionId: req.body.questionId,
        selectedOptionId: req.body.selectedOptionId,
      });

      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

export const explanationController = new ExplanationController();
