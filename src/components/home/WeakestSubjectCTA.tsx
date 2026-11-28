"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function WeakestSubjectCTA() {
  return (
    <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-[#0D0F0C] p-8 sm:p-12 md:p-16 border border-[#252B22] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-editorial-dark relative overflow-hidden">
        {/* Ambient subtle lime glow */}
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#C6F432]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 max-w-xl z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#1A1E18] text-[#C6F432] border border-[#252B22]">
            <Zap className="w-3.5 h-3.5" />
            <span>AI COGNITIVE CALIBRATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Start with your <span className="text-[#C6F432]">weakest subject.</span>
          </h2>
          <p className="text-base text-gray-400 leading-relaxed">
            Diagnose latency bottlenecks. Drill 10 analytical questions with hesitation tracking and let the Self-Healing engine repair your 7-day routine.
          </p>
        </div>

        <div className="z-10 shrink-0">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#C6F432] text-[#0D0F0C] font-black text-sm hover:opacity-95 hover:scale-[1.02] transition-all shadow-lime-glow"
          >
            <span>Launch Exam Arena</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
