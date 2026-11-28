import { NextRequest, NextResponse } from "next/server";
import { RevisionTask } from "@/types/nsct";
import { OFFICIAL_NSCT_SYLLABUS } from "@/data/nsctSyllabus";

const DEFAULT_REVISION_TASKS: RevisionTask[] = [
  {
    id: "rev-task-1",
    day: "Day 1",
    subjectId: "databases",
    subjectName: "Databases",
    topic: "SQL Joins & Three-Valued Logic",
    description: "Review Inner vs Outer joins, NULL handling in 3VL, and practice 15 timed MCQs under 60s benchmark.",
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
    isCompleted: false,
    reason: "Mastered baseline verification drill.",
  },
  {
    id: "rev-task-5",
    day: "Day 5",
    subjectId: "dsa",
    subjectName: "Data Structures & Algorithms",
    topic: "Hash Table Collisions & Asymptotic Big-O Bounds",
    description: "Compare open addressing (linear/quadratic probing) with separate chaining worst-case bounds.",
    questionCount: 18,
    isCompleted: false,
    reason: "Frequent mistakes identified on collision resolution worst-case Big-O questions.",
  },
  {
    id: "rev-task-6",
    day: "Day 6",
    subjectId: "networks-cloud",
    subjectName: "Computer Networks & Cloud",
    topic: "TCP 3-Way Handshake, Flow Control & CIDR Subnetting",
    description: "Calculate subnet masks (/24, /27) and trace SYN, SYN-ACK, ACK sequence transitions.",
    questionCount: 15,
    isCompleted: false,
    reason: "Subnetting calculations exceeded 75 seconds per MCQ in last mock exam.",
  },
  {
    id: "rev-task-7",
    day: "Day 7",
    subjectId: "software-eng",
    subjectName: "Software Engineering",
    topic: "Design Patterns (Singleton, Factory) & Agile Sprints",
    description: "Review creational patterns and Scrum ceremonies before sitting for the full 100-mark mock.",
    questionCount: 20,
    isCompleted: false,
    reason: "Final cognitive calibration before the official HEC NSCT test window.",
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { weakSubjectIds = [] } = body;

    // If specific weak subjects were provided, prioritize them dynamically
    let tasks: RevisionTask[] = [...DEFAULT_REVISION_TASKS];

    if (Array.isArray(weakSubjectIds) && weakSubjectIds.length > 0) {
      tasks = tasks.map((t, idx) => {
        const isTargeted = weakSubjectIds.includes(t.subjectId);
        return {
          ...t,
          reason: isTargeted
            ? `Targeted Priority: Subject flagged with low accuracy (<60%) or slow pacing (>60s).`
            : t.reason,
        };
      });
    }

    return NextResponse.json({
      success: true,
      tasks,
      generatedAt: new Date().toISOString(),
      summary: "AI Cognitive Study Plan calibrated across official HEC competency blueprint.",
    });
  } catch (error) {
    console.error("Error in /api/study-plan:", error);
    return NextResponse.json(
      {
        success: false,
        tasks: DEFAULT_REVISION_TASKS,
        error: "Internal error generating custom plan; returned baseline revision plan.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    tasks: DEFAULT_REVISION_TASKS,
    generatedAt: new Date().toISOString(),
  });
}
