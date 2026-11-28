"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Upload,
  X,
  Zap,
  BookOpen,
  Calendar,
  AlertTriangle,
  FileText,
  Target,
  Layers,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export default function DashboardPage() {
  const {
    user,
    subjectAreas,
    revisionTasks,
    toggleRevisionTask,
    activeStudyPack,
    loadSlidesPack,
    isSlidesLoading,
    testHistory,
  } = usePulse();

  const [selectedSubjectId, setSelectedSubjectId] = useState("databases");
  const [slidesDrawerOpen, setSlidesDrawerOpen] = useState(false);
  const [activeSlideAnswerMap, setActiveSlideAnswerMap] = useState<Record<string, number>>({});

  const activeSubject =
    subjectAreas.find((s) => s.id === selectedSubjectId) || subjectAreas[4];

  // Overall calculations
  const totalSolved = 33 + testHistory.reduce((acc, t) => acc + t.totalQuestions, 0);
  const weightedAccuracy = 66;
  const readinessPercentage = 78;
  const avgPace = 46;

  const handleOpenSlidesHelper = async (type: "dbms" | "os" = "dbms") => {
    setSlidesDrawerOpen(true);
    if (!activeStudyPack || activeStudyPack.subjectId !== type) {
      await loadSlidesPack(type);
    }
  };

  const handleSelectSlideAnswer = (questionId: string, optIdx: number) => {
    setActiveSlideAnswerMap((prev) => ({ ...prev, [questionId]: optIdx }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* 1. TOP HERO BANNER (Obsidian #0D0F0C) matching prompt requirement */}
      <div className="rounded-3xl bg-elevated text-elevated p-6 sm:p-10 border border-subtle shadow-editorial-dark relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 relative">
          {/* Left Greeting & Telemetry Metrics */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface/20 text-muted border border-subtle">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span>HEC NSCT ADAPTIVE READINESS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-elevated leading-tight">
              Welcome back, <span className="text-lime">{user.name.split(" ")[0]}</span>
            </h1>

            <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Based on your previous diagnostic sets, cognitive telemetry is calibrating your daily weak-topic checklist. Target: 85% passing threshold.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow"
              >
                <Zap className="w-4 h-4 fill-lime-dark text-lime-dark" />
                <span>Start Timed Mock Exam</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => handleOpenSlidesHelper("dbms")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface text-primary border border-subtle hover:border-primary text-xs sm:text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4 text-lime" />
                <span>Open Slides Study Helper</span>
              </button>
            </div>
          </div>

          {/* Right SVG Circular Readiness Ring + Metrics */}
          <div className="lg:col-span-4 flex items-center justify-center p-6 rounded-2xl bg-canvas/10 border border-subtle/40 gap-6">
            <div className="relative w-32 h-32 shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="transparent" />
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="#C6F432"
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={2 * Math.PI * 50 * (1 - readinessPercentage / 100)}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-mono text-elevated">{readinessPercentage}%</span>
                <span className="text-[10px] font-mono text-muted">Readiness</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="text-[10px] font-mono uppercase text-muted">Weighted Accuracy</div>
                <div className="text-lg font-bold font-mono text-elevated">{weightedAccuracy}%</div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase text-muted">Avg Pace</div>
                <div className="text-lg font-bold font-mono text-lime">{avgPace}s / MCQ</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 4 KPI CARDS matching prompt */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-surface interactive-card card-spotlight rounded-2xl p-6 border border-subtle shadow-editorial hover:shadow-xl hover:border-lime/40">
          <div className="text-xs font-mono uppercase tracking-wider text-muted">
            Questions Solved
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">{totalSolved}</div>
          <div className="text-xs text-muted mt-1">Across 10 Competencies</div>
        </div>

        <div className="bg-surface interactive-card card-spotlight rounded-2xl p-6 border border-subtle shadow-editorial hover:shadow-xl hover:border-lime/40">
          <div className="text-xs font-mono uppercase tracking-wider text-muted">
            Strong Subjects
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">
            {subjectAreas.filter((s) => (s.accuracy || 0) >= 70).length} / 10
          </div>
          <div className="text-xs text-muted mt-1">&ge;70% Accuracy Benchmark</div>
        </div>

        <div className="bg-surface interactive-card card-spotlight rounded-2xl p-6 border border-subtle shadow-editorial hover:shadow-xl hover:border-lime/40">
          <div className="text-xs font-mono uppercase tracking-wider text-muted">
            Avg Time / MCQ
          </div>
          <div className="text-3xl font-extrabold font-mono text-lime mt-1">
            {avgPace}s
          </div>
          <div className="text-xs text-muted mt-1">Official Target: &le;60.0s</div>
        </div>

        <div className="bg-surface interactive-card card-spotlight rounded-2xl p-6 border border-subtle shadow-editorial hover:shadow-xl hover:border-lime/40">
          <div className="text-xs font-mono uppercase tracking-wider text-muted">
            Days to Exam
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">
            18 Days
          </div>
          <div className="text-xs text-muted mt-1">HEC Testing Window 2026</div>
        </div>
      </div>

      {/* 3. PRACTICAL AI STUDY COACH: DAILY WEAK-TOPIC REVISION CHECKLIST */}
      <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary uppercase">
              <Sparkles className="w-3.5 h-3.5 text-lime" />
              <span>AI Cognitive Study Coach</span>
            </div>
            <h2 className="text-2xl font-black text-primary tracking-tight mt-0.5">
              Daily Weak-Topic Revision Checklist
            </h2>
            <p className="text-xs text-muted">
              Auto-generated surgical revision blocks tailored to topics where your accuracy fell below 60% or pace was slow.
            </p>
          </div>

          <div className="text-xs font-mono text-muted bg-canvas px-3 py-1.5 rounded-full border border-subtle">
            {revisionTasks.filter((t) => t.isCompleted).length} of {revisionTasks.length} Completed
          </div>
        </div>

        {/* Actionable Tasks List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {revisionTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleRevisionTask(task.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                task.isCompleted
                  ? "bg-canvas border-subtle opacity-75"
                  : "bg-surface border-subtle hover:border-primary shadow-sm"
              }`}
            >
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => {}}
                className="w-4 h-4 mt-1 rounded text-lime focus:ring-lime cursor-pointer"
              />
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-muted uppercase">
                    {task.day} • {task.subjectName}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-canvas border border-subtle text-primary">
                    {task.questionCount} MCQs
                  </span>
                </div>
                <h4
                  className={`text-sm font-bold ${
                    task.isCompleted ? "line-through text-muted" : "text-primary"
                  }`}
                >
                  {task.topic}
                </h4>
                <p className="text-xs text-muted leading-relaxed">{task.description}</p>
                {task.reason && (
                  <div className="text-[10px] font-mono text-alert-amber pt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>{task.reason}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. "WHERE YOU STAND" 10-SUBJECT BREAKDOWN */}
      <div className="space-y-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-muted">
            COMPETENCY BLUEPRINT
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
            Where you stand
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Inspect official mastery progress across all 10 HEC NSCT competency domains.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 10 subjects list */}
          <div className="lg:col-span-7 space-y-2">
            {subjectAreas.map((sub) => {
              const isSelected = sub.id === selectedSubjectId;
              const percent = sub.accuracy || 65;

              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-surface border-primary shadow-md ring-2 ring-lime"
                      : "bg-surface border-subtle hover:border-muted text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-canvas font-mono text-[10px] font-bold flex items-center justify-center text-primary border border-subtle">
                      {sub.code}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-primary">
                      {sub.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-24 sm:w-36 bg-canvas h-2 rounded-full overflow-hidden border border-subtle hidden sm:block">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold min-w-[36px] text-right text-primary">
                      {percent}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Elevated Detail Panel (#0D0F0C) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-elevated text-elevated rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial-dark space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase tracking-wider">
                    Official HEC Area
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-elevated mt-1">
                    {activeSubject.name}
                  </h3>
                </div>
                <div className="text-2xl font-black font-mono text-lime">
                  {activeSubject.accuracy || 60}%
                </div>
              </div>

              {/* 3 stat boxes */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-3 rounded-2xl bg-canvas/10 border border-subtle/30">
                  <div className="text-muted text-[10px]">Weightage</div>
                  <div className="font-mono font-bold text-elevated !text-[#F7F5EE] mt-0.5">
                    {activeSubject.weightage}%
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-canvas/10 border border-subtle/30">
                  <div className="text-muted text-[10px]">Avg Pace</div>
                  <div className="font-mono font-bold text-elevated !text-[#F7F5EE] mt-0.5">
                    {activeSubject.averagePaceSec || 48}s
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-canvas/10 border border-subtle/30">
                  <div className="text-muted text-[10px]">Subtopics</div>
                  <div className="font-mono font-bold text-lime mt-0.5">
                    {activeSubject.subTopics.length}
                  </div>
                </div>
              </div>

              {/* Subtopics breakdown list */}
              <div className="space-y-2 border-t border-subtle/50 pt-4">
                <div className="text-[11px] font-mono text-muted uppercase tracking-wider">
                  Sub-Topics in {activeSubject.name}
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-2 obsidian-scrollbar">
                  {activeSubject.subTopics.map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-subtle/30"
                    >
                      <span className="text-muted truncate max-w-[200px]">{st.name}</span>
                      <div className="flex items-center gap-2">
                        {st.isWeak && (
                          <span className="text-[9px] font-mono font-bold text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded">
                            WEAK
                          </span>
                        )}
                        <span className="font-mono text-muted text-[11px]">{st.accuracy || 60}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button matching Image 1 */}
              <Link
                href={`/quiz?subject=${activeSubject.id}`}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-all shadow-lime-glow group"
              >
                <span>Practice Weak Subtopics</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 5. UNIVERSITY LECTURE SLIDES HELPER DRAWER (Slide-Over Drawer) */}
      {slidesDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-2xl bg-canvas h-full shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6 flex flex-col justify-between animate-slideIn border-l border-subtle">
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-subtle">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-lime uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Lecture Slides Study Pack</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mt-1">
                    {activeStudyPack?.title || "University Slides Synthesis"}
                  </h3>
                  <div className="text-xs text-muted font-mono mt-0.5">
                    {activeStudyPack?.lectureTitle || "Ingesting Lecture Material"}
                  </div>
                </div>

                <button
                  onClick={() => setSlidesDrawerOpen(false)}
                  className="p-2 rounded-full text-muted hover:text-primary bg-surface border border-subtle"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preset Selector buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => loadSlidesPack("dbms")}
                  disabled={isSlidesLoading}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-surface border border-subtle hover:border-primary text-primary"
                >
                  Try with Sample DBMS Slides
                </button>
                <button
                  onClick={() => loadSlidesPack("os")}
                  disabled={isSlidesLoading}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-surface border border-subtle hover:border-primary text-primary"
                >
                  Try with Sample OS Slides
                </button>
              </div>

              {/* PDF Dropzone */}
              <div className="p-5 rounded-2xl bg-surface border-2 border-dashed border-subtle space-y-2 text-center">
                <Upload className="w-8 h-8 text-muted mx-auto" />
                <h4 className="text-xs font-bold text-primary">
                  Upload University Lecture Slides (PDF)
                </h4>
                <p className="text-[11px] text-muted">
                  AI extracts core formulas, complexity bounds, and generates 5 targeted exam MCQs.
                </p>
              </div>

              {/* Part 1: High-Yield Exam Summary (6-8 Bullet points) */}
              {activeStudyPack && (
                <div className="bg-surface rounded-2xl p-5 border border-subtle space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
                    <BookOpen className="w-3.5 h-3.5 text-lime" />
                    <span>High-Yield Exam Summary (6–8 Key Bullets)</span>
                  </div>
                  <ul className="space-y-2 text-xs text-primary leading-relaxed">
                    {activeStudyPack.bulletSummary.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-lime">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Part 2: 5 NSCT-Style Practice MCQs */}
              {activeStudyPack && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-primary uppercase">
                    <span className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-lime" />
                      <span>5 Interactive Practice MCQs</span>
                    </span>
                    <span className="text-muted">Instant Feedback</span>
                  </div>

                  {activeStudyPack.practiceQuestions.map((q, qIdx) => {
                    const userAns = activeSlideAnswerMap[q.id];
                    const isLocked = userAns !== undefined;

                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-2xl bg-surface border border-subtle space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                          <span>Question {qIdx + 1} of 5</span>
                          <span>{q.difficulty}</span>
                        </div>
                        <p className="text-xs font-bold text-primary">{q.question}</p>

                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = userAns === optIdx;
                            const isRight = optIdx === q.correctOptionIndex;

                            let btnStyle = "w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between ";
                            if (!isLocked) {
                              btnStyle += "bg-canvas border-subtle hover:border-primary text-primary";
                            } else if (isRight) {
                              btnStyle += "bg-lime/20 border-lime font-bold text-primary";
                            } else if (isSelected && !isRight) {
                              btnStyle += "bg-red-50 border-red-300 text-red-900";
                            } else {
                              btnStyle += "bg-canvas border-subtle text-muted opacity-70";
                            }

                            return (
                              <button
                                key={optIdx}
                                disabled={isLocked}
                                onClick={() => handleSelectSlideAnswer(q.id, optIdx)}
                                className={btnStyle}
                              >
                                <span>{opt}</span>
                                {isLocked && isRight && <CheckCircle2 className="w-3.5 h-3.5 text-lime" />}
                              </button>
                            );
                          })}
                        </div>

                        {isLocked && (
                          <div className="p-2.5 rounded-xl bg-canvas border border-subtle text-[11px] text-muted leading-relaxed">
                            <span className="font-bold text-primary">Explanation: </span>
                            {q.explanation.whyCorrect}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Close / Complete button */}
            <div className="pt-4 border-t border-subtle">
              <button
                onClick={() => setSlidesDrawerOpen(false)}
                className="w-full py-3.5 rounded-2xl bg-elevated text-elevated font-mono font-bold text-xs hover:opacity-90 transition-opacity"
              >
                Close Slides Helper
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
