import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import { Question } from "@/types/nsct";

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

      const formattedReceiverCode = receiverCode.trim().toUpperCase();
      const roomCode = `BATTLE-${Math.floor(1000 + Math.random() * 9000)}`;
      const questions = get5SprintQuestions();

      let friendName = `Student (${formattedReceiverCode})`;

      if (isSupabaseConfigured()) {
        try {
          // Lookup receiver profile
          const { data: profile } = await supabaseAdmin
            .from("student_profiles")
            .select("full_name, university, student_code")
            .eq("student_code", formattedReceiverCode)
            .maybeSingle();

          if (profile) {
            friendName = profile.full_name;
          }

          // Insert battle room
          await supabaseAdmin.from("battle_rooms").upsert({
            room_code: roomCode,
            subject_name: subjectName,
            host_code: senderCode,
            host_name: senderName,
            questions: questions,
            status: "WAITING",
          });

          // Insert battle invite
          const { data: invite, error: inviteErr } = await supabaseAdmin
            .from("battle_invites")
            .insert({
              sender_code: senderCode,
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
            });
          }
        } catch (dbErr) {
          console.warn("Supabase invite insert error, using fallback:", dbErr);
        }
      }

      // Offline / Demo fallback
      const mockInvite = {
        id: `mock-inv-${Date.now()}`,
        sender_code: senderCode,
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
        host_code: senderCode,
        host_name: senderName,
        questions,
        status: "WAITING",
      });
      memoryInvites.set(mockInvite.id, mockInvite);

      return NextResponse.json({
        success: true,
        invite: mockInvite,
        roomCode,
        friendName,
      });
    }

    // 2. ACCEPT INVITE ACTION
    if (action === "ACCEPT_INVITE") {
      const { inviteId, roomCode } = body;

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
              .update({ status: "ACTIVE" })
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

      return NextResponse.json({ success: true, room });
    }

    // 3. DECLINE INVITE ACTION
    if (action === "DECLINE_INVITE") {
      const { inviteId, roomCode } = body;
      if (isSupabaseConfigured() && inviteId) {
        try {
          await supabaseAdmin
            .from("battle_invites")
            .update({ status: "DECLINED" })
            .eq("id", inviteId);
        } catch {}
      }
      return NextResponse.json({ success: true, status: "DECLINED" });
    }

    // 4. GET ROOM BY CODE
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
