/**
 * NSCT Pulse - Data Access & AI Services Client
 * Modular API client decoupled from UI. Ready for Node.js REST, Python FastAPI, or AWS Cloud.
 */

import {
  Question,
  QuestionResult,
  BattleRoom,
  TestSessionResult,
  PracticeConfig,
} from "@/types/nsct";
import { SAMPLE_NSCT_QUESTIONS } from "@/data/sampleQuestions";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";

const DEFAULT_TARGET_SEC = 60;

/**
 * 1. Evaluate a student's test submission
 * Calculates score, flags slow pacing (>60s), and computes subject accuracy.
 */
export async function evaluateTest(
  config: PracticeConfig,
  questions: Question[],
  userAnswers: Record<string, number | null>,
  timeSpentMap: Record<string, number>
): Promise<TestSessionResult> {
  // Simulate minimal network latency
  await new Promise((r) => setTimeout(r, 300));

  // API_HOOK: Replace with POST /api/v1/tests/evaluate or AWS Lambda
  const results: Record<string, QuestionResult> = {};
  let correctCount = 0;
  let totalTime = 0;

  questions.forEach((q) => {
    const selected = userAnswers[q.id] ?? null;
    const isCorrect = selected !== null && selected === q.correctOptionIndex;
    const timeSpent = timeSpentMap[q.id] || 35;
    const isSlow = timeSpent > (q.targetSec || DEFAULT_TARGET_SEC);

    if (isCorrect) correctCount++;
    totalTime += timeSpent;

    results[q.id] = {
      questionId: q.id,
      selectedOptionIndex: selected,
      isCorrect,
      timeSpentSec: timeSpent,
      isSlow,
      targetSec: q.targetSec || DEFAULT_TARGET_SEC,
    };
  });

  const totalQuestions = questions.length;
  const incorrectCount = totalQuestions - correctCount;
  const accuracy = Math.round((correctCount / totalQuestions) * 100);
  const avgTimeSec = Math.round(totalTime / totalQuestions);

  const subjectName =
    config.subjectId === "all"
      ? "Full Weighted Mock"
      : OFFICIAL_NSCT_SYLLABUS.find((s) => s.id === config.subjectId)?.name || "Subject Practice";

  return {
    id: `test-run-${Date.now()}`,
    timestamp: Date.now(),
    config,
    subjectName,
    questions,
    results,
    totalQuestions,
    correctCount,
    incorrectCount,
    accuracy,
    totalTimeSec: totalTime,
    avgTimeSec,
  };
}

/**
 * 2. 1v1 Campus Peer Battle Matchmaking & Peer Simulation
 */
export async function createOrJoinBattle(
  roomCode: string = "NSCT-409",
  isBot: boolean = false
): Promise<BattleRoom> {
  // Simulate matchmaking delay
  await new Promise((r) => setTimeout(r, 350));

  // Pick 5 rapid-fire questions across subjects
  const sprintQuestions = [
    SAMPLE_NSCT_QUESTIONS[0], // PS Big-O
    SAMPLE_NSCT_QUESTIONS[2], // PF Pointers
    SAMPLE_NSCT_QUESTIONS[8], // DB Joins
    SAMPLE_NSCT_QUESTIONS[10], // NC Subnetting
    SAMPLE_NSCT_QUESTIONS[12], // WD Event Loop
  ];

  return {
    id: `battle-${Date.now()}`,
    code: roomCode,
    opponentName: isBot ? "Campus AI Challenger" : "Ayesha Tariq",
    opponentAvatar: isBot ? "🤖" : "AT",
    opponentCampus: isBot ? "Fast Evaluator Bot" : "NUST SEECS (Islamabad)",
    isBot,
    questions: sprintQuestions,
    userCurrentIndex: 0,
    opponentCurrentIndex: 0,
    userScore: 0,
    opponentScore: 0,
    userAnswers: {},
    opponentAnswers: {},
    isFinished: false,
  };
}
