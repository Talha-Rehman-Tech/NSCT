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
} from "lucide-react";
import { BattleRoom, Question } from "@/types/nsct";
import { createOrJoinBattle } from "@/services/nsctApi";
import AiMistakeDryRun from "@/components/ai/AiMistakeDryRun";

export default function ArenaPage() {
  const [roomCode, setRoomCode] = useState("NSCT-409");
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

  // Question Pace timer
  useEffect(() => {
    if (!isInBattle || battleFinished) return;
    const interval = setInterval(() => {
      setQElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isInBattle, battleFinished, currentQIndex]);

  // Start match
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

    // Simulate opponent choice (75% bot accuracy, random 15-40s)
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

    // Auto advance after 1.5s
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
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
        /* Matchmaking & Room Code Lobby */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1: Instant Match vs Campus Bot */}
          <div className="bg-surface interactive-card card-spotlight rounded-3xl p-7 border border-subtle shadow-editorial flex flex-col justify-between space-y-6 hover:shadow-xl hover:border-lime/40">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                <Bot className="w-6 h-6 text-lime" />
              </div>
              <h3 className="text-xl font-bold text-primary">Instant Match vs. Campus Bot</h3>
              <p className="text-xs text-muted leading-relaxed">
                Play immediately without waiting. Test your speed against an AI bot calibrated to average national NSCT percentile pacing.
              </p>
            </div>

            <button
              onClick={() => handleStartMatch(true)}
              className="w-full py-3.5 rounded-2xl bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-lime-dark text-lime-dark" />
              <span>Instant Match vs. Campus Bot</span>
            </button>
          </div>

          {/* Card 2: Create / Join Room Code */}
          <div className="bg-surface interactive-card card-spotlight rounded-3xl p-7 border border-subtle shadow-editorial flex flex-col justify-between space-y-6 hover:shadow-xl hover:border-lime/40">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-canvas border border-subtle flex items-center justify-center text-primary">
                <Users className="w-6 h-6 text-lime" />
              </div>
              <h3 className="text-xl font-bold text-primary">Join Custom Room Code</h3>
              <p className="text-xs text-muted leading-relaxed">
                Share a code with your class group or campus peer to duel on identical weighted questions.
              </p>

              <div className="pt-2">
                <label className="block text-[11px] font-mono text-muted mb-1 uppercase">Room Code</label>
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle font-mono text-sm font-bold text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                />
              </div>
            </div>

            <button
              onClick={() => handleStartMatch(false)}
              className="w-full py-3.5 rounded-2xl bg-elevated !text-[#F7F5EE] font-extrabold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="!text-[#F7F5EE]">Join Room: {roomCode}</span>
              <ArrowRight className="w-4 h-4 !text-[#F7F5EE]" />
            </button>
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
                <span className="text-primary">You (Talha Rehman)</span>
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
          <div className="bg-elevated text-elevated rounded-3xl p-8 border border-subtle shadow-2xl text-center space-y-3 relative overflow-hidden">
            <div className="text-4xl mb-2">{userScore >= botScore ? "🏆" : "🤝"}</div>
            <h2 className="text-3xl font-black text-elevated">
              {userScore >= botScore ? "Victory! You Outpaced Your Opponent" : "Good Battle! Debrief Below"}
            </h2>
            <div className="flex items-center justify-center gap-8 font-mono text-lg pt-2">
              <div>
                <div className="text-xs text-muted uppercase">Your Score</div>
                <div className="text-2xl font-black text-lime">{userScore} pts</div>
              </div>
              <div className="text-2xl text-muted font-light">vs</div>
              <div>
                <div className="text-xs text-muted uppercase">{battle?.opponentName}</div>
                <div className="text-2xl font-black text-elevated">{botScore} pts</div>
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
