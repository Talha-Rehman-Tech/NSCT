"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
  Award,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import AiMistakeDryRun from "@/components/ai/AiMistakeDryRun";

export default function ReviewPage() {
  const { latestTestResult, testHistory } = usePulse();
  const [filter, setFilter] = useState<"all" | "incorrect" | "slow" | "correct">("all");

  const session = latestTestResult || testHistory[0] || {
    id: "demo-review-01",
    timestamp: Date.now(),
    config: {
      mode: "subject_specific",
      subjectId: "prog-fund",
      difficulty: "Mixed",
      questionCount: 20,
    },
    subjectName: "Programming Fundamentals",
    questions: SAMPLE_NSCT_QUESTIONS.slice(0, 20),
    results: {
      "nsct-pf-01": {
        questionId: "nsct-pf-01",
        selectedOptionIndex: 0,
        isCorrect: true,
        timeSpentSec: 28,
        isSlow: false,
        targetSec: 60,
      },
      "nsct-pf-02": {
        questionId: "nsct-pf-02",
        selectedOptionIndex: 1,
        isCorrect: false,
        timeSpentSec: 42,
        isSlow: false,
        targetSec: 60,
      },
    },
    totalQuestions: 20,
    correctCount: 14,
    incorrectCount: 6,
    accuracy: 70,
    totalTimeSec: 620,
    avgTimeSec: 31,
  };

  const filteredQuestions = session.questions.filter((q) => {
    const res = session.results[q.id];
    const isAnswered = res !== undefined && res.selectedOptionIndex !== null && res.selectedOptionIndex !== undefined;
    const isCorrect = Boolean(res && res.isCorrect);
    const isSlow = Boolean(res && (res.isSlow || (typeof res.timeSpentSec === "number" && res.timeSpentSec > 60)));

    if (filter === "incorrect") return !isCorrect;
    if (filter === "slow") return isSlow;
    if (filter === "correct") return isCorrect;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      
      {/* Top Header Summary Card matching Video */}
      <div className="bg-elevated text-elevated rounded-3xl p-6 sm:p-9 border border-subtle shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-canvas/15 text-lime border border-subtle/30 font-semibold">
              <span>PRACTICE ATTEMPT REVIEW</span>
              <span>•</span>
              <span>{session.subjectName}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-elevated tracking-tight">
              {session.accuracy >= 70
                ? "Solid performance! Review logic below."
                : "Attempt complete — Review weak areas."}
            </h1>

            <p className="text-xs sm:text-sm text-muted max-w-lg leading-relaxed">
              Every question comes with a breakdown of why the correct answer is valid and what each concept represents.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/dashboard"
                className="px-5 py-2.5 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Go to Dashboard</span>
              </Link>
              <Link
                href="/practice"
                className="px-5 py-2.5 rounded-full bg-surface text-primary border border-subtle hover:border-primary text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake / New Set</span>
              </Link>
            </div>
          </div>

          {/* Accuracy Score Pill */}
          <div className="flex sm:flex-col items-center justify-center p-5 rounded-2xl bg-canvas/10 border border-subtle/40 min-w-[130px] shrink-0 text-center">
            <span className="text-3xl sm:text-4xl font-black font-mono text-lime">
              {session.accuracy}%
            </span>
            <span className="text-xs font-medium text-muted mt-0.5">
              {session.correctCount}/{session.totalQuestions} Correct
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-4 border-b border-subtle pb-4">
        <h2 className="text-base sm:text-lg font-bold text-primary">
          Question Breakdown
        </h2>

        <div className="flex items-center gap-1.5 p-1 rounded-full bg-surface border border-subtle text-xs">
          {(["all", "incorrect", "slow", "correct"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full font-semibold transition-all capitalize ${
                filter === f
                  ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                  : "text-muted hover:text-primary"
              }`}
            >
              {f === "slow" ? "Slow (>60s)" : f}
            </button>
          ))}
        </div>
      </div>

      {/* Item-by-Item Review List matching Video frame_025 & frame_026 */}
      <div className="space-y-6">
        {filteredQuestions.map((q, idx) => {
          const res = session.results[q.id];
          const hasAnswered = res !== undefined && res.selectedOptionIndex !== null && res.selectedOptionIndex !== undefined;
          const isCorrect = Boolean(res && res.isCorrect);
          const selectedIdx = res ? res.selectedOptionIndex : null;
          const isSlow = Boolean(res && (res.isSlow || (typeof res.timeSpentSec === "number" && res.timeSpentSec > 60)));

          return (
            <div
              key={q.id}
              className="bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-5"
            >
              {/* Question Header Row matching Video */}
              <div className="flex items-center justify-between pb-3 border-b border-subtle text-xs">
                <div className="flex items-center gap-2 font-mono font-bold text-primary">
                  <span>Q{idx + 1}</span>
                  <span className="text-muted font-sans font-normal">
                    {q.subjectName || q.topicName}
                  </span>
                </div>

                <div>
                  {isCorrect ? (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#e9fbc7] text-[#0d0f0c] border border-[#a3e635] dark:bg-lime/25 dark:text-elevated">
                      Correct
                    </span>
                  ) : hasAnswered ? (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-200 dark:bg-red-500/20 dark:text-red-400">
                      Incorrect
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-canvas text-muted border border-subtle">
                      Not answered
                    </span>
                  )}
                </div>
              </div>

              {/* Question Statement */}
              <h3 className="text-sm sm:text-base font-semibold text-primary leading-snug">
                {q.question}
              </h3>

              {/* Code Snippet if present */}
              {q.codeSnippet && (
                <pre className="p-4 rounded-2xl bg-elevated text-lime font-mono text-xs overflow-x-auto border border-subtle shadow-inner">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              {/* 4 Options matching Video */}
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isThisCorrect = optIdx === q.correctOptionIndex;
                  const isUserPick = selectedIdx === optIdx;

                  let rowStyle =
                    "w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-all ";

                  if (isThisCorrect) {
                    rowStyle +=
                      "bg-[#e9fbc7] text-[#0d0f0c] border-[#a3e635] font-semibold dark:bg-lime/20 dark:text-elevated dark:border-lime";
                  } else if (isUserPick && !isThisCorrect) {
                    rowStyle +=
                      "bg-red-50 border-red-400 text-red-700 dark:bg-red-500/15 dark:text-red-400";
                  } else {
                    rowStyle +=
                      "bg-canvas/40 border-subtle opacity-70 text-muted";
                  }

                  return (
                    <div key={optIdx} className={rowStyle}>
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-5 h-5 rounded-md text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                            isThisCorrect
                              ? "bg-elevated text-lime dark:bg-lime dark:text-lime-dark"
                              : "bg-surface border border-subtle text-primary"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {/* Badges on right matching Video frame_025 */}
                      {isThisCorrect && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-elevated text-lime uppercase tracking-wider dark:bg-lime dark:text-lime-dark">
                          Correct answer
                        </span>
                      )}
                      {isUserPick && !isThisCorrect && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-600 text-white uppercase tracking-wider">
                          Your choice
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Explanation Box matching Video frame_025 */}
              <div className="p-4 rounded-2xl bg-canvas border border-subtle text-xs leading-relaxed space-y-1">
                <span className="font-bold text-primary font-mono block">
                  Why:
                </span>
                <p className="text-muted">
                  {q.explanation.whyCorrect}
                </p>
              </div>

              {/* AI Mistake Dry-Run: available on every incorrect or slow (>60s) question */}
              {(!isCorrect || isSlow) && (
                <AiMistakeDryRun
                  questionId={q.id}
                  questionText={q.question}
                  selectedOption={
                    selectedIdx !== null && selectedIdx !== undefined
                      ? q.options[selectedIdx]
                      : "Unanswered"
                  }
                  correctOption={q.options[q.correctOptionIndex]}
                  codeSnippet={q.codeSnippet}
                  timeSpentSec={res?.timeSpentSec || 0}
                  isSlow={isSlow}
                  isIncorrect={!isCorrect}
                  subjectName={q.subjectName}
                  topicName={q.topicName}
                />
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
