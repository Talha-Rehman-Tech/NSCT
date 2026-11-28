"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowRight, BookOpen, Layers, CheckCircle } from "lucide-react";
import { SYLLABUS_SUBJECTS, TOTAL_COMPETENCIES, TOTAL_EXAM_TOPICS } from "@/data/syllabus";

export default function SyllabusPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>(
    SYLLABUS_SUBJECTS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  );

  const toggleSubject = (id: string) => {
    setExpandedSubjects((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    setExpandedSubjects(
      SYLLABUS_SUBJECTS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
    );
  };

  const collapseAll = () => {
    setExpandedSubjects({});
  };

  // Filter based on search query
  const filteredSubjects = SYLLABUS_SUBJECTS.map((sub) => {
    if (!searchQuery.trim()) return sub;
    const matchesSubjectName = sub.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchedTopics = sub.topics.filter((t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matchesSubjectName || matchedTopics.length > 0) {
      return {
        ...sub,
        topics: matchesSubjectName ? sub.topics : matchedTopics,
      };
    }
    return null;
  }).filter(Boolean) as typeof SYLLABUS_SUBJECTS;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Header */}
      <div className="space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#777] dark:text-[#A0A5B0]">
          <BookOpen className="w-3.5 h-3.5 text-[#84CC16]" />
          <span>Complete Curriculum & Blueprint</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
          NSCT <span className="marker-highlight">syllabus</span>
        </h1>
        <p className="text-base sm:text-lg text-[#666] dark:text-[#A0A5B0] max-w-2xl leading-relaxed">
          {TOTAL_COMPETENCIES} competency areas, {TOTAL_EXAM_TOPICS} official topics and 1,000 explained MCQs. Every subject is weighted in exact proportion to the examination blueprint.
        </p>
      </div>

      {/* Quick Jump Bar */}
      <div className="mb-8 p-3 rounded-2xl bg-white dark:bg-[#161719] border border-[#E7E4DC] dark:border-[#27292D] shadow-sm flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-xs font-mono text-[#888] dark:text-[#777] pl-2 whitespace-nowrap">
          Jump to:
        </span>
        {SYLLABUS_SUBJECTS.map((sub) => (
          <a
            key={sub.id}
            href={`#${sub.id}`}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FAF8F5] dark:bg-[#1F2125] hover:bg-black hover:text-white dark:hover:bg-[#BEF264] dark:hover:text-black transition-colors border border-[#E6E2D8] dark:border-[#2C2E33] flex items-center gap-1.5"
          >
            <span className="font-mono text-[10px] opacity-70">{sub.code}</span>
            <span>{sub.name}</span>
            <span className="text-[10px] text-[#84CC16] font-bold">({sub.weightage}%)</span>
          </a>
        ))}
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search topics (e.g. Hash tables, ACID, OWASP, Pointers)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-[#161719] border border-[#E5E1D7] dark:border-[#27292D] text-sm text-[#141517] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-medium">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-[#EAE6DC] dark:hover:bg-[#202226]"
          >
            Expand all
          </button>
          <span className="text-gray-300 dark:text-gray-700">|</span>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-[#EAE6DC] dark:hover:bg-[#202226]"
          >
            Collapse all
          </button>
        </div>
      </div>

      {/* Subjects Cards List */}
      <div className="space-y-6">
        {filteredSubjects.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#161719] border border-[#E7E4DC] dark:border-[#27292D]">
            <p className="text-gray-500 text-sm">No topics found matching &ldquo;{searchQuery}&rdquo;</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-3 text-xs font-semibold text-[#84CC16] hover:underline"
            >
              Clear search filter
            </button>
          </div>
        ) : (
          filteredSubjects.map((sub, index) => {
            const isExpanded = expandedSubjects[sub.id] ?? true;
            return (
              <div
                key={sub.id}
                id={sub.id}
                className="rounded-3xl bg-white dark:bg-[#161719] border border-[#E7E4DC] dark:border-[#27292D] shadow-sm overflow-hidden transition-all scroll-mt-24"
              >
                {/* Subject Header */}
                <div
                  onClick={() => toggleSubject(sub.id)}
                  className="p-6 sm:p-7 flex items-center justify-between cursor-pointer hover:bg-[#FAF8F5] dark:hover:bg-[#1A1C1F] transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="w-10 h-10 rounded-2xl bg-[#FAF8F5] dark:bg-[#222428] font-mono text-sm font-bold flex items-center justify-center text-[#141517] dark:text-[#BEF264] border border-[#E6E2D8] dark:border-[#333] shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
                          {sub.name}
                        </h2>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#BEF264]/20 text-[#4D7C0F] dark:text-[#BEF264] border border-[#BEF264]/40">
                          {sub.weightage}% weightage
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#666] dark:text-[#999] mt-1 line-clamp-1">
                        {sub.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    <span className="text-xs font-mono text-gray-400 hidden sm:inline-block">
                      {sub.topics.length} topics
                    </span>
                    <button className="p-2 rounded-full text-gray-400 hover:text-black dark:hover:text-white">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Subtopics List and Actions */}
                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#F0ECE1] dark:border-[#222427] space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
                      {sub.topics.map((t, tIdx) => (
                        <div
                          key={t.id}
                          className="p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#1A1C1F] border border-[#EBE7DD] dark:border-[#292B2F] flex items-center justify-between gap-3 group hover:border-[#84CC16] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-5 h-5 rounded-md bg-white dark:bg-[#25272B] text-[10px] font-mono font-bold flex items-center justify-center text-gray-400 group-hover:text-black dark:group-hover:text-white shrink-0">
                              {String(tIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-xs sm:text-sm font-medium text-[#222] dark:text-[#DDD] truncate">
                              {t.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono text-gray-500 bg-white dark:bg-[#25282E] px-2 py-0.5 rounded-md border border-[#E6E2D8] dark:border-[#333]">
                              {t.questionCount || 10} MCQs
                            </span>
                            <Link
                              href={`/practice?subject=${sub.id}&topic=${t.id}`}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-semibold text-[#65A30D] dark:text-[#BEF264] flex items-center gap-0.5"
                              title="Practise this specific topic"
                            >
                              <span>Practice</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Card Footer with Practise Subject CTA */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#F0ECE1] dark:border-[#222427]">
                      <div className="text-xs text-gray-500 font-mono">
                        Official Exam Blueprint • {sub.weightage}% of final score
                      </div>

                      <Link
                        href={`/practice?subject=${sub.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black text-xs font-bold hover:opacity-90 transition-opacity shadow-sm"
                      >
                        <span>Practise {sub.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
