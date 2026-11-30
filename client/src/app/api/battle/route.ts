import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import { Question } from "@/types/nsct";

export const dynamic = "force-dynamic";

// In-memory fallbacks for offline / demo evaluator modes
const memoryRooms = new Map<string, any>();
const memoryInvites = new Map<string, any>();

function get5SprintQuestions(): Question[] {
  // Diverse questions across domains
  const pickedIndices = [0, 2, 8, 10, 12];
  return pickedIndices.map((i) => SAMPLE_NSCT_QUESTIONS[i] || SAMPLE_NSCT_QUESTIONS[0]);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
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
        return NextResponse.json(
          { error: "Valid receiver room code is required (e.g., CUI-4829, FAST-1042)." },
          { status: 400 }
        );
      }

      const formattedSenderCode = senderCode.trim().toUpperCase();
      const formattedReceiverCode = receiverCode.trim().toUpperCase();

      if (formattedSenderCode === formattedReceiverCode) {
        return NextResponse.json(
          { error: "You cannot invite your own room code to a 1v1 duel." },
          { status: 400 }
        );
      }

      const roomCode = `BATTLE-${Math.floor(1000 + Math.random() * 9000)}`;
      const questions = get5SprintQuestions();

      let friendName = `Student (${formattedReceiverCode})`;
      let friendUni = "Campus Peer";

      if (isSupabaseConfigured()) {
        try {
          // Lookup receiver in profiles first
          const { data: prof1 } = await supabaseAdmin
            .from("profiles")
            .select("display_name, university, room_code")
            .eq("room_code", formattedReceiverCode)
            .maybeSingle();

          if (prof1) {
            friendName = prof1.display_name || friendName;
            friendUni = prof1.university || friendUni;
          } else {
            // Check student_profiles table
            const { data: prof2 } = await supabaseAdmin
              .from("student_profiles")
              .select("full_name, university, student_code")
              .eq("student_code", formattedReceiverCode)
              .maybeSingle();

            if (prof2) {
              friendName = prof2.full_name || friendName;
              friendUni = prof2.university || friendUni;
            }
          }

          // Insert or update battle room
          await supabaseAdmin.from("battle_rooms").upsert({
            room_code: roomCode,
            subject_name: subjectName,
            host_code: formattedSenderCode,
            host_name: senderName,
            questions: questions,
            status: "WAITING",
            host_score: 0,
            opponent_score: 0,
            host_current_index: 0,
            opponent_current_index: 0,
            host_answers: {},
            opponent_answers: {},
            host_finished: false,
            opponent_finished: false,
          });

          // Insert battle invite
          const { data: invite, error: inviteErr } = await supabaseAdmin
            .from("battle_invites")
            .insert({
              sender_code: formattedSenderCode,
              sender_name: senderName,
              sender_uni: senderUni,
              receiver_code: formattedReceiverCode,
              subject_name: subjectName,
              room_code: roomCode,
              status: "PENDING",
            })
            .select()
            .single();

          if (!inviteErr && invite) {
            return NextResponse.json({
              success: true,
              invite,
              roomCode,
              friendName,
              friendUni,
              questions,
            });
          }
        } catch (dbErr) {
          console.warn("Supabase invite insert error, using fallback:", dbErr);
        }
      }

      // Offline / Demo fallback
      const mockInvite = {
        id: `mock-inv-${Date.now()}`,
        sender_code: formattedSenderCode,
        sender_name: senderName,
        sender_uni: senderUni,
        receiver_code: formattedReceiverCode,
        subject_name: subjectName,
        room_code: roomCode,
        status: "PENDING",
        created_at: new Date().toISOString(),
      };
      memoryRooms.set(roomCode, {
        room_code: roomCode,
        subject_name: subjectName,
        host_code: formattedSenderCode,
        host_name: senderName,
        questions,
        status: "WAITING",
        host_score: 0,
        opponent_score: 0,
        host_current_index: 0,
        opponent_current_index: 0,
        host_answers: {},
        opponent_answers: {},
        host_finished: false,
        opponent_finished: false,
      });
      memoryInvites.set(mockInvite.id, mockInvite);

      return NextResponse.json({
        success: true,
        invite: mockInvite,
        roomCode,
        friendName,
        friendUni,
        questions,
      });
    }

    // 2. ACCEPT INVITE ACTION
    if (action === "ACCEPT_INVITE") {
      const {
        inviteId,
        roomCode,
        opponentCode = "PEER-2026",
        opponentName = "Campus Peer",
        opponentUni = "University",
      } = body;

      if (isSupabaseConfigured()) {
        try {
          if (inviteId) {
            await supabaseAdmin
              .from("battle_invites")
              .update({ status: "ACCEPTED" })
              .eq("id", inviteId);
          }

          if (roomCode) {
            await supabaseAdmin
              .from("battle_rooms")
              .update({
                status: "ACTIVE",
                opponent_code: opponentCode,
                opponent_name: opponentName,
                opponent_uni: opponentUni,
                updated_at: new Date().toISOString(),
              })
              .eq("room_code", roomCode);

            const { data: room } = await supabaseAdmin
              .from("battle_rooms")
              .select("*")
              .eq("room_code", roomCode)
              .maybeSingle();

            if (room) {
              return NextResponse.json({ success: true, room });
            }
          }
        } catch (dbErr) {
          console.warn("Supabase accept invite error, using fallback:", dbErr);
        }
      }

      // Offline / Demo fallback
      const room = memoryRooms.get(roomCode) || {
        room_code: roomCode || "ROOM-DEMO",
        status: "ACTIVE",
        questions: get5SprintQuestions(),
      };
      room.status = "ACTIVE";
      room.opponent_code = opponentCode;
      room.opponent_name = opponentName;
      room.opponent_uni = opponentUni;

      if (inviteId && memoryInvites.has(inviteId)) {
        memoryInvites.get(inviteId).status = "ACCEPTED";
      }

      return NextResponse.json({ success: true, room });
    }

    // 3. CHECK INVITE & ROOM STATUS (Polling heartbeat fallback)
    if (action === "CHECK_INVITE_STATUS") {
      const { inviteId, roomCode } = body;

      if (isSupabaseConfigured()) {
        try {
          let invite = null;
          let room = null;

          if (inviteId) {
            const { data: invData } = await supabaseAdmin
              .from("battle_invites")
              .select("*")
              .eq("id", inviteId)
              .maybeSingle();
            invite = invData;
          }

          if (roomCode) {
            const { data: roomData } = await supabaseAdmin
              .from("battle_rooms")
              .select("*")
              .eq("room_code", roomCode)
              .maybeSingle();
            room = roomData;
          }

          return NextResponse.json({
            success: true,
            invite,
            room,
            isAccepted: invite?.status === "ACCEPTED" || room?.status === "ACTIVE",
          });
        } catch (dbErr) {
          console.warn("Check invite status error:", dbErr);
        }
      }

      // Offline fallback
      const invite = inviteId ? memoryInvites.get(inviteId) : null;
      const room = roomCode ? memoryRooms.get(roomCode) : null;

      return NextResponse.json({
        success: true,
        invite,
        room,
        isAccepted: invite?.status === "ACCEPTED" || room?.status === "ACTIVE",
      });
    }

    // 4. SUBMIT REAL-TIME PROGRESS
    if (action === "SUBMIT_PROGRESS") {
      const {
        roomCode,
        userCode,
        score = 0,
        currentIndex = 0,
        answer, // { questionId, selectedOption, isCorrect, timeSec }
        isFinished = false,
      } = body;

      if (!roomCode || !userCode) {
        return NextResponse.json({ error: "Room code and user code required" }, { status: 400 });
      }

      if (isSupabaseConfigured()) {
        try {
          const { data: currentRoom } = await supabaseAdmin
            .from("battle_rooms")
            .select("*")
            .eq("room_code", roomCode)
            .maybeSingle();

          if (currentRoom) {
            const isHost = currentRoom.host_code === userCode;
            const updatePayload: Record<string, any> = {
              updated_at: new Date().toISOString(),
            };

            if (isHost) {
              updatePayload.host_score = score;
              updatePayload.host_current_index = currentIndex;
              if (answer) {
                const existingAnswers = currentRoom.host_answers || {};
                updatePayload.host_answers = {
                  ...existingAnswers,
                  [answer.questionId]: answer,
                };
              }
              if (isFinished) {
                updatePayload.host_finished = true;
              }
            } else {
              updatePayload.opponent_score = score;
              updatePayload.opponent_current_index = currentIndex;
              if (answer) {
                const existingAnswers = currentRoom.opponent_answers || {};
                updatePayload.opponent_answers = {
                  ...existingAnswers,
                  [answer.questionId]: answer,
                };
              }
              if (isFinished) {
                updatePayload.opponent_finished = true;
              }
            }

            // Check if both finished
            const willHostFinish = isHost ? isFinished : currentRoom.host_finished;
            const willOpponentFinish = !isHost ? isFinished : currentRoom.opponent_finished;
            if (willHostFinish && willOpponentFinish) {
              updatePayload.status = "COMPLETED";
            }

            const { data: updatedRoom } = await supabaseAdmin
              .from("battle_rooms")
              .update(updatePayload)
              .eq("room_code", roomCode)
              .select()
              .single();

            return NextResponse.json({ success: true, room: updatedRoom || currentRoom });
          }
        } catch (dbErr) {
          console.warn("Submit progress error:", dbErr);
        }
      }

      // Offline fallback
      const room = memoryRooms.get(roomCode);
      if (room) {
        const isHost = room.host_code === userCode;
        if (isHost) {
          room.host_score = score;
          room.host_current_index = currentIndex;
          if (answer) {
            room.host_answers = { ...(room.host_answers || {}), [answer.questionId]: answer };
          }
          if (isFinished) room.host_finished = true;
        } else {
          room.opponent_score = score;
          room.opponent_current_index = currentIndex;
          if (answer) {
            room.opponent_answers = { ...(room.opponent_answers || {}), [answer.questionId]: answer };
          }
          if (isFinished) room.opponent_finished = true;
        }
        if (room.host_finished && room.opponent_finished) {
          room.status = "COMPLETED";
        }
        return NextResponse.json({ success: true, room });
      }

      return NextResponse.json({ success: true });
    }

    // 5. DECLINE OR CANCEL INVITE
    if (action === "DECLINE_INVITE" || action === "CANCEL_INVITE") {
      const { inviteId, roomCode } = body;
      const targetStatus = action === "CANCEL_INVITE" ? "CANCELLED" : "DECLINED";

      if (isSupabaseConfigured()) {
        try {
          if (inviteId) {
            await supabaseAdmin
              .from("battle_invites")
              .update({ status: targetStatus })
              .eq("id", inviteId);
          }
          if (roomCode) {
            await supabaseAdmin
              .from("battle_rooms")
              .update({ status: targetStatus })
              .eq("room_code", roomCode);
          }
        } catch {}
      }

      if (inviteId && memoryInvites.has(inviteId)) {
        memoryInvites.get(inviteId).status = targetStatus;
      }
      if (roomCode && memoryRooms.has(roomCode)) {
        memoryRooms.get(roomCode).status = targetStatus;
      }

      return NextResponse.json({ success: true, status: targetStatus });
    }

    // 6. GET ROOM BY CODE
    if (action === "GET_ROOM") {
      const { roomCode } = body;
      if (isSupabaseConfigured() && roomCode) {
        try {
          const { data: room } = await supabaseAdmin
            .from("battle_rooms")
            .select("*")
            .eq("room_code", roomCode)
            .maybeSingle();
          if (room) {
            return NextResponse.json({ success: true, room });
          }
        } catch {}
      }

      const memRoom = memoryRooms.get(roomCode);
      if (memRoom) {
        return NextResponse.json({ success: true, room: memRoom });
      }

      return NextResponse.json({
        success: true,
        room: {
          room_code: roomCode || "ROOM-DEMO",
          status: "ACTIVE",
          questions: get5SprintQuestions(),
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
