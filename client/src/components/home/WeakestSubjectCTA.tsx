"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { setupCardTilt } from "@/lib/animations";
import gsap from "gsap";

export function WeakestSubjectCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanupTilt: (() => void) | undefined;
    if (cardRef.current) {
      cleanupTilt = setupCardTilt(cardRef.current);
    }

    const ctx = gsap.context(() => {
      if (!cardRef.current) return;
      gsap.fromTo(
        cardRef.current,
        { opacity: 0.2, scale: 0.96, y: 25 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => {
      cleanupTilt && cleanupTilt();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref={cardRef}
        className="interactive-card card-spotlight rounded-3xl bg-elevated p-8 sm:p-12 md:p-16 border border-subtle text-elevated flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl relative overflow-hidden group"
      >
        {/* Ambient lime glow on the bottom left matching video */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-lime/15 rounded-full blur-3xl pointer-events-none group-hover:bg-lime/25 transition-all duration-700" />

        <div className="space-y-3 max-w-xl z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight !text-[#F7F5EE] leading-tight">
            Start with your <span className="text-lime">weakest subject.</span>
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Your dashboard tracks completed questions and accuracy as you go.
          </p>
        </div>

        <div className="z-10 shrink-0">
          <Link
            href="/practice"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-lime text-lime-dark font-black text-sm hover:opacity-95 hover:scale-105 transition-all shadow-lime-glow group"
          >
            <span>Start Practice</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
