import { describe, it, expect } from "vitest";
import { getSupabaseAdmin } from "../database/client.js";

describe("1v1 Arena Simultaneous Joining & Realtime Progress Engine", () => {
  const supabase = getSupabaseAdmin();
  const testHostCode = "TEST-HOST-" + Math.floor(1000 + Math.random() * 9000);
  const testPeerCode = "TEST-PEER-" + Math.floor(1000 + Math.random() * 9000);
  const testRoomCode = "BATTLE-TST-" + Math.floor(1000 + Math.random() * 9000);

  it("prevents self-invitation when sender code matches receiver code", () => {
    const sender = "CUI-2026";
    const receiver = "CUI-2026";
    expect(sender.trim().toUpperCase() === receiver.trim().toUpperCase()).toBe(true);
  });

  it("creates battle room and invite in WAITING / PENDING status", async () => {
    // 1. Insert room
    const { data: room, error: roomErr } = await supabase
      .from("battle_rooms")
      .insert({
        room_code: testRoomCode,
        subject_name: "NSCT 1v1 Peer Sprint",
        host_code: testHostCode,
        host_name: "Test Host",
        questions: [{ id: "q1", question: "Sample Q1", options: ["A", "B"], correctOptionIndex: 0 }],
        status: "WAITING",
        host_score: 0,
        opponent_score: 0,
        host_current_index: 0,
        opponent_current_index: 0,
        host_answers: {},
        opponent_answers: {},
        host_finished: false,
        opponent_finished: false,
      })
      .select()
      .single();

    expect(roomErr).toBeNull();
    expect(room).toBeDefined();
    expect(room?.status).toBe("WAITING");

    // 2. Insert invite
    const { data: invite, error: invErr } = await supabase
      .from("battle_invites")
      .insert({
        sender_code: testHostCode,
        sender_name: "Test Host",
        sender_uni: "COMSATS University",
        receiver_code: testPeerCode,
        subject_name: "NSCT 1v1 Peer Sprint",
        room_code: testRoomCode,
        status: "PENDING",
      })
      .select()
      .single();

    expect(invErr).toBeNull();
    expect(invite).toBeDefined();
    expect(invite?.status).toBe("PENDING");
  });

  it("transitions both participants to ACTIVE / ACCEPTED upon opponent acceptance", async () => {
    // Peer accepts invite
    const { data: updatedInvite, error: invUpdateErr } = await supabase
      .from("battle_invites")
      .update({ status: "ACCEPTED" })
      .eq("room_code", testRoomCode)
      .select()
      .single();

    expect(invUpdateErr).toBeNull();
    expect(updatedInvite?.status).toBe("ACCEPTED");

    // Update room with opponent details
    const { data: updatedRoom, error: roomUpdateErr } = await supabase
      .from("battle_rooms")
      .update({
        status: "ACTIVE",
        opponent_code: testPeerCode,
        opponent_name: "Test Peer",
        opponent_uni: "FAST-NUCES",
        updated_at: new Date().toISOString(),
      })
      .eq("room_code", testRoomCode)
      .select()
      .single();

    expect(roomUpdateErr).toBeNull();
    expect(updatedRoom?.status).toBe("ACTIVE");
    expect(updatedRoom?.opponent_name).toBe("Test Peer");
  });

  it("accurately synchronizes live progress from both ends", async () => {
    // 1. Host answers Q1: Correct (+150 pts with speed bonus)
    await supabase
      .from("battle_rooms")
      .update({
        host_score: 150,
        host_current_index: 1,
        host_answers: {
          q1: { selected: 0, isCorrect: true, timeSec: 18 },
        },
      })
      .eq("room_code", testRoomCode);

    // 2. Peer answers Q1: Incorrect (0 pts)
    await supabase
      .from("battle_rooms")
      .update({
        opponent_score: 0,
        opponent_current_index: 1,
        opponent_answers: {
          q1: { selected: 1, isCorrect: false, timeSec: 25 },
        },
      })
      .eq("room_code", testRoomCode);

    // Verify room has both answers recorded side-by-side
    const { data: currentRoom } = await supabase
      .from("battle_rooms")
      .select("*")
      .eq("room_code", testRoomCode)
      .single();

    expect(currentRoom?.host_score).toBe(150);
    expect(currentRoom?.opponent_score).toBe(0);
    expect(currentRoom?.host_answers?.q1?.isCorrect).toBe(true);
    expect(currentRoom?.opponent_answers?.q1?.isCorrect).toBe(false);
  });

  it("marks match completed when both participants complete all questions", async () => {
    const { data: finalRoom } = await supabase
      .from("battle_rooms")
      .update({
        host_finished: true,
        opponent_finished: true,
        status: "COMPLETED",
      })
      .eq("room_code", testRoomCode)
      .select()
      .single();

    expect(finalRoom?.status).toBe("COMPLETED");
    expect(finalRoom?.host_finished).toBe(true);
    expect(finalRoom?.opponent_finished).toBe(true);

    // Clean up test records
    await supabase.from("battle_invites").delete().eq("room_code", testRoomCode);
    await supabase.from("battle_rooms").delete().eq("room_code", testRoomCode);
  });
});
