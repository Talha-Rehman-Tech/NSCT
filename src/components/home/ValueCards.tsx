"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, Clock, BarChart3, HelpCircle, Grid, Layers } from "lucide-react";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";
import { animateCardStagger } from "@/lib/animations";

export function ValueCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return animateCardStagger(sectionRef, ".val-card");
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-2xl mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
          Built around how{" "}
          <span className="marker-highlight">the paper is marked</span>
        </h2>
        <p className="text-base text-[#666] dark:text-[#A0A5B0] mt-3">
          Every practice set and mock exam honors the exact weightage and difficulty constraints set by the Higher Education Commission.
        </p>
      </div>

      {/* Grid of Value Proposition Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Mocks weighted like the paper (Featured Dark Card) */}
        <div className="val-card lg:col-span-2 bg-[#0C0D0E] text-white rounded-3xl p-7 border border-[#25282E] flex flex-col justify-between relative overflow-hidden shadow-xl group">
          <div className="space-y-3 z-10">
            <div className="w-9 h-9 rounded-xl bg-[#1E2024] text-[#BEF264] flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Mocks weighted like the paper
            </h3>
            <p className="text-sm text-[#9CA3AF] max-w-lg leading-relaxed">
              Generate a full-length 100-question or 20-question mock exam that automatically samples questions in exact proportion to official syllabus percentages.
            </p>
          </div>

          {/* Visual Multi-Segment Bar */}
          <div className="pt-8 space-y-2 z-10">
            <div className="flex h-4 w-full rounded-full overflow-hidden bg-[#1A1C20] p-0.5 gap-1">
              <div className="bg-[#BEF264] h-full rounded-sm" style={{ width: "20%" }} title="Problem Solving: 20%" />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} title="Programming Fundamentals: 10%" />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} title="DSA: 10%" />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} title="Software Engineering: 10%" />
              <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "10%" }} title="Databases: 10%" />
              <div className="bg-[#3F6212] h-full rounded-sm" style={{ width: "5%" }} title="OS: 5%" />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} title="Networks & Cloud: 10%" />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} title="Web Dev: 10%" />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} title="AI & ML: 10%" />
              <div className="bg-[#BEF264] h-full rounded-sm" style={{ width: "5%" }} title="Cyber Security: 5%" />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#777] pt-1">
              <span>Problem Solving (20%)</span>
              <span>9 other areas (80%)</span>
            </div>
          </div>
        </div>

        {/* Card 2: Three difficulty levels */}
        <div className="val-card bg-white dark:bg-[#161719] rounded-3xl p-7 border border-[#E7E4DC] dark:border-[#27292D] flex flex-col justify-between shadow-sm">
          <div className="space-y-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] dark:bg-[#222428] text-black dark:text-[#BEF264] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
              Three difficulty levels
            </h3>
            <p className="text-sm text-[#666] dark:text-[#A0A5B0] leading-relaxed">
              Drill targeted Easy, Moderate, or Difficult sets, or test on authentic mixed exam ratios.
            </p>
          </div>
          <div className="pt-6 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#555] dark:text-[#999]">Easy</span>
              <div className="w-32 bg-[#F0ECE1] dark:bg-[#25282E] h-2 rounded-full overflow-hidden">
                <div className="bg-[#84CC16] h-full w-[35%] rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#555] dark:text-[#999]">Moderate</span>
              <div className="w-32 bg-[#F0ECE1] dark:bg-[#25282E] h-2 rounded-full overflow-hidden">
                <div className="bg-[#84CC16] h-full w-[50%] rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#555] dark:text-[#999]">Difficult</span>
              <div className="w-32 bg-[#F0ECE1] dark:bg-[#25282E] h-2 rounded-full overflow-hidden">
                <div className="bg-[#84CC16] h-full w-[15%] rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: An explanation for every answer */}
        <div className="val-card bg-white dark:bg-[#161719] rounded-3xl p-7 border border-[#E7E4DC] dark:border-[#27292D] flex flex-col justify-between shadow-sm">
          <div className="space-y-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] dark:bg-[#222428] text-[#84CC16] flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
              An explanation for every answer
            </h3>
            <p className="text-sm text-[#666] dark:text-[#A0A5B0] leading-relaxed">
              Learn why the correct answer is right and understand specifically why each distractor is incorrect.
            </p>
          </div>
          <div className="pt-6">
            <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#1F2124] border border-[#EAE6DC] dark:border-[#2C2E33] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#84CC16] mt-0.5 shrink-0" />
              <p className="text-xs text-[#555] dark:text-[#BBB] line-clamp-2">
                &ldquo;B+ Trees provide O(log N) lookup while maintaining leaf pointers for contiguous range queries...&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Card 4: Timed or untimed */}
        <div className="val-card bg-white dark:bg-[#161719] rounded-3xl p-7 border border-[#E7E4DC] dark:border-[#27292D] flex flex-col justify-between shadow-sm">
          <div className="space-y-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] dark:bg-[#222428] text-black dark:text-[#BEF264] flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
              Timed or untimed
            </h3>
            <p className="text-sm text-[#666] dark:text-[#A0A5B0] leading-relaxed">
              Practise relaxed at your own pace with instant reveals, or simulate strict exam pressure with real countdown clocks.
            </p>
          </div>
          <div className="pt-6 flex items-center justify-center py-2">
            <div className="w-16 h-16 rounded-full border-4 border-[#84CC16] border-t-transparent animate-spin-slow flex items-center justify-center font-mono font-bold text-xs text-[#141517] dark:text-white">
              20:00
            </div>
          </div>
        </div>

        {/* Card 5: See what is left to do */}
        <div className="val-card bg-white dark:bg-[#161719] rounded-3xl p-7 border border-[#E7E4DC] dark:border-[#27292D] flex flex-col justify-between shadow-sm">
          <div className="space-y-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] dark:bg-[#222428] text-[#84CC16] flex items-center justify-center font-bold">
              <Grid className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
              See what is left to do
            </h3>
            <p className="text-sm text-[#666] dark:text-[#A0A5B0] leading-relaxed">
              Track mastery across all 147 sub-topics. Your dashboard automatically flags weak areas for revision.
            </p>
          </div>
          <div className="pt-6">
            {/* Grid of mini squares */}
            <div className="grid grid-cols-8 gap-1.5 p-3 rounded-2xl bg-[#FAF8F5] dark:bg-[#1F2124]">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-3.5 rounded-sm transition-colors ${
                    i < 8
                      ? "bg-[#BEF264]"
                      : i < 14
                      ? "bg-[#A3E635]/60"
                      : "bg-[#E0DDD5] dark:bg-[#2C2E33]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
