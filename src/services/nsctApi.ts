import {
  Question,
  QuestionTelemetry,
  RoutineBlock,
  RescueLesson,
  BattleState,
  TelemetryStatus,
} from "@/types/nsct";
import { QUESTION_BANK } from "@/data/questions";

/**
 * NSCT Pulse — Async Data-Access Wrapper & Enterprise API Gateway Client
 * Future-proof wrapper configured for:
 * 1. Node.js backend integration
 * 2. Python FastAPI ML model inference (cognitive latency & hesitation classification)
 * 3. AWS Bedrock / S3 / DynamoDB synchronization
 */

// Helper to simulate network latency for realistic SaaS feel
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Evaluates an MCQ submission with cognitive hesitation telemetry.
 * Determines if an answer was MASTERED, SHAKY_HIGH_RISK (slow but correct),
 * GUESSWORK (fast and wrong), or CRITICAL_WEAKNESS (slow and wrong).
 */
export async function evaluateAttempt(
  questionId: string,
  selectedOptionIndex: number,
  timeTakenSec: number
): Promise<QuestionTelemetry> {
  // TODO: Connect to backend API route: POST /api/v1/telemetry/evaluate
  // Example future implementation:
  // const res = await fetch(`${process.env.NEXT_PUBLIC_NODE_BACKEND_URL}/telemetry/evaluate`, {
  //   method: 'POST',
  //   body: JSON.stringify({ questionId, selectedOptionIndex, timeTakenSec })
  // });
  // return res.json();

  await delay(120);

  const q = QUESTION_BANK.find((item) => item.id === questionId) || QUESTION_BANK[0];
  const isCorrect = selectedOptionIndex === q.correctOptionIndex;
  const benchmarkSec = 20; // 20s standard benchmark for NSCT analytical MCQs
  const isHesitated = timeTakenSec > benchmarkSec;

  let status: TelemetryStatus = "MASTERED";
  if (isCorrect && !isHesitated) {
    status = "MASTERED";
  } else if (isCorrect && isHesitated) {
    status = "SHAKY_HIGH_RISK"; // Correct, but user struggled / took too long
  } else if (!isCorrect && !isHesitated) {
    status = "GUESSWORK"; // Rushed guess
  } else {
    status = "CRITICAL_WEAKNESS"; // Struggled for long time and still got it wrong
  }

  return {
    questionId: q.id,
    topicId: q.topicId,
    topicName: q.topicName,
    subjectId: q.subjectId,
    selectedOptionIndex,
    isCorrect,
    benchmarkSec,
    timeTakenSec,
    isHesitated,
    status,
  };
}

/**
 * Triggers the AI Self-Healing Routine Engine.
 * Dynamically recalculates the 7-day study routine based on latest error & hesitation patterns.
 */
export async function mutateRoutine(
  currentRoutine: RoutineBlock[],
  strugglingTopicId?: string
): Promise<{ mutatedRoutine: RoutineBlock[]; aiLogs: string[] }> {
  // TODO: Connect to Python ML model endpoint: POST /api/v1/routine/calibrate
  // Example future implementation:
  // const res = await fetch(`${process.env.NEXT_PUBLIC_PYTHON_MODEL_URL}/routine/calibrate`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ telemetryList })
  // });
  // return res.json();

  await delay(200);

  const timestamp = new Date().toLocaleTimeString();

  // If struggling topic is triggered, inject rescue block on Day 1 & Day 2
  const updatedRoutine = currentRoutine.map((block) => {
    if (block.dayNumber === 1 && block.type !== "RESCUE") {
      return {
        ...block,
        type: "RESCUE" as const,
        title: "AI Rescue Drill: SQL Joins & ACID Locking",
        subject: "Databases",
        durationMinutes: 18,
        isCompleted: false,
        isMutated: true,
        aiReason: "Cognitive Telemetry detected 46s hesitation (Benchmark: 20s) with 33% accuracy in SQL Joins.",
        rescueTopicId: "db-transactions",
      };
    }
    if (block.dayNumber === 2 && block.type !== "RESCUE") {
      return {
        ...block,
        type: "RESCUE" as const,
        title: "Micro-Repair: Recursion Stack & Tree Traversal",
        subject: "DSA",
        durationMinutes: 15,
        isCompleted: false,
        isMutated: true,
        aiReason: "Latency spike detected on 2 recursion boundary questions.",
        rescueTopicId: "ds-trees",
      };
    }
    return block;
  });

  const aiLogs = [
    `[${timestamp}] COGNITIVE TELEMETRY: Analyzed latest session. Detected 46s latency in SQL transactions (benchmark: 20s).`,
    `[${timestamp}] AI REASONER: Classification flagged as CRITICAL_WEAKNESS. Halting linear progression.`,
    `[${timestamp}] SELF-HEALING ENGINE: Injected 18-min Rescue Drill on Day 1 & pushed distributed systems to Day 4.`,
    `[${timestamp}] PRED-ACCURACY: Retargeted expected NSCT mastery from 54% to 82% post-drill.`,
  ];

  return { mutatedRoutine: updatedRoutine, aiLogs };
}

/**
 * Generates an automated AI Rescue Lesson with a 5-bullet cheat-sheet
 * and 3 surgical repair MCQs (from uploaded lecture PDF or predefined topic syllabus).
 */
export async function generatePdfRescue(topicId: string, pdfName?: string): Promise<RescueLesson> {
  // TODO: Connect to AWS Bedrock (Claude 3.5 Sonnet / Llama 3) via backend endpoint: POST /api/v1/rescue/generate
  // Example future implementation:
  // const formData = new FormData();
  // formData.append('pdf', pdfFile);
  // const res = await fetch(`${process.env.NEXT_PUBLIC_NODE_BACKEND_URL}/rescue/generate`, { method: 'POST', body: formData });
  // return res.json();

  await delay(350);

  return {
    topicId,
    topicName: "Relational Transactions & ACID Isolation",
    subjectName: "Databases (10% Weightage)",
    accuracy: 33,
    triggerReason: "Exceeded 20s benchmark by +26s on isolation levels. Confusion between Read Committed vs Repeatable Read.",
    summaryBullets: [
      "ACID Overview: Atomicity ensures all-or-nothing execution; Durability ensures committed WAL logs survive node crashes.",
      "Dirty Read: Reading uncommitted modifications of a concurrent transaction. Prevented by Read Committed and higher.",
      "Non-Repeatable Read: Re-reading the same row within a transaction produces altered data because another committed update occurred. Prevented by Repeatable Read.",
      "Phantom Read: New rows matching a WHERE clause appear in subsequent queries. Prevented by Serializable isolation with predicate/range locks.",
      "Deadlock Prevention: 2PL (Two-Phase Locking) guarantees serializability via Growing (acquiring locks) and Shrinking (releasing locks) phases.",
    ],
    repairQuestions: [
      {
        id: "rescue-q1",
        subjectId: "databases",
        subjectName: "Databases",
        topicId: "db-transactions",
        topicName: "Relational Transactions & ACID",
        difficulty: "Moderate",
        benchmarkSec: 20,
        question: "Under the SQL standard, which phenomenon is permitted under 'Read Committed' isolation but prevented under 'Repeatable Read'?",
        options: [
          "Dirty Read",
          "Non-Repeatable Read",
          "Phantom Read",
          "Lost Update"
        ],
        correctOptionIndex: 1,
        explanation: {
          whyCorrect: "Read Committed prevents Dirty Reads, but still allows Non-Repeatable Reads. Repeatable Read locks the read rows so they cannot be altered before transaction commit.",
        }
      },
      {
        id: "rescue-q2",
        subjectId: "databases",
        subjectName: "Databases",
        topicId: "db-transactions",
        topicName: "Relational Transactions & ACID",
        difficulty: "Easy",
        benchmarkSec: 15,
        question: "Which ACID property guarantees that once a transaction completes, its changes are written to non-volatile storage and survive power failures?",
        options: [
          "Atomicity",
          "Consistency",
          "Isolation",
          "Durability"
        ],
        correctOptionIndex: 3,
        explanation: {
          whyCorrect: "Durability guarantees persistence of committed updates via Write-Ahead Logging (WAL) and disk flushes.",
        }
      },
      {
        id: "rescue-q3",
        subjectId: "databases",
        subjectName: "Databases",
        topicId: "db-transactions",
        topicName: "Relational Transactions & ACID",
        difficulty: "Difficult",
        benchmarkSec: 20,
        question: "In Strict Two-Phase Locking (Strict 2PL), when are exclusive (write) locks released?",
        options: [
          "Immediately after each individual write operation finishes",
          "At the very end of the transaction after COMMIT or ROLLBACK",
          "As soon as the growing phase reaches maximum lock count",
          "Whenever a concurrent read request is received"
        ],
        correctOptionIndex: 1,
        explanation: {
          whyCorrect: "Strict 2PL holds all exclusive write locks until the transaction terminates (Commit/Abort) to completely prevent cascading aborts.",
        }
      }
    ]
  };
}

/**
 * Returns mock state for 1v1 Campus Peer Speed Sprint
 */
export async function getBattleState(roomCode = "NSCT-409"): Promise<BattleState> {
  // TODO: Connect to WebSockets / AWS API Gateway WebSocket connection: wss://arena.nsctpulse.ai/battle
  await delay(100);

  return {
    roomCode,
    active: true,
    currentTurn: 2,
    totalQuestions: 5,
    userPlayer: {
      id: "u-talha",
      name: "Talha Rehman (You)",
      campus: "FAST-NUCES Islamabad",
      currentQuestionIndex: 2,
      score: 180,
      streak: 2,
      finished: false,
    },
    peerPlayer: {
      id: "u-peer",
      name: "Zainab Malik",
      campus: "NUST SEECS",
      currentQuestionIndex: 3,
      score: 210,
      streak: 3,
      finished: false,
    },
  };
}
