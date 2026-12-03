"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Layers, HelpCircle } from "lucide-react";
import { TryOneNowWidget } from "./TryOneNowWidget";
import { animateHero } from "@/lib/animations";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgCardRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<"quiz" | "weightage">("quiz");
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    const revertEntrance = animateHero(containerRef);
    return () => {
      revertEntrance && revertEntrance();
    };
  }, []);

  const handleSelectQuiz = () => {
    setActiveCard("quiz");
    setIsPinned(false);
  };

  const handleSelectWeightage = () => {
    setActiveCard("weightage");
    setIsPinned(true);
  };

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

            {/* 4 Official Metrics */}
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
                  3,200+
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
          <div
            className="lg:col-span-5 relative flex flex-col items-center justify-center pt-2 sm:pt-0"
            onMouseLeave={() => {
              if (!isPinned) setActiveCard("quiz");
            }}
          >
            {/* Top Deck Switcher Pill (works on mobile and desktop) */}
            <div className="w-full flex items-center justify-between gap-2 mb-3 z-30 px-1">
              <div className="inline-flex items-center p-1 rounded-full bg-surface border border-subtle shadow-sm text-xs font-semibold">
                <button
                  type="button"
                  onClick={handleSelectQuiz}
                  className={`px-3 py-1 rounded-full transition-all text-xs flex items-center gap-1.5 ${
                    activeCard === "quiz"
                      ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-lime"></span>
                  <span>Practice Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={handleSelectWeightage}
                  className={`px-3 py-1 rounded-full transition-all text-xs flex items-center gap-1.5 ${
                    activeCard === "weightage"
                      ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-lime"></span>
                  <span>Paper Weightage</span>
                </button>
              </div>

              {/* Timed Mocks Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-subtle bg-surface text-[11px] font-semibold text-muted shadow-sm">
                <Clock className="w-3 h-3 text-lime" />
                <span>Timed mocks</span>
              </div>
            </div>

            {/* Layer 1: Interactive "Paper Weightage" Card */}
            <div
              ref={bgCardRef}
              onMouseEnter={() => {
                if (!isPinned) setActiveCard("weightage");
              }}
              onClick={() => {
                if (activeCard === "weightage") {
                  setActiveCard("quiz");
                  setIsPinned(false);
                } else {
                  setActiveCard("weightage");
                  setIsPinned(true);
                }
              }}
              className={`hero-bg-card transition-all duration-300 cursor-pointer ${
                activeCard === "weightage"
                  ? "relative sm:absolute sm:-top-4 sm:-right-4 w-full sm:w-72 z-30 scale-100 sm:scale-105 sm:-translate-y-2 border-lime ring-2 ring-lime/40 shadow-2xl opacity-100 bg-elevated text-elevated rounded-2xl p-5 mb-4 sm:mb-0"
                  : "hidden sm:block absolute -top-4 -right-4 sm:-right-6 w-64 sm:w-72 z-10 opacity-90 border-subtle hover:z-30 hover:scale-105 hover:opacity-100 bg-elevated text-elevated rounded-2xl p-5 shadow-xl"
              }`}
              title="Click or hover to bring Paper Weightage to the front"
            >
              <div className="text-[10px] font-mono tracking-wider text-muted uppercase font-bold mb-3 flex items-center justify-between">
                <span>PAPER WEIGHTAGE</span>
                <span className="text-[9px] font-mono text-lime font-bold">
                  {activeCard === "weightage" ? "✓ ACTIVE (PINNED)" : "HOVER / CLICK"}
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
                    <span>Programming Fundamentals</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Data Structures & Algorithms</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Software Engineering</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1 text-elevated">
                    <span>Databases</span>
                    <span className="font-mono text-lime font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas/30 rounded-full overflow-hidden">
                    <div className="bg-lime h-full w-[10%] rounded-full" />
                  </div>
                </div>

                <div className="text-[10px] text-muted pt-2 font-mono flex items-center justify-between border-t border-subtle/30">
                  <span>+ 5 more areas (100% total)</span>
                  <Link
                    href="/syllabus"
                    onClick={(e) => e.stopPropagation()}
                    className="text-lime hover:underline font-bold"
                  >
                    View All →
                  </Link>
                </div>
              </div>
            </div>

            {/* Layer 2: Foreground Interactive Try One Now Card */}
            <div
              onClick={() => {
                if (activeCard === "weightage") {
                  setActiveCard("quiz");
                  setIsPinned(false);
                }
              }}
              className={`hero-quiz-card relative w-full flex justify-center transition-all duration-300 ${
                activeCard === "weightage"
                  ? "hidden sm:flex z-10 scale-[0.98] opacity-80"
                  : "z-20 scale-100 opacity-100"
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
