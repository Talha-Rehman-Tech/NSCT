"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  Code2,
  ArrowRight,
  Database,
  HelpCircle,
  Clock,
  Sparkles,
  Check
} from "lucide-react";
import { getLearningModule } from "@/data/mockLessons";
import { LearningModule } from "@/data/nsct-syllabus.types";

interface TopicLessonDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  topicId: string | null;
  topicTitle: string | null;
  areaId?: string;
  areaName?: string;
  areaWeightage?: number;
}

export default function TopicLessonDrawer({
  isOpen,
  onClose,
  topicId,
  topicTitle,
  areaId,
  areaName,
  areaWeightage
}: TopicLessonDrawerProps) {
  const [activeTab, setActiveTab] = useState<"lesson" | "practice" | "references">("lesson");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isRevised, setIsRevised] = useState(false);
  const [module, setModule] = useState<LearningModule | null>(null);

  // Load lesson module when topicId changes
  useEffect(() => {
    if (topicId || topicTitle) {
      const mod = getLearningModule(topicId || "", topicTitle || undefined, areaId);
      setModule(mod);
      setSelectedAnswers({});

      // Check revision status from localStorage
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem(`nsct_revised_${mod.id}`);
        setIsRevised(saved === "true");
      }
    }
  }, [topicId, topicTitle, areaId]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const toggleRevised = () => {
    if (!module) return;
    const nextVal = !isRevised;
    setIsRevised(nextVal);
    if (typeof window !== "undefined") {
      localStorage.setItem(`nsct_revised_${module.id}`, String(nextVal));
    }
  };

  const handleSelectOption = (questionId: string, option: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option
    }));
  };

  if (!isOpen || !module) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-2xl bg-surface border-l border-subtle shadow-2xl flex flex-col h-full z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-subtle space-y-4 bg-canvas/40 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-canvas border border-subtle text-primary">
                {areaName || "Competency Topic"}
              </span>
              {areaWeightage && (
                <span className="text-[10px] font-mono font-bold text-lime-dark bg-lime px-2 py-0.5 rounded-md">
                  {areaWeightage}% OF EXAM
                </span>
              )}
              <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md ${
                module.status === "approved"
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
              }`}>
                {module.status === "approved" ? "Approved Module" : "Draft (DB Ready)"}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-muted hover:text-primary hover:bg-canvas transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-primary tracking-tight">
              {module.officialTopicTitle}
            </h2>
            <p className="text-xs text-muted flex items-center gap-1.5">
              <span>Official HEC Topic</span>
              <span>•</span>
              <span className="font-mono">{module.id}</span>
              <span>•</span>
              <span className="text-lime-dark dark:text-lime font-medium">NSCT Pulse Learning Module</span>
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 pt-1 border-b border-subtle/60">
            <button
              type="button"
              onClick={() => setActiveTab("lesson")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "lesson"
                  ? "border-lime text-primary font-black"
                  : "border-transparent text-muted hover:text-primary"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Lesson & Concepts</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("practice")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "practice"
                  ? "border-lime text-primary font-black"
                  : "border-transparent text-muted hover:text-primary"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Practice MCQs ({module.practice.questions.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("references")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "references"
                  ? "border-lime text-primary font-black"
                  : "border-transparent text-muted hover:text-primary"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Blueprint & References</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 obsidian-scrollbar">
          
          {/* TAB 1: LESSON CONTENT */}
          {activeTab === "lesson" && (
            <div className="space-y-6">
              
              {/* Learning Objectives Box */}
              <div className="bg-canvas/70 rounded-2xl p-4 sm:p-5 border border-subtle space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary">
                  <Sparkles className="w-4 h-4 text-lime" />
                  <span>What You Will Learn</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-primary">
                  {module.learningObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-lime font-bold select-none">•</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Simple Explanation */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-muted">
                  Straightforward Explanation
                </h3>
                <p className="text-sm sm:text-base text-primary leading-relaxed">
                  {module.lesson.simpleExplanation}
                </p>
              </div>

              {/* Key Concepts */}
              <div className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-muted">
                  Essential Concepts & Rules
                </h3>
                <div className="space-y-2.5">
                  {module.lesson.keyConcepts.map((concept, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-surface border border-subtle text-xs sm:text-sm text-primary flex items-start gap-3 shadow-xs"
                    >
                      <span className="w-5 h-5 rounded-md bg-canvas font-mono font-bold text-[10px] flex items-center justify-center shrink-0 border border-subtle text-muted">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{concept}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Worked Example */}
              {module.lesson.workedExample && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-wider text-muted">
                    <Code2 className="w-4 h-4 text-lime" />
                    <span>Worked Example: {module.lesson.workedExample.scenario}</span>
                  </div>

                  {module.lesson.workedExample.codeSnippet && (
                    <pre className="p-4 rounded-2xl bg-elevated !text-[#F7F5EE] font-mono text-xs overflow-x-auto border border-elevated">
                      <code>{module.lesson.workedExample.codeSnippet}</code>
                    </pre>
                  )}

                  <p className="text-xs sm:text-sm text-muted bg-canvas p-3.5 rounded-xl border border-subtle">
                    <strong className="text-primary font-semibold">Walkthrough: </strong>
                    {module.lesson.workedExample.explanation}
                  </p>
                </div>
              )}

              {/* Common Mistakes */}
              {module.lesson.commonMistakes.length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Common Exam Traps & Misunderstandings</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-amber-900 dark:text-amber-200">
                    {module.lesson.commonMistakes.map((mistake, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Revision Bullets */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-wider text-muted">
                  <Lightbulb className="w-4 h-4 text-lime" />
                  <span>High-Yield Revision Takeaways</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {module.lesson.quickRevision.map((point, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-canvas/60 border border-subtle text-xs text-primary flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PRACTICE MCQs */}
          {activeTab === "practice" && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-canvas border border-subtle text-xs space-y-1">
                <p className="font-bold text-primary flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-lime" />
                  <span>NSCT Diagnostic Drill Mode (60s Target per MCQ)</span>
                </p>
                <p className="text-muted text-[11px]">
                  Original NSCT Pulse practice questions prepared strictly for this official topic. Select an option to see instant feedback and conceptual explanation.
                </p>
              </div>

              {module.practice.questions.length === 0 ? (
                <div className="text-center py-12 text-muted text-sm">
                  Practice questions are being calibrated for this topic.
                </div>
              ) : (
                <div className="space-y-6">
                  {module.practice.questions.map((q, idx) => {
                    const userSelected = selectedAnswers[q.id];
                    const isAnswered = !!userSelected;
                    const isCorrect = userSelected === q.correctAnswer;

                    return (
                      <div
                        key={q.id}
                        className="p-5 rounded-2xl bg-surface border border-subtle space-y-4 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-bold text-muted">
                            QUESTION {idx + 1} OF {module.practice.questions.length}
                          </span>
                          <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                            q.difficulty === "easy"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : q.difficulty === "medium"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : "bg-red-500/10 text-red-600 dark:text-red-400"
                          }`}>
                            {q.difficulty}
                          </span>
                        </div>

                        <p className="text-sm font-semibold text-primary leading-relaxed">
                          {q.prompt}
                        </p>

                        {q.codeSnippet && (
                          <pre className="p-3 rounded-xl bg-elevated !text-[#F7F5EE] font-mono text-xs overflow-x-auto border border-elevated">
                            <code>{q.codeSnippet}</code>
                          </pre>
                        )}

                        {/* Options */}
                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const optionLetter = String.fromCharCode(65 + optIdx);
                            const isThisSelected = userSelected === opt;
                            const isThisCorrect = opt === q.correctAnswer;

                            let optClasses = "border-subtle bg-surface hover:bg-canvas text-primary";
                            if (isAnswered) {
                              if (isThisCorrect) {
                                optClasses = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold";
                              } else if (isThisSelected && !isCorrect) {
                                optClasses = "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300 line-through";
                              } else {
                                optClasses = "border-subtle/50 opacity-50 text-muted";
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={isAnswered}
                                onClick={() => handleSelectOption(q.id, opt)}
                                className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between transition-all ${optClasses}`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="w-6 h-6 rounded-md bg-canvas font-mono font-bold text-xs flex items-center justify-center border border-subtle shrink-0">
                                    {optionLetter}
                                  </span>
                                  <span>{opt}</span>
                                </div>
                                {isAnswered && isThisCorrect && (
                                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Answer Explanation Box */}
                        {isAnswered && (
                          <div className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                            isCorrect
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-900 dark:text-emerald-200"
                              : "bg-amber-500/10 border-amber-500/20 text-amber-900 dark:text-amber-200"
                          }`}>
                            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider font-mono text-[11px]">
                              {isCorrect ? (
                                <span className="text-emerald-600 dark:text-emerald-400">✓ Correct Answer!</span>
                              ) : (
                                <span className="text-amber-600 dark:text-amber-400">✕ Conceptual Clarification</span>
                              )}
                            </div>
                            <p className="leading-relaxed">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REFERENCES & BLUEPRINT */}
          {activeTab === "references" && (
            <div className="space-y-6">
              
              {/* Official HEC Citation Notice */}
              <div className="p-4 sm:p-5 rounded-2xl bg-canvas border border-subtle space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-muted flex items-center gap-2">
                  <Database className="w-4 h-4 text-lime" />
                  <span>Official HEC Curriculum Source</span>
                </div>
                <p className="text-xs text-primary leading-relaxed">
                  The topic title <strong className="font-bold">"{module.officialTopicTitle}"</strong> and its allocation under <strong className="font-bold">{areaName || "Official Area"}</strong> are specified in HEC Annexure-A.
                </p>
                <div className="pt-1">
                  <a
                    href="https://nsct.hec.gov.pk/AreasOfCompetencies"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-lime-dark dark:text-lime hover:underline"
                  >
                    <span>View Official HEC NSCT Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Teaching Textbooks References */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted">
                  Recommended Textbooks & Technical References
                </h3>
                <div className="space-y-2">
                  {module.references.map((ref, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-surface border border-subtle text-xs space-y-1 shadow-xs"
                    >
                      <div className="font-bold text-primary flex items-center justify-between">
                        <span>{ref.title}</span>
                        {ref.publisher && (
                          <span className="text-[10px] font-mono text-muted">{ref.publisher}</span>
                        )}
                      </div>
                      {ref.relevance && (
                        <p className="text-muted text-[11px] leading-relaxed">{ref.relevance}</p>
                      )}
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono text-lime-dark dark:text-lime hover:underline inline-flex items-center gap-1 pt-1"
                        >
                          <span>{ref.url}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Scope Notes */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted">
                  Scope Notes & Boundaries
                </h3>
                <div className="bg-canvas p-4 rounded-xl border border-subtle text-xs text-muted space-y-1.5">
                  {module.scopeNotes.map((note, idx) => (
                    <p key={idx} className="flex items-start gap-2">
                      <span className="text-lime font-bold">•</span>
                      <span>{note}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Database Ready Tag */}
              <div className="p-3.5 rounded-xl border border-dashed border-subtle flex items-center justify-between text-xs text-muted font-mono">
                <span>Database Schema: LearningModule v1.0</span>
                <span className="text-emerald-500 font-bold">✓ Ready for Database Sync</span>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-subtle bg-canvas/40 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleRevised}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
              isRevised
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-black"
                : "bg-surface border-subtle text-muted hover:text-primary"
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isRevised ? "text-emerald-500" : "text-muted"}`} />
            <span>{isRevised ? "Marked as Revised" : "Mark as Revised"}</span>
          </button>

          <div className="flex items-center gap-2">
            <Link
              href={`/practice?subject=${areaId || "prog-fund"}`}
              className="px-4 py-2.5 rounded-xl bg-lime text-lime-dark font-black text-xs hover:bg-lime/90 transition-all flex items-center gap-1.5 shadow-sm"
              onClick={onClose}
            >
              <span>Build Practice Set</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
