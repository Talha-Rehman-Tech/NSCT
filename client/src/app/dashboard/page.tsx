"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Zap,
  Calendar,
  AlertTriangle,
  Layers,
  RefreshCw,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { OFFICIAL_NSCT_SYLLABUS, TOTAL_OFFICIAL_QUESTIONS } from "@/data/nsctSyllabus";

export default function DashboardPage() {
  const {
    user,
    subjectAreas,
    testHistory,
    loginDemoStudent,
    sampleProgressLoaded,
  } = usePulse();

  const [selectedSubjectId, setSelectedSubjectId] = useState("prog-fund");

  // If user is unauthenticated, show clean sign-in / demo activation prompt
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center mx-auto shadow-sm">
          <Activity className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black text-primary">
            Sign In to Access Your NSCT Telemetry
          </h1>
          <p className="text-muted text-sm sm:text-base max-w-lg mx-auto">
            Track your 60-second item pacing, weighted readiness index, and AI-curated study plan across all 10 HEC NSCT syllabus areas.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/login?redirect=/dashboard"
            className="px-6 py-3 rounded-full bg-elevated !text-[#F7F5EE] font-bold text-sm hover:opacity-90 transition-all shadow-md"
          >
            Sign In with Account
          </Link>
          <button
            onClick={loginDemoStudent}
            className="px-6 py-3 rounded-full bg-lime text-lime-dark font-black text-sm hover:opacity-95 transition-all shadow-lime-glow flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Try Demo Mode (Instant)</span>
          </button>
        </div>
      </div>
    );
  }

  // Live calculations based strictly on real student history
  const totalSolved = testHistory.reduce((acc, t) => acc + (t.totalQuestions || 0), 0) + (sampleProgressLoaded ? 33 : 0);
  const correctSolved = testHistory.reduce((acc, t) => acc + (t.correctCount || 0), 0) + (sampleProgressLoaded ? 22 : 0);
  const totalTime = testHistory.reduce((acc, t) => acc + (t.totalTimeSec || 0), 0) + (sampleProgressLoaded ? 1518 : 0);
  const weightedAccuracy = totalSolved > 0 ? Math.round((correctSolved / totalSolved) * 100) : 0;
  const readinessPercentage = totalSolved > 0 ? Math.min(100, Math.round(weightedAccuracy * 0.9 + Math.min(totalSolved, 50) * 0.2)) : 0;
  const avgPace = totalSolved > 0 ? Math.round(totalTime / totalSolved) : 0;

  // Aggregate stats per subject from real tests
  const subjectStatsMap: Record<string, { totalAnswered: number; totalCorrect: number; totalQuestions: number; accuracy: number; completedPct: number }> = {};
  
  OFFICIAL_NSCT_SYLLABUS.forEach((sub) => {
    let answered = 0;
    let correct = 0;

    testHistory.forEach((t) => {
      if (t.config?.subjectId === sub.id || t.config?.subjectId === "all") {
        answered += t.totalQuestions || 0;
        correct += t.correctCount || 0;
      }
    });

    if (sampleProgressLoaded && sub.id === "prog-fund") {
      answered += 18;
      correct += 10;
    } else if (sampleProgressLoaded && sub.id === "web-dev") {
      answered += 10;
      correct += 9;
    } else if (sampleProgressLoaded && sub.id === "databases") {
      answered += 6;
      correct += 4;
    }

    const totalQuestions = sub.totalCount || 300;
    const acc = answered > 0 ? Math.round((correct / answered * 10) * 10) / 10 : 0;
    const completedPct = Math.min(100, Math.round((answered / totalQuestions) * 100));

    subjectStatsMap[sub.id] = {
      totalAnswered: answered,
      totalCorrect: correct,
      totalQuestions,
      accuracy: acc,
      completedPct,
    };
  });

  const activeSubject =
    OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === selectedSubjectId) || OFFICIAL_NSCT_SYLLABUS[0];
  const activeStats = subjectStatsMap[activeSubject.id] || {
    totalAnswered: 0,
    totalCorrect: 0,
    totalQuestions: activeSubject.totalCount || 100,
    accuracy: 0,
    completedPct: 0,
  };

  // Determine Highest & Lowest accuracy subjects from attempts
  const subjectsWithAttempts = OFFICIAL_NSCT_SYLLABUS.map((sub) => ({
    sub,
    stats: subjectStatsMap[sub.id],
  })).filter((item) => item.stats.totalAnswered > 0);

  const highestSubject = [...subjectsWithAttempts].sort((a, b) => b.stats.accuracy - a.stats.accuracy)[0];
  const lowestSubject = [...subjectsWithAttempts].sort((a, b) => a.stats.accuracy - b.stats.accuracy)[0];

  // Last 6 finished test scores for Momentum / Score Trend chart
  const finishedSets = [...testHistory].reverse().slice(-6);
  const scoreTrendPoints = finishedSets.length > 0 
    ? finishedSets.map((s) => s.accuracy) 
    : sampleProgressLoaded 
    ? [80, 90, 60, 50, 0, 0] 
    : [];

  // Topics to revise (< 60% accuracy or weakest)
  interface WeakTopicItem {
    id: string;
    topicName: string;
    subjectName: string;
    subjectId: string;
    accuracy: number;
    answered: number;
    correct: number;
    completedInTopic: number;
    totalInTopic: number;
  }

  const weakTopicsList: WeakTopicItem[] = sampleProgressLoaded
    ? [
        {
          id: "wt-1",
          topicName: "Control Structures",
          subjectName: "Programming Fundamentals",
          subjectId: "prog-fund",
          accuracy: 33.3,
          answered: 3,
          correct: 1,
          completedInTopic: 1,
          totalInTopic: 7,
        },
        {
          id: "wt-2",
          topicName: "Object-Oriented Programming (OOP)",
          subjectName: "Programming Fundamentals",
          subjectId: "prog-fund",
          accuracy: 33.3,
          answered: 3,
          correct: 1,
          completedInTopic: 1,
          totalInTopic: 6,
        },
        {
          id: "wt-3",
          topicName: "Exception & Error Handling",
          subjectName: "Programming Fundamentals",
          subjectId: "prog-fund",
          accuracy: 33.3,
          answered: 3,
          correct: 1,
          completedInTopic: 1,
          totalInTopic: 6,
        },
      ]
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* 1. TOP HERO BANNER (Obsidian #0D0F0C) */}
      <div className="rounded-3xl bg-elevated text-elevated p-6 sm:p-10 border border-subtle shadow-editorial-dark relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 relative">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-surface/20 text-muted border border-subtle">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span>HEC NSCT ADAPTIVE READINESS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-elevated leading-tight">
              Welcome back, <span className="text-lime">{user.name.split(" ")[0]}</span>
            </h1>

            <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Based on your diagnostic sets, cognitive telemetry is calibrating your daily weak-topic checklist. Target: 85% passing threshold.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow"
              >
                <Zap className="w-4 h-4 fill-lime-dark text-lime-dark" />
                <span>Start Practice Set</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Circular SVG Readiness Ring */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row items-center justify-center p-5 sm:p-6 rounded-2xl bg-canvas/10 border border-subtle/40 gap-4 sm:gap-6 text-center sm:text-left">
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

      {/* 2. 4 KEY KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-editorial hover:border-lime/40 transition-colors">
          <div className="text-xs font-mono uppercase tracking-wider text-muted font-bold">
            Questions Solved
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">{totalSolved}</div>
          <div className="text-xs text-muted mt-1">Out of {TOTAL_OFFICIAL_QUESTIONS.toLocaleString()} database MCQs</div>
        </div>

        <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-editorial hover:border-lime/40 transition-colors">
          <div className="text-xs font-mono uppercase tracking-wider text-muted font-bold">
            Strong Subjects
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">
            {Object.values(subjectStatsMap).filter((s) => s.accuracy >= 70).length} / 10
          </div>
          <div className="text-xs text-muted mt-1">&ge;70% Accuracy Benchmark</div>
        </div>

        <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-editorial hover:border-lime/40 transition-colors">
          <div className="text-xs font-mono uppercase tracking-wider text-muted font-bold">
            Avg Time / MCQ
          </div>
          <div className="text-3xl font-extrabold font-mono text-lime mt-1">
            {avgPace}s
          </div>
          <div className="text-xs text-muted mt-1">Official Target: &le;60.0s</div>
        </div>

        <div className="bg-surface rounded-2xl p-6 border border-subtle shadow-editorial hover:border-lime/40 transition-colors">
          <div className="text-xs font-mono uppercase tracking-wider text-muted font-bold">
            Days to Exam
          </div>
          <div className="text-3xl font-extrabold font-mono text-primary mt-1">
            18 Days
          </div>
          <div className="text-xs text-muted mt-1">HEC Testing Window 2026</div>
        </div>
      </div>

      {/* 3. MOMENTUM - SCORE TREND (Matches Uploaded Screenshot #1) */}
      <div className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider bg-lime text-lime-dark mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-dark" />
            <span>MOMENTUM</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
            Score trend
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Your last 6 finished sets, oldest to newest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: SVG Chart Card */}
          <div className="lg:col-span-8 bg-surface rounded-3xl p-6 sm:p-7 border border-subtle shadow-editorial relative overflow-hidden flex flex-col justify-between">
            {scoreTrendPoints.length === 0 ? (
              <div className="py-20 text-center space-y-2">
                <TrendingUp className="w-8 h-8 text-muted mx-auto opacity-50" />
                <p className="text-sm font-bold text-primary">No finished practice sets yet</p>
                <p className="text-xs text-muted max-w-sm mx-auto">
                  Complete your first practice quiz to record your score trend and calibrate momentum telemetry.
                </p>
              </div>
            ) : (
              <div className="w-full">
                <div className="h-56 w-full relative">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="scoreTrendGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C6F432" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#C6F432" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Gridlines */}
                    {[100, 75, 50, 25, 0].map((val) => {
                      const y = 180 - (val / 100) * 150;
                      return (
                        <g key={val}>
                          <line x1="35" y1={y} x2="490" y2={y} stroke="currentColor" strokeDasharray="3 3" className="text-subtle" strokeWidth="1" />
                          <text x="5" y={y + 4} fontSize="10" className="fill-muted font-mono font-medium">{val}</text>
                        </g>
                      );
                    })}

                    {/* Area polygon fill */}
                    {(() => {
                      const points = scoreTrendPoints;
                      const count = Math.max(points.length, 6);
                      const coords = points.map((val, idx) => {
                        const x = 40 + idx * ((490 - 40) / (count - 1));
                        const y = 180 - (val / 100) * 150;
                        return { x, y };
                      });

                      const pathD = coords.reduce((acc, pt, idx) => `${acc} ${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`, "");
                      const areaD = `${pathD} L ${coords[coords.length - 1].x} 180 L ${coords[0].x} 180 Z`;

                      return (
                        <>
                          <path d={areaD} fill="url(#scoreTrendGradient)" />
                          <path d={pathD} fill="none" stroke="#0D0F0C" strokeWidth="2.5" className="dark:stroke-[#C6F432]" />
                          {coords.map((pt, idx) => (
                            <circle
                              key={idx}
                              cx={pt.x}
                              cy={pt.y}
                              r="4.5"
                              fill="#C6F432"
                              stroke="#0D0F0C"
                              strokeWidth="2"
                              className="dark:fill-[#0D0F0C] dark:stroke-[#C6F432]"
                            />
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Right: Highest & Lowest Accuracy Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {/* Highest Accuracy Card */}
            <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial border-l-4 border-l-[#84CC16] space-y-2 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#65A30D] dark:text-[#A3E635]">
                <span>▲ HIGHEST ACCURACY</span>
              </div>
              <h3 className="text-xl font-bold text-primary">
                {highestSubject ? highestSubject.sub.name : sampleProgressLoaded ? "Web Dev" : "Not yet calibrated"}
              </h3>
              <p className="text-xs text-muted font-mono">
                {highestSubject 
                  ? `${highestSubject.stats.accuracy}% · ${highestSubject.stats.totalCorrect} of ${highestSubject.stats.totalAnswered} correct`
                  : sampleProgressLoaded 
                  ? "90% · 9 of 10 correct"
                  : "Complete a set to calculate accuracy"}
              </p>
            </div>

            {/* Lowest Accuracy Card */}
            <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial border-l-4 border-l-[#DC2626] space-y-2 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
                <span>▼ LOWEST ACCURACY</span>
              </div>
              <h3 className="text-xl font-bold text-primary">
                {lowestSubject ? lowestSubject.sub.name : sampleProgressLoaded ? "Programming Fundamentals" : "Not yet calibrated"}
              </h3>
              <p className="text-xs text-muted font-mono">
                {lowestSubject 
                  ? `${lowestSubject.stats.accuracy}% · ${lowestSubject.stats.totalCorrect} of ${lowestSubject.stats.totalAnswered} correct`
                  : sampleProgressLoaded 
                  ? "58.1% · 18 of 31 correct"
                  : "Complete a set to calculate accuracy"}
              </p>
              <Link
                href={`/practice?subject=${lowestSubject ? lowestSubject.sub.id : "prog-fund"}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-lime transition-colors pt-1"
              >
                <span>Practise it →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. STUDY NEXT - TOPICS TO REVISE (Matches Uploaded Screenshot #2) */}
      <div className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider bg-canvas border border-subtle text-muted mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span>STUDY NEXT</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
            Topics to revise
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Topics under 60% accuracy after 3 or more answers, weakest first.
          </p>
        </div>

        {weakTopicsList.length === 0 ? (
          <div className="bg-surface rounded-3xl p-8 border border-subtle shadow-editorial text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-lime mx-auto" />
            <h3 className="text-base font-bold text-primary">No Weak Topics Flagged</h3>
            <p className="text-xs text-muted max-w-md mx-auto">
              You currently have 0 topics under the 60% threshold. As you complete more questions across the 149 official topics, challenging areas will populate here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {weakTopicsList.map((item, idx) => (
              <div
                key={item.id}
                className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial flex flex-col justify-between space-y-5 hover:border-lime/50 transition-all"
              >
                <div className="space-y-3">
                  {/* Card Header: 01 + Top priority tag */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted font-bold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#FDF2EC] text-[#C2410C] dark:bg-[#3D1E16] dark:text-[#FB923C] border border-[#FDBA74]/40">
                      Top priority
                    </span>
                  </div>

                  {/* Topic & Subject Name */}
                  <div>
                    <h3 className="text-base font-bold text-primary leading-snug">
                      {item.topicName}
                    </h3>
                    <p className="text-xs text-muted mt-0.5 font-medium">
                      {item.subjectName}
                    </p>
                  </div>

                  {/* Accuracy Bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="w-full bg-canvas h-1.5 rounded-full overflow-hidden border border-subtle">
                      <div
                        className="bg-[#DC2626] h-full rounded-full"
                        style={{ width: `${Math.min(100, item.accuracy)}%` }}
                      />
                    </div>
                    <div className="text-[11px] font-medium text-primary">
                      {item.accuracy}% accuracy · {item.correct} of {item.answered} answers correct
                    </div>
                    <div className="text-[10px] text-muted">
                      {item.completedInTopic} of {item.totalInTopic} questions completed
                    </div>
                  </div>
                </div>

                {/* Practise Link */}
                <div className="pt-2 border-t border-subtle">
                  <Link
                    href={`/practice?subject=${item.subjectId}`}
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-primary hover:text-lime transition-colors group"
                  >
                    <span>Practise {item.subjectName}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. BY SUBJECT - WHERE YOU STAND (Matches Uploaded Screenshot #3) */}
      <div className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider bg-canvas border border-subtle text-muted mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-lime" />
            <span>BY SUBJECT</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
            Where you stand
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Pick a subject to see its topics. Accuracy counts answered questions in finished sets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 10 Subjects with Progress Bars */}
          <div className="lg:col-span-7 space-y-2">
            {OFFICIAL_NSCT_SYLLABUS.map((sub) => {
              const isSelected = sub.id === selectedSubjectId;
              const stats = subjectStatsMap[sub.id] || { completedPct: 0 };
              const percent = stats.completedPct;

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
                        className="h-full rounded-full bg-lime transition-all duration-300"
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

          {/* Right Column: Obsidian Detail Card matching Screenshot #3 */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#0B0D0A] text-[#F7F5EE] rounded-3xl p-6 sm:p-7 border border-white/10 shadow-editorial-dark space-y-6">
              
              {/* Header with weightage & % complete */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase tracking-wider font-bold">
                    {activeSubject.weightage}% OF THE PAPER
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                    {activeSubject.name}
                  </h3>
                </div>
                <div className="text-2xl font-black font-mono text-lime shrink-0">
                  {activeStats.completedPct}%
                  <span className="block text-[10px] font-sans font-medium text-muted text-right">complete</span>
                </div>
              </div>

              {/* 3 Stats Boxes matching Screenshot #3 */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 sm:p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                  <div className="text-muted text-[10px]">Questions done</div>
                  <div className="font-mono font-bold text-white mt-0.5 text-[11px] sm:text-xs">
                    {activeStats.totalAnswered}/{activeStats.totalQuestions}
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                  <div className="text-muted text-[10px]">Topics done</div>
                  <div className="font-mono font-bold text-white mt-0.5 text-[11px] sm:text-xs">
                    {sampleProgressLoaded && activeSubject.id === "prog-fund" ? "0/16" : `0/${activeSubject.subTopics.length}`}
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                  <div className="text-muted text-[10px]">Accuracy</div>
                  <div className="font-mono font-bold text-lime mt-0.5 text-[11px] sm:text-xs">
                    {activeStats.accuracy}%
                  </div>
                </div>
              </div>

              {/* Subtopics Breakdown List matching Screenshot #3 */}
              <div className="space-y-2 border-t border-white/10 pt-4">
                <div className="text-[11px] font-mono text-muted uppercase tracking-wider font-semibold">
                  Your topics, least complete first
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1 obsidian-scrollbar">
                  {activeSubject.subTopics.slice(0, 8).map((st, sIdx) => {
                    const doneInTopic = sampleProgressLoaded && sIdx >= 3 ? 1 : 0;
                    const totalInTopic = 6 + (sIdx % 2);
                    return (
                      <div
                        key={st.id}
                        className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-white/[0.06]"
                      >
                        <span className="text-muted truncate min-w-0 flex-1">{st.name}</span>
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                          <div className="w-16 bg-white/10 h-1 rounded-full overflow-hidden">
                            <div
                              className="bg-lime h-full rounded-full"
                              style={{ width: `${(doneInTopic / totalInTopic) * 100}%` }}
                            />
                          </div>
                          <span className="font-mono text-muted text-[11px] min-w-[28px] text-right">
                            {doneInTopic}/{totalInTopic}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {activeSubject.subTopics.length > 8 && (
                  <p className="text-[11px] font-mono text-muted pt-1">
                    +{activeSubject.subTopics.length - 8} more topics in this competency
                  </p>
                )}
              </div>

              {/* Practise Button matching Screenshot #3 */}
              <Link
                href={`/practice?subject=${activeSubject.id}`}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-all shadow-lime-glow group cursor-pointer"
              >
                <span>Practise {activeSubject.name} →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
