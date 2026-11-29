import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/server/common/response";
import { getAuthenticatedStudent } from "@/server/common/authHelper";
import {
  inviteFriendToBattle,
  acceptBattleInvite,
  getBattleRoom,
  submitBattleAnswer,
} from "@/server/arena/battleService";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const roomCode = searchParams.get("roomCode") || searchParams.get("id");

    if (!roomCode) {
      return apiError("roomCode or id parameter is required", 400);
    }

    const battle = await getBattleRoom(roomCode);
    return apiSuccess(battle);
  } catch (err: any) {
    return apiError(err.message || "Failed to load battle room", 404);
  }
}

export async function POST(req: NextRequest) {
  try {
    const student = await getAuthenticatedStudent();
    if (!student) {
      return apiError("Unauthorized", 401);
    }

    const body = await req.json();
    const action = body.action || "INVITE";

    switch (action) {
      case "INVITE": {
        const { receiverRoomCode, topicIds, count } = body;
        if (!receiverRoomCode) {
          return apiError("receiverRoomCode is required to invite a friend", 400);
        }
        const inviteResult = await inviteFriendToBattle({
          hostStudentId: student.id,
          receiverRoomCode,
          topicIds,
          questionCount: count || 5,
        });
        return apiSuccess(inviteResult, 201);
      }

      case "ACCEPT": {
        const { inviteId } = body;
        if (!inviteId) {
          return apiError("inviteId is required to accept battle", 400);
        }
        const acceptResult = await acceptBattleInvite(inviteId, student.id);
        return apiSuccess(acceptResult);
      }

      case "SUBMIT_ANSWER": {
        const { battleId, questionId, selectedOptionId, elapsedSec } = body;
        if (!battleId || !questionId || !selectedOptionId) {
          return apiError("Missing required battle answer parameters", 400);
        }
        const answerResult = await submitBattleAnswer({
          battleId,
          studentId: student.id,
          questionId,
          selectedOptionId,
          elapsedSec: Number(elapsedSec) || 0,
        });
        return apiSuccess(answerResult);
      }

      default:
        return apiError(`Unsupported battle action: ${action}`, 400);
    }
  } catch (err: any) {
    return apiError(err.message || "Battle request failed", 400);
  }
}
