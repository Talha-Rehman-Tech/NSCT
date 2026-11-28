"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  FileText,
  Upload,
  X,
  Zap,
  RotateCcw,
  BookOpen,
  Terminal,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { RoutineBlock, RescueLesson } from "@/types/nsct";

export default function DashboardPage() {
  const {
    studentName,
    isStrugglingSimulated,
    routine,
    aiLogs,
    subjectMasteries,
    activeRescueDrawer,
    openRescueDrawer,
    closeRescueDrawer,
    healBlock,
    toggleSimulateStruggling,
  } = usePulse();

  const [selectedSubjectId, setSelectedSubjectId] = useState("databases");
  const [drawerRepairAnswers, setDrawerRepairAnswers] = useState<Record<string, number>>({});
  const [drawerPdfLoaded, setDrawerPdfLoaded] = useState(false);

  const activeSubject =
    subjectMasteries.find((s) => s.subjectId === selectedSubjectId) || subjectMasteries[3];

  const readinessPercentage = isStrugglingSimulated ? 54 : 78;

  const handleSelectDrawerAnswer = (questionId: string, idx: number) => {
    setDrawerRepairAnswers((prev) => ({ ...prev, [questionId]: idx }));
  };

  const handleFinishRescueLesson = () => {
    healBlock("block-day-1");
    closeRescueDrawer();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* 1. TOP HERO BANNER (#0D0F0C Obsidian Black) */}
      <div className="rounded-3xl bg-[#0D0F0C] text-white p-6 sm:p-10 border border-[#252B22] shadow-editorial-dark relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#C6F432]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 relative">
          {/* Left: Greeting & AI Telemetry State */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#1A1E18] text-gray-300 border border-[#252B22]">
              <span
                className={`w-2 h-2 rounded-full ${
                  isStrugglingSimulated ? "bg-[#EF4444] animate-ping" : "bg-[#C6F432]"
                }`}
              />
              <span className="font-bold text-white">AI TELEMETRY:</span>
              <span className={isStrugglingSimulated ? "text-red-400 font-bold" : "text-[#C6F432]"}>
                {isStrugglingSimulated
                  ? "LATENCY SPIKE DETECTED (ACTION REQUIRED)"
                  : "CALIBRATION OPTIMAL (ON TRACK)"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Welcome back, <span className="text-[#C6F432]">{studentName.split(" ")[0]}</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
              {isStrugglingSimulated
                ? "Cognitive telemetry detected a 46s hesitation in Relational Transactions with 33% accuracy. The Self-Healing Engine has automatically mutated Day 1 with an active Rescue Drill."
                : "Your pacing across 10 competency areas is averaging 17.4s per analytical item. Ready to drill next weighted milestone."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C6F432] text-[#0D0F0C] font-bold text-xs sm:text-sm hover:opacity-90 transition-all shadow-lime-glow"
              >
                <Zap className="w-4 h-4 fill-[#0D0F0C]" />
                <span>Launch Cognitive Arena</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => openRescueDrawer("db-transactions")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1A1E18] text-white border border-[#252B22] hover:border-white font-semibold text-xs sm:text-sm transition-all"
              >
                <FileText className="w-4 h-4 text-[#C6F432]" />
                <span>Open PDF Rescue Drawer</span>
              </button>
            </div>
          </div>

          {/* Right: SVG Circular Readiness Ring (#C6F432) */}
          <div className="lg:col-span-4 flex items-center justify-center p-6 rounded-2xl bg-[#141712] border border-[#252B22]">
            <div className="relative w-32 h-32 shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="#252B22"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke={isStrugglingSimulated ? "#EF4444" : "#C6F432"}
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - readinessPercentage / 100)}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-mono text-white">
                  {readinessPercentage}%
                </span>
                <span className="text-[10px] font-mono text-gray-400">NSCT Readiness</span>
              </div>
            </div>

            <div className="ml-5 space-y-2 text-xs">
              <div>
                <div className="font-bold text-white">Target Score</div>
                <div className="text-[11px] text-gray-400 font-mono">85% Benchmark</div>
              </div>
              <div>
                <div className="font-bold text-[#C6F432]">Predicted Rank</div>
                <div className="text-[11px] text-gray-400 font-mono">Top 8% National</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 WHITE KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-6 border border-[#E5E2D9] shadow-editorial">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
            Questions Solved
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#0D0F0C] mt-1">142</div>
          <div className="text-xs text-gray-500 mt-1">Across 10 Competencies</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#E5E2D9] shadow-editorial">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
            Topics Mastered
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#0D0F0C] mt-1">19 / 147</div>
          <div className="text-xs text-gray-500 mt-1">12 Pending Calibrations</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#E5E2D9] shadow-editorial">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
            Avg Pace (sec/Q)
          </div>
          <div
            className={`text-3xl font-extrabold font-mono mt-1 ${
              isStrugglingSimulated ? "text-amber-500" : "text-[#84CC16]"
            }`}
          >
            {isStrugglingSimulated ? "34.8s" : "17.4s"}
          </div>
          <div className="text-xs text-gray-500 mt-1">Benchmark: 20.0s</div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#E5E2D9] shadow-editorial">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
            Days to NSCT
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#0D0F0C] mt-1">18 Days</div>
          <div className="text-xs text-gray-500 mt-1">Official Testing Window</div>
        </div>
      </div>

      {/* 2. SELF-HEALING 7-DAY AI ROUTINE TIMELINE (FLAGSHIP FEATURE) */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#0D0F0C] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#A1D410]" />
              <span>Adaptive Cognitive Telemetry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0D0F0C] tracking-tight">
              Self-Healing 7-Day AI Routine
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              When latency or errors spike, the engine dynamically shifts upcoming topics and injects high-priority Rescue Blocks.
            </p>
          </div>

          <button
            onClick={toggleSimulateStruggling}
            className={`self-start sm:self-auto px-4 py-2 rounded-full text-xs font-mono font-bold transition-all border ${
              isStrugglingSimulated
                ? "bg-[#EF4444] text-white border-[#EF4444]"
                : "bg-white text-[#0D0F0C] border-[#E5E2D9] hover:bg-[#EFECE1]"
            }`}
          >
            {isStrugglingSimulated ? "Reset to Baseline" : "Trigger Demo Mutation"}
          </button>
        </div>

        {/* 7-Day Routine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {routine.map((block) => {
            const isRescue = block.type === "RESCUE";

            return (
              <div
                key={block.id}
                onClick={() => (isRescue ? openRescueDrawer(block.rescueTopicId) : null)}
                className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between relative cursor-pointer ${
                  isRescue
                    ? "bg-white border-[#EF4444] shadow-rescue-glow ring-2 ring-[#EF4444]/30"
                    : block.isCompleted
                    ? "bg-white border-[#84CC16] opacity-90"
                    : "bg-white border-[#E5E2D9] hover:border-[#0D0F0C] shadow-editorial"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold text-gray-500">
                      {block.dayName}
                    </span>
                    {isRescue ? (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-black uppercase tracking-wider bg-red-100 text-red-700 animate-pulse">
                        AI Mutated
                      </span>
                    ) : block.isCompleted ? (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#C6F432]/30 text-[#0D0F0C]">
                        Completed
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-gray-400">
                        {block.durationMinutes}m
                      </span>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-[#0D0F0C] leading-snug mb-2">
                    {block.title}
                  </h4>
                  <div className="text-[11px] font-medium text-gray-500">
                    {block.subject}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E2D9]">
                  {isRescue ? (
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-red-600 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Click to Open Rescue Drawer
                      </div>
                    </div>
                  ) : block.isCompleted ? (
                    <div className="text-[10px] font-mono text-[#84CC16] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Mastered
                    </div>
                  ) : (
                    <div className="text-[10px] font-mono text-gray-400 flex items-center justify-between">
                      <span>Standard Pace</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Terminal-Style AI Reasoning Log Panel */}
        <div className="rounded-2xl bg-[#0D0F0C] text-[#C6F432] p-5 border border-[#252B22] font-mono text-xs space-y-2 shadow-editorial-dark">
          <div className="flex items-center justify-between pb-2 border-b border-[#252B22] text-gray-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#C6F432]" />
              <span className="font-bold text-white text-[11px]">COGNITIVE HEALER REASONING LOG</span>
            </div>
            <span className="text-[10px] text-gray-500">Live Agent Telemetry</span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-2 text-[11px]">
            {aiLogs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-gray-500 select-none">&gt;</span>
                <span
                  className={
                    log.includes("ALERT") || log.includes("CRITICAL")
                      ? "text-red-400 font-semibold"
                      : log.includes("HEALED")
                      ? "text-[#C6F432] font-semibold"
                      : "text-gray-300"
                  }
                >
                  {log}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. "WHERE YOU STAND" SPLIT VIEW */}
      <div className="space-y-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
            COMPETENCY BLUEPRINT
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0D0F0C] tracking-tight">
            Where You Stand
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Inspect official mastery progress across all 10 HEC NSCT competency domains.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 10 subjects list */}
          <div className="lg:col-span-7 space-y-2">
            {subjectMasteries.map((sub) => {
              const isSelected = sub.subjectId === selectedSubjectId;
              const percent = sub.accuracy;

              return (
                <button
                  key={sub.subjectId}
                  onClick={() => setSelectedSubjectId(sub.subjectId)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-white border-[#0D0F0C] shadow-md ring-1 ring-[#0D0F0C]"
                      : "bg-white border-[#E5E2D9] hover:border-gray-400 text-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFECE1] font-mono text-[10px] font-bold flex items-center justify-center text-gray-700">
                      {sub.code}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#0D0F0C]">
                      {sub.subjectName}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-24 sm:w-36 bg-[#EFECE1] h-2 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className={`h-full rounded-full transition-all ${
                          sub.status === "CRITICAL_WEAKNESS" ? "bg-red-500" : "bg-[#C6F432]"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span
                      className={`font-mono text-xs font-bold min-w-[36px] text-right ${
                        sub.status === "CRITICAL_WEAKNESS" ? "text-red-600" : "text-[#0D0F0C]"
                      }`}
                    >
                      {percent}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Obsidian #0D0F0C Sub-topic Breakdown Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#0D0F0C] text-white rounded-3xl p-6 sm:p-7 border border-[#252B22] shadow-editorial-dark space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    COMPETENCY DETAIL
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    {activeSubject.subjectName}
                  </h3>
                </div>
                <div
                  className={`text-2xl font-black font-mono ${
                    activeSubject.status === "CRITICAL_WEAKNESS" ? "text-red-400" : "text-[#C6F432]"
                  }`}
                >
                  {activeSubject.accuracy}%
                </div>
              </div>

              {/* Mini KPIs */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-3 rounded-2xl bg-[#141712] border border-[#252B22]">
                  <div className="text-gray-400 text-[10px]">Weightage</div>
                  <div className="font-mono font-bold text-white mt-0.5">
                    {activeSubject.weightage}%
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#141712] border border-[#252B22]">
                  <div className="text-gray-400 text-[10px]">Avg Pace</div>
                  <div className="font-mono font-bold text-white mt-0.5">
                    {activeSubject.averagePaceSec}s
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#141712] border border-[#252B22]">
                  <div className="text-gray-400 text-[10px]">Status</div>
                  <div
                    className={`font-mono font-bold text-[10px] mt-0.5 truncate ${
                      activeSubject.status === "CRITICAL_WEAKNESS" ? "text-red-400" : "text-[#C6F432]"
                    }`}
                  >
                    {activeSubject.status}
                  </div>
                </div>
              </div>

              {/* Subtopics breakdown */}
              <div className="space-y-2 border-t border-[#252B22] pt-4">
                <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">
                  Official Sub-Topics
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {activeSubject.subTopics.map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-[#1A1E18]"
                    >
                      <span className="text-gray-300 truncate max-w-[200px]">{st.name}</span>
                      <div className="flex items-center gap-2">
                        {st.isWeak && (
                          <span className="text-[9px] font-mono font-bold text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded">
                            WEAK
                          </span>
                        )}
                        <span className="font-mono text-gray-400 text-[11px]">{st.accuracy}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <Link
                href={`/quiz?subject=${activeSubject.subjectId}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#C6F432] text-[#0D0F0C] font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity"
              >
                <span>Drill {activeSubject.subjectName} in Arena</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. SLIDE-TO-RESCUE DRAWER (Overlay) */}
      {activeRescueDrawer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-2xl bg-[#F7F5EE] h-full shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6 flex flex-col justify-between animate-slideIn">
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E2D9]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>AI-Injected Rescue Drill</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0D0F0C] mt-1">
                    {activeRescueDrawer.topicName}
                  </h3>
                  <div className="text-xs text-gray-500 font-mono mt-0.5">
                    {activeRescueDrawer.subjectName}
                  </div>
                </div>

                <button
                  onClick={closeRescueDrawer}
                  className="p-2 rounded-full text-gray-500 hover:text-black bg-white border border-[#E5E2D9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Trigger telemetry badge */}
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 space-y-1">
                <div className="font-bold font-mono uppercase">Telemetry Trigger:</div>
                <p>{activeRescueDrawer.triggerReason}</p>
              </div>

              {/* PDF Dropzone & Sample CS Lecture Button */}
              <div className="p-5 rounded-2xl bg-white border-2 border-dashed border-[#E5E2D9] space-y-3 text-center">
                <div className="w-10 h-10 rounded-full bg-[#EFECE1] mx-auto flex items-center justify-center text-gray-600">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0D0F0C]">
                    Upload CS Lecture Notes / Syllabus PDF
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    AI synthesizes surgical cheat-sheets from lecture slides
                  </p>
                </div>
                <button
                  onClick={() => setDrawerPdfLoaded(true)}
                  className="px-4 py-2 rounded-full bg-[#0D0F0C] text-white text-xs font-bold hover:bg-[#C6F432] hover:text-[#0D0F0C] transition-colors"
                >
                  {drawerPdfLoaded ? "✓ Lecture PDF Parsed" : "Use Sample CS Lecture PDF"}
                </button>
              </div>

              {/* 5-Bullet Surgical Cheat-Sheet */}
              <div className="bg-white rounded-2xl p-5 border border-[#E5E2D9] space-y-3">
                <h4 className="text-xs font-mono font-bold text-[#0D0F0C] uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span>5-Bullet Surgical Cheat-Sheet</span>
                </h4>
                <ul className="space-y-2 text-xs text-gray-700 leading-relaxed">
                  {activeRescueDrawer.summaryBullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#84CC16]">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3 Surgical Repair MCQs */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-[#0D0F0C] uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>3 Interactive Repair MCQs</span>
                </h4>

                {activeRescueDrawer.repairQuestions.map((q, qIdx) => {
                  const userAns = drawerRepairAnswers[q.id];
                  const isLocked = userAns !== undefined;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-white border border-[#E5E2D9] space-y-3"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                        <span>Question {qIdx + 1} of 3</span>
                        <span>Benchmark: {q.benchmarkSec}s</span>
                      </div>
                      <p className="text-xs font-bold text-[#0D0F0C]">{q.question}</p>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userAns === optIdx;
                          const isRight = optIdx === q.correctOptionIndex;

                          let btnClass =
                            "w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between ";

                          if (!isLocked) {
                            btnClass += "bg-[#F7F5EE] border-[#E5E2D9] hover:border-black";
                          } else if (isRight) {
                            btnClass += "bg-[#C6F432]/30 border-[#84CC16] font-bold text-black";
                          } else if (isSelected && !isRight) {
                            btnClass += "bg-red-50 border-red-400 text-red-900";
                          } else {
                            btnClass += "bg-gray-50 border-gray-200 text-gray-400";
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isLocked}
                              onClick={() => handleSelectDrawerAnswer(q.id, optIdx)}
                              className={btnClass}
                            >
                              <span>{opt}</span>
                              {isLocked && isRight && <CheckCircle2 className="w-4 h-4 text-[#84CC16]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Complete & Heal Block Button */}
            <div className="pt-6 border-t border-[#E5E2D9]">
              <button
                onClick={handleFinishRescueLesson}
                className="w-full py-4 rounded-2xl bg-[#0D0F0C] text-[#C6F432] font-mono font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-editorial flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C6F432]" />
                <span>Mark Rescue Drill Healed & Restore Schedule</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
