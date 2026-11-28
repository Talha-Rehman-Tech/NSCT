"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowRight, BookOpen, Layers, CheckCircle } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS, TOTAL_OFFICIAL_COMPETENCIES, TOTAL_OFFICIAL_TOPICS } from "@/data/nsctSyllabus";

export default function SyllabusPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>(
    OFFICIAL_NSCT_SYLLABUS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  );

  const toggleSubject = (id: string) => {
    setExpandedSubjects((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    setExpandedSubjects(
      OFFICIAL_NSCT_SYLLABUS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
    );
  };

  const collapseAll = () => {
    setExpandedSubjects({});
  };

  // Filter based on search query
  const filteredSubjects = OFFICIAL_NSCT_SYLLABUS.map((sub) => {
    if (!searchQuery.trim()) return sub;
    const matchesSubjectName = sub.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchedTopics = sub.subTopics.filter((t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matchesSubjectName || matchedTopics.length > 0) {
      return {
        ...sub,
        subTopics: matchesSubjectName ? sub.subTopics : matchedTopics,
      };
    }
    return null;
  }).filter(Boolean) as typeof OFFICIAL_NSCT_SYLLABUS;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-muted">
          <BookOpen className="w-3.5 h-3.5 text-lime" />
          <span>OFFICIAL CURRICULUM &amp; BLUEPRINT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary">
          NSCT <span className="marker-highlight">syllabus</span>
        </h1>
        <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
          {TOTAL_OFFICIAL_COMPETENCIES} competency areas, {TOTAL_OFFICIAL_TOPICS} official topics and 100% weighted examination blueprint.
        </p>
      </div>

      {/* Quick Jump Bar */}
      <div className="p-3 rounded-2xl bg-surface border border-subtle shadow-sm flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-xs font-mono text-muted pl-2 whitespace-nowrap">
          Jump to:
        </span>
        {OFFICIAL_NSCT_SYLLABUS.map((sub) => (
          <a
            key={sub.id}
            href={`#${sub.id}`}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-canvas hover:bg-elevated hover:text-elevated transition-colors border border-subtle flex items-center gap-1.5"
          >
            <span className="font-mono text-[10px] opacity-70">{sub.code}</span>
            <span>{sub.name}</span>
            <span className="text-[10px] text-lime font-bold">({sub.weightage}%)</span>
          </a>
        ))}
      </div>

      {/* Search and Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search topics (e.g. Hash tables, ACID, OWASP, Pointers)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-surface border border-subtle text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-lime"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-medium">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 rounded-lg text-muted hover:text-primary hover:bg-surface"
          >
            Expand all
          </button>
          <span className="text-subtle">|</span>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-lg text-muted hover:text-primary hover:bg-surface"
          >
            Collapse all
          </button>
        </div>
      </div>

      {/* 10 Subject Cards List matching mockup #8 */}
      <div className="space-y-6">
        {filteredSubjects.map((sub) => {
          const isExpanded = !!expandedSubjects[sub.id];

          return (
            <div
              key={sub.id}
              id={sub.id}
              className="bg-surface rounded-3xl border border-subtle shadow-editorial overflow-hidden transition-all scroll-mt-24"
            >
              {/* Header Bar */}
              <div
                onClick={() => toggleSubject(sub.id)}
                className="p-6 sm:p-7 flex items-center justify-between cursor-pointer hover:bg-canvas/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-canvas border border-subtle flex items-center justify-center font-mono font-black text-sm text-primary">
                    {sub.code}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-primary">{sub.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-lime/20 text-primary border border-lime/30">
                        {sub.weightage}% of Paper
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1 max-w-xl">{sub.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted hidden sm:inline">
                    {sub.subTopics.length} official topics
                  </span>
                  <div className="p-2 rounded-full bg-canvas text-muted">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Collapsible Topics Grid */}
              {isExpanded && (
                <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-subtle/60 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {sub.subTopics.map((topic, i) => (
                      <div
                        key={topic.id}
                        className="p-3.5 rounded-2xl bg-canvas border border-subtle text-xs flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-muted">
                            {(i + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="font-medium text-primary">{topic.name}</span>
                        </div>
                        {topic.isWeak && (
                          <span className="text-[9px] font-mono font-bold text-red-600 dark:text-red-400 bg-red-500/15 border border-red-500/30 px-1.5 py-0.5 rounded">
                            WEAK
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-mono text-muted">
                      Official Blueprint Proportion: {sub.weightage} marks in 100-mark exam
                    </span>
                    <Link
                      href={`/quiz?subject=${sub.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-elevated !text-[#F7F5EE] text-xs font-bold hover:opacity-90 transition-opacity shadow-sm"
                    >
                      <span className="!text-[#F7F5EE]">Practise This Subject</span>
                      <ArrowRight className="w-3.5 h-3.5 !text-[#F7F5EE]" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
