"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function WeakestSubjectCTA() {
  return (
    <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-elevated p-8 sm:p-12 md:p-16 border border-subtle text-elevated flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl relative overflow-hidden group">
        {/* Ambient lime glow on the bottom left matching video */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-lime/15 rounded-full blur-3xl pointer-events-none group-hover:bg-lime/25 transition-all duration-700" />

        <div className="space-y-3 max-w-xl z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-elevated leading-tight">
            Start with your <span className="text-lime">weakest subject.</span>
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Your dashboard tracks completed questions and accuracy as you go.
          </p>
        </div>

        <div className="z-10 shrink-0">
          <Link
            href="/practice"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-lime text-elevated font-extrabold text-sm hover:opacity-95 hover:scale-105 transition-all shadow-lime-glow group"
          >
            <span>Start Practice</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
