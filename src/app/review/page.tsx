"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
  Filter,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";

export default function ReviewPage() {
  const { latestTestResult, testHistory } = usePulse();
  const [filter, setFilter] = useState<"all" | "incorrect" | "slow">("all");

  const session = latestTestResult || testHistory[0] || {
    id: "demo-review-01",
    timestamp: Date.now(),
    config: { mode: "subject_specific", subjectId: "databases", difficulty: "Moderate", questionCount: 10 },
    subjectName: "Databases & Core Architecture",
    questions: SAMPLE_NSCT_QUESTIONS.slice(0, 10),
    results: {
      "nsct-ps-01": { questionId: "nsct-ps-01", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 42, isSlow: false, targetSec: 60 },
      "nsct-ps-02": { questionId: "nsct-ps-02", selectedOptionIndex: 1, isCorrect: false, timeSpentSec: 78, isSlow: true, targetSec: 60 },
      "nsct-pf-01": { questionId: "nsct-pf-01", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 35, isSlow: false, targetSec: 60 },
      "nsct-pf-02": { questionId: "nsct-pf-02", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 28, isSlow: false, targetSec: 60 },
      "nsct-dsa-01": { questionId: "nsct-dsa-01", selectedOptionIndex: 1, isCorrect: false, timeSpentSec: 65, isSlow: true, targetSec: 60 },
      "nsct-dsa-02": { questionId: "nsct-dsa-02", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 52, isSlow: false, targetSec: 60 },
      "nsct-se-01": { questionId: "nsct-se-01", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 30, isSlow: false, targetSec: 60 },
      "nsct-se-02": { questionId: "nsct-se-02", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 25, isSlow: false, targetSec: 60 },
      "nsct-db-01": { questionId: "nsct-db-01", selectedOptionIndex: 1, isCorrect: false, timeSpentSec: 85, isSlow: true, targetSec: 60 },
      "nsct-db-02": { questionId: "nsct-db-02", selectedOptionIndex: 0, isCorrect: true, timeSpentSec: 55, isSlow: false, targetSec: 60 },
    },
    totalQuestions: 10,
    correctCount: 7,
    incorrectCount: 3,
    accuracy: 70,
    totalTimeSec: 495,
    avgTimeSec: 49,
  };

  const filteredQuestions = session.questions.filter((q) => {
    const res = session.results[q.id];
    if (filter === "incorrect") return res && !res.isCorrect;
    if (filter === "slow") return res && res.isSlow;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Top Hero Score Banner matching Obsidian style */}
      <div className="bg-elevated text-elevated rounded-3xl p-6 sm:p-10 border border-subtle shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10 relative">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface/20 text-muted border border-subtle">
              <span>TEST REVIEW</span>
              <span>•</span>
              <span className="text-lime font-bold">{session.subjectName}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-elevated">
              {session.accuracy >= 70 ? "Solid exam performance!" : "Diagnostic complete — Revise weak areas."}
            </h1>

            <p className="text-sm text-muted max-w-lg leading-relaxed">
              Every question is analyzed with detailed conceptual explanations detailing why the correct option is right and why distractors are invalid.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/dashboard"
                className="px-5 py-2.5 rounded-full bg-lime text-elevated font-extrabold text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Go to Dashboard</span>
              </Link>
              <Link
                href="/practice"
                className="px-5 py-2.5 rounded-full bg-surface text-primary border border-subtle hover:border-primary text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake / New Set</span>
              </Link>
            </div>
          </div>

          {/* Circular accuracy indicator */}
          <div className="md:col-span-4 flex items-center justify-center p-6 rounded-2xl bg-canvas/10 border border-subtle/50">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="44" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" />
                <circle
                  cx="56"
                  cy="56"
                  r="44"
                  stroke={session.accuracy >= 60 ? "#C6F432" : "#EF4444"}
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 44}
                  strokeDashoffset={2 * Math.PI * 44 * (1 - session.accuracy / 100)}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black font-mono text-elevated">{session.accuracy}%</span>
                <span className="text-[10px] font-mono text-muted">Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs matching mockup */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-primary">Item-by-Item Review</h2>
          <p className="text-xs text-muted">
            Inspect correct logic and latency diagnostics for each analytical question.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-full bg-surface border border-subtle shadow-sm self-start sm:self-auto">
          <button
            onClick={() => setFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filter === "all" ? "bg-elevated text-elevated shadow-sm" : "text-muted hover:text-primary"
            }`}
          >
            All ({session.questions.length})
          </button>
          <button
            onClick={() => setFilter("incorrect")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filter === "incorrect" ? "bg-elevated text-elevated shadow-sm" : "text-muted hover:text-primary"
            }`}
          >
            Incorrect ({session.incorrectCount})
          </button>
          <button
            onClick={() => setFilter("slow")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filter === "slow" ? "bg-elevated text-elevated shadow-sm" : "text-muted hover:text-primary"
            }`}
          >
            Slow &gt;60s ({Object.values(session.results).filter((r) => r.isSlow).length})
          </button>
        </div>
      </div>

      {/* Questions Review List */}
      <div className="space-y-6">
        {filteredQuestions.map((q, idx) => {
          const res = session.results[q.id];
          const userChoice = res ? res.selectedOptionIndex : null;
          const isCorrect = res ? res.isCorrect : false;
          const timeSpent = res ? res.timeSpentSec : 45;
          const isSlow = res ? res.isSlow : false;

          return (
            <div
              key={q.id}
              className="bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-5"
            >
              {/* Card Header: Question Number, Badges, Time */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-subtle">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-canvas border border-subtle font-mono font-bold text-xs flex items-center justify-center text-primary">
                    {(idx + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold text-primary">{q.subjectName}</span>
                  <span className="text-xs text-muted font-mono">• {q.topicName}</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Time taken badge */}
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                      isSlow ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-canvas text-muted border border-subtle"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{timeSpent}s</span>
                    {isSlow && <span className="text-[10px] uppercase tracking-wider">(Slow)</span>}
                  </span>

                  {/* Correct / Incorrect badge */}
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-lime/20 text-primary border border-lime/40">
                      <CheckCircle2 className="w-3.5 h-3.5 text-lime" />
                      <span>Correct</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-900 border border-red-300">
                      <XCircle className="w-3.5 h-3.5 text-red-600" />
                      <span>Incorrect</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Question Statement */}
              <h3 className="text-base font-bold text-primary leading-snug">{q.question}</h3>

              {q.codeSnippet && (
                <pre className="p-3.5 rounded-xl bg-elevated text-lime font-mono text-xs overflow-x-auto border border-subtle">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              {/* Options Breakdown */}
              <div className="space-y-2 pt-1">
                {q.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isRight = optIdx === q.correctOptionIndex;
                  const isUserSelection = optIdx === userChoice;

                  let optClass = "p-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between ";

                  if (isRight) {
                    optClass += "bg-lime/20 border-lime font-bold text-primary";
                  } else if (isUserSelection && !isRight) {
                    optClass += "bg-red-50 border-red-400 text-red-900 font-semibold";
                  } else {
                    optClass += "bg-canvas border-subtle text-muted opacity-80";
                  }

                  return (
                    <div key={optIdx} className={optClass}>
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                            isRight
                              ? "bg-lime text-elevated"
                              : isUserSelection
                              ? "bg-red-600 text-white"
                              : "bg-surface border border-subtle text-muted"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {isRight && (
                        <span className="text-[11px] font-mono font-bold text-primary flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-lime" />
                          <span>Correct Answer</span>
                        </span>
                      )}
                      {isUserSelection && !isRight && (
                        <span className="text-[11px] font-mono font-bold text-red-600 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Your Choice</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Conceptual Explanation Box */}
              <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-primary uppercase">
                  <BookOpen className="w-3.5 h-3.5 text-lime" />
                  <span>Conceptual Explanation</span>
                </div>
                <p className="text-xs text-primary leading-relaxed">{q.explanation.whyCorrect}</p>

                {q.explanation.whyIncorrect && (
                  <div className="pt-2 border-t border-subtle space-y-1">
                    <div className="text-[10px] font-mono uppercase text-muted">Why other options are wrong:</div>
                    <ul className="space-y-1 text-xs text-muted">
                      {Object.entries(q.explanation.whyIncorrect).map(([key, reason]) => (
                        <li key={key}>
                          <span className="font-mono font-bold text-primary">Option {String.fromCharCode(65 + Number(key))}: </span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
