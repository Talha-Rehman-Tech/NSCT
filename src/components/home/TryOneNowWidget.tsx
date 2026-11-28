"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { QUESTION_BANK } from "@/data/questions";
import { animateOptionClick } from "@/lib/animations";

export function TryOneNowWidget() {
  const sampleQuestions = QUESTION_BANK.slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQ = sampleQuestions[currentIndex];

  const handleSelectOption = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedOption !== null) return; // already answered
    animateOptionClick(e.currentTarget);
    setSelectedOption(idx);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => (prev + 1) % sampleQuestions.length);
  };

  const isCorrect = selectedOption === currentQ.correctOptionIndex;

  return (
    <div className="w-full max-w-lg bg-white dark:bg-[#161719] rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[#E7E4DC] dark:border-[#27292D] transition-all relative overflow-hidden">
      {/* Top Header Badge */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F0ECE2] dark:border-[#25272B] mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse"></span>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#666] dark:text-[#A0A5B0]">
            Try one now • {currentQ.topicName.split("&")[0]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-400">
            {currentIndex + 1} of {sampleQuestions.length}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF8F5] dark:bg-[#202226] text-[#555] dark:text-[#AAA] border border-[#E6E2D8] dark:border-[#333]">
            {currentQ.difficulty}
          </span>
        </div>
      </div>

      {/* Question Text */}
      <h3 className="text-base sm:text-lg font-semibold text-[#141517] dark:text-[#F2F4F7] leading-snug mb-5">
        {currentQ.question}
      </h3>

      {/* Options List */}
      <div className="space-y-2.5 mb-5">
        {currentQ.options.map((option, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isSelected = selectedOption === idx;
          const isThisCorrect = idx === currentQ.correctOptionIndex;

          let btnClasses =
            "w-full text-left p-3.5 rounded-2xl border text-sm font-medium flex items-center justify-between transition-all duration-150 ";

          if (selectedOption === null) {
            btnClasses +=
              "bg-white dark:bg-[#1A1C1F] border-[#E5E1D7] dark:border-[#2C2E33] hover:border-black dark:hover:border-[#BEF264] hover:bg-[#FAF8F5] dark:hover:bg-[#22252A] text-[#222] dark:text-[#DDD]";
          } else if (isThisCorrect) {
            btnClasses +=
              "bg-[#BEF264]/20 border-[#84CC16] text-[#141517] dark:text-[#F2F4F7] font-semibold";
          } else if (isSelected && !isThisCorrect) {
            btnClasses +=
              "bg-red-50 dark:bg-red-950/30 border-red-500 text-red-900 dark:text-red-200 font-semibold";
          } else {
            btnClasses +=
              "bg-gray-50/50 dark:bg-[#151618] border-[#E8E5DD] dark:border-[#25272A] opacity-60 text-gray-500";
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
                  className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center font-bold font-mono transition-colors ${
                    isSelected
                      ? isThisCorrect
                        ? "bg-[#84CC16] text-black"
                        : "bg-red-500 text-white"
                      : isThisCorrect && selectedOption !== null
                      ? "bg-[#84CC16] text-black"
                      : "bg-[#F0ECE1] dark:bg-[#26282E] text-[#555] dark:text-[#AAA]"
                  }`}
                >
                  {letter}
                </span>
                <span className="leading-tight">{option}</span>
              </div>
              {selectedOption !== null && (
                <div>
                  {isThisCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[#84CC16]" />
                  )}
                  {isSelected && !isThisCorrect && (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Feedback & Detailed Explanation */}
      {showExplanation && (
        <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#1A1C1F] border border-[#E7E3D8] dark:border-[#2C2E33] space-y-2 mb-4 animate-fadeIn">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isCorrect
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
              }`}
            >
              {isCorrect ? "Correct answer!" : "Incorrect"}
            </span>
            <span className="text-xs text-gray-500">
              Option {String.fromCharCode(65 + currentQ.correctOptionIndex)} is the right answer.
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#444] dark:text-[#CCC] leading-relaxed">
            {currentQ.explanation.whyCorrect}
          </p>
          {selectedOption !== currentQ.correctOptionIndex &&
            selectedOption !== null &&
            currentQ.explanation.whyIncorrect &&
            currentQ.explanation.whyIncorrect[selectedOption] && (
              <p className="text-xs text-[#888] dark:text-[#999] border-t border-[#EBE7DD] dark:border-[#2E3036] pt-2 italic">
                {currentQ.explanation.whyIncorrect[selectedOption]}
              </p>
            )}
        </div>
      )}

      {/* Widget Footer Controls */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" /> No sign-in needed to sample
        </span>
        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#141517] dark:bg-[#BEF264] text-white dark:text-black hover:opacity-90 transition-opacity"
        >
          {currentIndex === sampleQuestions.length - 1 ? (
            <>
              Restart <RotateCcw className="w-3 h-3" />
            </>
          ) : (
            <>
              Next sample <ArrowRight className="w-3 h-3" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
