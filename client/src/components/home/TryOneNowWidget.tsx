"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight, Sparkles } from "lucide-react";
import { animateOptionClick } from "@/lib/animations";

type DifficultyLevel = "Easy" | "Moderate" | "Difficult";

interface WidgetQuestion {
  id: string;
  category: string;
  difficulty: DifficultyLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const WIDGET_QUESTIONS: WidgetQuestion[] = [
  // EASY QUESTIONS (4)
  {
    id: "easy-1",
    category: "Databases",
    difficulty: "Easy",
    question: "Which SQL clause restricts rows before any aggregate functions are applied?",
    options: ["HAVING", "WHERE", "ORDER BY", "GROUP BY"],
    correctIndex: 1,
    explanation: "WHERE filters rows before aggregation, while HAVING filters groups after GROUP BY aggregation.",
  },
  {
    id: "easy-2",
    category: "DSA",
    difficulty: "Easy",
    question: "What is the time complexity of accessing an array element by its index?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    correctIndex: 0,
    explanation: "Arrays offer O(1) constant time direct access via memory address arithmetic: BaseAddress + Index * ElementSize.",
  },
  {
    id: "easy-3",
    category: "Programming Fundamentals",
    difficulty: "Easy",
    question: "What is the output of passing an argument by value to a function in C++?",
    options: [
      "The function modifies the caller's variable",
      "A copy of the argument is made and original is unchanged",
      "The memory address is swapped automatically",
      "A compilation error occurs if argument is primitive"
    ],
    correctIndex: 1,
    explanation: "Pass-by-value creates an independent stack copy, guaranteeing the caller's original variable remains unmodified.",
  },
  {
    id: "easy-4",
    category: "Operating Systems",
    difficulty: "Easy",
    question: "Which operating system process state transition occurs when an I/O operation completes?",
    options: ["Running -> Terminated", "Waiting/Blocked -> Ready", "Ready -> Running", "New -> Waiting"],
    correctIndex: 1,
    explanation: "When an I/O device signals completion via an interrupt, the waiting process transitions back to the Ready queue to await CPU scheduling.",
  },

  // MODERATE QUESTIONS (4)
  {
    id: "mod-1",
    category: "DSA",
    difficulty: "Moderate",
    question: "Which data structure gives the best average time for checking whether a value is present?",
    options: ["Sorted array", "Linked list", "Hash set", "Stack"],
    correctIndex: 2,
    explanation: "A hash set provides O(1) average lookup using hash table indexing, whereas sorted array takes O(log N) and linked list/stack take O(N).",
  },
  {
    id: "mod-2",
    category: "Problem Solving",
    difficulty: "Moderate",
    question: "Given a 5L and a 3L jug, how many steps are needed to measure exactly 4L of water?",
    options: ["4 steps", "6 steps", "8 steps", "Impossible"],
    correctIndex: 1,
    explanation: "Fill 5L jug, pour into 3L (leaving 2L in 5L). Empty 3L, pour 2L into 3L. Fill 5L again and top off 3L (needs 1L). Exactly 4L remains in 5L jug (6 steps).",
  },
  {
    id: "mod-3",
    category: "Software Engineering",
    difficulty: "Moderate",
    question: "In object-oriented software design, which principle promotes low coupling and high cohesion?",
    options: [
      "Modules should depend heavily on concrete implementations",
      "Modules should have a single responsibility and communicate via abstractions",
      "All classes must share a single global state object",
      "Inheritance should always be favored over composition"
    ],
    correctIndex: 1,
    explanation: "Single Responsibility Principle (SRP) and Dependency Inversion ensure classes do one cohesive job and stay loosely coupled via interfaces.",
  },
  {
    id: "mod-4",
    category: "Computer Networks",
    difficulty: "Moderate",
    question: "Which packet sequence represents a standard TCP three-way connection establishment?",
    options: [
      "SYN -> ACK -> SYN-ACK",
      "SYN -> SYN-ACK -> ACK",
      "ACK -> SYN -> DATA",
      "FIN -> ACK -> SYN"
    ],
    correctIndex: 1,
    explanation: "TCP 3-way handshake begins with client SYN, followed by server SYN-ACK, and finalized by client ACK before payload transmission begins.",
  },

  // DIFFICULT QUESTIONS (4)
  {
    id: "diff-1",
    category: "Operating Systems",
    difficulty: "Difficult",
    question: "Which condition is NOT strictly required for a deadlock to occur according to Coffman?",
    options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
    correctIndex: 2,
    explanation: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. If preemption is allowed, deadlock cannot occur.",
  },
  {
    id: "diff-2",
    category: "Databases",
    difficulty: "Difficult",
    question: "What is the key difference between 3NF and Boyce-Codd Normal Form (BCNF)?",
    options: [
      "3NF allows multi-valued dependencies whereas BCNF prohibits them",
      "In BCNF, for every functional dependency X -> Y, X must strictly be a Superkey",
      "3NF applies to composite keys only whereas BCNF applies to simple keys",
      "BCNF does not require tables to be in First Normal Form"
    ],
    correctIndex: 1,
    explanation: "3NF allows X -> Y if Y is a prime attribute even if X is not a superkey. BCNF removes this relaxation: every determinant X must be a superkey.",
  },
  {
    id: "diff-3",
    category: "DSA & Complexity",
    difficulty: "Difficult",
    question: "According to the Master Theorem, what is the asymptotic solution of recurrence T(n) = 2T(n/2) + O(n)?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    correctIndex: 1,
    explanation: "Here a=2, b=2, and f(n)=O(n). Since log_b(a) = log_2(2) = 1 and f(n) = Θ(n^1), Case 2 applies, giving T(n) = Θ(n log n).",
  },
  {
    id: "diff-4",
    category: "Programming Fundamentals",
    difficulty: "Difficult",
    question: "Given `int arr[4] = {10, 20, 30, 40}; int* p = arr;`, what is the value of `*p++` followed by `*p`?",
    options: [
      "`*p++` returns 10, then `*p` is 20",
      "`*p++` returns 20, then `*p` is 20",
      "`*p++` returns 11, then `*p` is 11",
      "`*p++` returns 10, then `*p` is 30"
    ],
    correctIndex: 0,
    explanation: "Postfix `++` has higher precedence than unary `*`, but yields the original address before incrementing. Thus `*p++` yields 10, advancing p to point to 20.",
  },
];

export function TryOneNowWidget() {
  const [activeDifficulty, setActiveDifficulty] = useState<DifficultyLevel>("Moderate");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Filter questions based on active difficulty tab
  const activeQuestions = WIDGET_QUESTIONS.filter(
    (q) => q.difficulty === activeDifficulty
  );

  const currentQ = activeQuestions[currentIndex] || activeQuestions[0];

  const handleDifficultyChange = (diff: DifficultyLevel) => {
    setActiveDifficulty(diff);
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const handleSelectOption = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedOption !== null) return;
    animateOptionClick(e.currentTarget);
    setSelectedOption(idx);
    setShowExplanation(true);
  };

  const handleSkipOrNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => (prev + 1) % activeQuestions.length);
  };

  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      {/* Main Card */}
      <div className="w-full bg-surface interactive-card card-spotlight rounded-3xl p-6 sm:p-7 shadow-2xl border border-subtle transition-all relative overflow-hidden backdrop-blur-md">

        {/* Top Header Row with dynamic question counter */}
        <div className="flex items-center justify-between pb-3.5 border-b border-subtle/80 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse"></span>
            <span className="text-xs font-semibold text-primary">
              Try one now
            </span>
          </div>
          <div className="text-xs font-mono font-bold text-muted bg-canvas px-2.5 py-0.5 rounded-full border border-subtle/60">
            {currentIndex + 1} / {activeQuestions.length}
          </div>
        </div>

        {/* Category Pill & Difficulty badge */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-lime"></span>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted">
              {currentQ.category}
            </span>
          </div>

          <span
            className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md ${currentQ.difficulty === "Easy"
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
              : currentQ.difficulty === "Moderate"
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
              }`}
          >
            {currentQ.difficulty}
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
                "bg-[#EBFCD0] dark:bg-[#1A2612] border-[#84CC16] dark:border-[#C6F432] !text-[#0D0F0C] dark:!text-[#F7F5EE] font-semibold shadow-sm";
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
                type="button"
                onClick={(e) => handleSelectOption(idx, e)}
                disabled={selectedOption !== null}
                className={btnClasses}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-md text-[11px] flex items-center justify-center font-mono font-bold transition-colors ${isSelected
                      ? isThisCorrect
                        ? "bg-[#0D0F0C] !text-[#C6F432] dark:bg-[#C6F432] dark:!text-[#0D0F0C] font-black"
                        : "bg-red-500 text-white"
                      : isThisCorrect && selectedOption !== null
                        ? "bg-[#0D0F0C] !text-[#C6F432] dark:bg-[#C6F432] dark:!text-[#0D0F0C] font-black"
                        : "bg-surface border border-subtle text-muted"
                      }`}
                  >
                    {letter}
                  </span>
                  <span className={isThisCorrect && selectedOption !== null ? "!text-[#0D0F0C] dark:!text-[#F7F5EE] font-semibold" : ""}>{option}</span>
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
                className={`font-mono font-bold text-[11px] uppercase tracking-wider ${isCorrect ? "text-primary" : "text-red-500"
                  }`}
              >
                {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
              </span>
              <button
                type="button"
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
            type="button"
            onClick={handleSkipOrNext}
            className="font-medium text-primary hover:text-lime transition-colors flex items-center gap-1"
          >
            <span>Skip</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Difficulty Filter Pills under the card matching screenshot */}
      <div className="flex items-center gap-2 mt-4 text-xs font-mono">
        {(["Easy", "Moderate", "Difficult"] as const).map((diff) => {
          const isActive = activeDifficulty === diff;

          return (
            <button
              key={diff}
              type="button"
              onClick={() => handleDifficultyChange(diff)}
              className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer ${isActive
                ? "bg-elevated !text-[#F7F5EE] border border-elevated font-black shadow-md scale-105"
                : "bg-surface/90 border border-subtle text-muted hover:border-primary hover:text-primary"
                }`}
            >
              {diff}
            </button>
          );
        })}
      </div>
    </div>
  );
}
