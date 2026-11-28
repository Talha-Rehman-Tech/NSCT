/**
 * NSCT Pulse - Data Access & AI Services Client
 * Modular API client decoupled from UI. Ready for Node.js REST, Python FastAPI, or AWS Cloud.
 */

import {
  Question,
  QuestionResult,
  RevisionTask,
  SlidesStudyPack,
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
 * 2. Generate Weak-Topic Actionable Revision Checklist
 * Analyzes weak subjects and generates a day-by-day checklist.
 */
export async function generateRevisionPlan(
  weakSubjectIds: string[] = ["databases", "prog-fund", "os"]
): Promise<RevisionTask[]> {
  // Simulate AI model inference latency
  await new Promise((r) => setTimeout(r, 200));

  // API_HOOK: Connect to AWS Bedrock (Claude 3.5 Sonnet) or Python FastAPI
  return [
    {
      id: "rev-task-1",
      day: "Day 1",
      subjectId: "databases",
      subjectName: "Databases",
      topic: "SQL Joins & Three-Valued Logic",
      description: "Review Inner vs Outer joins, NULL handling, and practice 15 timed MCQs under 60s benchmark.",
      questionCount: 15,
      isCompleted: false,
      reason: "Accuracy dropped below 35% on previous diagnostic attempt.",
    },
    {
      id: "rev-task-2",
      day: "Day 2",
      subjectId: "prog-fund",
      subjectName: "Programming Fundamentals",
      topic: "Pointers, References & Dynamic Memory",
      description: "Drill pointer arithmetic (`ptr + 2`, `ptr2 - ptr1`) and malloc/new lifecycle questions.",
      questionCount: 20,
      isCompleted: false,
      reason: "Pacing exceeded 60s target on pointer dereferencing items.",
    },
    {
      id: "rev-task-3",
      day: "Day 3",
      subjectId: "databases",
      subjectName: "Databases",
      topic: "ACID Properties & Two-Phase Locking (2PL)",
      description: "Study growing vs shrinking phase invariants to master conflict serializability.",
      questionCount: 12,
      isCompleted: false,
      reason: "Flagged high-risk conceptual confusion in concurrency control.",
    },
    {
      id: "rev-task-4",
      day: "Day 4",
      subjectId: "os",
      subjectName: "Operating Systems",
      topic: "Coffman Deadlock Conditions & Banker's Algorithm",
      description: "Review resource allocation graphs and safe sequence calculation procedures.",
      questionCount: 10,
      isCompleted: true,
      reason: "Mastered baseline verification drill.",
    },
    {
      id: "rev-task-5",
      day: "Day 5",
      subjectId: "dsa",
      subjectName: "Data Structures & Algorithms",
      topic: "Hash Table Open Addressing & Clustering",
      description: "Contrast linear probing primary clustering with quadratic secondary clustering.",
      questionCount: 15,
      isCompleted: false,
      reason: "Recommended to reinforce data structure retrieval bounds.",
    },
    {
      id: "rev-task-6",
      day: "Day 6",
      subjectId: "problem-solving",
      subjectName: "Problem Solving",
      topic: "Recurrence Relations & Master Theorem",
      description: "Practice Cases 1, 2, and 3 asymptotic bounds with divide-and-conquer examples.",
      questionCount: 15,
      isCompleted: false,
      reason: "Essential for the 20% official weightage domain.",
    },
    {
      id: "rev-task-7",
      day: "Day 7",
      subjectId: "all",
      subjectName: "All 10 Areas",
      topic: "Full 100-Question Timed Simulation",
      description: "Complete a full-length 100-question weighted mock exam strictly within 100 minutes.",
      questionCount: 100,
      isCompleted: false,
      reason: "Final cognitive calibration before the official HEC NSCT test window.",
    },
  ];
}

/**
 * 3. Generate Practical AI Slides Study Pack
 * Synthesizes 6-8 high-yield bullet points and 5 practice MCQs from lecture slides.
 */
export async function generateSlidesStudyPack(
  topicType: "dbms" | "os" | "custom" = "dbms"
): Promise<SlidesStudyPack> {
  // Simulate PDF ingestion & LLM reasoning latency
  await new Promise((r) => setTimeout(r, 400));

  // API_HOOK: Send PDF to AWS S3 & trigger Bedrock Claude document analysis
  if (topicType === "os") {
    return {
      id: "pack-os-01",
      title: "Operating Systems: CPU Scheduling & Deadlocks",
      subjectId: "os",
      lectureTitle: "CS301_Lecture_Slides_Week6_Concurrency.pdf",
      bulletSummary: [
        "A process state transition involves Ready -> Running -> Waiting -> Terminated, managed via the Process Control Block (PCB).",
        "Context switching latency is purely OS overhead; no useful work is performed during registers and MMU pointer reloads.",
        "Preemptive scheduling (e.g. Round Robin, SRTF) allows high-priority tasks to interrupt running processes, unlike FCFS.",
        "Deadlock strictly requires 4 simultaneous Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.",
        "Banker's Algorithm prevents deadlock by simulating maximum resource requests and ensuring at least one safe sequence exists.",
        "Paging eliminates external fragmentation by mapping non-contiguous physical frames to contiguous virtual memory pages.",
        "Effective Memory Access Time (EMAT) depends directly on TLB hit rate: EMAT = HitRate * (TLB + Mem) + (1 - HitRate) * (TLB + 2*Mem).",
      ],
      practiceQuestions: SAMPLE_NSCT_QUESTIONS.filter((q) => q.subjectId === "os").concat(
        SAMPLE_NSCT_QUESTIONS.filter((q) => q.subjectId === "prog-fund").slice(0, 3)
      ),
    };
  }

  // Default DBMS Pack
  return {
    id: "pack-db-01",
    title: "Database Systems: Normalization, Joins & ACID",
    subjectId: "databases",
    lectureTitle: "CS204_DBMS_Lecture_Transaction_Management.pdf",
    bulletSummary: [
      "Inner Join returns only matching rows where the join predicate evaluates to TRUE. Rows with NULL in either table are discarded.",
      "In SQL three-valued logic (3VL), comparisons involving NULL evaluate to UNKNOWN, which evaluates to FALSE in WHERE and JOIN filters.",
      "1NF requires atomic values; 2NF removes partial functional dependencies on candidate keys; 3NF removes transitive dependencies.",
      "BCNF (Boyce-Codd) requires that for every non-trivial functional dependency X -> Y, X must strictly be a Superkey.",
      "ACID: Atomicity (all-or-nothing), Consistency (invariants hold), Isolation (concurrent safety), Durability (persisted via WAL logs).",
      "Two-Phase Locking (2PL) guarantees conflict serializability by separating lock acquisition (growing) from lock release (shrinking).",
      "B+ Trees maintain sequential leaf pointers (unlike standard B-trees), making range queries O(log N + k) instead of random disk seeks.",
    ],
    practiceQuestions: SAMPLE_NSCT_QUESTIONS.filter((q) => q.subjectId === "databases").concat(
      SAMPLE_NSCT_QUESTIONS.filter((q) => q.subjectId === "problem-solving").slice(0, 3)
    ),
  };
}

/**
 * 4. 1v1 Campus Peer Battle Matchmaking & Bot Simulation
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
