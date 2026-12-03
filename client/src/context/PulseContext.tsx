"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  SubjectArea,
  StudentProfile,
  TestSessionResult,
} from "@/types/nsct";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { supabase } from "@/lib/supabase";

interface PulseContextType {
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Student Auth
  user: StudentProfile | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  loginDemoStudent: () => void;
  updateUser: (name: string, email: string) => void;
  setStudentProfile: (profile: StudentProfile) => void;
  syncUserProfile: () => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: (password: string, confirmText: string) => Promise<void>;

  // Syllabus & Masteries
  subjectAreas: SubjectArea[];
  updateSubjectAccuracy: (subjectId: string, deltaCorrect: number, total: number) => void;

  // Test History
  testHistory: TestSessionResult[];
  latestTestResult: TestSessionResult | null;
  saveTestResult: (result: TestSessionResult) => void;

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

  // 2. User State
  const DEFAULT_DEMO_USER: StudentProfile = {
    id: "usr-demo-01",
    name: "Demo Candidate",
    email: "demo@nsctpulse.edu.pk",
    role: "Demo Student (HEC Candidate)",
    campus: "COMSATS University",
    university: "COMSATS University",
    semester: "7th Semester",
    phoneNumber: "+92 300 0000000",
    studentCode: "DEMO-2026",
  };

  const [user, setUser] = useState<StudentProfile | null>(null);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);

  const syncUserProfile = async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        setIsDemoMode(false);
        if (typeof document !== "undefined") {
          document.cookie = "nsct_demo_mode=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        }
        let p: any = null;
        try {
          const { apiFetch } = await import("@/services/apiClient");
          const res = await apiFetch("/api/v1/me");
          p = res?.profile;
        } catch (apiErr) {
          console.warn("[PulseContext] /api/v1/me fallback:", apiErr);
        }

        const synced: StudentProfile = {
          id: authUser.id,
          name: p?.displayName || p?.display_name || authUser.user_metadata?.full_name || authUser.email?.split("@")[0] || "Candidate",
          email: authUser.email || p?.email || "",
          role: "Student (HEC NSCT Candidate)",
          campus: p?.university || "COMSATS University",
          university: p?.university || "COMSATS University",
          semester: p?.semester || "7th Semester",
          phoneNumber: p?.phoneNumber || p?.phone_number || "",
          studentCode: p?.roomCode || p?.room_code || "CUI-2026",
        };
        setUser(synced);
        localStorage.setItem("nsct_user", JSON.stringify(synced));
        return;
      }
    } catch { }

    // Check if user was previously in demo mode
    if (typeof document !== "undefined" && document.cookie.includes("nsct_demo_mode=true")) {
      setUser(DEFAULT_DEMO_USER);
      setIsDemoMode(true);
      return;
    }

    // Otherwise, guest user (unauthenticated)
    setUser(null);
    setIsDemoMode(false);
    try {
      localStorage.removeItem("nsct_user");
    } catch { }
  };

  useEffect(() => {
    syncUserProfile();

    // Listen to real-time auth changes
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        syncUserProfile();
      } else if (event === "SIGNED_OUT") {
        setUser(null);
        setIsDemoMode(false);
        try {
          localStorage.removeItem("nsct_user");
        } catch {}
      }
    });

    return () => {
      data.subscription?.unsubscribe();
    };
  }, []);

  const loginDemoStudent = () => {
    setUser(DEFAULT_DEMO_USER);
    setIsDemoMode(true);
    try {
      localStorage.setItem("nsct_user", JSON.stringify(DEFAULT_DEMO_USER));
      if (typeof document !== "undefined") {
        document.cookie = "nsct_demo_mode=true; path=/; max-age=86400; SameSite=Lax";
      }
    } catch { }
    // Pre-populate sample test history if none exists so dashboard charts immediately show data
    setTestHistory((prev) => {
      if (prev.length === 0) {
        return [{
          id: "demo-session-101",
          timestamp: Date.now() - 3600 * 1000 * 3,
          config: {
            mode: "full_weighted",
            subjectId: "all",
            difficulty: "Moderate",
            questionCount: 20 as any,
          },
          subjectName: "Full Weighted Mock",
          questions: [],
          results: {},
          totalQuestions: 20,
          correctCount: 15,
          incorrectCount: 5,
          accuracy: 75,
          totalTimeSec: 620,
          avgTimeSec: 31,
        }];
      }
      return prev;
    });
  };

  const updateUser = (name: string, email: string) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, name, email };
      try {
        localStorage.setItem("nsct_user", JSON.stringify(updated));
      } catch { }
      return updated;
    });
  };

  const setStudentProfile = (profile: StudentProfile) => {
    setUser(profile);
    setIsDemoMode(false);
    try {
      localStorage.setItem("nsct_user", JSON.stringify(profile));
      if (typeof document !== "undefined") {
        document.cookie = "nsct_demo_mode=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
    } catch { }
  };

  const clearClientStorage = () => {
    if (typeof document !== "undefined") {
      document.cookie = "nsct_demo_mode=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    setUser(null);
    setIsDemoMode(false);
    setTestHistory([]);
    setLatestTestResult(null);
    try {
      localStorage.removeItem("nsct_user");
      localStorage.removeItem("nsct_demo_mode");
      localStorage.removeItem("nsct_latest_test");
      localStorage.removeItem("prep_nsct_sessions_v1");
      localStorage.removeItem("prep_nsct_user_v1");
    } catch { }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch { }
    clearClientStorage();
  };

  const deleteAccount = async (password: string, confirmText: string) => {
    if (isDemoMode || user?.id === "usr-demo-01") {
      clearClientStorage();
      return;
    }

    const { apiFetch } = await import("@/services/apiClient");
    await apiFetch("/api/v1/me", {
      method: "DELETE",
      body: JSON.stringify({ password, confirmText }),
    });

    try {
      await supabase.auth.signOut();
    } catch { }
    clearClientStorage();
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
    } catch { }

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

  // 5. Sample Progress Loaded Flag & Trigger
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
        isAuthenticated: !!user,
        isDemoMode,
        loginDemoStudent,
        updateUser,
        setStudentProfile,
        syncUserProfile,
        logout,
        deleteAccount,
        subjectAreas,
        updateSubjectAccuracy,
        testHistory,
        latestTestResult,
        saveTestResult,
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
