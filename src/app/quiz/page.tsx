"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Clock,
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import { Question } from "@/types/nsct";
import { evaluateTest } from "@/services/nsctApi";
import { usePulse } from "@/context/PulseContext";

function QuizArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { saveTestResult } = usePulse();

  const subjectParam = searchParams.get("subject") || "all";
  const countParam = parseInt(searchParams.get("count") || "20", 10);

  // Filter or sample questions
  const [questions] = useState<Question[]>(() => {
    let pool = SAMPLE_NSCT_QUESTIONS;
    if (subjectParam !== "all") {
      const filtered = pool.filter((q) => q.subjectId === subjectParam);
      if (filtered.length > 0) pool = filtered;
    }
    return pool.slice(0, Math.min(countParam, pool.length));
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | null>>({});
  const [questionElapsedSec, setQuestionElapsedSec] = useState<number>(0);
  const [timeSpentMap, setTimeSpentMap] = useState<Record<string, number>>({});
  const [totalElapsedSec, setTotalElapsedSec] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      if (isSubmitting) return;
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
  }, [currentIndex, isSubmitting, questionElapsedSec, currentQ]);

  const handleSelectAnswer = (optionIdx: number) => {
    // Record answer and elapsed time
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
    setTimeSpentMap((prev) => ({ ...prev, [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec }));
  };

  const handleNext = () => {
    // Save current time before moving
    setTimeSpentMap((prev) => ({ ...prev, [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec }));
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setQuestionElapsedSec(0);
    } else {
      finishQuiz();
    }
  };

  const handlePrev = () => {
    setTimeSpentMap((prev) => ({ ...prev, [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec }));
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setQuestionElapsedSec(0);
    }
  };

  const finishQuiz = async () => {
    setIsSubmitting(true);
    const finalTimes = {
      ...timeSpentMap,
      [currentQ.id]: (timeSpentMap[currentQ.id] || 0) + questionElapsedSec,
    };

    const sessionResult = await evaluateTest(
      {
        mode: subjectParam === "all" ? "full_weighted" : "subject_specific",
        subjectId: subjectParam,
        difficulty: "Mixed",
        questionCount: questions.length as any,
      },
      questions,
      selectedAnswers,
      finalTimes
    );

    saveTestResult(sessionResult);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#C6F432", "#0D0F0C", "#F59E0B"],
      });
    } catch {}

    setTimeout(() => {
      router.push("/review");
    }, 600);
  };

  const answeredCount = Object.keys(selectedAnswers).filter((k) => selectedAnswers[k] !== null).length;
  const progressRatio = Math.min(questionElapsedSec / targetSec, 1.5);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-subtle">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-elevated text-lime flex items-center justify-center font-bold text-xs">
            {currentQ.subjectId === "databases" ? "DB" : currentQ.subjectId === "prog-fund" ? "PF" : "NS"}
          </div>
          <div>
            <h2 className="text-sm font-bold text-primary">{currentQ.subjectName}</h2>
            <div className="text-[11px] font-mono text-muted">{currentQ.topicName}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-muted" />
            <span>Total: {Math.floor(totalElapsedSec / 60)}:{(totalElapsedSec % 60).toString().padStart(2, "0")}</span>
          </div>

          <button
            onClick={finishQuiz}
            className="px-4 py-1.5 rounded-full bg-elevated text-elevated font-semibold text-xs hover:opacity-90 transition-opacity"
          >
            Submit Exam
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Single-Question Arena Card */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-surface rounded-3xl border border-subtle shadow-editorial p-6 sm:p-10 relative overflow-hidden space-y-6">
            {/* 60-Second Cognitive Pace Bar at Top */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted">Item Pace Clock</span>
                {isPaceExceeded ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-alert-amber animate-pulse">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Pace Alert: &gt;60s (+{questionElapsedSec - targetSec}s)
                  </span>
                ) : (
                  <span className="text-muted">
                    {questionElapsedSec}s / {targetSec}s Target
                  </span>
                )}
              </div>
              <div className="w-full bg-canvas h-2 rounded-full overflow-hidden border border-subtle">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isPaceExceeded ? "bg-alert-amber animate-pace-warning" : "bg-lime"
                  }`}
                  style={{ width: `${Math.min((questionElapsedSec / targetSec) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Question Counter & Difficulty */}
            <div className="flex items-center justify-between pt-2">
              <div className="text-2xl sm:text-3xl font-black font-mono text-primary">
                {(currentIndex + 1).toString().padStart(2, "0")}
                <span className="text-sm font-sans font-bold text-muted"> / {questions.length}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-canvas border border-subtle text-muted">
                {currentQ.difficulty}
              </span>
            </div>

            {/* Question Statement */}
            <h3 className="text-base sm:text-lg font-bold text-primary leading-relaxed">
              {currentQ.question}
            </h3>

            {/* Code Snippet if present */}
            {currentQ.codeSnippet && (
              <pre className="p-4 rounded-2xl bg-elevated text-lime font-mono text-xs overflow-x-auto border border-subtle shadow-inner">
                <code>{currentQ.codeSnippet}</code>
              </pre>
            )}

            {/* Clean A-D Option Rows */}
            <div className="space-y-3 pt-2">
              {currentQ.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedAnswers[currentQ.id] === idx;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between text-xs sm:text-sm font-medium ${
                      isSelected
                        ? "bg-elevated text-elevated border-elevated shadow-md ring-2 ring-lime"
                        : "bg-canvas border-subtle hover:border-primary text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-7 h-7 rounded-xl font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-lime text-elevated" : "bg-surface border border-subtle text-primary"
                        }`}
                      >
                        {letter}
                      </span>
                      <span>{opt}</span>
                    </div>

                    {isSelected && <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Nav controls & Keyboard Hint */}
            <div className="flex items-center justify-between pt-6 border-t border-subtle">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-subtle text-xs font-semibold text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-canvas"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="hidden sm:inline text-[11px] font-mono text-muted">
                Keys: A–D to answer, ← → to move
              </span>

              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-elevated text-elevated text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>{currentIndex === questions.length - 1 ? "Review & Finish" : "Next"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Numbered Question Palette */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-surface rounded-3xl p-6 border border-subtle shadow-editorial space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted">
                Question Palette
              </h4>
              <span className="font-mono text-xs font-bold text-primary">
                {answeredCount} / {questions.length} answered
              </span>
            </div>

            {/* Grid of question buttons */}
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== null;

                let btnStyle = "border border-subtle bg-canvas text-primary hover:border-primary";
                if (isCurrent) {
                  btnStyle = "bg-elevated text-elevated border-elevated font-black shadow-md ring-2 ring-lime";
                } else if (isAnswered) {
                  btnStyle = "bg-lime text-elevated font-black border-lime";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setTimeSpentMap((prev) => ({ ...prev, [currentQ.id]: (prev[currentQ.id] || 0) + questionElapsedSec }));
                      setCurrentIndex(idx);
                      setQuestionElapsedSec(0);
                    }}
                    className={`h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center ${btnStyle}`}
                  >
                    {(idx + 1).toString().padStart(2, "0")}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-4 border-t border-subtle space-y-2 text-xs font-medium text-muted">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-lime inline-block" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-elevated inline-block" />
                <span>Current Question</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-canvas border border-subtle inline-block" />
                <span>Not answered yet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono">Loading Exam Arena...</div>}>
      <QuizArenaContent />
    </Suspense>
  );
}
