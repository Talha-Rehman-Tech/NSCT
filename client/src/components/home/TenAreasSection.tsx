"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, BookOpen } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { animateSubjectTransition, animateCardStagger, setupCardTilt } from "@/lib/animations";

export function TenAreasSection() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("databases"); // Default to Databases or Problem Solving
  const detailCardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanupStagger = animateCardStagger(sectionRef, ".subject-row", 0.05);
    let cleanupTilt: (() => void) | undefined;
    if (detailCardRef.current) {
      cleanupTilt = setupCardTilt(detailCardRef.current);
    }
    return () => {
      cleanupStagger && cleanupStagger();
      cleanupTilt && cleanupTilt();
    };
  }, []);

  const selectedSubject =
    OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === selectedSubjectId) || OFFICIAL_NSCT_SYLLABUS[0];

  const handleSelectSubject = (id: string) => {
    setSelectedSubjectId(id);
    if (detailCardRef.current) {
      animateSubjectTransition(detailCardRef.current);
    }
  };

  return (
    <section ref={sectionRef} id="topics" className="py-20 md:py-28 bg-canvas border-y border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching video */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2 font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime"></span>
            <span>START WITH A SUBJECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary">
            Ten areas, one <span className="marker-highlight">plan</span>
          </h2>
          <p className="text-base text-muted mt-3">
            Weightage as published by HEC. Pick an area to see its topics, then practise it.
          </p>
        </div>

        {/* Split Grid: Left 10-Subjects List vs Right Sticky Obsidian Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 10 Official Subjects */}
          <div className="lg:col-span-7 space-y-2.5">
            {OFFICIAL_NSCT_SYLLABUS.map((sub, index) => {
              const isSelected = sub.id === selectedSubjectId;
              const formattedNumber = String(index + 1).padStart(2, "0");

              return (
                <button
                  key={sub.id}
                  onClick={() => handleSelectSubject(sub.id)}
                  className={`subject-row w-full text-left px-5 py-4 rounded-2xl transition-all duration-200 flex items-center justify-between border hover:translate-x-1.5 ${
                    isSelected
                      ? "bg-surface border-primary/40 shadow-md ring-1 ring-lime/50"
                      : "bg-surface/60 border-subtle hover:border-primary/40 hover:bg-surface text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold text-muted w-6">
                      {formattedNumber}
                    </span>
                    <span className="font-semibold text-sm sm:text-base text-primary">
                      {sub.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Visual Progress Bar */}
                    <div className="w-24 sm:w-36 bg-canvas h-2 rounded-full overflow-hidden border border-subtle hidden sm:block">
                      <div
                        className="bg-lime h-full rounded-full transition-all duration-300"
                        style={{ width: `${sub.weightage * 5}%` }}
                      />
                    </div>

                    <span className="font-mono text-xs sm:text-sm font-bold text-primary min-w-[38px] text-right">
                      {sub.weightage}%
                    </span>

                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSelected ? "text-primary translate-x-0.5" : "text-muted"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Active Subject Detail Card (#0D0F0C Obsidian) matching Video */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              ref={detailCardRef}
              className="interactive-card card-spotlight bg-elevated text-elevated rounded-3xl p-7 sm:p-8 border border-subtle shadow-2xl relative overflow-hidden space-y-6"
            >
              {/* Subtle radial lime glow top-right */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-lime/15 rounded-full blur-3xl pointer-events-none" />

              {/* Huge Weightage Header */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-black text-lime font-mono tracking-tight">
                    {selectedSubject.weightage}%
                  </span>
                  <span className="text-xs font-mono font-bold tracking-wider text-muted uppercase">
                    OF THE PAPER
                  </span>
                </div>
              </div>

              {/* Subject Title and Subtitle */}
              <div className="space-y-1">
                <h3 className="text-2xl sm:text-3xl font-extrabold !text-[#F7F5EE] tracking-tight">
                  {selectedSubject.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  {selectedSubject.description}
                </p>
              </div>

              {/* Sub-Topics Pills / Chips */}
              <div className="space-y-3 pt-2 border-t border-subtle/30">
                <div className="text-xs font-mono uppercase tracking-wider text-muted font-semibold">
                  {selectedSubject.subTopics.length} official topics, including:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedSubject.subTopics.slice(0, 5).map((topic) => (
                    <span
                      key={topic.id}
                      className="px-3 py-1 rounded-full bg-canvas/15 border border-subtle/40 text-[11px] !text-[#F7F5EE] font-medium"
                    >
                      {topic.name}
                    </span>
                  ))}
                  {selectedSubject.subTopics.length > 5 && (
                    <span className="px-2.5 py-1 rounded-full bg-canvas/10 text-[11px] font-mono text-muted">
                      +{selectedSubject.subTopics.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Dual Action Buttons matching video */}
              <div className="pt-3 flex items-center gap-4">
                <Link
                  href={`/practice?subject=${selectedSubject.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-lime text-lime-dark font-black text-sm hover:opacity-95 transition-all shadow-lime-glow group"
                >
                  <span>Practise {selectedSubject.name}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/syllabus"
                  className="text-xs font-medium text-muted hover:text-elevated transition-colors font-mono underline-offset-4 hover:underline"
                >
                  All topics
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
