"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowRight, BookOpen } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS, TOTAL_OFFICIAL_COMPETENCIES, TOTAL_OFFICIAL_TOPICS } from "@/data/nsctSyllabus";
import { setupCardTilt, animateSubjectTransition } from "@/lib/animations";

// Exact visual sequence shown in Screenshot 3 (233259):
// 10%, 10%, 10%, 10%, 5%, 10%, 10%, 10%, 5%, 20%
const SYLLABUS_VISUAL_IDS = [
  "prog-fund",       // 10%
  "dsa",             // 10%
  "software-eng",    // 10%
  "databases",       // 10%
  "os",              // 5%
  "networks-cloud",  // 10%
  "web-dev",         // 10%
  "ai-data",         // 10%
  "cybersecurity",   // 5%
  "problem-solving", // 20%
];

export default function SyllabusPage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("databases");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>(
    OFFICIAL_NSCT_SYLLABUS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  );

  const detailCardRef = useRef<HTMLDivElement>(null);

  // Ordered visual areas for the 10-block proportional bar
  const visualAreas = SYLLABUS_VISUAL_IDS.map(
    (id) => OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === id)!
  );

  const selectedSubject =
    OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === selectedSubjectId) || visualAreas[3];

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    if (detailCardRef.current) {
      cleanup = setupCardTilt(detailCardRef.current);
    }
    return () => {
      cleanup && cleanup();
    };
  }, [selectedSubjectId]);

  const handleSelectArea = (id: string) => {
    setSelectedSubjectId(id);
    if (detailCardRef.current) {
      animateSubjectTransition(detailCardRef.current);
    }
  };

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
      
      {/* 1. Header Section matching Screenshot 233259 */}
      <div className="space-y-3">
        {/* Badge: ⬭ THE SYLLABUS */}
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-muted">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-lime inline-block" />
          <span>THE SYLLABUS</span>
        </div>

        {/* Main Title: NSCT syllabus with marker highlight */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-primary">
          NSCT <span className="marker-highlight">syllabus</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
          10 competency areas, 149 topics, with each area’s share of the paper.
        </p>

        {/* Footnote with link */}
        <p className="text-xs text-muted pt-1">
          Source: HEC. Check the{" "}
          <a
            href="https://hec.gov.pk"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-primary transition-colors"
          >
            NSCT portal
          </a>{" "}
          for updates.
        </p>

        {/* Full-width thin horizontal divider line */}
        <div className="w-full border-b border-subtle/80 pt-2" />
      </div>

      {/* 2. 10-Block Proportional Visual Weightage Bar (Exact match to Screenshot 233259) */}
      <div className="space-y-2.5">
        <div className="w-full flex items-stretch gap-1.5 sm:gap-2.5 h-16 sm:h-20 select-none">
          {visualAreas.map((area) => {
            const isSelected = area.id === selectedSubjectId;

            return (
              <button
                key={area.id}
                type="button"
                onClick={() => handleSelectArea(area.id)}
                style={{ flex: `${area.weightage} 1 0%` }}
                className={`rounded-xl sm:rounded-2xl border transition-all duration-200 flex flex-col justify-between p-2 sm:p-2.5 relative overflow-hidden group text-left ${
                  isSelected
                    ? "bg-elevated !text-[#C6F432] border-elevated shadow-lg scale-y-105 z-10"
                    : "bg-[#EBF7C6] dark:bg-[#1A2315] border-[#D8ED9B] dark:border-[#2C3B22] text-[#0D0F0C] dark:text-[#EAF5C8] hover:bg-[#E2F3B2] dark:hover:bg-[#222E1B] hover:scale-y-102"
                }`}
                title={`${area.name} (${area.weightage}% of paper)`}
              >
                {/* Subject Code Header */}
                <span
                  className={`text-[9px] sm:text-[10px] font-mono font-bold uppercase truncate block ${
                    isSelected ? "!text-[#F7F5EE]/80" : "opacity-60"
                  }`}
                >
                  {area.code}
                </span>

                {/* Percentage on bottom left */}
                <span
                  className={`font-mono font-black text-xs sm:text-base leading-none block ${
                    isSelected ? "!text-[#C6F432]" : "text-primary"
                  }`}
                >
                  {area.weightage}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Caption matching Screenshot 233259 */}
        <p className="text-xs text-muted font-sans">
          Each block is one area, sized by its share of the paper.
        </p>
      </div>

      {/* 3. Featured Obsidian Detail Card matching Screenshot Image 1 */}
      <div className="max-w-xl mx-auto w-full pt-2">
        <div
          ref={detailCardRef}
          className="bg-elevated text-elevated rounded-3xl p-6 sm:p-8 border border-subtle/50 shadow-2xl relative overflow-hidden space-y-6 interactive-card card-spotlight"
        >
          {/* Subtle lime glow in background */}
          <div className="absolute -top-16 -right-16 w-52 h-52 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Row: OFFICIAL HEC AREA + Area Name + Accuracy Badge */}
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div>
              <div className="text-[10px] font-mono tracking-wider text-muted uppercase font-bold">
                OFFICIAL HEC AREA
              </div>
              <h2 className="text-2xl sm:text-3xl font-black !text-[#F7F5EE] tracking-tight mt-1">
                {selectedSubject.name}
              </h2>
            </div>
            <div className="text-3xl sm:text-4xl font-black font-mono text-lime shrink-0">
              {selectedSubject.accuracy || 57}%
            </div>
          </div>

          {/* 3 Pill Stat Boxes matching Image 1 */}
          <div className="grid grid-cols-3 gap-2.5 text-center relative z-10">
            <div className="py-2.5 px-3 rounded-2xl bg-canvas/10 border border-subtle/30">
              <div className="text-muted text-[10px] font-sans font-medium">Weightage</div>
              <div className="font-mono font-bold !text-[#F7F5EE] text-sm mt-0.5">
                {selectedSubject.weightage}%
              </div>
            </div>

            <div className="py-2.5 px-3 rounded-2xl bg-canvas/10 border border-subtle/30">
              <div className="text-muted text-[10px] font-sans font-medium">Avg Pace</div>
              <div className="font-mono font-bold !text-[#F7F5EE] text-sm mt-0.5">
                {selectedSubject.averagePaceSec || 58}s
              </div>
            </div>

            <div className="py-2.5 px-3 rounded-2xl bg-canvas/10 border border-subtle/30">
              <div className="text-muted text-[10px] font-sans font-medium">Subtopics</div>
              <div className="font-mono font-bold text-lime text-sm mt-0.5">
                {selectedSubject.subTopics.length}
              </div>
            </div>
          </div>

          <div className="border-t border-subtle/30 -mx-6 sm:-mx-8 relative z-10" />

          {/* Subtopics List Section matching Image 1 */}
          <div className="space-y-3 relative z-10">
            <div className="text-[10px] font-mono tracking-wider text-muted uppercase font-bold">
              SUB-TOPICS IN {selectedSubject.name.toUpperCase()}
            </div>

            <div className="max-h-56 overflow-y-auto pr-2 space-y-2.5 obsidian-scrollbar">
              {selectedSubject.subTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-subtle/20"
                >
                  <span className="text-muted truncate max-w-[240px] sm:max-w-xs font-medium">
                    {topic.name}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    {topic.isWeak && (
                      <span className="text-[9px] font-mono font-bold text-red-400 bg-red-950/80 border border-red-500/30 px-1.5 py-0.5 rounded">
                        WEAK
                      </span>
                    )}
                    <span className="font-mono text-muted text-xs">
                      {topic.accuracy || 60}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Big Electric Lime Button matching Image 1 */}
          <Link
            href={`/practice?subject=${selectedSubject.id}`}
            className="w-full py-4 rounded-2xl bg-lime text-lime-dark font-black text-sm hover:opacity-95 transition-all shadow-lime-glow flex items-center justify-center gap-2 group relative z-10"
          >
            <span>Practice Weak Subtopics</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* 4. Complete Curriculum Explorer with Live Search */}
      <div className="space-y-6 pt-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-subtle pt-8">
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
              className="px-3 py-1.5 rounded-lg text-muted hover:text-primary hover:bg-surface transition-colors"
            >
              Expand all
            </button>
            <span className="text-subtle">|</span>
            <button
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-lg text-muted hover:text-primary hover:bg-surface transition-colors"
            >
              Collapse all
            </button>
          </div>
        </div>

        {/* 10 Subject Accordion Cards */}
        <div className="space-y-4">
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

    </div>
  );
}
