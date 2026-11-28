export type Difficulty = "Easy" | "Moderate" | "Difficult";
export type PracticeDifficulty = Difficulty | "Mixed";

export interface SubTopic {
  id: string;
  name: string;
  questionCount?: number;
  accuracy?: number;
  completed?: number;
  isWeak?: boolean;
}

export interface SubjectArea {
  id: string;
  code: string;
  name: string;
  weightage: number; // e.g. 20, 10, 5
  description: string;
  subTopics: SubTopic[];
  accuracy?: number;
  completedCount?: number;
  totalCount?: number;
  averagePaceSec?: number;
}

export interface Question {
  id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicName: string;
  difficulty: Difficulty;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctOptionIndex: number;
  targetSec: number; // default 60s
  benchmarkSec?: number;
  explanation: {
    whyCorrect: string;
    whyIncorrect?: {
      [key: number]: string;
    };
  };
}

export interface QuestionResult {
  questionId: string;
  selectedOptionIndex: number | null;
  isCorrect: boolean;
  timeSpentSec: number;
  isSlow: boolean; // true if timeSpentSec > 60s
  targetSec: number;
}

export interface RevisionTask {
  id: string;
  day: string; // e.g. "Day 1", "Day 2"
  subjectId: string;
  subjectName: string;
  topic: string;
  description: string;
  questionCount: number;
  isCompleted: boolean;
  reason?: string;
}

export interface SlidesStudyPack {
  id: string;
  title: string;
  subjectId: string;
  lectureTitle: string;
  bulletSummary: string[];
  practiceQuestions: Question[];
}

export interface BattleRoom {
  id: string;
  code: string;
  opponentName: string;
  opponentAvatar: string;
  opponentCampus: string;
  isBot: boolean;
  questions: Question[];
  userCurrentIndex: number;
  opponentCurrentIndex: number;
  userScore: number;
  opponentScore: number;
  userAnswers: Record<string, { selected: number; isCorrect: boolean; timeSec: number }>;
  opponentAnswers: Record<string, { selected: number; isCorrect: boolean; timeSec: number }>;
  isFinished: boolean;
}

export interface PracticeConfig {
  mode: "full_weighted" | "subject_specific";
  subjectId: string | "all";
  difficulty: PracticeDifficulty;
  questionCount: 10 | 20 | 50 | 100;
}

export interface TestSessionResult {
  id: string;
  timestamp: number;
  config: PracticeConfig;
  subjectName: string;
  questions: Question[];
  results: Record<string, QuestionResult>;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  accuracy: number;
  totalTimeSec: number;
  avgTimeSec: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  campus?: string;
}
