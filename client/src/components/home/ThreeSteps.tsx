"use client";

import React, { useRef, useEffect } from "react";
import { animateCardStagger, setupCardsTilt } from "@/lib/animations";

export function ThreeSteps() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanupStagger = animateCardStagger(sectionRef, ".step-item", 0.12);
    const cleanupTilt = setupCardsTilt(sectionRef, ".step-item");
    return () => {
      cleanupStagger && cleanupStagger();
      cleanupTilt && cleanupTilt();
    };
  }, []);

  const steps = [
    {
      num: 1,
      title: "Choose",
      desc: "One subject or all ten, any difficulty, 10 to 100 questions.",
    },
    {
      num: 2,
      title: "Practise",
      desc: "Untimed by subject, or a timed mock weighted like the paper.",
    },
    {
      num: 3,
      title: "Review",
      desc: "An explanation for every answer and a list of topics to revise.",
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-14">
        <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime"></span>
          <span>HOW IT WORKS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary">
          Three <span className="marker-highlight">steps</span>
        </h2>
        <p className="text-base text-muted mt-3">
          The fastest and most methodical way to prepare for the HEC NSCT test.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Connecting horizontal track line on desktop */}
        <div className="hidden md:block absolute top-6 left-14 right-14 h-0.5 bg-subtle/80 -z-0" />

        {steps.map((step) => (
          <div
            key={step.num}
            className="step-item interactive-card card-spotlight bg-surface rounded-3xl p-7 border border-subtle space-y-4 group transition-all duration-300 shadow-editorial hover:shadow-xl hover:border-lime/40"
          >
            <div className="w-12 h-12 rounded-full bg-elevated text-lime font-black text-base flex items-center justify-center font-mono shadow-md border border-subtle relative z-10 group-hover:scale-110 group-hover:border-lime transition-transform">
              {step.num}
            </div>
            <h3 className="text-xl font-extrabold text-primary group-hover:text-primary transition-colors">
              {step.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
