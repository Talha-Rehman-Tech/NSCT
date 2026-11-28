"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  SubjectArea,
  StudentProfile,
  RevisionTask,
  TestSessionResult,
  SlidesStudyPack,
} from "@/types/nsct";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";
import { generateRevisionPlan, generateSlidesStudyPack } from "@/services/nsctApi";

interface PulseContextType {
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Student Auth
  user: StudentProfile;
  loginDemoStudent: () => void;
  updateUser: (name: string, email: string) => void;

  // Syllabus & Masteries
  subjectAreas: SubjectArea[];
  updateSubjectAccuracy: (subjectId: string, deltaCorrect: number, total: number) => void;

  // Test History
  testHistory: TestSessionResult[];
  latestTestResult: TestSessionResult | null;
  saveTestResult: (result: TestSessionResult) => void;

  // AI Weak-Topic Revision Checklist
  revisionTasks: RevisionTask[];
  toggleRevisionTask: (taskId: string) => void;

  // AI Lecture Slides Helper
  activeStudyPack: SlidesStudyPack | null;
  loadSlidesPack: (type?: "dbms" | "os") => Promise<void>;
  isSlidesLoading: boolean;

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

  // 2. User State (Defaults to Active Demo Student)
  const [user, setUser] = useState<StudentProfile>({
    id: "usr-demo-01",
    name: "Talha Rehman",
    email: "talharehman2567@gmail.com",
    role: "Student (HEC NSCT Candidate)",
    campus: "FAST-NUCES / NUST",
  });

  const loginDemoStudent = () => {
    const demoUser = {
      id: "usr-demo-01",
      name: "Talha Rehman",
      email: "talharehman2567@gmail.com",
      role: "Student (HEC NSCT Candidate)",
      campus: "FAST-NUCES / NUST",
    };
    setUser(demoUser);
    localStorage.setItem("nsct_user", JSON.stringify(demoUser));
    loadSampleProgress();
  };

  const updateUser = (name: string, email: string) => {
    setUser((prev) => ({ ...prev, name, email }));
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

  const saveTestResult = (result: TestSessionResult) => {
    setLatestTestResult(result);
    setTestHistory((prev) => [result, ...prev]);
    try {
      localStorage.setItem("nsct_latest_test", JSON.stringify(result));
    } catch {}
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

  // 6. AI Slides Study Pack
  const [activeStudyPack, setActiveStudyPack] = useState<SlidesStudyPack | null>(null);
  const [isSlidesLoading, setIsSlidesLoading] = useState<boolean>(false);

  const loadSlidesPack = async (type: "dbms" | "os" = "dbms") => {
    setIsSlidesLoading(true);
    try {
      const pack = await generateSlidesStudyPack(type);
      setActiveStudyPack(pack);
    } finally {
      setIsSlidesLoading(false);
    }
  };

  // 7. Sample Progress Loaded Flag & Trigger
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
        subjectAreas,
        updateSubjectAccuracy,
        testHistory,
        latestTestResult,
        saveTestResult,
        revisionTasks,
        toggleRevisionTask,
        activeStudyPack,
        loadSlidesPack,
        isSlidesLoading,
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
