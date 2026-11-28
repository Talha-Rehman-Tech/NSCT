"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, BookOpen, Layers, CheckCircle2 } from "lucide-react";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";
import { usePulse } from "@/context/PulseContext";

export function TenAreasSection() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(SYLLABUS_SUBJECTS[9].id); // Problem Solving (20%)
  const { subjectMasteries } = usePulse();

  const selectedSubject =
    SYLLABUS_SUBJECTS.find((s) => s.id === selectedSubjectId) || SYLLABUS_SUBJECTS[0];

  const currentMastery = subjectMasteries.find((s) => s.subjectId === selectedSubjectId);

  return (
    <section id="topics" className="py-20 md:py-28 bg-[#F7F5EE] border-y border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
            OFFICIAL HEC BLUEPRINT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0D0F0C]">
            Ten areas, one <span className="marker-highlight">plan</span>
          </h2>
          <p className="text-base text-gray-600 mt-3">
            The paper is weighted as follows. Click on any competency area to explore its topics and begin targeted practice.
          </p>
        </div>

        {/* Split Grid: Left List vs Right Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 10 subjects list */}
          <div className="lg:col-span-7 space-y-2">
            {SYLLABUS_SUBJECTS.map((sub) => {
              const isSelected = sub.id === selectedSubjectId;
              const mastery = subjectMasteries.find((s) => s.subjectId === sub.id);

              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-150 flex items-center justify-between border ${
                    isSelected
                      ? "bg-white border-[#0D0F0C] shadow-md ring-1 ring-[#0D0F0C]"
                      : "bg-white border-[#E5E2D9] hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#EFECE1] font-mono text-xs font-bold flex items-center justify-center text-gray-700">
                      {sub.code}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-[#0D0F0C]">
                      {sub.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Visual Progress / Weight Indicator */}
                    <div className="w-24 sm:w-36 bg-[#EFECE1] h-2.5 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className="bg-[#C6F432] h-full rounded-full transition-all"
                        style={{ width: `${sub.weightage * 5}%` }}
                      />
                    </div>

                    <span className="font-mono text-xs font-bold text-[#0D0F0C] min-w-[36px] text-right">
                      {sub.weightage}%
                    </span>

                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Active Subject Detail Card (#0D0F0C Obsidian Black) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#0D0F0C] text-white rounded-3xl p-7 border border-[#252B22] shadow-editorial-dark relative overflow-hidden space-y-6">
              {/* Weightage Badge */}
              <div className="flex items-center justify-between">
                <div className="text-4xl sm:text-5xl font-black text-[#C6F432] font-mono">
                  {selectedSubject.weightage}%
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#1A1E18] text-gray-300 border border-[#252B22]">
                  Code: {selectedSubject.code}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {selectedSubject.name}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {selectedSubject.description}
                </p>
              </div>

              {/* Subtopics preview & mastery */}
              <div className="space-y-2 border-t border-[#252B22] pt-4">
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono mb-2">
                  <span>{selectedSubject.topics.length} Official Sub-topics</span>
                  <span className="text-[#C6F432]">
                    Accuracy: {currentMastery ? `${currentMastery.accuracy}%` : "Nominal"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {selectedSubject.topics.map((t) => (
                    <span
                      key={t.id}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#141712] text-gray-300 border border-[#252B22]"
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  href={`/quiz?subject=${selectedSubject.id}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#C6F432] text-[#0D0F0C] font-black text-sm hover:opacity-90 transition-opacity shadow-lime-glow"
                >
                  <span>Drill {selectedSubject.name} in Arena</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
