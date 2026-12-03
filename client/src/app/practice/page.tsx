"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Sliders, ArrowRight, LogIn, Sparkles } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS, TOTAL_OFFICIAL_QUESTIONS } from "@/data/nsctSyllabus";
import { PracticeDifficulty } from "@/types/nsct";
import { usePulse } from "@/context/PulseContext";

export default function PracticeBuilderPage() {
  const router = useRouter();
  const { user, loginDemoStudent, testHistory } = usePulse();

  const [selectedSubjectId, setSelectedSubjectId] = useState<string | "all">("prog-fund");
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>("Mixed");
  const [questionCount, setQuestionCount] = useState<10 | 20 | 50 | 100 | 200>(20);

  const isAllSubjects = selectedSubjectId === "all";
  const currentSubjectObj = OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === selectedSubjectId);

  const difficultyDescriptions: Record<PracticeDifficulty, string> = {
    Mixed: "All levels, as they come.",
    Easy: "Core definitions and direct concepts.",
    Moderate: "Standard exam-level problem solving.",
    Difficult: "Edge cases, multi-step code analysis.",
  };

  const handleStartPractice = () => {
    if (!user) {
      loginDemoStudent();
    }
    router.push(
      `/quiz?subject=${selectedSubjectId}&difficulty=${difficulty}&count=${questionCount}`
    );
  };

  const totalCompletedQuestions = testHistory.reduce((sum, t) => {
    if (isAllSubjects) return sum + (t.correctCount + t.incorrectCount);
    if (t.config?.subjectId === selectedSubjectId) return sum + (t.correctCount + t.incorrectCount);
    return sum;
  }, 0);

  const availableQuestions = isAllSubjects ? TOTAL_OFFICIAL_QUESTIONS : (currentSubjectObj?.totalCount || 300);
  const completedPct = availableQuestions > 0 ? Math.min(100, Math.round((totalCompletedQuestions / availableQuestions) * 100)) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Top Header */}
      <div className="mb-8 space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-muted flex items-center gap-2 font-bold">
          <Sliders className="w-3.5 h-3.5 text-lime" />
          <span>OFFICIAL HEC NSCT BLUEPRINT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-primary">
          Build your <span className="marker-highlight">set</span>
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl">
          Pick a subject or sit an authentic weighted mock. Track 60-second item pacing with live cognitive alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3 Steps */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: SUBJECT SELECTION */}
          <div className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="text-base sm:text-lg font-bold text-primary">
                Choose Subject
              </h2>
            </div>

            {/* "All Weighted Subjects" button */}
            <button
              type="button"
              onClick={() => setSelectedSubjectId("all")}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isAllSubjects
                  ? "bg-lime/15 border-lime text-primary shadow-sm"
                  : "bg-canvas/50 border-subtle hover:border-primary"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                  <span>All Weighted Subjects (Matches Real NSCT)</span>
                  {isAllSubjects && <Check className="w-4 h-4 text-lime" />}
                </div>
                <div className="text-xs text-muted mt-0.5">
                  Proportionally sampled from all 10 official HEC NSCT competency weightages.
                </div>
              </div>

              {/* Segmented mini visual bar */}
              <div className="flex h-3 w-36 rounded-full overflow-hidden bg-elevated/20 p-0.5 gap-0.5 shrink-0">
                <div className="bg-lime h-full rounded-sm" style={{ width: "20%" }} />
                <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#3F6212] h-full rounded-sm" style={{ width: "5%" }} />
                <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-lime h-full rounded-sm" style={{ width: "5%" }} />
              </div>
            </button>

            {/* Individual Subjects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {OFFICIAL_NSCT_SYLLABUS.map((sub) => {
                const isSelected = selectedSubjectId === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all hover:scale-[1.02] hover:shadow-md ${
                      isSelected
                        ? "bg-elevated text-elevated border-elevated font-semibold shadow-md ring-1 ring-lime/50"
                        : "bg-canvas/50 border-subtle hover:border-muted hover:bg-surface text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-lime text-lime-dark"
                            : "bg-surface text-primary border border-subtle"
                        }`}
                      >
                        {sub.code}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold truncate ${isSelected ? "!text-[#F7F5EE] font-bold" : "text-primary"}`}>
                        {sub.name}
                      </span>
                    </div>
                    <span className={`font-mono text-[11px] shrink-0 ml-1 ${isSelected ? "!text-[#F7F5EE] opacity-90" : "opacity-75 text-muted"}`}>
                      {sub.weightage}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: DIFFICULTY (Segmented Bar matching Video) */}
          <div className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="text-base sm:text-lg font-bold text-primary">
                Difficulty
              </h2>
            </div>

            {/* Single continuous segmented container matching video */}
            <div className="bg-canvas p-1 rounded-2xl border border-subtle flex items-center gap-1">
              {(["Mixed", "Easy", "Moderate", "Difficult"] as PracticeDifficulty[]).map((level) => {
                const isSelected = difficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`flex-1 py-2.5 text-center text-xs sm:text-sm font-semibold rounded-xl transition-all ${
                      isSelected
                        ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                        : "text-muted hover:text-primary"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-muted pt-1">
              {difficultyDescriptions[difficulty]}
            </p>
          </div>

          {/* STEP 3: QUESTIONS (Segmented Bar matching Video) */}
          <div className="bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                3
              </span>
              <h2 className="text-base sm:text-lg font-bold text-primary">
                Questions
              </h2>
            </div>

            {/* Single continuous segmented container matching video */}
            <div className="bg-canvas p-1 rounded-2xl border border-subtle flex items-center gap-1">
              {[
                { count: 10, label: "10", sub: "untimed" },
                { count: 20, label: "20", sub: "untimed" },
                { count: 50, label: "50", sub: "untimed" },
                { count: 100, label: "100", sub: "untimed" },
                { count: 200, label: "200", sub: "full mock" },
              ].map((item) => {
                const isSelected = questionCount === item.count;
                return (
                  <button
                    key={item.count}
                    type="button"
                    onClick={() => setQuestionCount(item.count as 10 | 20 | 50 | 100 | 200)}
                    className={`flex-1 py-2.5 text-center rounded-xl transition-all ${
                      isSelected
                        ? "bg-elevated !text-[#F7F5EE] shadow-sm"
                        : "text-muted hover:text-primary"
                    }`}
                  >
                    <span className={`text-xs sm:text-sm font-bold font-mono block leading-tight ${isSelected ? "!text-[#F7F5EE]" : ""}`}>
                      {item.label}
                    </span>
                    <span className={`text-[10px] opacity-70 block font-sans ${isSelected ? "!text-[#F7F5EE]" : ""}`}>
                      {item.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Summary Card (Obsidian #0D0F0C) matching Video frame_005 */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-elevated text-elevated rounded-3xl p-6 sm:p-7 border border-subtle shadow-2xl space-y-6 relative overflow-hidden">
            {/* Ambient subtle lime glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted font-bold mb-1">
                YOUR SET
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-lime font-mono">
                  {questionCount}
                </span>
                <span className="text-sm font-medium text-elevated">
                  questions
                </span>
              </div>
            </div>

            {/* Details Table matching Video */}
            <div className="space-y-3 text-xs border-y border-subtle/30 py-4">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subject</span>
                <span className="!text-[#F7F5EE] font-semibold text-right truncate max-w-[170px]">
                  {isAllSubjects ? "All Weighted Subjects" : currentSubjectObj?.name}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Level</span>
                <span className="!text-[#F7F5EE] font-semibold">{difficulty}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Share of paper</span>
                <span className="text-lime font-mono font-bold">
                  {isAllSubjects ? "100%" : `${currentSubjectObj?.weightage}%`}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Format</span>
                <span className="!text-[#F7F5EE] font-semibold">
                  {isAllSubjects ? "Full Mock • untimed" : "Subject practice • untimed"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Available</span>
                <span className="font-mono !text-[#F7F5EE]">{availableQuestions} questions</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">You&apos;ve completed</span>
                <span className="font-mono !text-[#F7F5EE]">
                  {totalCompletedQuestions}/{availableQuestions} ({completedPct}%)
                </span>
              </div>
            </div>

            {/* CTA Button: Enforce Login for Guests or Start for Authenticated / Demo */}
            {user ? (
              <button
                onClick={handleStartPractice}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-lime text-lime-dark font-black text-sm hover:opacity-95 hover:scale-[1.02] transition-all shadow-lime-glow group cursor-pointer"
              >
                <span>Start Practice ({questionCount} MCQs) →</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={handleStartPractice}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-lime text-lime-dark font-black text-sm hover:opacity-95 hover:scale-[1.02] transition-all shadow-lime-glow group cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Practice as Demo Student ({questionCount} MCQs) →</span>
                </button>
                <Link
                  href="/login?redirect=/practice"
                  className="block w-full text-center py-2 px-3 rounded-xl bg-canvas/40 border border-subtle/50 text-[11px] font-mono text-muted hover:text-lime hover:border-lime/40 transition-colors cursor-pointer"
                >
                  Or Log In with Real Account →
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
