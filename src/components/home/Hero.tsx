"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { TryOneNowWidget } from "./TryOneNowWidget";
import { animateHero, animateFloating } from "@/lib/animations";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgCardRef = useRef<HTMLDivElement>(null);
  const [isWeightageHovered, setIsWeightageHovered] = useState(false);

  useEffect(() => {
    const revertEntrance = animateHero(containerRef);
    let floatTween: gsap.core.Tween | undefined;
    if (bgCardRef.current) {
      floatTween = animateFloating(bgCardRef.current);
    }

    return () => {
      revertEntrance && revertEntrance();
      floatTween && floatTween.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, CTAs, Official Metrics */}
          <div className="lg:col-span-7 space-y-7">
            {/* Official Exam Pill Tag */}
            <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-subtle bg-surface text-xs font-medium text-muted shadow-sm">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
              <span className="font-mono font-bold tracking-wider uppercase text-primary">
                HEC NATIONAL SKILL COMPETENCY TEST
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary leading-[1.08]">
                Prepare for the{" "}
                <span className="marker-highlight">HEC NSCT</span>
              </h1>
              <p className="hero-desc text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                Subject-wise MCQs with explanations, and timed mocks weighted like the real paper.
              </p>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/practice"
                className="hero-cta inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-elevated !text-[#F7F5EE] font-semibold text-sm hover:opacity-90 transition-all shadow-md group"
              >
                <span className="!text-[#F7F5EE]">Start Practice</span>
                <ArrowRight className="w-4 h-4 !text-[#F7F5EE] group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/syllabus"
                className="hero-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface border border-subtle text-primary font-semibold text-sm hover:border-primary transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4 text-muted" />
                <span>View Syllabus</span>
              </Link>
            </div>

            {/* 4 Official Metrics (10 competency areas, 149 official topics, 1,000 explained MCQs, 3 difficulty levels) */}
            <div className="pt-6 border-t border-subtle grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="hero-metric">
                <div className="text-3xl sm:text-4xl font-black text-primary font-mono tracking-tight">
                  10
                </div>
                <div className="text-xs text-muted font-medium mt-0.5">
                  competency areas
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-3xl sm:text-4xl font-black text-primary font-mono tracking-tight">
                  149
                </div>
                <div className="text-xs text-muted font-medium mt-0.5">
                  official topics
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-3xl sm:text-4xl font-black text-primary font-mono tracking-tight">
                  1,000
                </div>
                <div className="text-xs text-muted font-medium mt-0.5">
                  explained MCQs
                </div>
              </div>

              <div className="hero-metric">
                <div className="text-3xl sm:text-4xl font-black text-primary font-mono tracking-tight">
                  3
                </div>
                <div className="text-xs text-muted font-medium mt-0.5">
                  difficulty levels
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Interactive Hero Widget */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 sm:pt-0">
            {/* Floating pill matching reference design */}
            <div className="absolute -top-6 sm:-top-8 right-0 z-20 hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-subtle bg-surface text-xs font-semibold text-primary shadow-sm hover:border-primary transition-all">
              <Clock className="w-3.5 h-3.5 text-muted" />
              <span>Timed weighted mocks</span>
            </div>

            {/* Layer 1: Interactive "Paper Weightage" Card (Elevates on hover) */}
            <div
              ref={bgCardRef}
              onMouseEnter={() => setIsWeightageHovered(true)}
              onMouseLeave={() => setIsWeightageHovered(false)}
              onClick={() => setIsWeightageHovered(!isWeightageHovered)}
              className={`hero-bg-card absolute -top-8 -right-4 sm:-right-8 w-64 sm:w-72 bg-elevated text-elevated rounded-2xl p-4 sm:p-5 border shadow-2xl hidden sm:block transition-all duration-300 cursor-pointer ${
                isWeightageHovered
                  ? "z-30 scale-105 -translate-y-3 translate-x-2 border-lime ring-2 ring-lime/40 shadow-lime-glow/20 opacity-100"
                  : "z-0 opacity-90 border-subtle hover:z-30 hover:scale-105 hover:opacity-100"
              }`}
              title="Click or hover to bring Paper Weightage to the front"
            >
              <div className="text-[10px] font-mono tracking-wider text-muted uppercase font-bold mb-3 flex items-center justify-between">
                <span>PAPER WEIGHTAGE</span>
                <span className="text-[9px] font-mono text-lime font-bold">
                  {isWeightageHovered ? "▲ ON TOP" : "HOVER TO VIEW"}
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Problem Solving</span>
                    <span className="font-mono text-lime font-bold">20%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[20%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Programming Fu...</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>DSA</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Software Engine...</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div className="text-[10px] text-muted pt-1 font-mono">
                  + 6 more areas
                </div>
              </div>
            </div>

            {/* Layer 2: Foreground Interactive Try One Now Card */}
            <div
              onMouseEnter={() => setIsWeightageHovered(false)}
              className={`hero-quiz-card relative w-full flex justify-center transition-all duration-300 ${
                isWeightageHovered ? "z-10 scale-[0.98] opacity-85" : "z-20 scale-100 opacity-100"
              }`}
            >
              <TryOneNowWidget />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
