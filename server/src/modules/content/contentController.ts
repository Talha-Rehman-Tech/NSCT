import { Request, Response, NextFunction } from "express";
import { contentService } from "./contentService.js";

export class ContentController {
  async getBlueprint(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const blueprint = await contentService.getActiveBlueprint();
      res.json({ blueprint });
    } catch (err) {
      next(err);
    }
  }

  async getQuestion(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const question = await contentService.getSafeQuestion(id);
      res.json({ question });
    } catch (err) {
      next(err);
    }
  }

  async getQuestions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const subjectId = (req.query.subject || req.query.subjectId) as string;
      const difficulty = req.query.difficulty as string;
      const count = parseInt((req.query.count as string) || "20", 10);

      const questions = await contentService.getQuestions({
        subjectId,
        difficulty,
        count,
      });

      res.json({ questions, count: questions.length });
    } catch (err) {
      next(err);
    }
  }

  async evaluateAnswers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const submissions = req.body.submissions || [];
      const evaluation = await contentService.evaluateAnswers(submissions);
      res.json(evaluation);
    } catch (err) {
      next(err);
    }
  }
}

export const contentController = new ContentController();
