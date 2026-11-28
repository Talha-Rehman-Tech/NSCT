"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { animateOptionClick } from "@/lib/animations";

interface WidgetQuestion {
  id: string;
  category: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const WIDGET_QUESTIONS: WidgetQuestion[] = [
  {
    id: "q1",
    category: "DSA",
    difficulty: "Moderate",
    question: "Which data structure gives the best average time for checking whether a value is present?",
    options: ["Sorted array", "Linked list", "Hash set", "Stack"],
    correctIndex: 2,
    explanation: "A hash set provides O(1) average lookup using hash table indexing, whereas sorted array takes O(log N) and linked list/stack take O(N).",
  },
  {
    id: "q2",
    category: "Problem Solving",
    difficulty: "Moderate",
    question: "Given a 5L and a 3L jug, how many steps are needed to measure exactly 4L of water?",
    options: ["4 steps", "6 steps", "8 steps", "Impossible"],
    correctIndex: 1,
    explanation: "Fill 5L jug, pour into 3L jug (leaving 2L in 5L). Empty 3L, pour 2L into 3L. Fill 5L again and top off 3L (which needs 1L). Exactly 4L remains in 5L jug (6 steps).",
  },
  {
    id: "q3",
    category: "Databases",
    difficulty: "Easy",
    question: "Which SQL clause restricts rows before any aggregate functions are applied?",
    options: ["HAVING", "WHERE", "ORDER BY", "GROUP BY"],
    correctIndex: 1,
    explanation: "WHERE filters rows before aggregation, while HAVING filters groups after aggregation.",
  },
  {
    id: "q4",
    category: "Operating Systems",
    difficulty: "Difficult",
    question: "Which condition is NOT strictly required for a deadlock to occur according to Coffman?",
    options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
    correctIndex: 2,
    explanation: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. If preemption is allowed, deadlock cannot occur.",
  },
];

export function TryOneNowWidget() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [activeDifficultyFilter, setActiveDifficultyFilter] = useState<string>("All");

  const currentQ = WIDGET_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedOption !== null) return;
    animateOptionClick(e.currentTarget);
    setSelectedOption(idx);
    setShowExplanation(true);
  };

  const handleSkipOrNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => (prev + 1) % WIDGET_QUESTIONS.length);
  };

  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      {/* Main Card */}
      <div className="w-full bg-surface interactive-card card-spotlight rounded-3xl p-6 sm:p-7 shadow-2xl border border-subtle transition-all relative overflow-hidden backdrop-blur-md">
        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-3.5 border-b border-subtle/80 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse"></span>
            <span className="text-xs font-semibold text-primary">
              Try one now
            </span>
          </div>
          <div className="text-xs font-mono text-muted">
            {currentIndex + 1} / {WIDGET_QUESTIONS.length}
          </div>
        </div>

        {/* Category Pill */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-lime"></span>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted">
            {currentQ.category}
          </span>
        </div>

        {/* Question Text */}
        <h3 className="text-sm sm:text-base font-semibold text-primary leading-snug mb-5 min-h-[48px]">
          {currentQ.question}
        </h3>

        {/* Options List */}
        <div className="space-y-2 mb-4">
          {currentQ.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedOption === idx;
            const isThisCorrect = idx === currentQ.correctIndex;

            let btnClasses =
              "w-full text-left px-3.5 py-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-all duration-150 ";

            if (selectedOption === null) {
              btnClasses +=
                "bg-canvas/50 border-subtle hover:border-primary/80 hover:bg-canvas text-primary";
            } else if (isThisCorrect) {
              btnClasses +=
                "bg-lime/25 border-lime text-primary font-semibold shadow-sm";
            } else if (isSelected && !isThisCorrect) {
              btnClasses +=
                "bg-red-500/15 border-red-500 text-red-600 dark:text-red-400 font-semibold";
            } else {
              btnClasses +=
                "bg-canvas/30 border-subtle/40 opacity-40 text-muted";
            }

            return (
              <button
                key={idx}
                onClick={(e) => handleSelectOption(idx, e)}
                disabled={selectedOption !== null}
                className={btnClasses}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-md text-[11px] flex items-center justify-center font-mono font-bold transition-colors ${
                      isSelected
                        ? isThisCorrect
                          ? "bg-lime text-lime-dark font-black"
                          : "bg-red-500 text-white"
                        : isThisCorrect && selectedOption !== null
                        ? "bg-lime text-lime-dark font-black"
                        : "bg-surface border border-subtle text-muted"
                    }`}
                  >
                    {letter}
                  </span>
                  <span>{option}</span>
                </div>

                {selectedOption !== null && isThisCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                )}
                {isSelected && !isThisCorrect && (
                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Banner (when answered) */}
        {showExplanation && (
          <div className="p-3.5 rounded-xl bg-canvas border border-subtle text-xs leading-relaxed space-y-1.5 mb-3 transition-all animate-fadeIn">
            <div className="flex items-center justify-between">
              <span
                className={`font-mono font-bold text-[11px] uppercase tracking-wider ${
                  isCorrect ? "text-primary" : "text-red-500"
                }`}
              >
                {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
              </span>
              <button
                onClick={handleSkipOrNext}
                className="text-primary font-bold hover:underline flex items-center gap-1 font-mono text-[11px]"
              >
                Next <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <p className="text-muted text-[11px]">
              {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Bottom Status & Skip Action */}
        <div className="flex items-center justify-between pt-2 border-t border-subtle text-[11px] text-muted">
          <span>Every answer comes with an explanation</span>
          <button
            onClick={handleSkipOrNext}
            className="font-medium text-primary hover:text-lime transition-colors flex items-center gap-1"
          >
            <span>Skip</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Difficulty Filter Pills under the card */}
      <div className="flex items-center gap-2 mt-3 text-xs font-mono">
        {(["Easy", "Moderate", "Difficult"] as const).map((diff) => (
          <button
            key={diff}
            onClick={() => setActiveDifficultyFilter(diff)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all ${
              currentQ.difficulty === diff
                ? "bg-elevated text-elevated border-elevated font-semibold shadow-sm"
                : "bg-surface/80 border-subtle text-muted hover:border-primary"
            }`}
          >
            {diff}
          </button>
        ))}
      </div>
    </div>
  );
}
