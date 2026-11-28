import { TestSession, UserProfile } from "@/types";
import { QUESTION_BANK } from "./questions";

export const DEFAULT_USER: UserProfile = {
  id: "user-talha-1",
  name: "Talha Rehman",
  email: "talharehman2567@gmail.com",
  role: "Student",
};

export const INITIAL_TEST_SESSIONS: TestSession[] = [
  {
    id: "session-db-1",
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    mode: "practice_untimed",
    subjectId: "databases",
    subjectName: "Databases",
    difficulty: "Easy",
    totalQuestions: 10,
    durationMinutes: 0,
    timeSpentSeconds: 252, // 4m 12s
    questions: QUESTION_BANK.slice(9, 12),
    userAnswers: {
      "q-db-01": 0, // correct
      "q-db-02": 1, // incorrect (selected 1 instead of 2)
      "q-db-03": 1, // correct
    },
    flaggedQuestionIds: ["q-db-02"],
    isCompleted: true,
    score: {
      correct: 6,
      incorrect: 4,
      unanswered: 0,
      percentage: 60,
    },
  },
  {
    id: "session-wd-1",
    timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    mode: "practice_untimed",
    subjectId: "web-dev",
    subjectName: "Web Dev",
    difficulty: "Mixed",
    totalQuestions: 10,
    durationMinutes: 0,
    timeSpentSeconds: 225, // 3m 45s
    questions: QUESTION_BANK.slice(3, 6),
    userAnswers: {
      "q-wd-01": 0, // correct
      "q-wd-02": 0, // incorrect (selected 0 instead of 1)
      "q-wd-03": 1, // correct
    },
    flaggedQuestionIds: [],
    isCompleted: true,
    score: {
      correct: 5,
      incorrect: 5,
      unanswered: 0,
      percentage: 50,
    },
  },
  {
    id: "session-pf-1",
    timestamp: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    mode: "practice_untimed",
    subjectId: "programming-fundamentals",
    subjectName: "Programming Fundamentals",
    difficulty: "Easy",
    totalQuestions: 10,
    durationMinutes: 0,
    timeSpentSeconds: 310, // 5m 10s
    questions: QUESTION_BANK.slice(6, 9),
    userAnswers: {
      "q-pf-01": 0, // correct
      "q-pf-02": 2, // correct
      "q-pf-03": 0, // incorrect
    },
    flaggedQuestionIds: ["q-pf-03"],
    isCompleted: true,
    score: {
      correct: 8,
      incorrect: 2,
      unanswered: 0,
      percentage: 80,
    },
  },
  {
    id: "session-mock-1",
    timestamp: Date.now() - 1000 * 60 * 60 * 72, // 3 days ago
    mode: "weighted_mock",
    subjectId: "all",
    subjectName: "All subjects (Weighted Mock)",
    difficulty: "Mixed",
    totalQuestions: 20,
    durationMinutes: 20,
    timeSpentSeconds: 560, // 9m 20s
    questions: QUESTION_BANK.slice(0, 10),
    userAnswers: {
      "q-dsa-01": 2,
      "q-dsa-02": 1,
      "q-dsa-03": 0,
    },
    flaggedQuestionIds: ["q-dsa-03"],
    isCompleted: true,
    score: {
      correct: 10,
      incorrect: 10,
      unanswered: 0,
      percentage: 50,
    },
  },
];
