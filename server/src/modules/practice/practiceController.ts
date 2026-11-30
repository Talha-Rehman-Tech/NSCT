import { Request, Response, NextFunction } from "express";
import { sessionService } from "./sessionService.js";
import { attemptService } from "../attempts/attemptService.js";
import { profileService } from "../profiles/profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class PracticeController {
  private async getStudentId(req: Request): Promise<string> {
    const user = req.user;
    if (!user) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
    const profile = await profileService.getProfile(user.authUserId, user.email);
    return profile.id;
  }

  async createSession(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const result = await sessionService.createSession({
        studentId,
        mode: req.body.mode || "practice",
        questionCount: req.body.questionCount || 10,
        topics: req.body.topics,
        settings: req.body.settings,
      });

      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async getSession(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const sessionData = await sessionService.getSession(id, studentId);
      res.json(sessionData);
    } catch (err) {
      next(err);
    }
  }

  async submitAnswer(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const sessionId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const { sessionQuestionId, questionId, selectedOptionId, elapsedMs, elapsedSec, idempotencyKey } = req.body;

      if (!selectedOptionId || !idempotencyKey) {
        throw new AppError("selectedOptionId and idempotencyKey are required.", 400, "VALIDATION_ERROR");
      }

      const result = await attemptService.submitAnswer({
        studentId,
        sessionId,
        sessionQuestionId,
        questionId,
        selectedOptionId,
        elapsedMs,
        elapsedSec,
        idempotencyKey,
      });

      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async completeSession(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const result = await sessionService.completeSession(id, studentId);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async listSessions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const limit = parseInt(req.query.limit as string, 10) || 20;
      const offset = parseInt(req.query.offset as string, 10) || 0;
      const sessions = await sessionService.listSessions(studentId, limit, offset);
      res.json({ sessions });
    } catch (err) {
      next(err);
    }
  }

  // Legacy compatibility for /api/attempts
  async legacyGetAttempts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user;
      const studentId = user ? (await profileService.getProfile(user.authUserId)).id : "00000000-0000-0000-0000-000000000001";
      const attempts = await attemptService.getStudentAttempts(studentId);
      res.json({ attempts });
    } catch (err) {
      next(err);
    }
  }
}

export const practiceController = new PracticeController();
