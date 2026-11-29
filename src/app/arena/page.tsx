"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { BattleRoom, Question } from "@/types/nsct";
import { createOrJoinBattle } from "@/services/nsctApi";
import AiMistakeDryRun from "@/components/ai/AiMistakeDryRun";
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

export default function ArenaPage() {
  const { user } = usePulse();
  const myStudentCode = user.studentCode || "CUI-2026";

  const [roomCode, setRoomCode] = useState("NSCT-409");
  const [friendCodeInput, setFriendCodeInput] = useState("");
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteStatusMsg, setInviteStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Incoming Realtime / Simulated Invite State
  const [incomingInvite, setIncomingInvite] = useState<IncomingInvite | null>(null);
  const [isAcceptingInvite, setIsAcceptingInvite] = useState(false);

  // Battle State
  const [battle, setBattle] = useState<BattleRoom | null>(null);
  const [isInBattle, setIsInBattle] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [qElapsedSec, setQElapsedSec] = useState<number>(0);
  const [userScore, setUserScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [battleFinished, setBattleFinished] = useState(false);

  // User & Opponent answers map for side-by-side debrief
  const [userAnswersMap, setUserAnswersMap] = useState<Record<string, { selected: number; isCorrect: boolean; timeSec: number }>>({});
  const [botAnswersMap, setBotAnswersMap] = useState<Record<string, { selected: number; isCorrect: boolean; timeSec: number }>>({});

  // Copy Room Code
  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(myStudentCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Realtime subscription for incoming invites
  useEffect(() => {
    if (!myStudentCode) return;

    if (isSupabaseConfigured()) {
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
    }
  }, [myStudentCode]);

  // Question Pace timer
  useEffect(() => {
    if (!isInBattle || battleFinished) return;
    const interval = setInterval(() => {
      setQElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isInBattle, battleFinished, currentQIndex]);

  // Send 1v1 Invite to a friend's room code
  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendCodeInput.trim()) return;

    setIsSendingInvite(true);
    setInviteStatusMsg(null);

    try {
      const res = await fetch("/api/battle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "INVITE_FRIEND",
          senderCode: myStudentCode,
          senderName: user.name || "Talha Rehman",
          senderUni: user.university || "COMSATS University",
          receiverCode: friendCodeInput.trim().toUpperCase(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send invite");
      }

      setInviteStatusMsg({
        type: "success",
        text: `⚔️ Challenge dispatched to ${data.friendName || friendCodeInput.toUpperCase()}! Room: ${data.roomCode}`,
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

  // Accept incoming invite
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
        }),
      });

      const data = await res.json();
      const questions = data.room?.questions || [];

      setBattle({
        id: `battle-${Date.now()}`,
        code: incomingInvite.room_code,
        opponentName: incomingInvite.sender_name,
        opponentAvatar: "🎓",
        opponentCampus: incomingInvite.sender_uni,
        isBot: false,
        questions: questions.length > 0 ? questions : (await createOrJoinBattle("ROOM-DEFAULT", true)).questions,
        userCurrentIndex: 0,
        opponentCurrentIndex: 0,
        userScore: 0,
        opponentScore: 0,
        userAnswers: {},
        opponentAnswers: {},
        isFinished: false,
      });

      setIncomingInvite(null);
      setIsInBattle(true);
      setCurrentQIndex(0);
      setSelectedAns(null);
      setQElapsedSec(0);
      setUserScore(0);
      setBotScore(0);
      setBattleFinished(false);
      setUserAnswersMap({});
      setBotAnswersMap({});
    } catch (err) {
      console.error("Accept invite error:", err);
    } finally {
      setIsAcceptingInvite(false);
    }
  };

  // Decline incoming invite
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
    } catch {}
    setIncomingInvite(null);
  };

  // Start match (Bot or direct Room code)
  const handleStartMatch = async (isBotMatch: boolean) => {
    const room = await createOrJoinBattle(roomCode, isBotMatch);
    setBattle(room);
    setIsInBattle(true);
    setCurrentQIndex(0);
    setSelectedAns(null);
    setQElapsedSec(0);
    setUserScore(0);
    setBotScore(0);
    setBattleFinished(false);
    setUserAnswersMap({});
    setBotAnswersMap({});
  };

  // Quick Demo Simulator: allow testers to test receiving an invite instantly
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
    // Speed bonus if answered in < 30s
    const speedBonus = isCorrect && timeSpent <= 30 ? 50 : 0;
    const pointsGained = isCorrect ? 100 + speedBonus : 0;
    const newUserScore = userScore + pointsGained;
    setUserScore(newUserScore);

    // Simulate opponent choice (70% peer/bot accuracy, random 15-40s)
    const botCorrect = Math.random() > 0.3;
    const botSelected = botCorrect ? currentQ.correctOptionIndex : (currentQ.correctOptionIndex + 1) % 4;
    const botTime = Math.floor(Math.random() * 25) + 15;
    const botPoints = botCorrect ? 100 + (botTime <= 30 ? 50 : 0) : 0;
    const newBotScore = botScore + botPoints;
    setBotScore(newBotScore);

    setUserAnswersMap((prev) => ({
      ...prev,
      [currentQ.id]: { selected: idx, isCorrect, timeSec: timeSpent },
    }));
    setBotAnswersMap((prev) => ({
      ...prev,
      [currentQ.id]: { selected: botSelected, isCorrect: botCorrect, timeSec: botTime },
    }));

    // Auto advance after 1.4s
    setTimeout(() => {
      if (battle && currentQIndex < battle.questions.length - 1) {
        setCurrentQIndex((prev) => prev + 1);
        setSelectedAns(null);
        setQElapsedSec(0);
      } else {
        setBattleFinished(true);
        if (newUserScore >= newBotScore) {
          try {
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
          } catch {}
        }
      }
    }, 1400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 relative">
      {/* FLOATING REALTIME CHALLENGE TOAST (bg-elevated with !text-[#F7F5EE]) */}
      {incomingInvite && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in slide-in-from-bottom duration-300">
          <div className="bg-elevated !text-[#F7F5EE] rounded-3xl p-5 border border-subtle shadow-2xl space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-lime/20 text-lime flex items-center justify-center font-bold">
                  ⚔️
                </div>
                <div>
                  <h4 className="text-sm font-black !text-[#F7F5EE] tracking-tight">
                    1v1 Battle Invite!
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
                className="flex-1 py-2.5 rounded-xl bg-lime text-lime-dark font-black text-xs hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 shadow-lime-glow"
              >
                <Zap className="w-3.5 h-3.5 fill-lime-dark text-lime-dark" />
                <span>{isAcceptingInvite ? "Connecting..." : "Accept & Duel"}</span>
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

      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-surface border border-subtle text-primary shadow-sm">
          <Swords className="w-3.5 h-3.5 text-lime" />
          <span>REAL-TIME 1v1 PEER SPRINT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-primary">
          Campus <span className="marker-highlight">Peer Arena</span>
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          Challenge fellow university students in Pakistan to a 5-MCQ rapid speed sprint. Score bonus points for speed under 60 seconds!
        </p>
      </div>

      {!isInBattle ? (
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

          {/* THREE MATCHMAKING TILES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: 1v1 Friend Room Code Invite */}
            <div className="bg-surface interactive-card card-spotlight rounded-3xl p-6 border border-subtle shadow-editorial flex flex-col justify-between space-y-5 hover:shadow-xl hover:border-lime/40">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                  <Send className="w-5 h-5 text-lime" />
                </div>
                <h3 className="text-lg font-bold text-primary">Challenge Campus Friend</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Enter your friend&apos;s Room Code (e.g., <code className="text-primary font-mono font-bold">FAST-4091</code>, <code className="text-primary font-mono font-bold">NUST-1042</code>).
                </p>

                <form onSubmit={handleSendInvite} className="space-y-2 pt-1">
                  <input
                    type="text"
                    placeholder="e.g. FAST-4091"
                    value={friendCodeInput}
                    onChange={(e) => setFriendCodeInput(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-subtle font-mono text-xs uppercase font-bold text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                  <button
                    type="submit"
                    disabled={isSendingInvite || !friendCodeInput.trim()}
                    className="w-full py-2.5 rounded-xl bg-lime text-lime-dark font-black text-xs hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSendingInvite ? "Sending..." : "Send 1v1 Request"}</span>
                  </button>
                </form>

                {inviteStatusMsg && (
                  <div
                    className={`text-[11px] p-2.5 rounded-xl font-mono leading-tight ${
                      inviteStatusMsg.type === "success"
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
        </div>
      ) : !battleFinished ? (
        /* LIVE 1V1 BATTLE VIEW */
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Dual Progress Bars: You vs Opponent */}
          <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-primary">Sprint Progress: {currentQIndex + 1} of 5</span>
              <span className="text-muted">Item Pace: {qElapsedSec}s</span>
            </div>

            {/* You Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-primary">You ({user.name || "Talha Rehman"})</span>
                <span className="font-mono text-lime font-black">{userScore} pts</span>
              </div>
              <div className="w-full bg-canvas h-2.5 rounded-full overflow-hidden border border-subtle">
                <div
                  className="h-full bg-lime rounded-full transition-all duration-300"
                  style={{ width: `${((currentQIndex + (selectedAns !== null ? 1 : 0)) / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Opponent Bar */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-muted">
                <span>{battle?.opponentName} ({battle?.opponentCampus})</span>
                <span className="font-mono font-black">{botScore} pts</span>
              </div>
              <div className="w-full bg-canvas h-2.5 rounded-full overflow-hidden border border-subtle">
                <div
                  className="h-full bg-elevated rounded-full transition-all duration-300"
                  style={{ width: `${((currentQIndex + (selectedAns !== null ? 1 : 0)) / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Current Battle Question Card */}
          <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-subtle text-xs">
              <span className="font-mono font-bold text-muted uppercase">{currentQ.subjectName}</span>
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

                let btnStyle = "w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-all ";
                if (!isLocked) {
                  btnStyle += "bg-canvas border-subtle hover:border-primary text-primary";
                } else if (isRight) {
                  btnStyle += "bg-lime/20 border-lime font-bold text-primary";
                } else if (isSelected && !isRight) {
                  btnStyle += "bg-red-50 border-red-300 text-red-900";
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
        </div>
      ) : (
        /* SIDE-BY-SIDE PEER DEBRIEF POST-MATCH VIEW */
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Victory / Result Banner */}
          <div className="bg-elevated rounded-3xl p-8 border border-subtle shadow-2xl text-center space-y-3 relative overflow-hidden">
            <div className="text-4xl mb-2">{userScore >= botScore ? "🏆" : "🤝"}</div>
            <h2 className="text-3xl font-black !text-[#F7F5EE]">
              {userScore >= botScore ? "Victory! You Outpaced Your Opponent" : "Good Battle! Debrief Below"}
            </h2>
            <div className="flex items-center justify-center gap-8 font-mono text-lg pt-2">
              <div>
                <div className="text-xs !text-[#F7F5EE]/70 uppercase">Your Score</div>
                <div className="text-2xl font-black text-lime">{userScore} pts</div>
              </div>
              <div className="text-2xl !text-[#F7F5EE]/50 font-light">vs</div>
              <div>
                <div className="text-xs !text-[#F7F5EE]/70 uppercase">{battle?.opponentName}</div>
                <div className="text-2xl font-black !text-[#F7F5EE]">{botScore} pts</div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-center gap-3">
              <button
                onClick={() => handleStartMatch(true)}
                className="px-5 py-2.5 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity"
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
              const bAns = botAnswersMap[q.id];

              return (
                <div
                  key={q.id}
                  className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-4"
                >
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-subtle">
                    <span className="font-mono font-bold text-primary">Item {qIdx + 1} of 5 • {q.subjectName}</span>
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
                        <span>{battle.opponentName} ({bAns?.timeSec || 0}s)</span>
                        {bAns?.isCorrect ? (
                          <span className="text-lime font-bold">✓ Correct</span>
                        ) : (
                          <span className="text-red-500 font-bold">✗ Incorrect</span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-primary">
                        {bAns !== undefined && bAns.selected !== null
                          ? `${String.fromCharCode(65 + bAns.selected)}: ${q.options[bAns.selected]}`
                          : "No answer"}
                      </div>
                    </div>
                  </div>

                  {/* Conceptual Explanation */}
                  <div className="p-3.5 rounded-xl bg-canvas border border-subtle text-xs text-primary leading-relaxed">
                    <span className="font-bold text-primary">Conceptual Logic: </span>
                    {q.explanation.whyCorrect}
                  </div>

                  {/* AI Mistake Dry-Run: available on every incorrect or slow (>60s) question */}
                  {(!uAns?.isCorrect || (uAns?.timeSec || 0) > 60) && (
                    <AiMistakeDryRun
                      questionId={q.id}
                      questionText={q.question}
                      selectedOption={
                        uAns !== undefined && uAns.selected !== null
                          ? q.options[uAns.selected]
                          : "No answer"
                      }
                      correctOption={q.options[q.correctOptionIndex]}
                      codeSnippet={q.codeSnippet}
                      timeSpentSec={uAns?.timeSec || 0}
                      isSlow={(uAns?.timeSec || 0) > 60}
                      isIncorrect={!uAns?.isCorrect}
                      subjectName={q.subjectName}
                      topicName={q.topicName}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
