"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Flag,
  Share2,
} from "lucide-react";
import { TestSession } from "@/types";
import { getSessionById } from "@/lib/storage";

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;

  const [session, setSession] = useState<TestSession | null>(null);
  const [filter, setFilter] = useState<"all" | "correct" | "incorrect" | "unanswered" | "flagged">("all");

  useEffect(() => {
    if (!sessionId) return;
    const data = getSessionById(sessionId);
    if (data) {
      setSession(data);
    }
  }, [sessionId]);

  if (!session) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <p className="text-gray-500 font-mono text-sm mb-4">Exam review not found or still loading...</p>
        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-full bg-black text-white dark:bg-[#BEF264] dark:text-black font-semibold text-xs"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const { correct, incorrect, unanswered, percentage } = session.score;
  const total = session.questions.length;

  // Filter questions based on filter pill
  const filteredQuestions = session.questions.filter((q) => {
    const userAns = session.userAnswers[q.id];
    const isAns = userAns !== undefined && userAns !== null;
    const isCorr = isAns && userAns === q.correctOptionIndex;
    const isFlag = session.flaggedQuestionIds.includes(q.id);

    if (filter === "correct") return isCorr;
    if (filter === "incorrect") return isAns && !isCorr;
    if (filter === "unanswered") return !isAns;
    if (filter === "flagged") return isFlag;
    return true;
  });

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${rem}s`;
  };

  // Dynamic feedback headline
  let headline = "A starting point";
  if (percentage >= 80) headline = "Outstanding performance!";
  else if (percentage >= 60) headline = "Good solid effort!";
  else if (percentage >= 40) headline = "Making steady progress";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Top Hero Score Banner matching screenshot */}
      <div className="bg-[#0C0D0E] text-white rounded-3xl p-6 sm:p-10 border border-[#25282E] shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-[#BEF264]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10 relative">
          {/* Left: Headline & Actions */}
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#1E2024] text-gray-300 border border-[#2C2E33]">
              <span>TEST REVIEW</span>
              <span>•</span>
              <span className="text-[#BEF264] font-bold">{session.subjectName}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {headline}
            </h1>

            <p className="text-sm text-[#9CA3AF] max-w-lg leading-relaxed">
              You answered {correct} out of {total} questions correctly ({percentage}%). Review the questions below to see in-depth explanations for why correct options were right and distractors were wrong.
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#BEF264] text-black font-bold text-xs hover:opacity-90 transition-opacity shadow-md"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Practice another set</span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1C20] text-gray-200 border border-[#2A2C32] hover:border-white font-semibold text-xs transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>View Dashboard</span>
              </Link>
            </div>
          </div>

          {/* Right: Circular score summary */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#141518] border border-[#24272D]">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  stroke="#26282E"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  stroke="#BEF264"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - percentage / 100)}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-mono text-white">
                  {percentage}%
                </span>
                <span className="text-[10px] text-gray-400 font-mono">accuracy</span>
              </div>
            </div>

            <div className="text-xs text-gray-400 font-mono mt-3 text-center">
              Time spent: {formatDuration(session.timeSpentSeconds || 0)}
            </div>
          </div>
        </div>

        {/* Stats summary row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#1F2127] text-center">
          <div>
            <div className="text-xl font-bold font-mono text-[#84CC16]">{correct}</div>
            <div className="text-[11px] text-gray-400">Correct answers</div>
          </div>
          <div>
            <div className="text-xl font-bold font-mono text-red-400">{incorrect}</div>
            <div className="text-[11px] text-gray-400">Incorrect answers</div>
          </div>
          <div>
            <div className="text-xl font-bold font-mono text-gray-400">{unanswered}</div>
            <div className="text-[11px] text-gray-400">Unanswered</div>
          </div>
          <div>
            <div className="text-xl font-bold font-mono text-amber-400">
              {session.flaggedQuestionIds.length}
            </div>
            <div className="text-[11px] text-gray-400">Flagged questions</div>
          </div>
        </div>
      </div>

      {/* Filter Chips Bar */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: "all", label: `All (${total})` },
            { id: "incorrect", label: `Incorrect (${incorrect})` },
            { id: "unanswered", label: `Unanswered (${unanswered})` },
            { id: "correct", label: `Correct (${correct})` },
            { id: "flagged", label: `Flagged (${session.flaggedQuestionIds.length})` },
          ].map((item) => {
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id as typeof filter)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? "bg-[#141517] text-white dark:bg-[#BEF264] dark:text-black border-black dark:border-[#BEF264] shadow-sm"
                    : "bg-white dark:bg-[#161719] text-[#555] dark:text-[#AAA] border-[#E5E1D7] dark:border-[#27292D] hover:border-black"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-gray-400">
          Showing {filteredQuestions.length} of {total} questions
        </span>
      </div>

      {/* Comprehensive Question Breakdown List */}
      <div className="space-y-6">
        {filteredQuestions.map((q, idx) => {
          const userAns = session.userAnswers[q.id];
          const isAns = userAns !== undefined && userAns !== null;
          const isCorrectAns = isAns && userAns === q.correctOptionIndex;
          const isFlagged = session.flaggedQuestionIds.includes(q.id);

          return (
            <div
              key={q.id}
              className="rounded-3xl bg-white dark:bg-[#161719] border border-[#E7E4DC] dark:border-[#27292D] p-6 sm:p-8 shadow-sm space-y-6 transition-all"
            >
              {/* Question Top Info */}
              <div className="flex items-center justify-between pb-3 border-b border-[#F0ECE1] dark:border-[#24262B]">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#FAF8F5] dark:bg-[#202226] font-mono text-xs font-bold flex items-center justify-center text-[#141517] dark:text-white border border-[#E6E2D8] dark:border-[#333]">
                    {String(session.questions.findIndex((item) => item.id === q.id) + 1).padStart(2, "0")}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF8F5] dark:bg-[#202226] text-[#444] dark:text-[#AAA] border border-[#E6E2D8] dark:border-[#333]">
                    {q.topicName}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono text-gray-500 bg-[#FAF8F5] dark:bg-[#202226]">
                    {q.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {isFlagged && (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-amber-500 font-semibold bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-full">
                      <Flag className="w-3 h-3 fill-amber-500" /> Flagged
                    </span>
                  )}
                  {isCorrectAns ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-[#4D7C0F] dark:text-[#BEF264] bg-[#BEF264]/20 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-[#84CC16]" /> Correct
                    </span>
                  ) : isAns ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950/40 px-3 py-1 rounded-full">
                      <XCircle className="w-4 h-4 text-red-500" /> Incorrect
                    </span>
                  ) : (
                    <span className="text-xs font-mono text-gray-400 bg-gray-100 dark:bg-[#25282E] px-3 py-1 rounded-full">
                      Unanswered
                    </span>
                  )}
                </div>
              </div>

              {/* Question Statement */}
              <h3 className="text-base sm:text-lg font-bold text-[#141517] dark:text-[#F2F4F7] leading-snug">
                {q.question}
              </h3>

              {/* Code Snippet if any */}
              {q.codeSnippet && (
                <pre className="p-4 rounded-2xl bg-[#0C0D0E] text-[#BEF264] font-mono text-xs overflow-x-auto border border-[#27292D]">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              {/* Options */}
              <div className="space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isThisCorrect = optIdx === q.correctOptionIndex;
                  const isUserSelection = userAns === optIdx;

                  let optCardStyle =
                    "p-3.5 rounded-2xl border text-xs sm:text-sm flex items-center justify-between ";

                  if (isThisCorrect) {
                    optCardStyle +=
                      "bg-[#BEF264]/20 border-[#84CC16] text-[#141517] dark:text-white font-semibold";
                  } else if (isUserSelection && !isThisCorrect) {
                    optCardStyle +=
                      "bg-red-50 dark:bg-red-950/30 border-red-400 text-red-900 dark:text-red-200 font-semibold";
                  } else {
                    optCardStyle +=
                      "bg-[#FAF8F5] dark:bg-[#191B1E] border-[#E8E4DA] dark:border-[#27292E] text-gray-500";
                  }

                  return (
                    <div key={optIdx} className={optCardStyle}>
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                            isThisCorrect
                              ? "bg-[#84CC16] text-black"
                              : isUserSelection
                              ? "bg-red-500 text-white"
                              : "bg-[#EAE6DD] dark:bg-[#25282E] text-gray-500"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </div>

                      <div className="text-xs font-mono">
                        {isThisCorrect && (
                          <span className="text-[#4D7C0F] dark:text-[#BEF264] font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4 text-[#84CC16]" /> Correct answer
                          </span>
                        )}
                        {isUserSelection && !isThisCorrect && (
                          <span className="text-red-600 dark:text-red-400 font-bold flex items-center gap-1">
                            <XCircle className="w-4 h-4 text-red-500" /> Your choice
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Explanations Box (Why Right + Why Distractors Wrong) */}
              <div className="rounded-2xl p-5 bg-[#FAF8F5] dark:bg-[#1A1C20] border border-[#E7E4DC] dark:border-[#292B30] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#141517] dark:text-[#BEF264]">
                  <HelpCircle className="w-4 h-4 text-[#84CC16]" />
                  <span>Comprehensive Answer Analysis</span>
                </div>

                {/* Why Correct */}
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                    Why Option {String.fromCharCode(65 + q.correctOptionIndex)} is correct:
                  </div>
                  <p className="text-xs sm:text-sm text-[#333] dark:text-[#CCC] leading-relaxed">
                    {q.explanation.whyCorrect}
                  </p>
                </div>

                {/* Why Distractors are Wrong */}
                {q.explanation.whyIncorrect && (
                  <div className="pt-3 border-t border-[#EAE6DD] dark:border-[#26282E] space-y-2">
                    <div className="text-xs font-semibold text-gray-500">
                      Why other options are incorrect:
                    </div>
                    <div className="space-y-1.5">
                      {Object.entries(q.explanation.whyIncorrect).map(([key, val]) => (
                        <p key={key} className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                          • {val}
                        </p>
                      ))}
                    </div>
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
