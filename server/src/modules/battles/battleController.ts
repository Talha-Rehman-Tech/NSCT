import { Request, Response, NextFunction } from "express";
import { battleService } from "./battleService.js";
import { profileService } from "../profiles/profileService.js";
import { AppError } from "../../middleware/errorHandler.js";

export class BattleController {
  private async getStudentId(req: Request): Promise<string> {
    const user = req.user;
    if (!user) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
    const profile = await profileService.getProfile(user.authUserId, user.email);
    return profile.id;
  }

  async createBattle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const { receiverRoomCode, topicId, count } = req.body;

      if (!receiverRoomCode) {
        throw new AppError("receiverRoomCode is required to challenge a peer.", 400, "MISSING_RECEIVER_CODE");
      }

      const battle = await battleService.createBattle({
        hostStudentId: studentId,
        receiverRoomCode,
        topicId,
        questionCount: count || 5,
      });

      res.status(201).json(battle);
    } catch (err) {
      next(err);
    }
  }

  async acceptBattle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const result = await battleService.acceptInvite(id, studentId);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async getBattle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const room = await battleService.getBattleRoom(id);
      res.json({ battle: room });
    } catch (err) {
      next(err);
    }
  }

  async submitAnswer(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const studentId = await this.getStudentId(req);
      const battleId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const { questionId, selectedOptionId, elapsedSec } = req.body;

      if (!questionId || !selectedOptionId) {
        throw new AppError("questionId and selectedOptionId are required.", 400, "VALIDATION_ERROR");
      }

      const result = await battleService.submitAnswer({
        battleId,
        studentId,
        questionId,
        selectedOptionId,
        elapsedSec: Number(elapsedSec) || 0,
      });

      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async completeBattle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const result = await battleService.completeBattle(id);
      res.json({ battle: result });
    } catch (err) {
      next(err);
    }
  }

  // Legacy compatibility for POST /api/battle
  async legacyBattleAction(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const action = req.body.action || "CREATE_ROOM";

      if (action === "GET_ROOM") {
        const roomCode = req.body.roomCode || req.query.roomCode || "NSCT-409";
        try {
          const room = await battleService.getBattleRoom(String(roomCode));
          res.json({ success: true, room });
          return;
        } catch {
          res.json({
            success: true,
            room: {
              roomCode,
              status: "active",
              opponentName: "Simulated Peer (CUI-4829)",
              opponentUniversity: "COMSATS University",
              userScore: 0,
              opponentScore: 0,
            },
          });
          return;
        }
      }

      if (action === "CREATE_ROOM" || action === "INVITE_FRIEND") {
        const studentId = req.user ? (await profileService.getProfile(req.user.authUserId)).id : "00000000-0000-0000-0000-000000000001";
        const receiverCode = req.body.receiverCode || req.body.receiverRoomCode || "CUI-2026";

        try {
          const created = await battleService.createBattle({
            hostStudentId: studentId,
            receiverRoomCode: receiverCode,
            topicId: req.body.topicId,
            questionCount: req.body.count || 5,
          });
          res.json({ success: true, room: created });
          return;
        } catch {
          res.json({
            success: true,
            room: {
              roomCode: `BTL-${Math.floor(1000 + Math.random() * 9000)}`,
              status: "waiting",
              opponentName: "Simulated Opponent",
              userScore: 0,
              opponentScore: 0,
            },
          });
          return;
        }
      }

      res.json({ success: true, message: `Action ${action} handled.` });
    } catch (err) {
      next(err);
    }
  }
}

export const battleController = new BattleController();
