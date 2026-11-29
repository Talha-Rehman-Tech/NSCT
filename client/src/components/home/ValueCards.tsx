"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Clock, BarChart3, HelpCircle, Grid, Layers, Sparkles } from "lucide-react";
import { animateCardStagger, animateSpeedometerNeedle, setupCardsTilt } from "@/lib/animations";

interface SegmentInfo {
  name: string;
  weightage: number;
  width: string;
}

const SYLLABUS_SEGMENTS: SegmentInfo[] = [
  { name: "Problem Solving", weightage: 20, width: "20%" },
  { name: "Programming Fundamentals", weightage: 10, width: "10%" },
  { name: "DSA", weightage: 10, width: "10%" },
  { name: "Software Engineering", weightage: 10, width: "10%" },
  { name: "Databases", weightage: 10, width: "10%" },
  { name: "Networks & Cloud", weightage: 10, width: "10%" },
  { name: "Web Dev", weightage: 10, width: "10%" },
  { name: "AI, ML & Data", weightage: 10, width: "10%" },
  { name: "Operating Systems", weightage: 5, width: "5%" },
  { name: "Cybersecurity", weightage: 5, width: "5%" },
];

export function ValueCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);

  // Active hover segment in Card 1 (defaults to index 8: Operating Systems like in the video)
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(8);

  useEffect(() => {
    const cleanupStagger = animateCardStagger(sectionRef, ".val-card", 0.08);
    const cleanupTilt = setupCardsTilt(sectionRef, ".val-card");
    let needleTween: gsap.core.Tween | undefined;
    if (needleRef.current && sectionRef.current) {
      needleTween = animateSpeedometerNeedle(needleRef.current, sectionRef.current);
    }

    return () => {
      cleanupStagger && cleanupStagger();
      cleanupTilt && cleanupTilt();
      needleTween && needleTween.kill();
    };
  }, []);

  const currentSegment = SYLLABUS_SEGMENTS[activeSegmentIndex];

  return (
    <section ref={sectionRef} className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header with Marker Highlight */}
      <div className="max-w-2xl mb-12">
        <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime"></span>
          <span>WHY IT WORKS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary">
          Built around how{" "}
          <span className="marker-highlight">the paper is marked</span>
        </h2>
        <p className="text-base text-muted mt-3">
          Every all-subject mock follows the official split, so the big areas get the questions they deserve.
        </p>
      </div>

      {/* Grid of 5 Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1 (Featured Dark Card, spans 2 columns): Mocks weighted like the paper */}
        <div className="val-card interactive-card card-spotlight lg:col-span-2 bg-elevated text-elevated rounded-3xl p-7 sm:p-8 border border-subtle flex flex-col justify-between relative overflow-hidden shadow-2xl group transition-all">
          <div className="space-y-3 z-10">
            <div className="w-10 h-10 rounded-xl bg-canvas/10 text-lime flex items-center justify-center font-bold border border-subtle/30 shadow-inner">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight !text-[#F7F5EE]">
              Mocks weighted like the paper
            </h3>
            <p className="text-sm text-muted max-w-lg leading-relaxed">
              Every all-subject mock follows the official split, so the big areas get the questions they deserve.
            </p>
          </div>

          {/* Interactive Multi-Segment Bar matching video */}
          <div className="pt-10 space-y-3 z-10">
            <div className="flex h-5 w-full rounded-xl overflow-hidden bg-[#161a14] p-1 gap-1.5 border border-subtle/30">
              {SYLLABUS_SEGMENTS.map((seg, idx) => {
                const isActive = activeSegmentIndex === idx;
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setActiveSegmentIndex(idx)}
                    style={{ width: seg.width }}
                    className={`h-full rounded-lg cursor-pointer transition-all duration-200 ${isActive
                        ? "bg-lime shadow-[0_0_12px_rgba(198,244,50,0.8)] scale-y-110"
                        : "bg-[#2d3815] hover:bg-[#3f501b]"
                      }`}
                    title={`${seg.name}: ${seg.weightage}%`}
                  />
                );
              })}
            </div>

            {/* Live Hover Output on bottom left & right */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-medium pt-1">
              <span className="!text-[#F7F5EE] font-semibold transition-all">
                {currentSegment.name}
              </span>
              <span className="font-mono text-lime font-black text-sm sm:text-base transition-all">
                {currentSegment.weightage}%
              </span>
            </div>
          </div>

          {/* Subtle background ambient lime glow */}
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-lime/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Card 2: Three difficulty levels */}
        <div className="val-card interactive-card card-spotlight bg-surface rounded-3xl p-7 sm:p-8 border border-subtle flex flex-col justify-between shadow-editorial hover:shadow-xl transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-canvas text-primary flex items-center justify-center font-bold border border-subtle">
              <Layers className="w-5 h-5 text-lime" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-primary">
              Three difficulty levels
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Warm up on easy, build on moderate, finish on difficult. Or mix them
            </p>
          </div>

          <div className="pt-6 space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted font-medium">Easy</span>
                <span className="font-mono text-muted text-[11px]">250</span>
              </div>
              <div className="w-full bg-canvas border border-subtle h-2 rounded-full overflow-hidden">
                <div className="bg-lime/70 h-full w-[35%] rounded-full transition-all group-hover:w-[40%]" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-primary font-semibold">Moderate</span>
                <span className="font-mono text-primary font-semibold text-[11px]">500</span>
              </div>
              <div className="w-full bg-canvas border border-subtle h-2 rounded-full overflow-hidden">
                <div className="bg-lime h-full w-[65%] rounded-full shadow-sm" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted font-medium">Difficult</span>
                <span className="font-mono text-muted text-[11px]">250</span>
              </div>
              <div className="w-full bg-canvas border border-subtle h-2 rounded-full overflow-hidden">
                <div className="bg-elevated h-full w-[35%] rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: An explanation for every answer */}
        <div className="val-card interactive-card card-spotlight bg-surface rounded-3xl p-7 sm:p-8 border border-subtle flex flex-col justify-between shadow-editorial hover:shadow-xl transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-canvas text-primary flex items-center justify-center font-bold border border-subtle">
              <HelpCircle className="w-5 h-5 text-lime" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-primary">
              An explanation for every answer
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Every answer comes with an explanation showing why the correct choice works and why distractors fail.
            </p>
          </div>

          <div className="pt-6">
            <div className="p-3.5 rounded-2xl bg-canvas border border-subtle flex items-start gap-2.5 shadow-sm">
              <div className="w-5 h-5 rounded-full bg-lime text-lime-dark flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <p className="text-xs text-primary leading-relaxed">
                A hash set checks membership in O(1) average time. A sorted array needs O(log n) with binary search; a linked list and a stack need O(n).
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Timed or untimed */}
        <div className="val-card interactive-card card-spotlight bg-surface rounded-3xl p-7 sm:p-8 border border-subtle flex flex-col justify-between shadow-editorial hover:shadow-xl transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-canvas text-primary flex items-center justify-center font-bold border border-subtle">
              <Clock className="w-5 h-5 text-lime" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-primary">
              Timed or untimed
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Practise a subject at your own pace, or race the clock in a full mock.
            </p>
          </div>

          {/* Animated Speedometer / Stopwatch Gauge matching video */}
          <div className="pt-6 flex flex-col items-center justify-center py-2">
            <div className="relative w-20 h-20 flex items-center justify-center">
              {/* Outer dial ring */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="transparent"
                  className="text-subtle/50"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeDasharray="251.2"
                  strokeDashoffset="75"
                  strokeLinecap="round"
                  fill="transparent"
                  className="text-lime transition-all duration-500"
                />
              </svg>

              {/* Center needle */}
              <div
                ref={needleRef}
                className="absolute w-1 h-8 bg-elevated rounded-full origin-bottom"
                style={{ bottom: "50%", left: "calc(50% - 2px)" }}
              />
              <div className="absolute w-3 h-3 bg-lime rounded-full border border-elevated" />
            </div>
            <span className="text-[11px] font-mono text-muted mt-2">
              60s Pace Benchmark
            </span>
          </div>
        </div>

        {/* Card 5: See what is left to do */}
        <div className="val-card interactive-card card-spotlight bg-surface rounded-3xl p-7 sm:p-8 border border-subtle flex flex-col justify-between shadow-editorial hover:shadow-xl transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-canvas text-primary flex items-center justify-center font-bold border border-subtle">
              <Grid className="w-5 h-5 text-lime" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-primary">
              See what is left to do
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Your dashboard counts the questions you have answered correctly in each of the 149 official topics, and flags the ones to revise.
            </p>
          </div>

          {/* GitHub-style Heatmap Grid matching video */}
          <div className="pt-6">
            <div className="grid grid-cols-8 gap-1.5 p-3 rounded-2xl bg-canvas border border-subtle">
              {Array.from({ length: 32 }).map((_, i) => {
                const isMastered = [0, 1, 2, 8, 9, 10, 16, 17, 24, 25].includes(i);
                const isMedium = [3, 4, 11, 12, 18, 26, 27].includes(i);
                return (
                  <div
                    key={i}
                    className={`h-3 rounded-sm transition-all duration-200 cursor-pointer hover:scale-125 ${isMastered
                        ? "bg-lime shadow-sm"
                        : isMedium
                          ? "bg-lime/50"
                          : "bg-surface border border-subtle/80 hover:border-primary"
                      }`}
                    title={`Topic #${i + 1}: ${isMastered ? "Mastered" : isMedium ? "Practiced" : "Pending"}`}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-muted pt-2 px-1">
              <span>0% Mastery</span>
              <span>100% Target</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
