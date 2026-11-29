import { NextRequest, NextResponse } from "next/server";

interface StudyPlanRequest {
  completedQuestions?: number;
  wrongAnswers?: Array<{ id?: string; subject?: string; topic?: string; question?: string }>;
  slowLogs?: Array<{ id?: string; subject?: string; topic?: string; timeSpentSec?: number }>;
  unvisitedTopics?: string[];
  weakSubjectIds?: string[];
}

export interface ActionableStudyTask {
  id: string;
  subject: string;
  topic: string;
  actionText: string;
  estimatedMin: number;
  completed: boolean;
  day?: string;
  subjectName?: string;
  description?: string;
  questionCount?: number;
  isCompleted?: boolean;
}

const DETERMINISTIC_FALLBACK_TASKS: ActionableStudyTask[] = [
  {
    id: "task-1",
    subject: "Databases",
    subjectName: "Databases",
    topic: "SQL 3-Valued Logic & Concurrency Control",
    actionText: "Review NULL comparison behavior in WHERE filters, and drill Two-Phase Locking (2PL) conflict serializability with 15 timed questions.",
    description: "Review NULL comparison behavior in WHERE filters, and drill Two-Phase Locking (2PL) conflict serializability with 15 timed questions.",
    estimatedMin: 20,
    questionCount: 15,
    completed: false,
    isCompleted: false,
    day: "Day 1",
  },
  {
    id: "task-2",
    subject: "Programming Fundamentals",
    subjectName: "Programming Fundamentals",
    topic: "Pointer Arithmetic & Memory Bounds",
    actionText: "Practice dereferencing precedence (`*ptr++` vs `(*ptr)++`) and heap deallocation invariants under 60-second time limits.",
    description: "Practice dereferencing precedence (`*ptr++` vs `(*ptr)++`) and heap deallocation invariants under 60-second time limits.",
    estimatedMin: 25,
    questionCount: 20,
    completed: false,
    isCompleted: false,
    day: "Day 2",
  },
  {
    id: "task-3",
    subject: "Problem Solving & Analytical Skills",
    subjectName: "Problem Solving & Analytical Skills",
    topic: "Master Theorem & Asymptotic Bounds",
    actionText: "Solve 10 recurrence relation equations covering Cases 1, 2, and 3 to secure speed in the 20% weightage domain.",
    description: "Solve 10 recurrence relation equations covering Cases 1, 2, and 3 to secure speed in the 20% weightage domain.",
    estimatedMin: 20,
    questionCount: 12,
    completed: false,
    isCompleted: false,
    day: "Day 3",
  },
];

export async function POST(req: NextRequest) {
  try {
    const body: StudyPlanRequest = await req.json().catch(() => ({}));
    const { completedQuestions = 0, wrongAnswers = [], slowLogs = [], unvisitedTopics = [], weakSubjectIds = [] } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const prompt = `You are the lead academic evaluator for the HEC National Skill Competency Test (NSCT) for CS/IT undergraduates in Pakistan.
Based on the student's diagnostic test data:
- Completed Questions: ${completedQuestions}
- Wrong Answers Count: ${Array.isArray(wrongAnswers) ? wrongAnswers.length : 0}
- Slow Paced Items (>60s): ${Array.isArray(slowLogs) ? slowLogs.length : 0}
- Targeted Weak Areas: ${Array.isArray(weakSubjectIds) ? weakSubjectIds.join(", ") : "Databases, Programming Fundamentals, Operating Systems"}

Generate a surgical, high-yield study plan.
Return a valid JSON object matching this schema:
{
  "tasks": [
    {
      "id": "task-1",
      "subject": "Name of NSCT Subject Domain",
      "topic": "Specific Subtopic Name",
      "actionText": "Concrete, actionable study and drill instructions for today's session",
      "estimatedMin": 20,
      "completed": false
    }
  ]
}
Requirements:
1. Return EXACTLY 3 high-priority, high-yield actionable study items for today's session.
2. Focus strictly on topics tested in the official HEC NSCT syllabus.
3. Every task must have id, subject, topic, actionText, estimatedMin (15 to 30), and completed: false.`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.2,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            if (Array.isArray(parsed.tasks) && parsed.tasks.length === 3) {
              const formattedTasks = parsed.tasks.map((t: any, idx: number) => ({
                id: t.id || `task-${idx + 1}`,
                subject: t.subject || "Computer Science",
                subjectName: t.subject || "Computer Science",
                topic: t.topic || "Core Concept",
                actionText: t.actionText || "Review key conceptual invariants and practice timed MCQs.",
                description: t.actionText || "Review key conceptual invariants and practice timed MCQs.",
                estimatedMin: Number(t.estimatedMin) || 20,
                questionCount: Math.round((Number(t.estimatedMin) || 20) * 0.75),
                completed: false,
                isCompleted: false,
                day: `Day ${idx + 1}`,
              }));
              return NextResponse.json({ tasks: formattedTasks });
            }
          }
        }
      } catch (geminiErr) {
        console.warn("Gemini study-plan generation error, falling back to deterministic plan:", geminiErr);
      }
    }

    // Clean deterministic fallback (exact 3 tasks)
    return NextResponse.json({ tasks: DETERMINISTIC_FALLBACK_TASKS });
  } catch (error: any) {
    return NextResponse.json({ tasks: DETERMINISTIC_FALLBACK_TASKS });
  }
}
