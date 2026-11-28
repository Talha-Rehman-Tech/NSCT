"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers, CheckCircle, Award, Activity } from "lucide-react";
import { TryOneNowWidget } from "./TryOneNowWidget";
import { TOTAL_COMPETENCIES, TOTAL_EXAM_TOPICS } from "@/data/syllabus";
import { animateHero } from "@/lib/animations";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return animateHero(containerRef);
  }, []);

  return (
    <section ref={containerRef} className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, CTAs, Metrics */}
          <div className="lg:col-span-7 space-y-8">
            {/* Pill Tag */}
            <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2DED5] dark:border-[#2D3035] bg-white dark:bg-[#161719] text-xs font-medium text-[#444] dark:text-[#A0A5B0] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse"></span>
              <span className="font-mono font-semibold text-[#141517] dark:text-[#BEF264]">NSCT Pulse</span>
              <span>•</span>
              <span>Official Exam Telemetry & Weighted Blueprint</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#141517] dark:text-[#F2F4F7] leading-[1.08]">
                Prepare for the{" "}
                <span className="marker-highlight">HEC NSCT</span>
              </h1>
              <p className="hero-desc text-lg sm:text-xl text-[#555] dark:text-[#A0A5B0] max-w-xl leading-relaxed">
                Subject-wise MCQs with explanations, and timed mocks weighted strictly like the official examination paper.
              </p>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/practice"
                className="hero-cta inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black font-semibold text-sm hover:opacity-90 transition-all shadow-md group"
              >
                <span>Start Practice</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/syllabus"
                className="hero-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-[#1A1C1F] border border-[#E5E1D7] dark:border-[#2D3035] text-[#141517] dark:text-[#F2F4F7] font-semibold text-sm hover:border-black dark:hover:border-white transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4 text-[#777] dark:text-[#AAA]" />
                <span>View Syllabus</span>
              </Link>
            </div>

            {/* Key Metrics Bar */}
            <div className="pt-6 border-t border-[#E8E4DA] dark:border-[#24262A] grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="hero-metric">
                <div className="text-2xl sm:text-3xl font-black text-[#141517] dark:text-white font-mono">
                  {TOTAL_COMPETENCIES}
                </div>
                <div className="text-xs text-[#777] dark:text-[#999] font-medium mt-0.5">
                  Competency areas
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-2xl sm:text-3xl font-black text-[#141517] dark:text-white font-mono">
                  {TOTAL_EXAM_TOPICS}
                </div>
                <div className="text-xs text-[#777] dark:text-[#999] font-medium mt-0.5">
                  Official topics
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-2xl sm:text-3xl font-black text-[#141517] dark:text-white font-mono">
                  1,000
                </div>
                <div className="text-xs text-[#777] dark:text-[#999] font-medium mt-0.5">
                  Explained MCQs
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-2xl sm:text-3xl font-black text-[#141517] dark:text-white font-mono">
                  3
                </div>
                <div className="text-xs text-[#777] dark:text-[#999] font-medium mt-0.5">
                  Difficulty levels
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Try One Now Widget */}
          <div className="hero-widget lg:col-span-5 flex justify-center lg:justify-end">
            <TryOneNowWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
