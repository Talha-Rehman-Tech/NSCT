"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  X,
  AlertCircle,
} from "lucide-react";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { Question } from "@/types/nsct";
import { evaluateTest } from "@/services/nsctApi";
import { usePulse } from "@/context/PulseContext";

function QuizArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { saveTestResult, user } = usePulse();

  const subjectParam = searchParams.get("subject") || "prog-fund";
  const difficultyParam = searchParams.get("difficulty") || "Mixed";
  const countParam = parseInt(searchParams.get("count") || "20", 10);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [completedSession, setCompletedSession] = useState<any | null>(null);

  // Fetch verified questions from PostgreSQL database
  useEffect(() => {
    let isMounted = true;
    async function loadQuestions() {
      setIsLoadingQuestions(true);
      try {
        const queryParams = new URLSearchParams({
          subject: subjectParam,
          difficulty: difficultyParam,
          count: String(countParam),
        });
        if (user?.id) {
          queryParams.append("userId", user.id);
        }

        const res = await fetch(`/api/v1/content/questions?${queryParams.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (json.questions && json.questions.length > 0) {
            if (isMounted) {
              setQuestions(json.questions);
              setIsLoadingQuestions(false);
              return;
            }
          }
        }
      } catch (err) {
        console.warn("[Quiz] Database question fetch fallback:", err);
      }

      // Fallback to sample questions if offline
      if (isMounted) {
        let pool = SAMPLE_NSCT_QUESTIONS;
        if (subjectParam !== "all") {
          const filtered = pool.filter((q) => {
            if (q.subjectId === subjectParam) return true;
            if (
              (q.subjectId === "programming-fundamentals" || q.subjectId === "prog-fund") &&
              (subjectParam === "programming-fundamentals" || subjectParam === "prog-fund")
            ) return true;
            if (
              (q.subjectId === "cyber-security" || q.subjectId === "cyber-sec") &&
              (subjectParam === "cyber-security" || subjectParam === "cyber-sec")
            ) return true;
            if (
              (q.subjectId === "networks-cloud" || q.subjectId === "network-cloud") &&
              (subjectParam === "networks-cloud" || subjectParam === "network-cloud")
            ) return true;
            if (
              (q.subjectId === "software-engineering" || q.subjectId === "software-eng") &&
              (subjectParam === "software-engineering" || subjectParam === "software-eng")
            ) return true;
            return false;
          });
          if (filtered.length > 0) pool = filtered;
        }
        setQuestions(pool.slice(0, Math.min(countParam, pool.length)));
        setIsLoadingQuestions(false);
      }
    }

    loadQuestions();
    return () => {
      isMounted = false;
    };
  }, [subjectParam, difficultyParam, countParam]);

  const subjectMeta =
    OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === subjectParam) || {
      id: "all",
      name: "All Weighted Subjects",
      code: "ALL",
      weightage: 100,
    };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | null>>({});
  const [questionElapsedSec, setQuestionElapsedSec] = useState<number>(0);
  const [timeSpentMap, setTimeSpentMap] = useState<Record<string, number>>({});
  const [totalElapsedSec, setTotalElapsedSec] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const currentQ = questions[currentIndex] || SAMPLE_NSCT_QUESTIONS[0];
  const targetSec = currentQ.targetSec || 60;
  const isPaceExceeded = questionElapsedSec > targetSec;

  // Active Question Timer
  useEffect(() => {
    if (isSubmitting) return;

    const timer = setInterval(() => {
      setQuestionElapsedSec((prev) => prev + 1);
      setTotalElapsedSec((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isSubmitting]);

  // Keyboard navigation & answer selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSubmitting || showSubmitModal) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      if (key === "A") handleSelectAnswer(0);
      else if (key === "B") handleSelectAnswer(1);
      else if (key === "C") handleSelectAnswer(2);
      else if (key === "D") handleSelectAnswer(3);
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, isSubmitting, showSubmitModal, currentQ]);

  const handleSelectAnswer = (optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
    setTimeSpentMap((prev) => ({
      ...prev,
      [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec,
    }));
  };

  const handleClearAnswer = () => {
    setSelectedAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const handleNext = () => {
    setTimeSpentMap((prev) => ({
      ...prev,
      [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec,
    }));
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setQuestionElapsedSec(0);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handlePrev = () => {
    setTimeSpentMap((prev) => ({
      ...prev,
      [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec,
    }));
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setQuestionElapsedSec(0);
    }
  };

  const handleJumpToQuestion = (idx: number) => {
    setTimeSpentMap((prev) => ({
      ...prev,
      [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec,
    }));
    setCurrentIndex(idx);
    setQuestionElapsedSec(0);
    setShowSubmitModal(false);
  };

  const finishQuiz = async () => {
    setIsSubmitting(true);
    setShowSubmitModal(false);

    const finalTimes = {
      ...timeSpentMap,
      [currentQ.id]: (timeSpentMap[currentQ.id] || 0) + questionElapsedSec,
    };

    let sessionResult = await evaluateTest(
      {
        mode: subjectParam === "all" ? "full_weighted" : "subject_specific",
        subjectId: subjectParam,
        difficulty: difficultyParam as any,
        questionCount: questions.length as any,
      },
      questions,
      selectedAnswers,
      finalTimes
    );

    // Verify against PostgreSQL question_answer_keys
    try {
      const submissions = questions.map((q) => ({
        questionId: q.id,
        selectedOptionIndex: selectedAnswers[q.id] ?? -1,
      }));

      const res = await fetch("/api/v1/content/questions/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissions }),
      });

      if (res.ok) {
        const json = await res.json();
        const evalMap = json.evaluated || {};

        const updatedResults: Record<string, any> = {};
        questions.forEach((q) => {
          const ev = evalMap[q.id];
          const prev = sessionResult.results[q.id];
          updatedResults[q.id] = {
            ...prev,
            isCorrect: ev ? ev.isCorrect : prev.isCorrect,
            selectedOptionIndex: prev.selectedOptionIndex,
          };
          if (ev?.curatedExplanation) {
            (q as any).explanation = {
              whyCorrect: ev.curatedExplanation,
            };
          }
        });

        sessionResult = {
          ...sessionResult,
          results: updatedResults,
          correctCount: json.correctCount ?? sessionResult.correctCount,
          incorrectCount: (json.totalCount ?? questions.length) - (json.correctCount ?? sessionResult.correctCount),
          accuracy: json.accuracy ?? sessionResult.accuracy,
        };
      }
    } catch (err) {
      console.warn("[Quiz] Evaluation API verification fallback:", err);
    }

    saveTestResult(sessionResult);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#C6F432", "#0D0F0C", "#F59E0B", "#10B981"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#C6F432", "#0D0F0C"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#C6F432", "#0D0F0C"],
        });
      }, 300);
    } catch {}

    setCompletedSession(sessionResult);
  };

  if (isLoadingQuestions) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-28 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center mx-auto animate-pulse">
          <Clock className="w-6 h-6 animate-spin" />
        </div>
        <h2 className="text-xl font-bold text-primary">Loading Verified HEC NSCT Questions...</h2>
        <p className="text-xs text-muted font-mono">Sampling from 3,210 verified questions in PostgreSQL</p>
      </div>
    );
  }

  // Celebration Screen on Quiz Completion
  if (completedSession) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 sm:py-20 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-elevated text-elevated rounded-3xl p-8 sm:p-12 border border-subtle shadow-2xl relative overflow-hidden text-center space-y-8">
          <div className="absolute right-0 top-0 w-80 h-80 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

          {/* Celebration Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lime/15 border border-lime/30 text-lime font-mono text-xs font-bold shadow-sm">
            <span>🎉 PRACTICE SET COMPLETE</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black text-elevated tracking-tight">
              {completedSession.accuracy >= 80
                ? "Outstanding Work!"
                : completedSession.accuracy >= 60
                ? "Good Effort! Keep Pushing!"
                : "Set Finished — Review Weak Concepts"}
            </h1>
            <p className="text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed">
              Your results for <span className="font-bold text-elevated">{completedSession.subjectName}</span> have been saved. Your cognitive telemetry and readiness index have been updated.
            </p>
          </div>

          {/* 3 Metric Badges */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-2xl bg-canvas/10 border border-subtle/40">
              <span className="text-[10px] font-mono uppercase text-muted block mb-1">Score</span>
              <span className="text-2xl sm:text-3xl font-black font-mono text-lime">
                {completedSession.accuracy}%
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-canvas/10 border border-subtle/40">
              <span className="text-[10px] font-mono uppercase text-muted block mb-1">Solved</span>
              <span className="text-2xl sm:text-3xl font-black font-mono text-elevated">
                {completedSession.correctCount}/{completedSession.totalQuestions}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-canvas/10 border border-subtle/40">
              <span className="text-[10px] font-mono uppercase text-muted block mb-1">Avg Pace</span>
              <span className="text-2xl sm:text-3xl font-black font-mono text-lime">
                {completedSession.avgTimeSec}s
              </span>
            </div>
          </div>

          {/* Two Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/review"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface text-primary border border-subtle hover:border-primary text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Review Answers & Explanations</span>
            </Link>

            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-opacity shadow-lime-glow flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Analyze Results on Dashboard →</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const answeredIndices = questions
    .map((q, idx) => (selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== null ? idx : null))
    .filter((idx): idx is number => idx !== null);

  const unansweredIndices = questions
    .map((q, idx) => (selectedAnswers[q.id] === undefined || selectedAnswers[q.id] === null ? idx : null))
    .filter((idx): idx is number => idx !== null);

  const answeredCount = answeredIndices.length;
  const unansweredCount = unansweredIndices.length;
  const hasSelectedCurrent =
    selectedAnswers[currentQ.id] !== undefined && selectedAnswers[currentQ.id] !== null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      
      {/* Top Header Bar matching Video frame_010 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-elevated text-lime font-mono font-bold text-xs flex items-center justify-center border border-subtle shadow-sm">
              {subjectMeta.code || "NS"}
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-primary leading-tight">
                {subjectMeta.name}
              </h1>
              <div className="text-[11px] text-muted">
                Subject practice • {difficultyParam}
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-5 py-2 rounded-full border border-subtle bg-surface text-primary font-bold text-xs hover:border-primary hover:bg-canvas transition-all shadow-sm"
          >
            Submit
          </button>
        </div>

        {/* Thin progress line under top bar */}
        <div className="w-full bg-canvas h-1 rounded-full overflow-hidden border border-subtle/40">
          <div
            className="bg-lime h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Single-Question Arena Card (Left Column) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-surface rounded-3xl border border-subtle shadow-editorial p-6 sm:p-9 relative overflow-hidden space-y-6">
            
            {/* Question Counter & Topic Tag matching Video */}
            <div className="flex items-center justify-between">
              <div className="text-2xl sm:text-3xl font-black font-mono text-primary">
                {(currentIndex + 1).toString().padStart(2, "0")}
                <span className="text-sm font-sans font-bold text-muted">
                  /{questions.length}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-canvas border border-subtle text-muted">
                {currentQ.topicName || currentQ.subjectName}
              </span>
            </div>

            {/* Question Statement */}
            <h2 className="text-base sm:text-lg font-semibold text-primary leading-relaxed">
              {currentQ.question}
            </h2>

            {/* Code Snippet if present */}
            {currentQ.codeSnippet && (
              <pre className="p-4 rounded-2xl bg-elevated text-lime font-mono text-xs overflow-x-auto border border-subtle shadow-inner">
                <code>{currentQ.codeSnippet}</code>
              </pre>
            )}

            {/* A–D Option Cards matching Video */}
            <div className="space-y-2.5 pt-1">
              {currentQ.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedAnswers[currentQ.id] === idx;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-150 flex items-center justify-between text-xs sm:text-sm font-medium ${
                      isSelected
                        ? "bg-[#EBFCD0] !text-[#0D0F0C] border-[#84CC16] shadow-sm font-semibold dark:bg-[#1A2612] dark:!text-[#F7F5EE] dark:border-[#C6F432] dark:shadow-[0_0_20px_rgba(198,244,50,0.12)]"
                        : "bg-surface border-subtle hover:border-primary/60 hover:bg-canvas/40 text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-6 h-6 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#0D0F0C] !text-[#C6F432] dark:bg-[#C6F432] dark:!text-[#0D0F0C] font-black shadow-sm"
                            : "bg-canvas border border-subtle text-primary"
                        }`}
                      >
                        {letter}
                      </span>
                      <span
                        className={
                          isSelected
                            ? "!text-[#0D0F0C] dark:!text-[#F7F5EE] font-semibold"
                            : "text-primary"
                        }
                      >
                        {opt}
                      </span>
                    </div>

                    {/* Checkmark icon pill on the right when selected */}
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#0D0F0C] !text-[#C6F432] flex items-center justify-center shrink-0 dark:bg-[#C6F432] dark:!text-[#0D0F0C] shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Question Meta & Clear Answer Action matching Video */}
            <div className="flex items-center justify-between pt-3 border-t border-subtle text-xs">
              <div className="flex items-center gap-2">
                {hasSelectedCurrent ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
                    <span className="text-muted dark:text-neutral-300 font-medium">Saved</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-subtle"></span>
                    <span className="text-muted dark:text-neutral-400">Not answered yet</span>
                  </>
                )}
              </div>

              {hasSelectedCurrent && (
                <button
                  onClick={handleClearAnswer}
                  className="text-muted dark:text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-colors text-xs underline underline-offset-4"
                >
                  Clear answer
                </button>
              )}
            </div>

          </div>

          {/* Navigation Controls below Question Card matching Video */}
          <div className="flex items-center justify-between pt-3">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-subtle bg-surface text-primary text-xs sm:text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-canvas transition-all shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="hidden sm:inline text-[11px] font-mono text-muted dark:text-neutral-400">
              Keys: [A] - [D] to answer, [←] [→] to move
            </span>

            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-elevated !text-[#F7F5EE] text-xs sm:text-sm font-bold hover:opacity-90 transition-all shadow-md border border-white/10"
            >
              <span>{currentIndex === questions.length - 1 ? "Submit →" : "Next →"}</span>
            </button>
          </div>
        </div>

        {/* Right Sidebar: Numbered Question Palette matching Video frame_015 */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary">
                Questions
              </h3>
              <span className="font-mono text-xs text-muted dark:text-neutral-400 font-medium">
                {answeredCount}/{questions.length} answered
              </span>
            </div>

            {/* 4x5 Grid of 20 Question Buttons matching Video */}
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered =
                  selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== null;

                let btnStyle =
                  "h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center border ";

                if (isCurrent && isAnswered) {
                  btnStyle +=
                    "bg-[#C6F432] !text-[#0D0F0C] border-[#C6F432] ring-2 ring-neutral-900/60 dark:ring-white/40 font-black shadow-md";
                } else if (isCurrent) {
                  btnStyle +=
                    "bg-elevated !text-[#F7F5EE] border-elevated shadow-md ring-2 ring-lime font-bold";
                } else if (isAnswered) {
                  btnStyle +=
                    "bg-[#C6F432] !text-[#0D0F0C] border-[#C6F432] font-black shadow-sm";
                } else {
                  btnStyle +=
                    "bg-surface border-subtle text-primary hover:border-primary hover:bg-canvas/50 font-semibold";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => handleJumpToQuestion(idx)}
                    className={btnStyle}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend at bottom matching Video */}
            <div className="pt-4 border-t border-subtle space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-[#C6F432] shadow-sm"></span>
                <span className="text-muted dark:text-neutral-300 text-[11px] font-medium">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-surface border border-subtle"></span>
                <span className="text-muted dark:text-neutral-300 text-[11px] font-medium">Not yet</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-elevated border border-lime ring-1 ring-lime/40"></span>
                <span className="text-muted dark:text-neutral-300 text-[11px] font-medium">Current</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SUBMIT MODAL POPUP matching Video frame_020 */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-2xl space-y-6 animate-scaleUp">
            
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-primary">
                Submit your answers?
              </h2>
            </div>

            {/* 2 Summary Metric Cards (Answered vs Unanswered) */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-1 text-center">
                <div className="text-3xl font-black font-mono text-primary">
                  {answeredCount}
                </div>
                <div className="text-xs text-muted font-medium">answered</div>
              </div>

              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 space-y-1 text-center">
                <div className="text-3xl font-black font-mono text-red-600 dark:text-red-400">
                  {unansweredCount}
                </div>
                <div className="text-xs text-red-600 dark:text-red-400 font-medium">
                  unanswered
                </div>
              </div>
            </div>

            {/* Jump to Unanswered Questions Grid */}
            {unansweredCount > 0 && (
              <div className="space-y-2">
                <div className="text-xs text-muted font-medium">
                  Unanswered questions score zero. Jump to one:
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                  {unansweredIndices.map((idx) => (
                    <button
                      key={idx}
                      onClick={() => handleJumpToQuestion(idx)}
                      className="w-8 h-8 rounded-lg bg-canvas border border-subtle hover:border-primary text-xs font-mono font-bold text-primary transition-colors flex items-center justify-center"
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-3 px-4 rounded-2xl border border-subtle text-primary font-bold text-xs sm:text-sm hover:bg-canvas transition-colors"
              >
                Keep working
              </button>

              <button
                type="button"
                onClick={finishQuiz}
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 rounded-2xl bg-elevated text-elevated font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-md disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit answers"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function QuizArenaPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto py-24 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-lime border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted font-mono text-sm">Loading Exam Arena...</p>
        </div>
      }
    >
      <QuizArenaContent />
    </Suspense>
  );
}
