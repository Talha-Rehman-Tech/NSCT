import { Router, Request, Response } from "express";
import { dbStore } from "../data/dbStore.js";
import { BATTLE_QUESTIONS } from "../data/battleQuestions.js";

export const battleRouter = Router();

// POST /api/battle
battleRouter.post("/", async (req: Request, res: Response) => {
  try {
    const body = req.body || {};
    const { action } = body;

    // 1. INVITE FRIEND ACTION
    if (action === "INVITE_FRIEND") {
      const {
        senderCode = "CUI-2026",
        senderName = "Talha Rehman",
        senderUni = "COMSATS University",
        receiverCode = "",
        subjectName = "NSCT 1v1 Peer Sprint",
      } = body;

      if (!receiverCode || typeof receiverCode !== "string") {
        return res.status(400).json({
          error: "Valid receiver room code is required (e.g., CUI-4829, FAST-1042).",
        });
      }

      const formattedReceiverCode = receiverCode.trim().toUpperCase();
      const roomCode = `BATTLE-${Math.floor(1000 + Math.random() * 9000)}`;
      const questions = BATTLE_QUESTIONS;

      // Check if receiver profile exists in server DB
      const receiverProfile = dbStore.getProfileByStudentCode(formattedReceiverCode);
      const friendName = receiverProfile?.full_name || `Student (${formattedReceiverCode})`;

      // Create Battle Room
      dbStore.upsertRoom({
        room_code: roomCode,
        subject_name: subjectName,
        host_code: senderCode,
        host_name: senderName,
        questions,
        status: "WAITING",
        created_at: new Date().toISOString(),
      });

      // Create Battle Invite
      const invite = dbStore.createInvite({
        sender_code: senderCode,
        sender_name: senderName,
        sender_uni: senderUni,
        receiver_code: formattedReceiverCode,
        subject_name: subjectName,
        room_code: roomCode,
        status: "PENDING",
      });

      return res.json({
        success: true,
        invite,
        roomCode,
        friendName,
      });
    }

    // 2. ACCEPT INVITE ACTION
    if (action === "ACCEPT_INVITE") {
      const { inviteId, roomCode } = body;

      if (inviteId) {
        dbStore.updateInviteStatus(inviteId, "ACCEPTED");
      }
      if (roomCode) {
        dbStore.updateRoomStatus(roomCode, "ACTIVE");
      }

      const room = (roomCode && dbStore.getRoom(roomCode)) || {
        room_code: roomCode || "ROOM-DEMO",
        subject_name: "NSCT 1v1 Peer Sprint",
        host_code: "CUI-2026",
        host_name: "Host Student",
        status: "ACTIVE" as const,
        questions: BATTLE_QUESTIONS,
        created_at: new Date().toISOString(),
      };

      return res.json({ success: true, room });
    }

    // 3. DECLINE INVITE ACTION
    if (action === "DECLINE_INVITE") {
      const { inviteId } = body;
      if (inviteId) {
        dbStore.updateInviteStatus(inviteId, "DECLINED");
      }
      return res.json({ success: true, status: "DECLINED" });
    }

    // 4. GET ROOM BY CODE
    if (action === "GET_ROOM") {
      const { roomCode } = body;
      const room = roomCode && dbStore.getRoom(roomCode);
      if (room) {
        return res.json({ success: true, room });
      }

      return res.json({
        success: true,
        room: {
          room_code: roomCode || "ROOM-DEMO",
          subject_name: "NSCT 1v1 Peer Sprint",
          host_code: "CUI-2026",
          host_name: "Host Student",
          status: "ACTIVE" as const,
          questions: BATTLE_QUESTIONS,
          created_at: new Date().toISOString(),
        },
      });
    }

    // 5. POLL INCOMING INVITES FOR A STUDENT CODE
    if (action === "CHECK_INVITES") {
      const { studentCode } = body;
      if (!studentCode) {
        return res.status(400).json({ error: "studentCode required" });
      }
      const pendingInvites = dbStore.getInvitesForReceiver(studentCode);
      return res.json({ invites: pendingInvites });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
});
