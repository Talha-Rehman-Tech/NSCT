export type Difficulty = "Easy" | "Moderate" | "Difficult";
export type PracticeDifficulty = Difficulty | "Mixed";

export type TelemetryStatus = 
  | "MASTERED" 
  | "SHAKY_HIGH_RISK" 
  | "GUESSWORK" 
  | "CRITICAL_WEAKNESS";

export type RoutineBlockType = "NORMAL" | "RESCUE" | "REFRESH";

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
  benchmarkSec: number; // e.g. 20s or 25s
  explanation: {
    whyCorrect: string;
    whyIncorrect?: {
      [key: number]: string;
    };
  };
}

export interface QuestionTelemetry {
  questionId: string;
  topicId: string;
  topicName: string;
  subjectId: string;
  selectedOptionIndex: number | null;
  isCorrect: boolean;
  benchmarkSec: number;
  timeTakenSec: number;
  isHesitated: boolean; // true if timeTakenSec > benchmarkSec
  status: TelemetryStatus;
}

export interface SubjectMastery {
  subjectId: string;
  subjectName: string;
  code: string;
  weightage: number; // percentage (e.g. 20, 10, 5)
  completedCount: number;
  totalCount: number;
  accuracy: number;
  averagePaceSec: number;
  status: TelemetryStatus;
  subTopics: {
    id: string;
    name: string;
    accuracy: number;
    completed: number;
    total: number;
    isWeak: boolean;
  }[];
}

export interface RoutineBlock {
  id: string;
  dayNumber: number; // 1 to 7
  dayName: string; // e.g. "Mon - Day 1"
  title: string;
  subject: string;
  type: RoutineBlockType;
  durationMinutes: number;
  isCompleted: boolean;
  isMutated: boolean; // Flagged true when AI dynamically altered schedule
  aiReason?: string; // Reason log from cognitive healer
  rescueTopicId?: string;
}

export interface RescueLesson {
  topicId: string;
  topicName: string;
  subjectName: string;
  accuracy: number;
  triggerReason: string;
  summaryBullets: string[];
  repairQuestions: Question[];
}

export interface BattlePlayer {
  id: string;
  name: string;
  campus: string;
  avatarUrl?: string;
  currentQuestionIndex: number;
  score: number;
  streak: number;
  finished: boolean;
}

export interface BattleState {
  roomCode: string;
  active: boolean;
  currentTurn: number;
  totalQuestions: number;
  userPlayer: BattlePlayer;
  peerPlayer: BattlePlayer;
}
