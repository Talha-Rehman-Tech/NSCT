"use client";

import React from "react";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";

export function WeightageTicker() {
  const tickerItems = [
    ...OFFICIAL_NSCT_SYLLABUS,
    ...OFFICIAL_NSCT_SYLLABUS,
    ...OFFICIAL_NSCT_SYLLABUS,
    ...OFFICIAL_NSCT_SYLLABUS,
  ];

  return (
    <div className="w-full bg-elevated text-elevated py-3.5 border-y border-subtle overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {tickerItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-medium">
            <span className="text-lime font-bold font-mono">
              {item.name} {item.weightage}%
            </span>
            <span className="text-muted font-bold">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
