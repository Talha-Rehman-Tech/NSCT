"use client";

import React from "react";
import { Hero } from "@/components/home/Hero";
import { WeightageTicker } from "@/components/home/WeightageTicker";
import { ValueCards } from "@/components/home/ValueCards";
import { TenAreasSection } from "@/components/home/TenAreasSection";
import { ThreeSteps } from "@/components/home/ThreeSteps";
import { WeakestSubjectCTA } from "@/components/home/WeakestSubjectCTA";

export default function HomePage() {
  return (
    <div className="w-full">
      <Hero />
      <WeightageTicker />
      <ValueCards />
      <TenAreasSection />
      <ThreeSteps />
      <WeakestSubjectCTA />
    </div>
  );
}
