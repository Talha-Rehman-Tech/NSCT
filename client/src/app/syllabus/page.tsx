"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, ArrowRight, BookOpen, Layers, Sparkles, HelpCircle } from "lucide-react";
import { OFFICIAL_NSCT_SYLLABUS, TOTAL_OFFICIAL_COMPETENCIES, TOTAL_OFFICIAL_TOPICS } from "@/data/nsctSyllabus";
import TopicLessonDrawer from "@/components/syllabus/TopicLessonDrawer";

export default function SyllabusPage() {
  const [activeSubjectId, setActiveSubjectId] = useState<string>("prog-fund");
  const [searchQuery, setSearchQuery] = useState("");
  const isUserClickingRef = useRef(false);

  // Lesson Drawer State
  const [drawerState, setDrawerState] = useState<{
    isOpen: boolean;
    topicId: string | null;
    topicTitle: string | null;
    areaId?: string;
    areaName?: string;
    areaWeightage?: number;
  }>({
    isOpen: false,
    topicId: null,
    topicTitle: null,
  });

  const openLesson = (topicId: string, topicName: string, sub: (typeof OFFICIAL_NSCT_SYLLABUS)[0]) => {
    setDrawerState({
      isOpen: true,
      topicId,
      topicTitle: topicName,
      areaId: sub.id,
      areaName: sub.name,
      areaWeightage: sub.weightage,
    });
  };

  const closeLesson = () => {
    setDrawerState((prev) => ({ ...prev, isOpen: false }));
  };

  // Set up intersection observer to highlight current card in sidebar & visual bar as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (isUserClickingRef.current) return;

      const cardElements = OFFICIAL_NSCT_SYLLABUS.map((sub) => ({
        id: sub.id,
        el: document.getElementById(sub.id),
      })).filter((item) => item.el !== null);

      const scrollPosition = window.scrollY + 180;

      for (let i = cardElements.length - 1; i >= 0; i--) {
        const item = cardElements[i];
        if (item.el && item.el.offsetTop <= scrollPosition) {
          setActiveSubjectId(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSubject = (id: string) => {
    isUserClickingRef.current = true;
    setActiveSubjectId(id);

    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isUserClickingRef.current = false;
    }, 800);
  };

  const scrollToAll = () => {
    setActiveSubjectId("all");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Filter based on search query
  const filteredSubjects = OFFICIAL_NSCT_SYLLABUS.map((sub) => {
    if (!searchQuery.trim()) return sub;
    const q = searchQuery.toLowerCase();
    const matchesSubjectName = sub.name.toLowerCase().includes(q);
    const matchedTopics = sub.subTopics.filter((t) =>
      t.name.toLowerCase().includes(q)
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* 1. Header Section matching Reference Screenshot */}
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
          {TOTAL_OFFICIAL_COMPETENCIES} competency areas, {TOTAL_OFFICIAL_TOPICS} topics, with each area’s share of the paper.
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

      {/* 2. 10-Block Proportional Visual Weightage Bar */}
      <div className="space-y-2.5">
        <div className="w-full flex items-stretch gap-1.5 sm:gap-2.5 h-16 sm:h-20 select-none">
          {OFFICIAL_NSCT_SYLLABUS.map((area) => {
            const isSelected = area.id === activeSubjectId;

            return (
              <button
                key={area.id}
                type="button"
                onClick={() => scrollToSubject(area.id)}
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

        {/* Caption */}
        <p className="text-xs text-muted font-sans">
          Each block is one area, sized by its share of the paper.
        </p>
      </div>

      {/* 3. Main Two-Column Layout (Sticky Left Sidebar + Stacked Right Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4">
        
        {/* Left Column: Sticky Table of Contents Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="bg-surface rounded-3xl p-5 sm:p-6 border border-subtle shadow-editorial space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted font-bold px-2 flex items-center justify-between">
              <span>AREAS</span>
              <span className="text-[10px] bg-canvas border border-subtle px-1.5 py-0.5 rounded text-primary">
                10 Total
              </span>
            </div>

            <nav className="space-y-1 text-xs sm:text-sm font-medium">
              {/* "All areas" Item */}
              <button
                type="button"
                onClick={scrollToAll}
                className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between group ${
                  activeSubjectId === "all"
                    ? "bg-lime text-lime-dark font-bold shadow-sm"
                    : "text-muted hover:text-primary hover:bg-canvas"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className={`w-1.5 h-1.5 rounded-full ${activeSubjectId === "all" ? "bg-lime-dark" : "bg-muted"}`} />
                  <span className="truncate">All areas</span>
                </div>
                <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  activeSubjectId === "all" ? "bg-lime-dark text-lime" : "bg-canvas text-muted group-hover:text-primary"
                }`}>
                  {TOTAL_OFFICIAL_TOPICS}
                </span>
              </button>

              {/* 10 Subject Items */}
              {OFFICIAL_NSCT_SYLLABUS.map((sub) => {
                const isActive = activeSubjectId === sub.id;

                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => scrollToSubject(sub.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between group ${
                      isActive
                        ? "bg-elevated !text-[#F7F5EE] font-bold shadow-sm"
                        : "text-muted hover:text-primary hover:bg-canvas"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? "bg-lime" : "bg-muted/60"}`} />
                      <span className="truncate">{sub.name}</span>
                    </div>

                    <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isActive
                        ? "bg-canvas/20 !text-lime"
                        : "bg-canvas text-muted group-hover:text-primary"
                    }`}>
                      {sub.subTopics.length}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Practice CTA in Sidebar */}
          <div className="bg-canvas/70 rounded-2xl p-4 border border-subtle text-xs space-y-2">
            <div className="font-bold text-primary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span>Weighted Mock Exam</span>
            </div>
            <p className="text-muted text-[11px] leading-relaxed">
              Test all 10 areas proportionally in a timed 100-mark mock exam.
            </p>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-lime pt-1 transition-colors group"
            >
              <span>Build Practice Set</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </aside>

        {/* Right Column: Stacked Subject Cards */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-8">
          
          {/* Live Search Bar */}
          <div className="relative w-full">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search through 149 topics (e.g. Big-O, Joins, Deadlocks, OWASP, Pointers)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface border border-subtle text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-lime shadow-sm transition-all"
            />
          </div>

          {/* Topic Click Hint Pill */}
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-canvas/80 border border-subtle text-xs text-muted">
            <Sparkles className="w-3.5 h-3.5 text-lime shrink-0" />
            <span>
              <strong className="text-primary font-bold">Interactive Lesson Modules: </strong>
              Click on any of the 149 topic bullet items below to study its key concepts, code example, and test yourself on 2 diagnostic practice MCQs.
            </span>
          </div>

          {/* 10 Subject Cards List matching Screenshot 23827801 */}
          <div className="space-y-8">
            {filteredSubjects.map((sub) => {
              // Split topics into 2 balanced columns for the editorial layout
              const halfIndex = Math.ceil(sub.subTopics.length / 2);
              const col1 = sub.subTopics.slice(0, halfIndex);
              const col2 = sub.subTopics.slice(halfIndex);

              return (
                <article
                  key={sub.id}
                  id={sub.id}
                  className="bg-surface rounded-3xl p-7 sm:p-9 border border-subtle shadow-editorial space-y-6 scroll-mt-24 transition-all hover:border-primary/40 interactive-card card-spotlight"
                >
                  {/* Card Header: Subject Name, Metadata & Big Weightage % */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-canvas border border-subtle font-mono font-bold text-xs flex items-center justify-center text-primary">
                          {sub.code}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
                          {sub.name}
                        </h2>
                      </div>
                      <p className="text-xs sm:text-sm text-muted">
                        {sub.subTopics.length} topics • Share of the paper: {sub.weightage}% • Click any topic to study lesson
                      </p>
                    </div>

                    {/* Right: Big Weightage Number with Lime Underline */}
                    <div className="text-right shrink-0">
                      <span className="text-2xl sm:text-3xl font-black font-mono text-primary">
                        {sub.weightage}%
                      </span>
                      <div className="h-1 w-12 bg-lime rounded-full mt-1.5 ml-auto" />
                    </div>
                  </div>

                  {/* Horizontal Divider */}
                  <div className="border-b border-subtle/70" />

                  {/* Two-Column Bulleted Topic List with Clickable Lessons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs sm:text-sm">
                    {/* Left Column */}
                    <div className="space-y-1">
                      {col1.map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => openLesson(topic.id, topic.name, sub)}
                          className="w-full text-left flex items-start gap-2.5 text-muted hover:text-primary transition-all group py-1.5 px-2 rounded-xl hover:bg-canvas cursor-pointer"
                          title="Click to view learning module and practice questions"
                        >
                          <span className="text-lime font-bold text-base leading-none select-none mt-0.5 group-hover:scale-125 transition-transform shrink-0">
                            •
                          </span>
                          <span className="flex-1 font-medium group-hover:underline underline-offset-2">
                            {topic.name}
                          </span>
                          {topic.isWeak && (
                            <span className="text-[9px] font-mono font-bold text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded shrink-0">
                              WEAK
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Right Column */}
                    <div className="space-y-1">
                      {col2.map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => openLesson(topic.id, topic.name, sub)}
                          className="w-full text-left flex items-start gap-2.5 text-muted hover:text-primary transition-all group py-1.5 px-2 rounded-xl hover:bg-canvas cursor-pointer"
                          title="Click to view learning module and practice questions"
                        >
                          <span className="text-lime font-bold text-base leading-none select-none mt-0.5 group-hover:scale-125 transition-transform shrink-0">
                            •
                          </span>
                          <span className="flex-1 font-medium group-hover:underline underline-offset-2">
                            {topic.name}
                          </span>
                          {topic.isWeak && (
                            <span className="text-[9px] font-mono font-bold text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded shrink-0">
                              WEAK
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Link */}
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-muted">
                      Official HEC Blueprint Area
                    </span>
                    <Link
                      href={`/practice?subject=${sub.id}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:text-lime transition-colors group"
                    >
                      <span>Practise this subject</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>

      {/* Interactive Topic Lesson Drawer */}
      <TopicLessonDrawer
        isOpen={drawerState.isOpen}
        onClose={closeLesson}
        topicId={drawerState.topicId}
        topicTitle={drawerState.topicTitle}
        areaId={drawerState.areaId}
        areaName={drawerState.areaName}
        areaWeightage={drawerState.areaWeightage}
      />

    </div>
  );
}
