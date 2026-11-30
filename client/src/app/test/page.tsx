"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  X,
} from "lucide-react";
import { TestSession } from "@/types";
import { getSessionById, saveTestSession } from "@/lib/storage";

function TestEngineContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");

  const [session, setSession] = useState<TestSession | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState(false);

  // Load session from storage or route back if invalid
  useEffect(() => {
    if (!sessionId) {
      router.push("/practice");
      return;
    }
    const existing = getSessionById(sessionId);
    if (!existing) {
      router.push("/practice");
      return;
    }
    setSession(existing);

    // If timed, compute remaining time
    if (existing.durationMinutes > 0) {
      const totalSeconds = existing.durationMinutes * 60;
      const initialRemaining = Math.max(0, totalSeconds - (existing.timeSpentSeconds || 0));
      setSecondsRemaining(initialRemaining);
    } else {
      setElapsedSeconds(existing.timeSpentSeconds || 0);
    }
  }, [sessionId, router]);

  // Handle countdown timer
  useEffect(() => {
    if (!session || session.isCompleted) return;

    const timer = setInterval(() => {
      if (session.durationMinutes > 0) {
        setSecondsRemaining((prev) => {
          if (prev === null) return null;
          if (prev <= 1) {
            clearInterval(timer);
            // Auto submit when time runs out
            handleSubmitExam(true);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setElapsedSeconds((prev) => prev + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [session]);

  // Keyboard navigation & answer keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if modal open or target is input
      if (showSubmitModal) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      if (key === "A") handleSelectOption(0);
      else if (key === "B") handleSelectOption(1);
      else if (key === "C") handleSelectOption(2);
      else if (key === "D") handleSelectOption(3);
      else if (e.key === "ArrowLeft") handlePrevQuestion();
      else if (e.key === "ArrowRight") handleNextQuestion();
      else if (key === "F") handleToggleFlag();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, session, showSubmitModal]);

  if (!session) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-sm font-mono text-gray-500">
        Loading test session...
      </div>
    );
  }

  const currentQ = session.questions[currentIndex];
  const totalQuestions = session.questions.length;
  const currentAnswer = session.userAnswers[currentQ?.id];
  const isFlagged = session.flaggedQuestionIds.includes(currentQ?.id);

  const answeredCount = Object.values(session.userAnswers).filter((v) => v !== null && v !== undefined).length;
  const unansweredCount = totalQuestions - answeredCount;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQ || session.isCompleted) return;
    const updatedAnswers = {
      ...session.userAnswers,
      [currentQ.id]: optionIndex,
    };
    const updatedSession = {
      ...session,
      userAnswers: updatedAnswers,
    };
    setSession(updatedSession);
    saveTestSession(updatedSession);
  };

  const handleToggleFlag = () => {
    if (!currentQ) return;
    const isCurrentlyFlagged = session.flaggedQuestionIds.includes(currentQ.id);
    const updatedFlags = isCurrentlyFlagged
      ? session.flaggedQuestionIds.filter((id) => id !== currentQ.id)
      : [...session.flaggedQuestionIds, currentQ.id];

    const updatedSession = {
      ...session,
      flaggedQuestionIds: updatedFlags,
    };
    setSession(updatedSession);
    saveTestSession(updatedSession);
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleNextQuestion = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handleSubmitExam = (autoTimeout = false) => {
    if (!session) return;

    // Calculate score
    let correct = 0;
    let incorrect = 0;

    session.questions.forEach((q) => {
      const ans = session.userAnswers[q.id];
      if (ans !== undefined && ans !== null) {
        if (ans === q.correctOptionIndex) {
          correct++;
        } else {
          incorrect++;
        }
      }
    });

    const totalAnswered = correct + incorrect;
    const unanswered = totalQuestions - totalAnswered;
    const percentage = Math.round((correct / totalQuestions) * 100);

    const timeSpent =
      session.durationMinutes > 0
        ? session.durationMinutes * 60 - (secondsRemaining || 0)
        : elapsedSeconds;

    const completedSession: TestSession = {
      ...session,
      isCompleted: true,
      timeSpentSeconds: timeSpent,
      score: {
        correct,
        incorrect,
        unanswered,
        percentage,
      },
    };

    saveTestSession(completedSession);

    // Fire celebratory confetti if scored >= 50%
    if (percentage >= 50) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#BEF264", "#84CC16", "#22C55E", "#FFFFFF"],
        });
      } catch (e) {
        // non-critical
      }
    }

    router.push(`/review/${session.id}`);
  };

  // Timer formatting
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F5] dark:bg-[#0C0D0E] pb-16 transition-colors">
      {/* Top Test Header Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-[#161719]/95 border-b border-[#E7E4DC] dark:border-[#27292D] backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-black text-[#BEF264] flex items-center justify-center font-bold text-xs font-mono">
            {currentQ?.subjectId.slice(0, 2).toUpperCase() || "EX"}
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-[#141517] dark:text-[#F2F4F7] leading-tight">
              {session.subjectName}
            </h1>
            <p className="text-[11px] text-gray-500 font-mono">
              {session.mode === "weighted_mock" ? "Official Weighted Mock" : "Subject Practice"} • {session.difficulty}
            </p>
          </div>
        </div>

        {/* Center: Timer Indicator */}
        <div className="flex items-center gap-2">
          {session.durationMinutes > 0 && secondsRemaining !== null ? (
            <div
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-mono font-bold transition-colors ${
                secondsRemaining < 120
                  ? "bg-red-50 text-red-600 border-red-300 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900 animate-pulse"
                  : "bg-[#FAF8F5] text-[#141517] dark:bg-[#1F2125] dark:text-white border-[#E6E2D8] dark:border-[#333]"
              }`}
            >
              <Clock className="w-4 h-4 text-[#84CC16]" />
              <span>{formatTime(secondsRemaining)}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#1F2125] text-xs font-mono text-gray-500 border border-[#E6E2D8] dark:border-[#333]">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>Untimed • {formatTime(elapsedSeconds)}</span>
            </div>
          )}
        </div>

        {/* Right: Submit Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 rounded-full bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-sm"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Main Examination View */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Question Card (Left 8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-[#161719] rounded-3xl p-6 sm:p-8 border border-[#E7E4DC] dark:border-[#27292D] shadow-sm relative">
              {/* Question Header & Badges */}
              <div className="flex items-center justify-between pb-4 border-b border-[#F0ECE1] dark:border-[#24262B] mb-6">
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-extrabold font-mono text-[#141517] dark:text-white">
                    {String(currentIndex + 1).padStart(2, "0")}
                    <span className="text-gray-400 text-lg font-normal"> / {totalQuestions}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FAF8F5] dark:bg-[#202226] text-[#444] dark:text-[#AAA] border border-[#E6E2D8] dark:border-[#333]">
                    {currentQ?.topicName}
                  </span>
                </div>

                {/* Flag for Review */}
                <button
                  onClick={handleToggleFlag}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    isFlagged
                      ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800"
                      : "bg-[#FAF8F5] text-gray-500 border-[#E6E2D8] dark:bg-[#202226] dark:text-gray-400 dark:border-[#333] hover:text-black dark:hover:text-white"
                  }`}
                  title="Flag question to review before submitting"
                >
                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? "fill-amber-500 text-amber-500" : ""}`} />
                  <span>{isFlagged ? "Flagged" : "Flag"}</span>
                </button>
              </div>

              {/* Question Statement */}
              <h2 className="text-lg sm:text-xl font-bold text-[#141517] dark:text-[#F2F4F7] leading-relaxed mb-6">
                {currentQ?.question}
              </h2>

              {/* Code snippet if any */}
              {currentQ?.codeSnippet && (
                <pre className="p-4 rounded-2xl bg-[#0C0D0E] text-[#BEF264] font-mono text-xs overflow-x-auto mb-6 border border-[#27292D]">
                  <code>{currentQ.codeSnippet}</code>
                </pre>
              )}

              {/* Options List */}
              <div className="space-y-3 mb-6">
                {currentQ?.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = currentAnswer === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-2xl border text-sm sm:text-base font-medium flex items-center justify-between transition-all duration-150 ${
                        isSelected
                          ? "bg-[#EBFCD0] !text-[#0D0F0C] border-[#84CC16] shadow-sm font-semibold dark:bg-[#1A2612] dark:!text-[#F7F5EE] dark:border-[#C6F432] dark:shadow-[0_0_20px_rgba(198,244,50,0.12)]"
                          : "bg-white dark:bg-[#1A1C1F] border-[#E8E4DA] dark:border-[#2C2E33] hover:border-black dark:hover:border-white text-[#333] dark:text-[#CCC]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-7 h-7 rounded-xl font-mono text-xs font-bold flex items-center justify-center transition-colors ${
                            isSelected
                              ? "bg-[#0D0F0C] !text-[#C6F432] dark:bg-[#C6F432] dark:!text-[#0D0F0C] font-black"
                              : "bg-[#FAF8F5] dark:bg-[#25282E] text-gray-600 dark:text-gray-300 border border-[#E5E1D7] dark:border-[#333]"
                          }`}
                        >
                          {letter}
                        </span>
                        <span className={isSelected ? "!text-[#0D0F0C] dark:!text-[#F7F5EE] font-semibold" : ""}>{option}</span>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-[#0D0F0C] text-[#C6F432] dark:bg-[#C6F432] dark:text-[#0D0F0C] shadow-sm"
                            : "border border-gray-300 dark:border-gray-600"
                        }`}
                      >
                        {isSelected && (
                          <CheckCircle className="w-4 h-4" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Answer Status & Navigation row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#F0ECE1] dark:border-[#24262B]">
                <div className="text-xs text-gray-500 font-mono">
                  {currentAnswer !== undefined && currentAnswer !== null ? (
                    <span className="text-[#84CC16] font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Answered (Option {String.fromCharCode(65 + currentAnswer)})
                    </span>
                  ) : (
                    <span>• Not answered yet</span>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <button
                    onClick={handlePrevQuestion}
                    disabled={currentIndex === 0}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#E5E1D7] dark:border-[#2E3035] bg-white dark:bg-[#1A1C1F] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#FAF8F5] dark:hover:bg-[#24262A] flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-sm"
                  >
                    <span>{currentIndex === totalQuestions - 1 ? "Review" : "Next"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Keyboard Shortcuts Hint */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#141517] border border-[#E7E4DC] dark:border-[#222428] text-center text-xs font-mono text-gray-500 flex items-center justify-center gap-2">
              <span>Keys:</span>
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#202226] border border-[#DDD] dark:border-[#333]">A</kbd> - <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#202226] border border-[#DDD] dark:border-[#333]">D</kbd> to answer,
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#202226] border border-[#DDD] dark:border-[#333]">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#202226] border border-[#DDD] dark:border-[#333]">→</kbd> to move,
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#202226] border border-[#DDD] dark:border-[#333]">F</kbd> to flag
            </div>
          </div>

          {/* Right Question Palette Navigator (Right 4 Cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-36 space-y-4">
            <div className="bg-white dark:bg-[#161719] rounded-3xl p-6 border border-[#E7E4DC] dark:border-[#27292D] shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0ECE1] dark:border-[#24262B]">
                <h3 className="font-bold text-sm text-[#141517] dark:text-white">
                  Questions
                </h3>
                <span className="text-xs font-mono text-gray-500">
                  {answeredCount} / {totalQuestions} answered
                </span>
              </div>

              {/* Grid of question number buttons */}
              <div className="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
                {session.questions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAns = session.userAnswers[q.id] !== undefined && session.userAnswers[q.id] !== null;
                  const isFlg = session.flaggedQuestionIds.includes(q.id);

                  let btnStyle = "bg-[#FAF8F5] dark:bg-[#1F2124] text-gray-700 dark:text-gray-300 border-[#E8E4DA] dark:border-[#2C2E33]";
                  if (isCurrent) {
                    btnStyle = "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white ring-2 ring-[#84CC16]";
                  } else if (isFlg) {
                    btnStyle = "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800 font-bold";
                  } else if (isAns) {
                    btnStyle = "bg-[#BEF264]/30 text-[#141517] dark:text-[#BEF264] border-[#84CC16] font-bold";
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-10 rounded-xl border text-xs font-mono font-bold flex items-center justify-center transition-all ${btnStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend matching screenshot */}
              <div className="space-y-1.5 pt-3 border-t border-[#F0ECE1] dark:border-[#24262B] text-xs font-mono">
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16]" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span>Flagged for review</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                  <span>Not yet answered</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-sm bg-black dark:bg-white" />
                  <span>Current question</span>
                </div>
              </div>

              {/* Final Submit Prompt */}
              <button
                onClick={() => setShowSubmitModal(true)}
                className="w-full py-3 rounded-2xl bg-[#0C0D0E] dark:bg-[#BEF264] text-white dark:text-black font-bold text-xs hover:opacity-90 transition-opacity"
              >
                Submit test & view explanations
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#161719] rounded-3xl p-6 sm:p-7 border border-[#E7E4DC] dark:border-[#27292D] shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0ECE1] dark:border-[#24262B]">
              <div className="flex items-center gap-2 font-bold text-lg text-[#141517] dark:text-white">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>Ready to submit?</span>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-black dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#555] dark:text-[#AAA] leading-relaxed">
              You are about to complete your examination. Here is a summary of your test status:
            </p>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#1F2125] border border-[#EAE6DD] dark:border-[#2C2E33]">
                <div className="text-xl font-bold font-mono text-[#84CC16]">
                  {answeredCount}
                </div>
                <div className="text-[10px] text-gray-500 font-mono mt-0.5">Answered</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#1F2125] border border-[#EAE6DD] dark:border-[#2C2E33]">
                <div className="text-xl font-bold font-mono text-gray-400">
                  {unansweredCount}
                </div>
                <div className="text-[10px] text-gray-500 font-mono mt-0.5">Unanswered</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#1F2125] border border-[#EAE6DD] dark:border-[#2C2E33]">
                <div className="text-xl font-bold font-mono text-amber-500">
                  {session.flaggedQuestionIds.length}
                </div>
                <div className="text-[10px] text-gray-500 font-mono mt-0.5">Flagged</div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl border border-amber-200 dark:border-amber-900">
                You still have {unansweredCount} unanswered questions. They will be marked as incorrect.
              </p>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-3 rounded-xl border border-[#DDD] dark:border-[#333] text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#202226]"
              >
                Return to test
              </button>
              <button
                onClick={() => handleSubmitExam(false)}
                className="flex-1 py-3 rounded-xl bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black text-xs font-bold hover:opacity-90 shadow-md"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-mono text-gray-500">Preparing test session...</div>}>
      <TestEngineContent />
    </Suspense>
  );
}
