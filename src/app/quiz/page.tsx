"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Activity,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { QUESTION_BANK } from "@/data/questions";
import { Question, QuestionTelemetry } from "@/types/nsct";
import { evaluateAttempt } from "@/services/nsctApi";
import { usePulse } from "@/context/PulseContext";

function QuizArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { recordAttemptTelemetry, isStrugglingSimulated } = usePulse();

  const [questions, setQuestions] = useState<Question[]>(() => {
    return QUESTION_BANK.slice(0, 10).map((q) => ({
      ...q,
      subjectName: q.subjectId === "databases" ? "Databases" : q.subjectId === "web-dev" ? "Web Dev" : "Computer Science",
      benchmarkSec: 20,
    }));
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [questionTimeSeconds, setQuestionTimeSeconds] = useState<number>(0);
  const [telemetries, setTelemetries] = useState<Record<string, QuestionTelemetry>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [totalElapsedSeconds, setTotalElapsedSeconds] = useState(0);

  const currentQ = questions[currentIndex];
  const benchmark = currentQ?.benchmarkSec || 20;

  // Pace ratio: 0 to 1 is under benchmark, >1 is hesitated
  const paceRatio = questionTimeSeconds / benchmark;
  const isHesitated = questionTimeSeconds > benchmark;

  // Per-question cognitive pacing timer
  useEffect(() => {
    if (isSubmitted) return;

    const timer = setInterval(() => {
      setQuestionTimeSeconds((prev) => prev + 1);
      setTotalElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isSubmitted]);

  // Keyboard navigation & selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSubmitted) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      if (key === "A") handleAnswer(0);
      else if (key === "B") handleAnswer(1);
      else if (key === "C") handleAnswer(2);
      else if (key === "D") handleAnswer(3);
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, isSubmitted, questionTimeSeconds, currentQ]);

  const handleAnswer = async (optionIdx: number) => {
    if (selectedAnswers[currentQ.id] !== undefined) return; // already locked

    const timeSpent = questionTimeSeconds;
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));

    // Evaluate telemetry via nsctApi wrapper
    const telemetry = await evaluateAttempt(currentQ.id, optionIdx, timeSpent);
    setTelemetries((prev) => ({ ...prev, [currentQ.id]: telemetry }));
    recordAttemptTelemetry(telemetry);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setQuestionTimeSeconds(0); // Reset pace clock for next question
    } else {
      finishExam();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setQuestionTimeSeconds(0);
    }
  };

  const finishExam = () => {
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#C6F432", "#0D0F0C", "#F59E0B"],
      });
    } catch {}
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const currentTelemetry = telemetries[currentQ?.id];

  // Pace bar dynamic styling
  let paceBarColor = "bg-[#C6F432]";
  let paceStatusBadge = null;

  if (questionTimeSeconds > benchmark * 1.5) {
    paceBarColor = "bg-[#EF4444]";
    paceStatusBadge = (
      <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-[#EF4444] bg-red-100 px-2 py-0.5 rounded-full animate-pace-warning">
        <AlertTriangle className="w-3 h-3" /> Critical Delay (+{(questionTimeSeconds - benchmark)}s)
      </span>
    );
  } else if (questionTimeSeconds > benchmark) {
    paceBarColor = "bg-[#F59E0B]";
    paceStatusBadge = (
      <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-[#F59E0B] bg-amber-100 px-2 py-0.5 rounded-full animate-pace-warning">
        <Clock className="w-3 h-3" /> Hesitation Detected (+{(questionTimeSeconds - benchmark)}s)
      </span>
    );
  } else {
    paceStatusBadge = (
      <span className="flex items-center gap-1 text-[11px] font-mono font-medium text-gray-500 bg-[#EFECE1] px-2 py-0.5 rounded-full">
        <Zap className="w-3 h-3 text-[#A1D410]" /> Nominal Pace ({questionTimeSeconds}s / {benchmark}s)
      </span>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F7F5EE] pb-16">
      {/* Top Arena Bar */}
      <div className="sticky top-16 z-30 bg-white/95 border-b border-[#E5E2D9] backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#0D0F0C] text-[#C6F432] flex items-center justify-center font-mono font-bold text-xs">
            Q
          </div>
          <div>
            <h1 className="text-sm font-bold text-[#0D0F0C] leading-none">
              Cognitive Exam Arena • HEC NSCT
            </h1>
            <p className="text-[11px] font-mono text-gray-500 mt-0.5">
              Live Latency & Hesitation Telemetry Active
            </p>
          </div>
        </div>

        {/* Total Exam Time */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFECE1] border border-[#E5E2D9] text-xs font-mono font-semibold text-[#0D0F0C]">
          <Clock className="w-3.5 h-3.5 text-gray-600" />
          <span>
            {Math.floor(totalElapsedSeconds / 60)}:
            {String(totalElapsedSeconds % 60).padStart(2, "0")}
          </span>
        </div>

        <button
          onClick={finishExam}
          className="px-4 py-2 rounded-full bg-[#0D0F0C] text-white hover:bg-[#C6F432] hover:text-[#0D0F0C] text-xs font-bold transition-all shadow-sm"
        >
          {isSubmitted ? "View Report" : "Finish Test"}
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Question Panel (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E2D9] shadow-editorial relative overflow-hidden">
              {/* LIVE COGNITIVE PACE PROGRESS BAR */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#EFECE1]">
                <div
                  className={`h-full transition-all duration-300 ${paceBarColor}`}
                  style={{
                    width: `${Math.min(100, (questionTimeSeconds / benchmark) * 100)}%`,
                  }}
                />
              </div>

              {/* Question Header & Pace Status */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E2D9] mb-6 pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-extrabold font-mono text-[#0D0F0C]">
                    {String(currentIndex + 1).padStart(2, "0")}
                    <span className="text-gray-400 text-lg font-normal"> / {questions.length}</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EFECE1] text-[#0D0F0C]">
                    {currentQ?.topicName}
                  </span>
                </div>

                {/* Pace Status Indicator */}
                <div>{paceStatusBadge}</div>
              </div>

              {/* Question Statement */}
              <h2 className="text-lg sm:text-xl font-bold text-[#0D0F0C] leading-relaxed mb-6">
                {currentQ?.question}
              </h2>

              {/* Options Cards */}
              <div className="space-y-3 mb-6">
                {currentQ?.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedAnswers[currentQ.id] === idx;
                  const isLocked = selectedAnswers[currentQ.id] !== undefined;
                  const isThisCorrect = idx === currentQ.correctOptionIndex;

                  let cardStyle =
                    "w-full text-left p-4 rounded-xl border text-sm sm:text-base font-medium flex items-center justify-between transition-all duration-150 ";

                  if (!isLocked) {
                    cardStyle +=
                      "bg-white border-[#E5E2D9] hover:border-[#0D0F0C] hover:bg-[#F7F5EE] text-[#0D0F0C]";
                  } else if (isThisCorrect) {
                    cardStyle +=
                      "bg-[#C6F432]/20 border-[#97C714] text-[#0D0F0C] font-semibold";
                  } else if (isSelected && !isThisCorrect) {
                    cardStyle +=
                      "bg-red-50 border-red-400 text-red-900 font-semibold";
                  } else {
                    cardStyle += "bg-gray-50 border-[#E5E2D9] opacity-60 text-gray-400";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={isLocked}
                      className={cardStyle}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center transition-colors ${
                            isSelected
                              ? isThisCorrect
                                ? "bg-[#0D0F0C] text-[#C6F432]"
                                : "bg-red-500 text-white"
                              : isThisCorrect && isLocked
                              ? "bg-[#0D0F0C] text-[#C6F432]"
                              : "bg-[#EFECE1] text-[#0D0F0C]"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isLocked && (
                        <div>
                          {isThisCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-[#84CC16]" />
                          )}
                          {isSelected && !isThisCorrect && (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Cognitive Telemetry Badge on Answer */}
              {currentTelemetry && (
                <div className="p-4 rounded-xl bg-[#F7F5EE] border border-[#E5E2D9] mb-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                      Cognitive Evaluation:
                    </span>
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        currentTelemetry.status === "MASTERED"
                          ? "bg-[#C6F432]/30 text-[#0D0F0C]"
                          : currentTelemetry.status === "SHAKY_HIGH_RISK"
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-red-100 text-red-900 border border-red-300"
                      }`}
                    >
                      {currentTelemetry.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {currentQ.explanation.whyCorrect}
                  </p>
                </div>
              )}

              {/* Bottom Nav Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E2D9]">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#E5E2D9] bg-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#F7F5EE] flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="text-xs font-mono text-gray-400">
                  Keyboard: <kbd className="bg-[#EFECE1] px-1.5 py-0.5 rounded text-gray-700">A-D</kbd> select, <kbd className="bg-[#EFECE1] px-1.5 py-0.5 rounded text-gray-700">←→</kbd> navigate
                </div>

                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0D0F0C] text-white hover:bg-[#C6F432] hover:text-[#0D0F0C] transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span>{currentIndex === questions.length - 1 ? "Finish" : "Next"}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Question Palette (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#E5E2D9] shadow-editorial space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E2D9]">
                <h3 className="font-bold text-sm text-[#0D0F0C]">Question Palette</h3>
                <span className="text-xs font-mono text-gray-500">
                  {answeredCount} / {questions.length} Locked
                </span>
              </div>

              {/* Grid palette */}
              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAns = selectedAnswers[q.id] !== undefined;

                  let style = "bg-[#F7F5EE] text-gray-700 border-[#E5E2D9]";
                  if (isCurrent) {
                    style = "bg-[#0D0F0C] text-white border-[#0D0F0C] ring-2 ring-[#C6F432]";
                  } else if (isAns) {
                    style = "bg-[#C6F432] text-[#0D0F0C] font-bold border-[#97C714]";
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setQuestionTimeSeconds(0);
                      }}
                      className={`h-10 rounded-xl border text-xs font-mono font-bold flex items-center justify-center transition-all ${style}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="space-y-1.5 pt-3 border-t border-[#E5E2D9] text-xs font-mono text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C6F432]" />
                  <span>Answered & Telemetry Stored</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0D0F0C]" />
                  <span>Current Question</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span>Not Yet Attempted</span>
                </div>
              </div>

              {/* Dashboard Link */}
              <Link
                href="/dashboard"
                className="w-full py-3 rounded-xl bg-[#0D0F0C] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#C6F432] hover:text-[#0D0F0C] transition-colors"
              >
                <span>View Dashboard Routine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-sm">Initializing Cognitive Exam Arena...</div>}>
      <QuizArenaContent />
    </Suspense>
  );
}
