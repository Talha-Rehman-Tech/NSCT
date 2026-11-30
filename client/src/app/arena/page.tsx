"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Swords,
  Users,
  Trophy,
  Zap,
  ArrowRight,
  Shield,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Bot,
  RotateCcw,
  BookOpen,
  Copy,
  Check,
  Send,
  AlertCircle,
  Bell,
  X,
  Loader2,
  Radio,
} from "lucide-react";
import { BattleRoom, Question } from "@/types/nsct";
import { createOrJoinBattle } from "@/services/nsctApi";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface IncomingInvite {
  id: string;
  sender_code: string;
  sender_name: string;
  sender_uni: string;
  receiver_code: string;
  subject_name: string;
  room_code: string;
  status: string;
}

interface PendingInvite {
  inviteId: string;
  roomCode: string;
  friendCode: string;
  friendName: string;
  friendUni: string;
  questions: Question[];
}

export default function ArenaPage() {
  const { user } = usePulse();
  const myStudentCode = user?.studentCode || "CUI-2026";
  const myStudentName = user?.name || "Talha Rehman";
  const myStudentUni = user?.university || "COMSATS University Islamabad";

  // Matchmaking State
  const [roomCode, setRoomCode] = useState("NSCT-409");
  const [friendCodeInput, setFriendCodeInput] = useState("");
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteStatusMsg, setInviteStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Host Waiting State (Challenger awaiting peer acceptance)
  const [pendingInvite, setPendingInvite] = useState<PendingInvite | null>(null);

  // Incoming Realtime Invite State (Peer receiving challenge)
  const [incomingInvite, setIncomingInvite] = useState<IncomingInvite | null>(null);
  const [isAcceptingInvite, setIsAcceptingInvite] = useState(false);

  // Synchronous Match Countdown State (3... 2... 1... START)
  const [matchCountdown, setMatchCountdown] = useState<number | null>(null);
  const [countdownOpponent, setCountdownOpponent] = useState<{
    name: string;
    campus: string;
    code: string;
    isBot: boolean;
  } | null>(null);

  // Live Battle State
  const [battle, setBattle] = useState<BattleRoom | null>(null);
  const [isInBattle, setIsInBattle] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [qElapsedSec, setQElapsedSec] = useState<number>(0);
  const [userScore, setUserScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [opponentCurrentIndex, setOpponentCurrentIndex] = useState(0);
  const [opponentFinished, setOpponentFinished] = useState(false);
  const [isWaitingForOpponentFinish, setIsWaitingForOpponentFinish] = useState(false);
  const [battleFinished, setBattleFinished] = useState(false);

  // Answer records for side-by-side post-match debrief
  const [userAnswersMap, setUserAnswersMap] = useState<
    Record<string, { selected: number; isCorrect: boolean; timeSec: number }>
  >({});
  const [opponentAnswersMap, setOpponentAnswersMap] = useState<
    Record<string, { selected: number; isCorrect: boolean; timeSec: number }>
  >({});

  // Active Realtime Channel Ref
  const activeChannelRef = useRef<any>(null);

  // Copy Room Code Helper
  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(myStudentCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // -------------------------------------------------------------
  // START SYNCHRONIZED COUNTDOWN & ENTER BATTLE
  // -------------------------------------------------------------
  const launchMatchWithCountdown = useCallback(
    (params: {
      roomCode: string;
      opponentName: string;
      opponentCampus: string;
      opponentCode: string;
      isBot: boolean;
      questions: Question[];
    }) => {
      setCountdownOpponent({
        name: params.opponentName,
        campus: params.opponentCampus,
        code: params.opponentCode,
        isBot: params.isBot,
      });

      const newBattle: BattleRoom = {
        id: `battle-${Date.now()}`,
        code: params.roomCode,
        opponentName: params.opponentName,
        opponentAvatar: params.isBot ? "🤖" : "🎓",
        opponentCampus: params.opponentCampus,
        isBot: params.isBot,
        questions: params.questions,
        userCurrentIndex: 0,
        opponentCurrentIndex: 0,
        userScore: 0,
        opponentScore: 0,
        userAnswers: {},
        opponentAnswers: {},
        isFinished: false,
      };

      setBattle(newBattle);
      setPendingInvite(null);
      setIncomingInvite(null);
      setCurrentQIndex(0);
      setSelectedAns(null);
      setQElapsedSec(0);
      setUserScore(0);
      setOpponentScore(0);
      setOpponentCurrentIndex(0);
      setOpponentFinished(false);
      setIsWaitingForOpponentFinish(false);
      setBattleFinished(false);
      setUserAnswersMap({});
      setOpponentAnswersMap({});

      // 3-second animated countdown
      setMatchCountdown(3);
      const timer1 = setTimeout(() => setMatchCountdown(2), 1000);
      const timer2 = setTimeout(() => setMatchCountdown(1), 2000);
      const timer3 = setTimeout(() => {
        setMatchCountdown(null);
        setIsInBattle(true);
      }, 3000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    },
    []
  );

  // -------------------------------------------------------------
  // REAL-TIME SUBSCRIPTION: INCOMING INVITES FOR THIS USER
  // -------------------------------------------------------------
  useEffect(() => {
    if (!myStudentCode || !isSupabaseConfigured()) return;

    try {
      const channel = supabase
        .channel(`incoming-invites-${myStudentCode}`)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "battle_invites",
            filter: `receiver_code=eq.${myStudentCode}`,
          },
          (payload) => {
            if (payload.new && (payload.new as IncomingInvite).status === "PENDING") {
              setIncomingInvite(payload.new as IncomingInvite);
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch (err) {
      console.warn("Realtime subscription fallback:", err);
    }
  }, [myStudentCode]);

  // -------------------------------------------------------------
  // HOST LOBBY: LISTEN FOR OPPONENT ACCEPTANCE
  // -------------------------------------------------------------
  useEffect(() => {
    if (!pendingInvite) return;

    const currentRoomCode = pendingInvite.roomCode;
    const currentInviteId = pendingInvite.inviteId;

    // 1. Supabase Realtime Broadcast & Postgres Changes
    let channel: any = null;
    if (isSupabaseConfigured()) {
      try {
        channel = supabase.channel(`battle-room-${currentRoomCode}`, {
          config: { broadcast: { self: false } },
        });

        // Broadcast event: Opponent accepted duel
        channel.on("broadcast", { event: "battle:accepted" }, (payload: any) => {
          const opponentData = payload?.payload || {};
          launchMatchWithCountdown({
            roomCode: currentRoomCode,
            opponentName: opponentData.opponentName || pendingInvite.friendName,
            opponentCampus: opponentData.opponentUni || pendingInvite.friendUni,
            opponentCode: opponentData.opponentCode || pendingInvite.friendCode,
            isBot: false,
            questions: pendingInvite.questions,
          });
        });

        // Postgres changes: battle_invites status updated to ACCEPTED
        channel.on(
          "postgres_changes",
          {
            event: "UPDATE",
            schema: "public",
            table: "battle_invites",
            filter: `id=eq.${currentInviteId}`,
          },
          (payload: any) => {
            if (payload.new && payload.new.status === "ACCEPTED") {
              launchMatchWithCountdown({
                roomCode: currentRoomCode,
                opponentName: pendingInvite.friendName,
                opponentCampus: pendingInvite.friendUni,
                opponentCode: pendingInvite.friendCode,
                isBot: false,
                questions: pendingInvite.questions,
              });
            }
          }
        );

        // Postgres changes: battle_rooms status updated to ACTIVE
        channel.on(
          "postgres_changes",
          {
            event: "UPDATE",
            schema: "public",
            table: "battle_rooms",
            filter: `room_code=eq.${currentRoomCode}`,
          },
          (payload: any) => {
            if (payload.new && payload.new.status === "ACTIVE") {
              launchMatchWithCountdown({
                roomCode: currentRoomCode,
                opponentName: payload.new.opponent_name || pendingInvite.friendName,
                opponentCampus: payload.new.opponent_uni || pendingInvite.friendUni,
                opponentCode: payload.new.opponent_code || pendingInvite.friendCode,
                isBot: false,
                questions: payload.new.questions || pendingInvite.questions,
              });
            }
          }
        );

        channel.subscribe();
      } catch (err) {
        console.warn("Realtime battle channel fallback:", err);
      }
    }

    // 2. High-frequency Polling Heartbeat (every 1200ms) as rock-solid fail-safe
    const pollInterval = setInterval(async () => {
      try {
        const res = await fetch("/api/battle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "CHECK_INVITE_STATUS",
            inviteId: currentInviteId,
            roomCode: currentRoomCode,
          }),
        });

        const data = await res.json();
        if (data.isAccepted) {
          const room = data.room;
          launchMatchWithCountdown({
            roomCode: currentRoomCode,
            opponentName: room?.opponent_name || pendingInvite.friendName,
            opponentCampus: room?.opponent_uni || pendingInvite.friendUni,
            opponentCode: room?.opponent_code || pendingInvite.friendCode,
            isBot: false,
            questions: room?.questions || pendingInvite.questions,
          });
        }
      } catch (pollErr) {
        // Silent catch for polling
      }
    }, 1200);

    return () => {
      clearInterval(pollInterval);
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [pendingInvite, launchMatchWithCountdown]);

  // -------------------------------------------------------------
  // LIVE BATTLE REAL-TIME CHANNEL (PROGRESS BROADCAST & SYNC)
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isInBattle || !battle || battle.isBot) return;

    const currentRoomCode = battle.code;

    if (isSupabaseConfigured()) {
      try {
        const channel = supabase.channel(`battle-room-${currentRoomCode}`, {
          config: { broadcast: { self: false } },
        });

        // Listen for Opponent's live answer updates
        channel.on("broadcast", { event: "battle:progress" }, (payload: any) => {
          const data = payload?.payload;
          if (!data || data.senderCode === myStudentCode) return;

          // Update opponent's score and position
          setOpponentScore(data.score);
          setOpponentCurrentIndex(data.qIndex + 1);

          if (data.questionId) {
            setOpponentAnswersMap((prev) => ({
              ...prev,
              [data.questionId]: {
                selected: data.selectedOption,
                isCorrect: data.isCorrect,
                timeSec: data.timeSec,
              },
            }));
          }

          if (data.isFinished) {
            setOpponentFinished(true);
          }
        });

        channel.subscribe();
        activeChannelRef.current = channel;

        return () => {
          supabase.removeChannel(channel);
          activeChannelRef.current = null;
        };
      } catch (err) {
        console.warn("Battle progress channel fallback:", err);
      }
    }
  }, [isInBattle, battle, myStudentCode]);

  // Check if both participants finished to trigger final result screen
  useEffect(() => {
    if (!isInBattle || !battle) return;

    if (battle.isBot) {
      // In bot mode, battle completes when user answers 5 questions
      return;
    }

    // In peer mode, check if both user and opponent have finished
    const userDone = currentQIndex >= battle.questions.length - 1 && selectedAns !== null;
    if (userDone && opponentFinished) {
      setBattleFinished(true);
      setIsWaitingForOpponentFinish(false);
      if (userScore >= opponentScore) {
        try {
          confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
        } catch { }
      }
    }
  }, [isInBattle, battle, currentQIndex, selectedAns, opponentFinished, userScore, opponentScore]);

  // Question Pace Timer
  useEffect(() => {
    if (!isInBattle || battleFinished || isWaitingForOpponentFinish) return;
    const interval = setInterval(() => {
      setQElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isInBattle, battleFinished, isWaitingForOpponentFinish, currentQIndex]);

  // -------------------------------------------------------------
  // SEND 1V1 INVITE TO FRIEND
  // -------------------------------------------------------------
  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendCodeInput.trim()) return;

    setIsSendingInvite(true);
    setInviteStatusMsg(null);

    const targetCode = friendCodeInput.trim().toUpperCase();

    try {
      const res = await fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "INVITE_FRIEND",
          senderCode: myStudentCode,
          senderName: myStudentName,
          senderUni: myStudentUni,
          receiverCode: targetCode,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send challenge invite");
      }

      setPendingInvite({
        inviteId: data.invite?.id || `inv-${Date.now()}`,
        roomCode: data.roomCode,
        friendCode: targetCode,
        friendName: data.friendName || `Student (${targetCode})`,
        friendUni: data.friendUni || "Campus Peer",
        questions: data.questions || [],
      });

      setRoomCode(data.roomCode);
      setFriendCodeInput("");
    } catch (err: any) {
      setInviteStatusMsg({
        type: "error",
        text: err?.message || "Could not deliver challenge invite.",
      });
    } finally {
      setIsSendingInvite(false);
    }
  };

  // -------------------------------------------------------------
  // CANCEL PENDING CHALLENGE
  // -------------------------------------------------------------
  const handleCancelChallenge = async () => {
    if (!pendingInvite) return;
    try {
      await fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "CANCEL_INVITE",
          inviteId: pendingInvite.inviteId,
          roomCode: pendingInvite.roomCode,
        }),
      });
    } catch { }
    setPendingInvite(null);
  };

  // -------------------------------------------------------------
  // ACCEPT INCOMING INVITE (OPPONENT CLICKED ACCEPT & DUEL)
  // -------------------------------------------------------------
  const handleAcceptInvite = async () => {
    if (!incomingInvite) return;
    setIsAcceptingInvite(true);

    try {
      const res = await fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "ACCEPT_INVITE",
          inviteId: incomingInvite.id,
          roomCode: incomingInvite.room_code,
          opponentCode: myStudentCode,
          opponentName: myStudentName,
          opponentUni: myStudentUni,
        }),
      });

      const data = await res.json();
      const questions: Question[] =
        data.room?.questions?.length > 0
          ? data.room.questions
          : (await createOrJoinBattle("ROOM-DEFAULT", true)).questions;

      // Broadcast to Host via Realtime channel that opponent accepted
      if (isSupabaseConfigured()) {
        try {
          const channel = supabase.channel(`battle-room-${incomingInvite.room_code}`, {
            config: { broadcast: { self: false } },
          });
          channel.subscribe(async (status) => {
            if (status === "SUBSCRIBED") {
              await channel.send({
                type: "broadcast",
                event: "battle:accepted",
                payload: {
                  roomCode: incomingInvite.room_code,
                  opponentCode: myStudentCode,
                  opponentName: myStudentName,
                  opponentUni: myStudentUni,
                },
              });
            }
          });
        } catch (bcErr) {
          console.warn("Broadcast accept fallback:", bcErr);
        }
      }

      // Launch countdown for receiver as well!
      launchMatchWithCountdown({
        roomCode: incomingInvite.room_code,
        opponentName: incomingInvite.sender_name,
        opponentCampus: incomingInvite.sender_uni,
        opponentCode: incomingInvite.sender_code,
        isBot: false,
        questions,
      });
    } catch (err) {
      console.error("Accept invite error:", err);
    } finally {
      setIsAcceptingInvite(false);
    }
  };

  // -------------------------------------------------------------
  // DECLINE INCOMING INVITE
  // -------------------------------------------------------------
  const handleDeclineInvite = async () => {
    if (!incomingInvite) return;
    try {
      await fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "DECLINE_INVITE",
          inviteId: incomingInvite.id,
          roomCode: incomingInvite.room_code,
        }),
      });
    } catch { }
    setIncomingInvite(null);
  };

  // -------------------------------------------------------------
  // START INSTANT MATCH (BOT OR DIRECT ROOM CODE)
  // -------------------------------------------------------------
  const handleStartMatch = async (isBotMatch: boolean) => {
    const room = await createOrJoinBattle(roomCode, isBotMatch);
    launchMatchWithCountdown({
      roomCode: room.code,
      opponentName: room.opponentName,
      opponentCampus: room.opponentCampus,
      opponentCode: isBotMatch ? "BOT-NSCT" : "PEER-ROOM",
      isBot: isBotMatch,
      questions: room.questions,
    });
  };

  // -------------------------------------------------------------
  // SIMULATE PEER CHALLENGE (FOR EVALUATOR / DEMO)
  // -------------------------------------------------------------
  const handleSimulateIncomingInvite = () => {
    setIncomingInvite({
      id: `sim-inv-${Date.now()}`,
      sender_code: "FAST-4091",
      sender_name: "Hamza Tariq",
      sender_uni: "FAST-NUCES (Lahore)",
      receiver_code: myStudentCode,
      subject_name: "NSCT 1v1 Peer Sprint",
      room_code: `BATTLE-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "PENDING",
    });
  };

  // -------------------------------------------------------------
  // SELECT OPTION DURING LIVE BATTLE
  // -------------------------------------------------------------
  const currentQ: Question = battle?.questions[currentQIndex] || {
    id: "nsct-ps-01",
    subjectId: "problem-solving",
    subjectName: "Problem Solving",
    topicId: "ps-1",
    topicName: "Big-O Notation",
    difficulty: "Moderate",
    targetSec: 60,
    question: "Analyze the asymptotic time complexity of the following nested function with respect to N:",
    options: ["O(N)", "O(N log N)", "O(N²)", "O(log N)"],
    correctOptionIndex: 0,
    explanation: { whyCorrect: "The outer loop runs powers of 2 while the inner loop runs i times, summing to 2N = O(N)." },
  };

  const handleSelectOption = (idx: number) => {
    if (selectedAns !== null) return;
    setSelectedAns(idx);

    const isCorrect = idx === currentQ.correctOptionIndex;
    const timeSpent = qElapsedSec;
    // Speed bonus if answered in <= 30s
    const speedBonus = isCorrect && timeSpent <= 30 ? 50 : 0;
    const pointsGained = isCorrect ? 100 + speedBonus : 0;
    const newUserScore = userScore + pointsGained;
    setUserScore(newUserScore);

    const isLastQuestion = Boolean(battle && currentQIndex >= battle.questions.length - 1);

    // Save answer locally
    const currentAnswerObj = { selected: idx, isCorrect, timeSec: timeSpent };
    setUserAnswersMap((prev) => ({
      ...prev,
      [currentQ.id]: currentAnswerObj,
    }));

    if (battle?.isBot) {
      // 1. Bot Mode: simulate bot choice (70% accuracy, random 15-35s)
      const botCorrect = Math.random() > 0.3;
      const botSelected = botCorrect ? currentQ.correctOptionIndex : (currentQ.correctOptionIndex + 1) % 4;
      const botTime = Math.floor(Math.random() * 20) + 15;
      const botPoints = botCorrect ? 100 + (botTime <= 30 ? 50 : 0) : 0;
      const newBotScore = opponentScore + botPoints;
      setOpponentScore(newBotScore);
      setOpponentCurrentIndex(currentQIndex + 1);

      setOpponentAnswersMap((prev) => ({
        ...prev,
        [currentQ.id]: { selected: botSelected, isCorrect: botCorrect, timeSec: botTime },
      }));

      // Advance or finish
      setTimeout(() => {
        if (!isLastQuestion) {
          setCurrentQIndex((prev) => prev + 1);
          setSelectedAns(null);
          setQElapsedSec(0);
        } else {
          setBattleFinished(true);
          if (newUserScore >= newBotScore) {
            try {
              confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
            } catch { }
          }
        }
      }, 1200);
    } else {
      // 2. Real Peer 1v1 Mode: broadcast actual answer to fellow student!
      if (activeChannelRef.current) {
        try {
          activeChannelRef.current.send({
            type: "broadcast",
            event: "battle:progress",
            payload: {
              senderCode: myStudentCode,
              qIndex: currentQIndex,
              questionId: currentQ.id,
              selectedOption: idx,
              isCorrect,
              timeSec: timeSpent,
              score: newUserScore,
              isFinished: isLastQuestion,
            },
          });
        } catch (err) {
          console.warn("Broadcast answer error:", err);
        }
      }

      // Persist progress to server
      fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "SUBMIT_PROGRESS",
          roomCode: battle?.code,
          userCode: myStudentCode,
          score: newUserScore,
          currentIndex: currentQIndex + 1,
          answer: {
            questionId: currentQ.id,
            selectedOption: idx,
            isCorrect,
            timeSec: timeSpent,
          },
          isFinished: isLastQuestion,
        }),
      }).catch(() => { });

      // Advance or wait for peer to finish
      setTimeout(() => {
        if (!isLastQuestion) {
          setCurrentQIndex((prev) => prev + 1);
          setSelectedAns(null);
          setQElapsedSec(0);
        } else {
          // User finished all questions
          if (opponentFinished) {
            setBattleFinished(true);
            setIsWaitingForOpponentFinish(false);
            if (newUserScore >= opponentScore) {
              try {
                confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
              } catch { }
            }
          } else {
            // Wait for opponent to finish their sprint
            setIsWaitingForOpponentFinish(true);
          }
        }
      }, 1200);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 relative">
      {/* ------------------------------------------------------- */}
      {/* 1. FLOATING REALTIME CHALLENGE TOAST (PEER RECEIVING INVITE) */}
      {/* ------------------------------------------------------- */}
      {incomingInvite && !isInBattle && !matchCountdown && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in slide-in-from-bottom duration-300">
          <div className="bg-elevated !text-[#F7F5EE] rounded-3xl p-5 border border-subtle shadow-2xl space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-lime/20 text-lime flex items-center justify-center font-bold text-base shadow-sm">
                  ⚔️
                </div>
                <div>
                  <h4 className="text-sm font-black !text-[#F7F5EE] tracking-tight">
                    1v1 Battle Challenge!
                  </h4>
                  <p className="text-[11px] !text-[#F7F5EE]/75">
                    {incomingInvite.sender_name} ({incomingInvite.sender_uni})
                  </p>
                </div>
              </div>
              <button
                onClick={handleDeclineInvite}
                className="text-muted hover:!text-[#F7F5EE] p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs !text-[#F7F5EE]/90 leading-relaxed font-mono bg-canvas/10 p-2.5 rounded-xl border border-white/10">
              Challenged your room <span className="text-lime font-bold">{myStudentCode}</span> to a 5-MCQ sprint duel!
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleAcceptInvite}
                disabled={isAcceptingInvite}
                className="flex-1 py-2.5 rounded-xl bg-lime text-lime-dark font-black text-xs hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 shadow-lime-glow disabled:opacity-50"
              >
                {isAcceptingInvite ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Connecting Both...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 fill-lime-dark text-lime-dark" />
                    <span>Accept &amp; Duel</span>
                  </>
                )}
              </button>
              <button
                onClick={handleDeclineInvite}
                className="px-4 py-2.5 rounded-xl bg-surface/20 hover:bg-surface/30 !text-[#F7F5EE] font-bold text-xs transition-colors border border-white/10"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------- */}
      {/* 2. SYNCHRONIZED COUNTDOWN OVERLAY (3... 2... 1... START!) */}
      {/* ------------------------------------------------------- */}
      {matchCountdown !== null && countdownOpponent && (
        <div className="fixed inset-0 z-50 bg-[#0B0D0A]/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="max-w-lg w-full text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime/10 border border-lime/30 text-lime font-mono text-xs font-bold">
              <Swords className="w-3.5 h-3.5" />
              <span>SIMULTANEOUS 1V1 DUEL START</span>
            </div>

            {/* Head-to-Head Card */}
            <div className="bg-surface rounded-3xl p-6 border border-subtle flex items-center justify-between gap-4 shadow-2xl">
              {/* You */}
              <div className="text-center space-y-1 flex-1">
                <div className="w-12 h-12 rounded-2xl bg-lime/20 text-lime font-black text-lg mx-auto flex items-center justify-center">
                  🎓
                </div>
                <div className="text-sm font-black text-primary truncate">{myStudentName}</div>
                <div className="text-[10px] text-muted truncate">{myStudentUni}</div>
                <div className="text-[10px] font-mono text-lime font-bold">{myStudentCode}</div>
              </div>

              {/* VS & Countdown */}
              <div className="flex flex-col items-center justify-center space-y-2 px-3">
                <div className="text-xs font-mono font-black text-muted tracking-widest">VS</div>
                <div className="w-16 h-16 rounded-full bg-lime text-lime-dark font-black text-3xl flex items-center justify-center shadow-lime-glow animate-pulse">
                  {matchCountdown}
                </div>
              </div>

              {/* Opponent */}
              <div className="text-center space-y-1 flex-1">
                <div className="w-12 h-12 rounded-2xl bg-canvas border border-subtle text-primary font-black text-lg mx-auto flex items-center justify-center">
                  {countdownOpponent.isBot ? "🤖" : "🎓"}
                </div>
                <div className="text-sm font-black text-primary truncate">{countdownOpponent.name}</div>
                <div className="text-[10px] text-muted truncate">{countdownOpponent.campus}</div>
                <div className="text-[10px] font-mono text-muted font-bold">{countdownOpponent.code}</div>
              </div>
            </div>

            <p className="text-xs text-[#F7F5EE]/70 font-mono">
              Synchronizing sprint questions... Prepare for Question 1!
            </p>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------- */}
      {/* 3. PAGE HEADER */}
      {/* ------------------------------------------------------- */}
      {!isInBattle && !matchCountdown && (
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-surface border border-subtle text-primary shadow-sm">
            <Swords className="w-3.5 h-3.5 text-lime" />
            <span>REAL-TIME 1v1 PEER SPRINT</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-black bg-lime text-lime-dark uppercase tracking-wider">
              BETA
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-primary">
            Campus <span className="marker-highlight">Peer Arena</span>{" "}
            <span className="inline-block text-xs sm:text-sm font-mono font-bold px-2.5 py-0.5 rounded-full bg-lime/20 text-lime border border-lime/40 align-middle ml-1">
              BETA
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Challenge fellow university students in Pakistan to a 5-MCQ rapid speed sprint. Both join simultaneously and track real-time question progress!
          </p>
        </div>
      )}

      {/* ------------------------------------------------------- */}
      {/* 4. MAIN LOBBY: MATCHMAKING OR WAITING SCREEN */}
      {/* ------------------------------------------------------- */}
      {!isInBattle && !matchCountdown ? (
        <div className="max-w-4xl mx-auto space-y-8">
          {/* USER'S PERMANENT STUDENT CODE BANNER */}
          <div className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-bold text-muted uppercase tracking-wider">
                Your Permanent Campus Student Code
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl sm:text-3xl font-black text-primary tracking-tight">
                  {myStudentCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-canvas border border-subtle text-xs font-mono font-bold text-primary hover:border-lime transition-colors"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-lime" />
                      <span className="text-lime">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-muted" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-muted">
                Share this permanent room code with classmates so they can invite you to duels anytime.
              </p>
            </div>

            {/* Quick Demo Simulator Button for Evaluators */}
            <button
              onClick={handleSimulateIncomingInvite}
              type="button"
              className="text-xs font-mono font-bold px-3.5 py-2 rounded-xl bg-canvas border border-subtle text-muted hover:text-primary hover:border-primary transition-all flex items-center gap-1.5 self-start sm:self-center"
              title="Click to simulate a real-time incoming 1v1 duel challenge from a peer"
            >
              <Bell className="w-3.5 h-3.5 text-lime" />
              <span>Simulate Peer Challenge</span>
            </button>
          </div>

          {/* IF HOST IS WAITING FOR PEER ACCEPTANCE */}
          {pendingInvite ? (
            <div className="bg-elevated !text-[#F7F5EE] rounded-3xl p-8 border border-subtle shadow-2xl text-center space-y-6 relative overflow-hidden animate-in fade-in duration-300">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime/10 border border-lime/30 text-lime font-mono text-xs font-bold">
                  <Radio className="w-3.5 h-3.5 animate-pulse text-lime" />
                  <span>AWAITING PEER ACCEPTANCE</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black !text-[#F7F5EE] tracking-tight">
                  Challenge Sent to {pendingInvite.friendName}!
                </h2>
                <p className="text-xs sm:text-sm !text-[#F7F5EE]/75 max-w-md mx-auto">
                  Room code <span className="font-mono text-lime font-bold">{pendingInvite.friendCode}</span> has received your duel invite. As soon as they accept, both of you will enter the arena together!
                </p>
              </div>

              {/* Pulsing Radar Card */}
              <div className="max-w-md mx-auto bg-canvas/10 p-5 rounded-2xl border border-white/10 flex items-center justify-between gap-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="relative flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-lime/20 flex items-center justify-center">
                      <Swords className="w-5 h-5 text-lime" />
                    </div>
                    <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-lime"></span>
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold !text-[#F7F5EE]">{pendingInvite.friendName}</div>
                    <div className="text-[11px] !text-[#F7F5EE]/60">{pendingInvite.friendUni}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] font-mono text-muted uppercase">Duel Room</div>
                  <div className="text-xs font-mono font-bold text-lime">{pendingInvite.roomCode}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCancelChallenge}
                  className="px-5 py-2.5 rounded-xl bg-surface/20 hover:bg-surface/30 !text-[#F7F5EE] font-bold text-xs transition-colors border border-white/10"
                >
                  Cancel Challenge
                </button>
              </div>
            </div>
          ) : (
            /* THREE MATCHMAKING TILES */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: 1v1 Friend Room Code Invite */}
              <div className="bg-surface interactive-card card-spotlight rounded-3xl p-6 border border-subtle shadow-editorial flex flex-col justify-between space-y-5 hover:shadow-xl hover:border-lime/40">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                    <Send className="w-5 h-5 text-lime" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">Challenge Campus Friend</h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Enter your friend&apos;s Room Code (e.g., <code className="text-primary font-mono font-bold">CUI-4829</code>, <code className="text-primary font-mono font-bold">PU-3686</code>).
                  </p>

                  <form onSubmit={handleSendInvite} className="space-y-2 pt-1">
                    <input
                      type="text"
                      placeholder="e.g. CUI-4829"
                      value={friendCodeInput}
                      onChange={(e) => setFriendCodeInput(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-subtle font-mono text-xs uppercase font-bold text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-lime"
                    />
                    <button
                      type="submit"
                      disabled={isSendingInvite || !friendCodeInput.trim()}
                      className="w-full py-2.5 rounded-xl bg-lime text-lime-dark font-black text-xs hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-lime-glow"
                    >
                      {isSendingInvite ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Dispatching...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send 1v1 Request</span>
                        </>
                      )}
                    </button>
                  </form>

                  {inviteStatusMsg && (
                    <div
                      className={`text-[11px] p-2.5 rounded-xl font-mono leading-tight ${inviteStatusMsg.type === "success"
                          ? "bg-lime/10 text-primary border border-lime/30"
                          : "bg-red-500/10 text-red-500 border border-red-500/20"
                        }`}
                    >
                      {inviteStatusMsg.text}
                    </div>
                  )}
                </div>
              </div>

              {/* Card 2: Instant Match vs Campus Bot */}
              <div className="bg-surface interactive-card card-spotlight rounded-3xl p-6 border border-subtle shadow-editorial flex flex-col justify-between space-y-5 hover:shadow-xl hover:border-lime/40">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                    <Bot className="w-5 h-5 text-lime" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">Instant Match vs. Bot</h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Play immediately without waiting. Test your speed against an AI bot calibrated to national NSCT percentile pacing.
                  </p>
                </div>

                <button
                  onClick={() => handleStartMatch(true)}
                  className="w-full py-2.5 rounded-xl bg-elevated !text-[#F7F5EE] font-extrabold text-xs hover:opacity-90 transition-opacity shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 !text-[#F7F5EE]" />
                  <span className="!text-[#F7F5EE]">Play vs Campus Bot</span>
                </button>
              </div>

              {/* Card 3: Join Custom Room Code */}
              <div className="bg-surface interactive-card card-spotlight rounded-3xl p-6 border border-subtle shadow-editorial flex flex-col justify-between space-y-5 hover:shadow-xl hover:border-lime/40">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                    <Users className="w-5 h-5 text-lime" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">Join Room by Code</h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Have a specific duel code from a group or friend? Enter it to duel on identical weighted questions.
                  </p>

                  <div className="space-y-2 pt-1">
                    <input
                      type="text"
                      value={roomCode}
                      onChange={(e) => setRoomCode(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-subtle font-mono text-xs uppercase font-bold text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                    />
                    <button
                      onClick={() => handleStartMatch(false)}
                      className="w-full py-2.5 rounded-xl bg-canvas border border-subtle hover:border-primary text-primary font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Join Room</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : !battleFinished ? (
        /* ------------------------------------------------------- */
        /* 5. LIVE 1V1 BATTLE VIEW WITH REAL-TIME DUAL PROGRESS    */
        /* ------------------------------------------------------- */
        <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
          {/* Dual Progress Bars: You vs Opponent */}
          <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-primary">
                Sprint Progress: {currentQIndex + 1} of 5
              </span>
              <span className="text-muted">Item Pace: {qElapsedSec}s</span>
            </div>

            {/* You Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-primary">
                  You ({myStudentName}) • <span className="font-mono text-muted">{myStudentCode}</span>
                </span>
                <span className="font-mono text-lime font-black">{userScore} pts</span>
              </div>
              <div className="w-full bg-canvas h-2.5 rounded-full overflow-hidden border border-subtle">
                <div
                  className="h-full bg-lime rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentQIndex + (selectedAns !== null ? 1 : 0)) / 5) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Opponent Bar (Tracked Live on Both Ends) */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-muted">
                <span>
                  {battle?.opponentName} ({battle?.opponentCampus})
                  {opponentFinished && (
                    <span className="ml-2 text-[10px] text-lime font-mono">✓ Finished</span>
                  )}
                </span>
                <span className="font-mono font-black">{opponentScore} pts</span>
              </div>
              <div className="w-full bg-canvas h-2.5 rounded-full overflow-hidden border border-subtle">
                <div
                  className="h-full bg-elevated rounded-full transition-all duration-300"
                  style={{
                    width: `${(opponentCurrentIndex / 5) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* WAITING FOR OPPONENT TO FINISH OVERLAY (WHEN USER COMPLETES 5 QS FIRST) */}
          {isWaitingForOpponentFinish ? (
            <div className="bg-surface rounded-3xl p-8 border border-subtle shadow-editorial text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-lime/20 text-lime font-bold text-xl mx-auto flex items-center justify-center">
                <Check className="w-6 h-6 text-lime" />
              </div>
              <h3 className="text-xl font-black text-primary">Sprint Questions Completed!</h3>
              <p className="text-xs text-muted max-w-md mx-auto">
                You finished with <span className="font-mono font-bold text-lime">{userScore} pts</span>! Waiting for {battle?.opponentName} to complete their final questions...
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-canvas border border-subtle font-mono text-xs text-primary">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-lime" />
                <span>Opponent on Item {opponentCurrentIndex} of 5 ({opponentScore} pts)</span>
              </div>
            </div>
          ) : (
            /* Current Battle Question Card */
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-subtle text-xs">
                <span className="font-mono font-bold text-muted uppercase">
                  {currentQ.subjectName}
                </span>
                <span className="font-mono text-muted">{currentQ.topicName}</span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-primary leading-snug">
                {currentQ.question}
              </h3>

              {currentQ.codeSnippet && (
                <pre className="p-3.5 rounded-xl bg-elevated text-lime font-mono text-xs overflow-x-auto border border-subtle">
                  <code>{currentQ.codeSnippet}</code>
                </pre>
              )}

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedAns === idx;
                  const isRight = idx === currentQ.correctOptionIndex;
                  const isLocked = selectedAns !== null;

                  let btnStyle =
                    "w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-all ";
                  if (!isLocked) {
                    btnStyle += "bg-canvas border-subtle hover:border-primary text-primary";
                  } else if (isRight) {
                    btnStyle +=
                      "bg-[#EBFCD0] dark:bg-[#1A2612] border-[#84CC16] dark:border-[#C6F432] font-bold text-[#0D0F0C] dark:text-[#F7F5EE]";
                  } else if (isSelected && !isRight) {
                    btnStyle +=
                      "bg-red-500/10 dark:bg-red-950/40 border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 font-bold";
                  } else {
                    btnStyle += "bg-canvas border-subtle text-muted opacity-60";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isLocked}
                      onClick={() => handleSelectOption(idx)}
                      className={btnStyle}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg font-mono font-bold text-xs flex items-center justify-center bg-surface border border-subtle text-primary">
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {isLocked && isRight && <CheckCircle2 className="w-4 h-4 text-lime" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ------------------------------------------------------- */
        /* 6. SIDE-BY-SIDE PEER DEBRIEF & RESULT SCREEN            */
        /* ------------------------------------------------------- */
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
          {/* Victory / Result Banner */}
          <div className="bg-elevated rounded-3xl p-8 border border-subtle shadow-2xl text-center space-y-3 relative overflow-hidden">
            <div className="text-4xl mb-2">
              {userScore > opponentScore ? "🏆" : userScore === opponentScore ? "🤝" : "⚡"}
            </div>
            <h2 className="text-3xl font-black !text-[#F7F5EE]">
              {userScore > opponentScore
                ? "Victory! You Outpaced Your Opponent"
                : userScore === opponentScore
                  ? "Tie Match! Both Scored Equally"
                  : "Good Duel! Compare Answers Below"}
            </h2>
            <div className="flex items-center justify-center gap-8 font-mono text-lg pt-2">
              <div>
                <div className="text-xs !text-[#F7F5EE]/70 uppercase">Your Score</div>
                <div className="text-2xl font-black text-lime">{userScore} pts</div>
              </div>
              <div className="text-2xl !text-[#F7F5EE]/50 font-light">vs</div>
              <div>
                <div className="text-xs !text-[#F7F5EE]/70 uppercase">{battle?.opponentName}</div>
                <div className="text-2xl font-black !text-[#F7F5EE]">{opponentScore} pts</div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setBattleFinished(false);
                  setIsInBattle(false);
                  setBattle(null);
                  setPendingInvite(null);
                }}
                className="px-5 py-2.5 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow"
              >
                Play Another Sprint
              </button>
              <Link
                href="/dashboard"
                className="px-5 py-2.5 rounded-full bg-surface text-primary border border-subtle hover:border-primary text-xs sm:text-sm font-semibold transition-colors"
              >
                Return to Dashboard
              </Link>
            </div>
          </div>

          {/* Side-by-Side Peer Debrief Header */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
              <BookOpen className="w-3.5 h-3.5 text-lime" />
              <span>SIDE-BY-SIDE PEER DEBRIEF</span>
            </div>
            <h3 className="text-2xl font-black text-primary">Learn From Each Other&apos;s Choices</h3>
            <p className="text-xs text-muted">
              Compare both answers and study the conceptual logic behind each analytical question.
            </p>
          </div>

          {/* Side-by-Side Question Cards */}
          <div className="space-y-6">
            {battle?.questions.map((q, qIdx) => {
              const uAns = userAnswersMap[q.id];
              const oAns = opponentAnswersMap[q.id];

              return (
                <div
                  key={q.id}
                  className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-4"
                >
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-subtle">
                    <span className="font-mono font-bold text-primary">
                      Item {qIdx + 1} of 5 • {q.subjectName}
                    </span>
                    <span className="font-mono text-muted">{q.topicName}</span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-primary">{q.question}</h4>

                  {/* Side-by-side comparison row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {/* Your Choice */}
                    <div className="p-3.5 rounded-2xl bg-canvas border border-subtle space-y-1">
                      <div className="text-[10px] font-mono uppercase text-muted flex items-center justify-between">
                        <span>Your Response ({uAns?.timeSec || 0}s)</span>
                        {uAns?.isCorrect ? (
                          <span className="text-lime font-bold">✓ Correct</span>
                        ) : (
                          <span className="text-red-500 font-bold">✗ Incorrect</span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-primary">
                        {uAns !== undefined && uAns.selected !== null
                          ? `${String.fromCharCode(65 + uAns.selected)}: ${q.options[uAns.selected]}`
                          : "No answer"}
                      </div>
                    </div>

                    {/* Opponent Choice */}
                    <div className="p-3.5 rounded-2xl bg-canvas border border-subtle space-y-1">
                      <div className="text-[10px] font-mono uppercase text-muted flex items-center justify-between">
                        <span>{battle.opponentName} ({oAns?.timeSec || 0}s)</span>
                        {oAns?.isCorrect ? (
                          <span className="text-lime font-bold">✓ Correct</span>
                        ) : (
                          <span className="text-red-500 font-bold">✗ Incorrect</span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-primary">
                        {oAns !== undefined && oAns.selected !== null
                          ? `${String.fromCharCode(65 + oAns.selected)}: ${q.options[oAns.selected]}`
                          : "No answer"}
                      </div>
                    </div>
                  </div>

                  {/* Conceptual Explanation */}
                  <div className="p-3.5 rounded-xl bg-canvas border border-subtle text-xs text-primary leading-relaxed">
                    <span className="font-bold text-primary">Conceptual Logic: </span>
                    {q.explanation.whyCorrect}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
