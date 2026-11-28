"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

export function ThreeSteps() {
  const steps = [
    {
      num: 1,
      title: "Choose",
      desc: "Pick any subject or all 10, select Easy, Moderate, or Difficult, and set question length from 10 to 100.",
    },
    {
      num: 2,
      title: "Practise",
      desc: "Practise untimed with immediate answer feedback, or sit a timed mock weighted strictly like the official blueprint.",
    },
    {
      num: 3,
      title: "Review",
      desc: "Learn from comprehensive explanations for right and wrong options, and target your dashboard's 'Topics to Revise'.",
    },
  ];

  return (
    <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
          Three <span className="marker-highlight">steps</span>
        </h2>
        <p className="text-base text-[#666] dark:text-[#A0A5B0] mt-3">
          The fastest and most methodical way to prepare for the test.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Horizontal connector line on desktop */}
        <div className="hidden md:block absolute top-7 left-12 right-12 h-0.5 bg-[#E2DED5] dark:bg-[#25282E] -z-10" />

        {steps.map((step) => (
          <div key={step.num} className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0C0D0E] text-white dark:bg-[#BEF264] dark:text-black font-extrabold text-lg flex items-center justify-center font-mono shadow-md">
              {step.num}
            </div>
            <h3 className="text-xl font-bold text-[#141517] dark:text-[#F2F4F7]">
              {step.title}
            </h3>
            <p className="text-sm text-[#666] dark:text-[#A0A5B0] leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
