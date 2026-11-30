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
}

export const contentController = new ContentController();
