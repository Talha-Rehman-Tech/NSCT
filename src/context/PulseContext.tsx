"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  SubjectArea,
  StudentProfile,
  RevisionTask,
  TestSessionResult,
} from "@/types/nsct";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { generateRevisionPlan } from "@/services/nsctApi";

interface PulseContextType {
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Student Auth
  user: StudentProfile;
  loginDemoStudent: () => void;
  updateUser: (name: string, email: string) => void;
  setStudentProfile: (profile: StudentProfile) => void;
  logout: () => Promise<void>;

  // Syllabus & Masteries
  subjectAreas: SubjectArea[];
  updateSubjectAccuracy: (subjectId: string, deltaCorrect: number, total: number) => void;

  // Test History
  testHistory: TestSessionResult[];
  latestTestResult: TestSessionResult | null;
  saveTestResult: (result: TestSessionResult) => void;

  // AI Weak-Topic Revision Checklist (Feature 1)
  revisionTasks: RevisionTask[];
  toggleRevisionTask: (taskId: string) => void;
  refreshRevisionPlan: () => Promise<void>;
  isGeneratingPlan: boolean;

  // Sample Progress Action (For Evaluators/Judges)
  sampleProgressLoaded: boolean;
  loadSampleProgress: () => void;
}

const PulseContext = createContext<PulseContextType | undefined>(undefined);

export function PulseProvider({ children }: { children: ReactNode }) {
  // 1. Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("nsct_theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("nsct_theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("nsct_theme", "light");
      }
      return next;
    });
  };

  // 2. User State (Defaults to Evaluator Demo Student)
  const DEFAULT_DEMO_USER: StudentProfile = {
    id: "usr-demo-01",
    name: "Talha",
    email: "talharehman2567@gmail.com",
    role: "Student (HEC NSCT Candidate)",
    campus: "COMSATS University",
    university: "COMSATS University",
    semester: "7th Semester",
    phoneNumber: "+92 300 1234567",
    studentCode: "CUI-2026",
  };

  const [user, setUser] = useState<StudentProfile>(DEFAULT_DEMO_USER);

  useEffect(() => {
    // Check saved user in storage
    const savedUser = localStorage.getItem("nsct_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {}
    }
  }, []);

  const loginDemoStudent = () => {
    setUser(DEFAULT_DEMO_USER);
    try {
      localStorage.setItem("nsct_user", JSON.stringify(DEFAULT_DEMO_USER));
    } catch {}
    loadSampleProgress();
  };

  const updateUser = (name: string, email: string) => {
    setUser((prev) => {
      const updated = { ...prev, name, email };
      try {
        localStorage.setItem("nsct_user", JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setStudentProfile = (profile: StudentProfile) => {
    setUser(profile);
    try {
      localStorage.setItem("nsct_user", JSON.stringify(profile));
    } catch {}
  };

  const logout = async () => {
    try {
      const { supabase } = await import("@/lib/supabase");
      await supabase.auth.signOut();
    } catch {}
    setUser(DEFAULT_DEMO_USER);
    try {
      localStorage.removeItem("nsct_user");
    } catch {}
  };

  // 3. Subject Areas
  const [subjectAreas, setSubjectAreas] = useState<SubjectArea[]>(OFFICIAL_NSCT_SYLLABUS);

  const updateSubjectAccuracy = (subjectId: string, deltaCorrect: number, total: number) => {
    setSubjectAreas((prev) =>
      prev.map((sub) => {
        if (sub.id === subjectId) {
          const currentCount = sub.completedCount || 0;
          const currentAcc = sub.accuracy || 70;
          const newCompleted = currentCount + total;
          const newAcc = Math.round((currentAcc * currentCount + (deltaCorrect / total) * 100 * total) / newCompleted);
          return {
            ...sub,
            completedCount: newCompleted,
            accuracy: newAcc,
          };
        }
        return sub;
      })
    );
  };

  // 4. Test History
  const [testHistory, setTestHistory] = useState<TestSessionResult[]>([]);
  const [latestTestResult, setLatestTestResult] = useState<TestSessionResult | null>(null);

  // Hydrate attempts from Supabase DB on user change
  useEffect(() => {
    if (user?.id) {
      fetch(`/api/attempts?userId=${encodeURIComponent(user.id)}`)
        .then((res) => (res.ok ? res.json() : { attempts: [] }))
        .then((data) => {
          if (Array.isArray(data.attempts) && data.attempts.length > 0) {
            const hydratedHistory: TestSessionResult[] = data.attempts.map((att: any) => ({
              id: att.id,
              timestamp: new Date(att.created_at).getTime(),
              config: {
                mode: att.subject_name === "Full Weighted Mock" ? "full_weighted" : "subject_specific",
                subjectId: "all",
                difficulty: "Moderate",
                questionCount: (Object.keys(att.results || {}).length || 10) as any,
              },
              subjectName: att.subject_name,
              questions: [],
              results: att.results || {},
              totalQuestions: Object.keys(att.results || {}).length,
              correctCount: Object.values(att.results || {}).filter((r: any) => r?.isCorrect).length,
              incorrectCount: Object.values(att.results || {}).filter((r: any) => r && !r.isCorrect).length,
              accuracy: att.score_percent || att.weighted_accuracy || 0,
              totalTimeSec: (att.avg_pace_sec || 30) * Math.max(1, Object.keys(att.results || {}).length),
              avgTimeSec: att.avg_pace_sec || 30,
            }));

            setTestHistory((prev) => {
              const existingIds = new Set(prev.map((p) => p.id));
              const newItems = hydratedHistory.filter((h) => !existingIds.has(h.id));
              return [...prev, ...newItems];
            });
          }
        })
        .catch((err) => console.warn("Failed to hydrate attempts from DB:", err));
    }
  }, [user?.id]);

  const saveTestResult = (result: TestSessionResult) => {
    setLatestTestResult(result);
    setTestHistory((prev) => [result, ...prev]);
    try {
      localStorage.setItem("nsct_latest_test", JSON.stringify(result));
    } catch {}

    // Persist to test_attempts in DB for authenticated or demo user
    if (user?.id) {
      fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          subjectName: result.subjectName,
          scorePercent: result.accuracy,
          weightedAccuracy: result.accuracy,
          avgPaceSec: result.avgTimeSec,
          results: result.results,
        }),
      }).catch((err) => console.warn("Failed to persist attempt:", err));
    }
  };

  // 5. Revision Tasks
  const [revisionTasks, setRevisionTasks] = useState<RevisionTask[]>([]);

  useEffect(() => {
    generateRevisionPlan().then(setRevisionTasks);
  }, []);

  const toggleRevisionTask = (taskId: string) => {
    setRevisionTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);

  const refreshRevisionPlan = async () => {
    setIsGeneratingPlan(true);
    try {
      // Find subjects where accuracy < 60%
      const weakIds = subjectAreas
        .filter((s) => (s.accuracy || 0) < 60)
        .map((s) => s.id);
      const plan = await generateRevisionPlan(weakIds.length > 0 ? weakIds : ["databases", "prog-fund", "os"]);
      setRevisionTasks(plan);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // 6. Sample Progress Loaded Flag & Trigger
  const [sampleProgressLoaded, setSampleProgressLoaded] = useState(false);

  const loadSampleProgress = () => {
    setSampleProgressLoaded(true);
    // Seed sample test result
    const sampleResult: TestSessionResult = {
      id: "sample-session-101",
      timestamp: Date.now() - 3600 * 1000 * 2,
      config: {
        mode: "subject_specific",
        subjectId: "databases",
        difficulty: "Moderate",
        questionCount: 10,
      },
      subjectName: "Databases",
      questions: [],
      results: {},
      totalQuestions: 10,
      correctCount: 6,
      incorrectCount: 4,
      accuracy: 60,
      totalTimeSec: 420,
      avgTimeSec: 42,
    };
    saveTestResult(sampleResult);
    setTimeout(() => setSampleProgressLoaded(false), 3000);
  };

  return (
    <PulseContext.Provider
      value={{
        isDarkMode,
        toggleTheme,
        user,
        loginDemoStudent,
        updateUser,
        setStudentProfile,
        logout,
        subjectAreas,
        updateSubjectAccuracy,
        testHistory,
        latestTestResult,
        saveTestResult,
        revisionTasks,
        toggleRevisionTask,
        refreshRevisionPlan,
        isGeneratingPlan,
        sampleProgressLoaded,
        loadSampleProgress,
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
