"use client";

import React, { useState } from "react";
import { Sparkles, Clock, AlertTriangle, ChevronDown, ChevronUp, Zap, CheckCircle2, XCircle } from "lucide-react";
import { explainMistakeWithAi } from "@/services/nsctApi";
import { MistakeDryRunResult } from "@/types/nsct";

interface AiMistakeDryRunProps {
  questionId: string;
  questionText: string;
  selectedOption: string;
  correctOption: string;
  codeSnippet?: string;
  timeSpentSec?: number;
  isSlow?: boolean;
  isIncorrect?: boolean;
  subjectName?: string;
  topicName?: string;
}

export default function AiMistakeDryRun({
  questionId,
  questionText,
  selectedOption,
  correctOption,
  codeSnippet,
  timeSpentSec = 0,
  isSlow = false,
  isIncorrect = true,
  subjectName,
  topicName,
}: AiMistakeDryRunProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<MistakeDryRunResult | null>(null);

  const handleToggle = async () => {
    if (!isOpen && !data) {
      setLoading(true);
      setIsOpen(true);
      try {
        const result = await explainMistakeWithAi({
          questionId,
          questionText,
          selectedOption,
          correctOption,
          codeSnippet,
          timeSpentSec,
          subjectName,
          topicName,
        });
        setData(result);
      } catch (err) {
        console.error("Failed to load dry-run:", err);
      } finally {
        setLoading(false);
      }
    } else {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="pt-2">
      {/* Interactive Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        className={`w-full flex items-center justify-between p-3 rounded-2xl border text-xs font-bold transition-all shadow-xs group ${
          isOpen
            ? "bg-elevated !text-[#F7F5EE] border-elevated"
            : "bg-surface hover:bg-canvas border-subtle text-primary hover:border-primary/50"
        }`}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <div className="w-6 h-6 rounded-lg bg-lime/20 text-lime flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-lime fill-lime/30" />
          </div>
          <span className="font-mono tracking-tight font-black">
            AI Mistake Dry-Run
          </span>

          {isIncorrect && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/20">
              Failed Option
            </span>
          )}

          {isSlow && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>Slow Pace ({timeSpentSec}s &gt; 60s)</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted group-hover:text-primary">
          <span>{isOpen ? "Hide Analysis" : "Inspect Step-by-Step"}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Expanded Dry-Run Details Card */}
      {isOpen && (
        <div className="mt-2.5 p-5 rounded-2xl bg-canvas border border-subtle space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {loading ? (
            <div className="py-6 flex flex-col items-center justify-center gap-2 text-xs font-mono text-muted">
              <Sparkles className="w-5 h-5 text-lime animate-spin" />
              <span>Synthesizing cognitive dry-run & 60s exam shortcut...</span>
            </div>
          ) : data ? (
            <div className="space-y-4 text-xs leading-relaxed">
              
              {/* 1. Why Chosen Option Failed */}
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 space-y-1.5">
                <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-[11px] text-red-600 dark:text-red-400">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Why Chosen Option Failed:</span>
                </div>
                <p className="text-red-950 dark:text-red-200 font-medium">
                  {data.whyChosenOptionFailed}
                </p>
              </div>

              {/* 2. 3-Step Mental Dry-Run */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-[11px] text-muted">
                  <Zap className="w-3.5 h-3.5 text-lime" />
                  <span>3-Step Mental Dry-Run Trace:</span>
                </div>
                <div className="space-y-2">
                  {data.dryRunSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-surface border border-subtle flex items-start gap-3 shadow-xs"
                    >
                      <span className="w-5 h-5 rounded-md bg-canvas font-mono font-black text-[10px] flex items-center justify-center shrink-0 border border-subtle text-primary">
                        0{idx + 1}
                      </span>
                      <span className="text-primary font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. 60-Second Exam Shortcut Tip */}
              <div className="p-3.5 rounded-xl bg-[#EBF7C6] dark:bg-[#1A2315] border border-[#D8ED9B] dark:border-[#2C3B22] space-y-1">
                <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-[11px] text-[#0D0F0C] dark:text-[#EAF5C8]">
                  <Clock className="w-3.5 h-3.5 text-lime-dark dark:text-lime" />
                  <span>60-Second Exam Shortcut Tip:</span>
                </div>
                <p className="text-[#0D0F0C] dark:text-[#EAF5C8] font-bold text-xs sm:text-[13px]">
                  {data.shortcutTip}
                </p>
              </div>

            </div>
          ) : (
            <div className="text-xs text-muted">
              Unable to load dry-run details for this item.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
