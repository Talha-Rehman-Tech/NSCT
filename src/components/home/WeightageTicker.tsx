"use client";

import React from "react";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";

export function WeightageTicker() {
  const tickerItems = [...SYLLABUS_SUBJECTS, ...SYLLABUS_SUBJECTS];

  return (
    <div className="w-full bg-[#0D0F0C] text-white py-3.5 border-y border-[#252B22] overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {tickerItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-medium">
            <span className="text-[#C6F432] font-bold font-mono">
              {item.name} {item.weightage}%
            </span>
            <span className="text-gray-600 font-bold">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
