"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Sliders, ArrowRight, ShieldCheck, Clock, Award, Layers } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { PracticeDifficulty } from "@/types/nsct";

export default function PracticeBuilderPage() {
  const router = useRouter();

  const [selectedSubjectId, setSelectedSubjectId] = useState<string | "all">("all");
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>("Mixed");
  const [questionCount, setQuestionCount] = useState<10 | 20 | 50 | 100>(20);

  const isAllSubjects = selectedSubjectId === "all";
  const currentSubjectObj = OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === selectedSubjectId);

  let formatLabel = "";
  let durationStr = "";
  if (isAllSubjects) {
    if (questionCount === 10) {
      formatLabel = "Quick Diagnostic Drill";
      durationStr = "Untimed / 10:00 Pace";
    } else if (questionCount === 20) {
      formatLabel = "Weighted Mock Exam";
      durationStr = "20:00 Timed";
    } else if (questionCount === 50) {
      formatLabel = "Half-Length Simulation";
      durationStr = "50:00 Timed";
    } else {
      formatLabel = "Full 100-Q Official Paper";
      durationStr = "100:00 Timed";
    }
  } else {
    formatLabel = `${currentSubjectObj?.name || "Subject Practice"}`;
    durationStr = `${questionCount} Questions (${questionCount}:00)`;
  }

  const handleStartPractice = () => {
    router.push(
      `/quiz?subject=${selectedSubjectId}&difficulty=${difficulty}&count=${questionCount}`
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Title */}
      <div className="mb-8 space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-muted flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-lime" />
          <span>OFFICIAL BLUEPRINT TEST BUILDER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-primary">
          Build your <span className="marker-highlight">set</span>
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-xl">
          Pick a subject or sit an authentic weighted mock. Track 60-second item pacing with live cognitive alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Steps 1, 2, 3 */}
        <div className="lg:col-span-8 space-y-8">
          {/* STEP 1: SUBJECT OR WEIGHTED FULL MOCK */}
          <div className="bg-surface rounded-2xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="text-lg font-bold text-primary">
                Mode &amp; Subject Selection
              </h2>
            </div>

            {/* "Full Weighted Mock (Matches Real NSCT)" featured button */}
            <button
              type="button"
              onClick={() => setSelectedSubjectId("all")}
              className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isAllSubjects
                  ? "bg-lime/15 border-lime text-primary"
                  : "bg-canvas border-subtle hover:border-primary"
                }`}
            >
              <div>
                <div className="flex items-center gap-2 font-bold text-base">
                  <span>Full Weighted Mock (Matches Real NSCT)</span>
                  {isAllSubjects && <Check className="w-4 h-4 text-lime" />}
                </div>
                <div className="text-xs text-muted mt-0.5">
                  Automatically pulls questions proportional to all 10 official HEC NSCT competency weightages.
                </div>
              </div>

              {/* Multi-segment mini visual bar */}
              <div className="flex h-3 w-40 rounded-full overflow-hidden bg-elevated/20 p-0.5 gap-0.5 shrink-0">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {OFFICIAL_NSCT_SYLLABUS.map((sub) => {
                const isSelected = selectedSubjectId === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${isSelected
                        ? "bg-elevated text-elevated border-elevated font-semibold shadow-sm"
                        : "bg-canvas border-subtle hover:border-muted text-primary"
                      }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-surface text-primary border border-subtle"
                          }`}
                      >
                        {sub.code}
                      </span>
                      <span className="text-xs sm:text-sm truncate">{sub.name}</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-75 shrink-0 ml-1">
                      {sub.weightage}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: DIFFICULTY */}
          <div className="bg-surface rounded-2xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="text-lg font-bold text-primary">
                Difficulty Level
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(["Mixed", "Easy", "Moderate", "Difficult"] as PracticeDifficulty[]).map((level) => {
                const isSelected = difficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`py-3 px-4 rounded-xl border text-center text-xs sm:text-sm font-semibold transition-all ${isSelected
                        ? "bg-elevated text-elevated border-elevated shadow-sm"
                        : "bg-canvas border-subtle hover:border-muted text-primary"
                      }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-muted">
              {difficulty === "Mixed"
                ? "Official exam ratio: 35% Easy, 50% Moderate, 15% Difficult."
                : `Targeted practice strictly restricted to ${difficulty} competency items.`}
            </p>
          </div>

          {/* STEP 3: QUESTION COUNT */}
          <div className="bg-surface rounded-2xl p-6 sm:p-7 border border-subtle shadow-editorial space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-elevated text-elevated font-mono text-xs font-bold flex items-center justify-center">
                3
              </span>
              <h2 className="text-lg font-bold text-primary">
                Question Length &amp; Pacing
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { count: 10, label: "10 Qs", sub: "Quick Drill" },
                { count: 20, label: "20 Qs", sub: "20:00 Timed" },
                { count: 50, label: "50 Qs", sub: "50:00 Timed" },
                { count: 100, label: "100 Qs", sub: "100:00 Full Exam" },
              ].map((item) => {
                const isSelected = questionCount === item.count;
                return (
                  <button
                    key={item.count}
                    type="button"
                    onClick={() => setQuestionCount(item.count as 10 | 20 | 50 | 100)}
                    className={`p-3.5 rounded-xl border text-center transition-all ${isSelected
                        ? "bg-elevated text-elevated border-elevated shadow-sm"
                        : "bg-canvas border-subtle hover:border-muted text-primary"
                      }`}
                  >
                    <div className="text-base sm:text-lg font-black font-mono">{item.label}</div>
                    <div className="text-[11px] opacity-75">{item.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Summary Card (Obsidian #0D0F0C) matching mockup #9 */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-elevated text-elevated rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial-dark space-y-6">
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted">
                YOUR SET
              </div>
              <div className="text-3xl sm:text-4xl font-black font-mono text-elevated">
                {questionCount} <span className="text-base font-sans font-bold text-muted">questions</span>
              </div>
            </div>

            {/* Spec rows */}
            <div className="space-y-3 border-t border-subtle pt-4 text-xs font-medium">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subject</span>
                <span className="font-bold text-elevated text-right">
                  {isAllSubjects ? "All 10 Weighted Subjects" : currentSubjectObj?.name}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Difficulty</span>
                <span className="font-mono text-elevated">{difficulty}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Share of paper</span>
                <span className="font-mono text-elevated">
                  {isAllSubjects ? "100% of Exam Blueprint" : `${currentSubjectObj?.weightage}% Weightage`}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Format</span>
                <span className="font-mono text-lime font-bold">{durationStr}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted">Target Pace</span>
                <span className="font-mono text-elevated">60 sec / MCQ</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleStartPractice}
              className="w-full py-4 rounded-2xl bg-lime text-elevated font-extrabold text-sm hover:opacity-95 transition-opacity shadow-lime-glow flex items-center justify-center gap-2"
            >
              <span>Start practice →</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted text-center pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-lime" />
              <span>Real-time cognitive pace calibration enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
