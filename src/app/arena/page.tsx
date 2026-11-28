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
  MessageSquare,
  Award,
} from "lucide-react";
import { BattleState } from "@/types/nsct";
import { getBattleState } from "@/services/nsctApi";
import { QUESTION_BANK } from "@/data/questions";

const MOCK_MENTORS = [
  {
    name: "Ahmed Khan",
    campus: "FAST-NUCES Islamabad",
    avatar: "AK",
    masterySubject: "Databases (ACID & 2PL Locks)",
    score: "94% Accuracy",
    status: "Online Now",
  },
  {
    name: "Ayesha Tariq",
    campus: "NUST SEECS",
    avatar: "AT",
    masterySubject: "Data Structures & Algorithms",
    score: "91% Accuracy",
    status: "In Speed Sprint",
  },
  {
    name: "Bilal Siddiqui",
    campus: "GIKI Swabi",
    avatar: "BS",
    masterySubject: "Problem Solving & Analytical",
    score: "96% Accuracy",
    status: "Available for Match",
  },
];

export default function ArenaPage() {
  const [roomCode, setRoomCode] = useState("NSCT-409");
  const [battle, setBattle] = useState<BattleState | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userScore, setUserScore] = useState(180);
  const [peerScore, setPeerScore] = useState(210);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [battleFinished, setBattleFinished] = useState(false);

  const arenaQuestions = QUESTION_BANK.slice(0, 5);
  const currentQ = arenaQuestions[currentQIndex];

  useEffect(() => {
    getBattleState(roomCode).then(setBattle);
  }, [roomCode]);

  // Simulate live peer answering questions concurrently
  useEffect(() => {
    if (battleFinished) return;

    const interval = setInterval(() => {
      setPeerScore((prev) => prev + Math.floor(Math.random() * 25));
    }, 4500);

    return () => clearInterval(interval);
  }, [battleFinished]);

  const handleSelectOption = (idx: number) => {
    if (selectedAns !== null) return;
    setSelectedAns(idx);

    const isRight = idx === currentQ.correctOptionIndex;
    if (isRight) {
      setUserScore((prev) => prev + 100);
    }

    setTimeout(() => {
      if (currentQIndex < arenaQuestions.length - 1) {
        setCurrentQIndex((prev) => prev + 1);
        setSelectedAns(null);
      } else {
        setBattleFinished(true);
        try {
          confetti({
            particleCount: 70,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#C6F432", "#0D0F0C"],
          });
        } catch {}
      }
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E2D9]">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500">
            <Swords className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Competitive Multiplayer Telemetry</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0D0F0C] tracking-tight mt-1">
            1v1 Campus Peer Arena
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Head-to-head 5-question speed sprints against students from FAST, NUST, and GIKI.
          </p>
        </div>

        {/* Room Code Badge */}
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-[#E5E2D9] shadow-sm">
          <span className="text-xs font-mono text-gray-400">ROOM:</span>
          <span className="text-sm font-mono font-bold text-[#0D0F0C]">{roomCode}</span>
          <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Live Battle Arena (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* DUAL LIVE PROGRESS BARS (You vs Peer) */}
          <div className="bg-[#0D0F0C] text-white rounded-3xl p-6 border border-[#252B22] shadow-editorial-dark space-y-5">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400 pb-2 border-b border-[#252B22]">
              <span className="flex items-center gap-1.5 text-white font-bold">
                <span className="w-2 h-2 rounded-full bg-[#C6F432]" />
                You: Talha Rehman (FAST-NUCES)
              </span>
              <span className="text-[#C6F432] font-black">{userScore} PTS</span>
            </div>

            {/* Your Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                <span>Progress: {currentQIndex + 1}/5 Qs</span>
                <span>Speed: Fast (+100 max)</span>
              </div>
              <div className="w-full bg-[#1A1E18] h-3 rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-[#C6F432] h-full rounded-full transition-all duration-300"
                  style={{ width: `${((currentQIndex + 1) / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Peer's Bar */}
            <div className="space-y-1 pt-2 border-t border-[#1F241C]">
              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-1.5 text-gray-300">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Peer: Zainab Malik (NUST SEECS)
                </span>
                <span className="text-amber-400 font-black">{peerScore} PTS</span>
              </div>
              <div className="w-full bg-[#1A1E18] h-3 rounded-full overflow-hidden p-0.5">
                <div
                  className="bg-amber-400 h-full rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(100, (peerScore / 300) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Current Arena MCQ Card */}
          {!battleFinished ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E2D9] shadow-editorial space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E2D9]">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#EFECE1] text-[#0D0F0C]">
                    Sprint Q {currentQIndex + 1} of 5
                  </span>
                  <span className="text-xs font-medium text-gray-500">{currentQ.topicName}</span>
                </div>
                <span className="text-xs font-mono text-gray-400">
                  Benchmark: {currentQ.benchmarkSec}s
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0D0F0C] leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedAns === idx;
                  const isRight = idx === currentQ.correctOptionIndex;
                  const isLocked = selectedAns !== null;

                  let style =
                    "w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-all ";

                  if (!isLocked) {
                    style += "bg-[#F7F5EE] border-[#E5E2D9] hover:border-[#0D0F0C] text-[#0D0F0C]";
                  } else if (isRight) {
                    style += "bg-[#C6F432]/30 border-[#84CC16] font-bold text-[#0D0F0C]";
                  } else if (isSelected && !isRight) {
                    style += "bg-red-50 border-red-400 text-red-900";
                  } else {
                    style += "bg-gray-50 border-gray-200 opacity-50";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isLocked}
                      onClick={() => handleSelectOption(idx)}
                      className={style}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-white border border-[#E5E2D9] font-mono text-xs font-bold flex items-center justify-center">
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isLocked && isRight && <CheckCircle2 className="w-5 h-5 text-[#84CC16]" />}
                      {isLocked && isSelected && !isRight && (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-[#E5E2D9] shadow-editorial text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#C6F432] mx-auto flex items-center justify-center font-bold text-2xl text-[#0D0F0C]">
                🏆
              </div>
              <h3 className="text-2xl font-bold text-[#0D0F0C]">
                {userScore >= peerScore ? "Victory! Sprint Complete" : "Good Battle! Peer Won by Pace"}
              </h3>
              <p className="text-xs text-gray-600 max-w-md mx-auto">
                Your final score: <span className="font-mono font-bold">{userScore}</span> • Peer
                score: <span className="font-mono font-bold">{peerScore}</span>. Telemetry saved to
                your cognitive profile.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={() => {
                    setBattleFinished(false);
                    setCurrentQIndex(0);
                    setSelectedAns(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#0D0F0C] text-white font-bold text-xs hover:bg-[#C6F432] hover:text-[#0D0F0C]"
                >
                  Play Another Sprint
                </button>
                <Link
                  href="/dashboard"
                  className="px-5 py-2.5 rounded-full bg-[#EFECE1] text-[#0D0F0C] font-semibold text-xs"
                >
                  Return to Dashboard
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Smart Peer Mentor Match (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#E5E2D9] shadow-editorial space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0D0F0C] uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>Smart Peer Mentor Match</span>
              </div>
              <h3 className="text-base font-bold text-[#0D0F0C] mt-1">
                Top Campus Scorers in Your Weakest Area
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Matched automatically for your flagged topic: <span className="font-semibold text-red-600">Databases & ACID</span>.
              </p>
            </div>

            {/* Mentors List */}
            <div className="space-y-3">
              {MOCK_MENTORS.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#F7F5EE] border border-[#E5E2D9] space-y-2 hover:border-[#0D0F0C] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#0D0F0C] text-[#C6F432] font-mono font-bold text-xs flex items-center justify-center">
                        {m.avatar}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0D0F0C]">{m.name}</div>
                        <div className="text-[10px] text-gray-500">{m.campus}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#84CC16] bg-[#C6F432]/20 px-2 py-0.5 rounded-full">
                      {m.score}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#E5E2D9]">
                    <span className="text-gray-500 truncate max-w-[160px]">
                      {m.masterySubject}
                    </span>
                    <button
                      onClick={() => alert(`Connection request sent to ${m.name} for 1v1 Study Sprint!`)}
                      className="font-bold text-[#0D0F0C] hover:text-[#84CC16] flex items-center gap-1 text-[11px]"
                    >
                      <span>Connect</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/practice"
                className="w-full py-3 rounded-2xl bg-[#0D0F0C] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#C6F432] hover:text-[#0D0F0C] transition-colors shadow-sm"
              >
                <span>Solo Practice Test Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

