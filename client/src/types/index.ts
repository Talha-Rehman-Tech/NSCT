export type Difficulty = "Easy" | "Moderate" | "Difficult";
export type PracticeDifficulty = Difficulty | "Mixed";

export interface Topic {
  id: string;
  name: string;
  questionCount?: number;
}

export interface CompetencySubject {
  id: string;
  code: string;
  name: string;
  weightage: number; // percentage (e.g. 20, 10, 5)
  description: string;
  topics: Topic[];
}

export interface Question {
  id: string;
  subjectId: string;
  subjectName?: string;
  topicId: string;
  topicName: string;
  difficulty: Difficulty;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctOptionIndex: number; // 0, 1, 2, 3
  benchmarkSec?: number;
  targetSec?: number;
  explanation: {
    whyCorrect: string;
    whyIncorrect?: {
      [key: number]: string; // 0, 1, 2, 3
    };
  };
}

export interface UserAnswer {
  questionId: string;
  selectedOptionIndex: number | null; // null if unanswered
  isCorrect: boolean;
  timeSpentSeconds?: number;
}

export type TestMode = "practice_untimed" | "practice_timed" | "weighted_mock";

export interface TestSession {
  id: string;
  timestamp: number;
  mode: TestMode;
  subjectId: string | "all";
  subjectName: string;
  difficulty: PracticeDifficulty;
  totalQuestions: number;
  durationMinutes: number; // 0 if untimed
  timeSpentSeconds: number;
  questions: Question[];
  userAnswers: Record<string, number | null>; // questionId -> optionIndex
  flaggedQuestionIds: string[];
  isCompleted: boolean;
  score: {
    correct: number;
    incorrect: number;
    unanswered: number;
    percentage: number;
  };
}

export interface TopicAccuracy {
  topicId: string;
  topicName: string;
  subjectId: string;
  subjectName: string;
  attempted: number;
  correct: number;
  accuracy: number; // percentage
}

export interface SubjectMastery {
  subjectId: string;
  subjectName: string;
  code: string;
  weightage: number;
  completedQuestions: number;
  totalQuestionsAvailable: number;
  accuracy: number;
  masteredTopics: number;
  totalTopics: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: "Student" | "Pro" | "Educator";
}
