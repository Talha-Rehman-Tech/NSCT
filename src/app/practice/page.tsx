"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Clock, Sparkles, ArrowRight, Zap, Shield, Sliders } from "lucide-react";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";
import { PracticeDifficulty } from "@/types/nsct";
import { usePulse } from "@/context/PulseContext";

function PracticeBuilderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isStrugglingSimulated } = usePulse();

  const initialSubject = searchParams.get("subject") || "all";
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | "all">(initialSubject);
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>("Mixed");
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [aiCalibrationMode, setAiCalibrationMode] = useState<boolean>(true);

  const isAllSubjects = selectedSubjectId === "all";
  const currentSubjectObj = SYLLABUS_SUBJECTS.find((s) => s.id === selectedSubjectId);

  let formatLabel = "";
  if (isAllSubjects) {
    if (questionCount === 10) formatLabel = "10 Qs Diagnostic • 10:00 Pace";
    else if (questionCount === 20) formatLabel = "20 Qs Timed Mock • 20:00 Pace";
    else if (questionCount === 50) formatLabel = "50 Qs Weighted • 50:00 Pace";
    else formatLabel = "100 Qs Full Exam • 1:40:00 Time";
  } else {
    formatLabel = `${currentSubjectObj?.name || "Subject"} • ${questionCount} Questions`;
  }

  const handleStartPractice = () => {
    router.push(
      `/quiz?subject=${selectedSubjectId}&difficulty=${difficulty}&count=${questionCount}&aiMode=${aiCalibrationMode}`
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Title */}
      <div className="mb-8 space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-gray-500 flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-[#84CC16]" />
          <span>ADAPTIVE TEST BUILDER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0D0F0C]">
          Build your <span className="marker-highlight">set</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-xl">
          Pick a subject, a level, and a length. Cognitive Telemetry measures hesitation in milliseconds to calibrate your 7-day study routine.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Steps 1, 2, 3 */}
        <div className="lg:col-span-8 space-y-8">
          {/* STEP 1: SUBJECT SELECTION */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E2D9] shadow-editorial space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#0D0F0C] text-white font-mono text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="text-lg font-bold text-[#0D0F0C]">
                Choose Subject
              </h2>
            </div>

            {/* "All Weighted Subjects" featured option */}
            <button
              type="button"
              onClick={() => setSelectedSubjectId("all")}
              className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isAllSubjects
                  ? "bg-[#C6F432]/20 border-[#97C714] text-[#0D0F0C]"
                  : "bg-[#F7F5EE] border-[#E5E2D9] hover:border-[#0D0F0C]"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-bold text-base">
                  <span>All Weighted Subjects</span>
                  {isAllSubjects && <Check className="w-4 h-4 text-[#84CC16]" />}
                </div>
                <div className="text-xs text-gray-600 mt-0.5">
                  Proportional mock pulling questions strictly according to the 100% official HEC blueprint
                </div>
              </div>

              {/* Multi-segment mini visual bar */}
              <div className="flex h-3 w-40 rounded-full overflow-hidden bg-black/10 p-0.5 gap-0.5 shrink-0">
                <div className="bg-[#C6F432] h-full rounded-sm" style={{ width: "20%" }} />
                <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#3F6212] h-full rounded-sm" style={{ width: "5%" }} />
                <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
                <div className="bg-[#C6F432] h-full rounded-sm" style={{ width: "5%" }} />
              </div>
            </button>

            {/* Individual Subjects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {SYLLABUS_SUBJECTS.map((sub) => {
                const isSelected = selectedSubjectId === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? "bg-[#0D0F0C] text-white border-[#0D0F0C] font-semibold shadow-sm"
                        : "bg-[#F7F5EE] border-[#E5E2D9] hover:border-gray-400 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-white/20 text-white" : "bg-[#EFECE1] text-gray-600"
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
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E2D9] shadow-editorial space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#0D0F0C] text-white font-mono text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="text-lg font-bold text-[#0D0F0C]">
                Difficulty Tier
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
                    className={`py-3 px-4 rounded-xl border text-center text-xs sm:text-sm font-semibold transition-all ${
                      isSelected
                        ? "bg-[#0D0F0C] text-white border-[#0D0F0C] shadow-sm"
                        : "bg-[#F7F5EE] border-[#E5E2D9] hover:border-gray-400 text-gray-700"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 font-mono">
              {difficulty === "Mixed"
                ? "Mixed adheres to official NSCT curve: 35% Easy, 50% Moderate, 15% Difficult."
                : `Focuses questions strictly on ${difficulty} level.`}
            </p>
          </div>

          {/* STEP 3: QUESTION COUNT */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E2D9] shadow-editorial space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#0D0F0C] text-white font-mono text-xs font-bold flex items-center justify-center">
                3
              </span>
              <h2 className="text-lg font-bold text-[#0D0F0C]">
                Length & Format
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { count: 10, label: "10 Qs Diagnostic", time: "10 mins" },
                { count: 20, label: "20 Qs Timed Mock", time: "20 mins" },
                { count: 50, label: "50 Qs Sectional", time: "50 mins" },
                { count: 100, label: "100 Qs Full Exam", time: "1:40:00" },
              ].map((opt) => {
                const isSelected = questionCount === opt.count;
                return (
                  <button
                    key={opt.count}
                    type="button"
                    onClick={() => setQuestionCount(opt.count)}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      isSelected
                        ? "bg-[#0D0F0C] text-white border-[#0D0F0C] shadow-sm"
                        : "bg-[#F7F5EE] border-[#E5E2D9] hover:border-gray-400 text-gray-700"
                    }`}
                  >
                    <div className="text-xl font-bold font-mono">{opt.count}</div>
                    <div
                      className={`text-[10px] font-mono mt-0.5 ${
                        isSelected ? "text-[#C6F432] font-semibold" : "text-gray-500"
                      }`}
                    >
                      {opt.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky Card: Obsidian #0D0F0C Summary Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-[#0D0F0C] text-white rounded-3xl p-7 border border-[#252B22] shadow-editorial-dark space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
                CONFIGURED DRILL
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-black font-mono text-[#C6F432]">
                  {questionCount}
                </span>
                <span className="text-base text-gray-300 font-medium">Questions</span>
              </div>
            </div>

            {/* Set details table */}
            <div className="space-y-3 border-t border-[#252B22] pt-4 text-xs">
              <div className="flex justify-between py-1 border-b border-[#1A1E18]">
                <span className="text-gray-400">Subject</span>
                <span className="font-semibold text-white">
                  {isAllSubjects ? "All Weighted Subjects" : currentSubjectObj?.name}
                </span>
              </div>

              <div className="flex justify-between py-1 border-b border-[#1A1E18]">
                <span className="text-gray-400">Difficulty</span>
                <span className="font-semibold text-white">{difficulty}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-[#1A1E18]">
                <span className="text-gray-400">Exam Share</span>
                <span className="font-semibold text-white">
                  {isAllSubjects ? "100% of Exam Blueprint" : `${currentSubjectObj?.weightage}% of Blueprint`}
                </span>
              </div>

              <div className="flex justify-between py-1 border-b border-[#1A1E18]">
                <span className="text-gray-400">Format</span>
                <span className="font-semibold text-white">{formatLabel}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-[#1A1E18]">
                <span className="text-gray-400">Telemetry Tracking</span>
                <span className="font-semibold text-[#C6F432]">Pacing (20s/Q Benchmark)</span>
              </div>
            </div>

            {/* AI Routine Calibration Mode Toggle Switch */}
            <div className="p-3.5 rounded-2xl bg-[#141712] border border-[#252B22] flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6F432]" />
                  <span>AI Routine Calibration</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Update 7-day schedule if hesitations detected
                </div>
              </div>

              {/* Toggle switch button */}
              <button
                type="button"
                onClick={() => setAiCalibrationMode(!aiCalibrationMode)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                  aiCalibrationMode ? "bg-[#C6F432] justify-end" : "bg-gray-700 justify-start"
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-[#0D0F0C] shadow-sm" />
              </button>
            </div>

            {/* Start Practice CTA */}
            <button
              onClick={handleStartPractice}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#C6F432] text-[#0D0F0C] font-black text-sm hover:opacity-95 hover:scale-[1.01] transition-all shadow-lime-glow"
            >
              <span>Start Practice &rarr;</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-sm">Loading Test Builder...</div>}>
      <PracticeBuilderContent />
    </Suspense>
  );
}
