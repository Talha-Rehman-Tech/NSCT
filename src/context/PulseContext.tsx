"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  QuestionTelemetry,
  RoutineBlock,
  RescueLesson,
  SubjectMastery,
  TelemetryStatus,
} from "@/types/nsct";
import { mutateRoutine, generatePdfRescue } from "@/services/nsctApi";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";

interface PulseContextType {
  studentName: string;
  isStrugglingSimulated: boolean;
  telemetryHistory: QuestionTelemetry[];
  routine: RoutineBlock[];
  aiLogs: string[];
  activeRescueDrawer: RescueLesson | null;
  subjectMasteries: SubjectMastery[];
  toggleSimulateStruggling: () => void;
  recordAttemptTelemetry: (t: QuestionTelemetry) => void;
  openRescueDrawer: (topicId?: string) => Promise<void>;
  closeRescueDrawer: () => void;
  healBlock: (blockId: string) => void;
}

const INITIAL_ROUTINE: RoutineBlock[] = [
  {
    id: "block-day-1",
    dayNumber: 1,
    dayName: "Day 1 (Today)",
    title: "Relational Transactions & Index Tuning",
    subject: "Databases",
    type: "NORMAL",
    durationMinutes: 25,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-2",
    dayNumber: 2,
    dayName: "Day 2",
    title: "Graph Traversals (BFS/DFS) & Invariants",
    subject: "DSA",
    type: "NORMAL",
    durationMinutes: 30,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-3",
    dayNumber: 3,
    dayName: "Day 3",
    title: "Propositional Logic & Boundary Puzzles",
    subject: "Problem Solving",
    type: "NORMAL",
    durationMinutes: 35,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-4",
    dayNumber: 4,
    dayName: "Day 4",
    title: "TCP/IP Handshake & Subnetting CIDR",
    subject: "Networks & Cloud",
    type: "NORMAL",
    durationMinutes: 20,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-5",
    dayNumber: 5,
    dayName: "Day 5",
    title: "Memory Allocation & Pointer Safety",
    subject: "Programming Fundamentals",
    type: "NORMAL",
    durationMinutes: 25,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-6",
    dayNumber: 6,
    dayName: "Day 6",
    title: "OWASP Top 10 & CSRF Mitigations",
    subject: "Cybersecurity",
    type: "NORMAL",
    durationMinutes: 20,
    isCompleted: false,
    isMutated: false,
  },
  {
    id: "block-day-7",
    dayNumber: 7,
    dayName: "Day 7",
    title: "100-Question Weighted Mock Exam Simulation",
    subject: "All Subjects",
    type: "REFRESH",
    durationMinutes: 100,
    isCompleted: false,
    isMutated: false,
  },
];

const INITIAL_AI_LOGS = [
  "[SYSTEM] NSCT Pulse Cognitive Engine v2.4 initialized. Telemetry polling at 60Hz.",
  "[CALIBRATION] Baseline student cohort set to 'FAST / NUST / GIKI' benchmark tier.",
  "[TELEMETRY] Nominal cognitive pace target: <= 20.0s per analytical item.",
];

const PulseContext = createContext<PulseContextType | undefined>(undefined);

export function PulseProvider({ children }: { children: React.ReactNode }) {
  const [studentName] = useState("Talha Rehman");
  const [isStrugglingSimulated, setIsStrugglingSimulated] = useState(false);
  const [routine, setRoutine] = useState<RoutineBlock[]>(INITIAL_ROUTINE);
  const [telemetryHistory, setTelemetryHistory] = useState<QuestionTelemetry[]>([]);
  const [aiLogs, setAiLogs] = useState<string[]>(INITIAL_AI_LOGS);
  const [activeRescueDrawer, setActiveRescueDrawer] = useState<RescueLesson | null>(null);

  // Subject masteries mapped across 10 areas
  const [subjectMasteries, setSubjectMasteries] = useState<SubjectMastery[]>(() => {
    return SYLLABUS_SUBJECTS.map((s) => ({
      subjectId: s.id,
      subjectName: s.name,
      code: s.code,
      weightage: s.weightage,
      completedCount: s.id === "databases" ? 18 : s.id === "problem-solving" ? 42 : 12,
      totalCount: 100,
      accuracy: s.id === "databases" ? 48 : s.id === "problem-solving" ? 82 : 70,
      averagePaceSec: s.id === "databases" ? 38 : 16,
      status: (s.id === "databases" ? "SHAKY_HIGH_RISK" : "MASTERED") as TelemetryStatus,
      subTopics: s.topics.map((t, idx) => ({
        id: t.id,
        name: t.name,
        accuracy: s.id === "databases" && idx < 2 ? 33 : 75,
        completed: s.id === "databases" && idx < 2 ? 2 : 7,
        total: 10,
        isWeak: s.id === "databases" && idx < 2,
      })),
    }));
  });

  // Toggle "Simulate Struggling Student" feature
  const toggleSimulateStruggling = async () => {
    const nextState = !isStrugglingSimulated;
    setIsStrugglingSimulated(nextState);

    if (nextState) {
      // Trigger AI Self-Healing mutation
      const { mutatedRoutine, aiLogs: newLogs } = await mutateRoutine(
        INITIAL_ROUTINE,
        "db-transactions"
      );
      setRoutine(mutatedRoutine);
      setAiLogs((prev) => [...prev, ...newLogs]);

      // Update Databases subject mastery to Critical Weakness
      setSubjectMasteries((prev) =>
        prev.map((s) =>
          s.subjectId === "databases"
            ? {
                ...s,
                accuracy: 33,
                averagePaceSec: 46,
                status: "CRITICAL_WEAKNESS",
              }
            : s
        )
      );
    } else {
      // Revert to healthy normal routine
      setRoutine(INITIAL_ROUTINE);
      setAiLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] DEMO RESET: Telemetry reset to baseline healthy student session.`,
      ]);
      setSubjectMasteries((prev) =>
        prev.map((s) =>
          s.subjectId === "databases"
            ? {
                ...s,
                accuracy: 68,
                averagePaceSec: 18,
                status: "MASTERED",
              }
            : s
        )
      );
    }
  };

  const recordAttemptTelemetry = (t: QuestionTelemetry) => {
    setTelemetryHistory((prev) => [t, ...prev]);

    // Check if user struggled (Hesitation + Incorrect)
    if (t.isHesitated && !t.isCorrect) {
      const log = `[${new Date().toLocaleTimeString()}] COGNITIVE ALERT: Hesitation detected on ${t.topicName} (${t.timeTakenSec}s taken vs ${t.benchmarkSec}s benchmark). Incorrect option marked.`;
      setAiLogs((prev) => [...prev, log]);
    }
  };

  const openRescueDrawer = async (topicId = "db-transactions") => {
    const lesson = await generatePdfRescue(topicId);
    setActiveRescueDrawer(lesson);
  };

  const closeRescueDrawer = () => {
    setActiveRescueDrawer(null);
  };

  const healBlock = (blockId: string) => {
    setRoutine((prev) =>
      prev.map((b) =>
        b.id === blockId
          ? {
              ...b,
              type: "NORMAL",
              isCompleted: true,
              isMutated: false,
              aiReason: "HEALED: 3/3 Repair MCQs answered within benchmark pace.",
            }
          : b
      )
    );
    setAiLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] COGNITIVE HEALER: Rescue Block (${blockId}) verified and HEALED. Returning student to normal pacing.`,
    ]);
  };

  return (
    <PulseContext.Provider
      value={{
        studentName,
        isStrugglingSimulated,
        telemetryHistory,
        routine,
        aiLogs,
        activeRescueDrawer,
        subjectMasteries,
        toggleSimulateStruggling,
        recordAttemptTelemetry,
        openRescueDrawer,
        closeRescueDrawer,
        healBlock,
      }}
    >
      {children}
    </PulseContext.Provider>
  );
}

export function usePulse() {
  const context = useContext(PulseContext);
  if (!context) {
    throw new Error("usePulse must be used within a PulseProvider");
  }
  return context;
}
