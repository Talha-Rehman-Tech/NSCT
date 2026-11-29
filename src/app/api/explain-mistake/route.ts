import { NextRequest, NextResponse } from "next/server";

interface ExplainMistakePayload {
  question?: string;
  questionText?: string;
  chosenOption?: string;
  selectedOption?: string;
  correctOption?: string;
  timeSpentSec?: number;
  codeSnippet?: string;
  subjectName?: string;
  topicName?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ExplainMistakePayload = await req.json().catch(() => ({}));
    const questionText = body.question || body.questionText || "Question statement";
    const chosenOption = body.chosenOption || body.selectedOption || "Selected Option";
    const correctOption = body.correctOption || "Correct Option";
    const timeSpentSec = Number(body.timeSpentSec) || 0;
    const codeSnippet = body.codeSnippet || "";
    const subjectName = body.subjectName || "Computer Science";
    const topicName = body.topicName || "Core Competency";

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const prompt = `You are an expert Computer Science evaluator and coach for the HEC National Skill Competency Test (NSCT) in Pakistan.
The student made a mistake or took slow pacing on this MCQ:
- Subject: ${subjectName} (${topicName})
- Question: ${questionText}
${codeSnippet ? `- Code Snippet:\n\`\`\`\n${codeSnippet}\n\`\`\`` : ""}
- Student Chosen Option: ${chosenOption}
- Correct Option: ${correctOption}
- Time Spent: ${timeSpentSec} seconds (Target: <= 60s)

Analyze why the chosen option failed and provide a 3-step cognitive dry-run and shortcut.
Return a valid JSON object matching this EXACT schema:
{
  "whyChosenOptionFailed": "Direct 1-2 sentence analysis of why the chosen option fails or violates state invariants.",
  "dryRunSteps": [
    "Step 1: Parse the initial constraints and preconditions stated in the question.",
    "Step 2: Trace the correct execution invariants that satisfy the correct option.",
    "Step 3: Contrast with the chosen option to reveal the exact point of failure."
  ],
  "shortcutTip": "A 60-second rule of thumb to eliminate this distractor instantly during the exam."
}`;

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
            if (
              parsed.whyChosenOptionFailed &&
              Array.isArray(parsed.dryRunSteps) &&
              parsed.shortcutTip
            ) {
              return NextResponse.json({
                whyChosenOptionFailed: parsed.whyChosenOptionFailed,
                dryRunSteps: parsed.dryRunSteps.slice(0, 3),
                shortcutTip: parsed.shortcutTip,
              });
            }
          }
        }
      } catch (geminiErr) {
        console.warn("Gemini explain-mistake error, falling back to deterministic response:", geminiErr);
      }
    }

    // Deterministic fallback based on content signals
    const isPointers =
      questionText.toLowerCase().includes("pointer") ||
      questionText.toLowerCase().includes("malloc") ||
      codeSnippet.includes("*") ||
      codeSnippet.includes("->");

    const isBigO =
      questionText.toLowerCase().includes("complexity") ||
      questionText.toLowerCase().includes("big-o") ||
      chosenOption.includes("O(") ||
      correctOption.includes("O(");

    const isDatabase =
      questionText.toLowerCase().includes("join") ||
      questionText.toLowerCase().includes("sql") ||
      questionText.toLowerCase().includes("acid") ||
      questionText.toLowerCase().includes("locking");

    let whyChosenOptionFailed = "";
    let dryRunSteps: string[] = [];
    let shortcutTip = "";

    if (isPointers) {
      whyChosenOptionFailed = `Option "${chosenOption}" confuses pointer dereferencing with memory address arithmetic. Adding to a pointer increments memory by sizeof(T) bytes rather than scalar index units.`;
      dryRunSteps = [
        "Step 1: Check pointer base type T; notice `ptr + k` shifts byte memory by `k * sizeof(T)`.",
        "Step 2: Evaluate operator precedence: `*ptr++` returns value before advancing, whereas `(*ptr)++` increments the value in place.",
        "Step 3: The chosen option violates parenthesis grouping or attempts to read from deallocated heap memory.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: Always inspect parenthesis first: `*ptr++` moves the address; `(*ptr)++` alters the integer value.";
    } else if (isBigO) {
      whyChosenOptionFailed = `Option "${chosenOption}" incorrectly assumes uniform loop iterations or overestimates nested loop boundary accumulation.`;
      dryRunSteps = [
        "Step 1: Identify outer loop bounds: multiplicative jumps (`i *= 2`) produce strictly log2(N) steps.",
        "Step 2: Trace inner loop accumulation: when the inner loop runs i times, the sum 1 + 2 + 4 + ... + 2^k forms a geometric series bounded by 2N.",
        "Step 3: Multiplying geometric terms by constant bounds yields O(N), disproving the higher chosen polynomial.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: Whenever loop counters jump exponentially (`i *= 2`), count iterations as log(N); if inner work is proportional to i, sum geometrically to O(N).";
    } else if (isDatabase) {
      whyChosenOptionFailed = `Option "${chosenOption}" fails because in SQL three-valued logic (3VL), comparisons with NULL evaluate to UNKNOWN and are rejected by WHERE predicates.`;
      dryRunSteps = [
        "Step 1: Inspect WHERE filter predicates: `col = NULL` evaluates to UNKNOWN, omitting rows that students expect to match.",
        "Step 2: Check concurrency protocol invariants: Two-Phase Locking (2PL) forbids acquiring new locks once any lock has been released.",
        "Step 3: The chosen option introduces phantom reads or violates conflict serializability.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: In SQL, NULL is never equal to anything—not even NULL! Always use `IS NULL` instead of `= NULL`.";
    } else {
      whyChosenOptionFailed = `Option "${chosenOption}" fails because it introduces an invalid assumption or edge-case violation contrary to core ${topicName || subjectName} principles.`;
      dryRunSteps = [
        `Step 1: Parse the input constraints and boundary conditions in the question stem.`,
        `Step 2: Trace execution with the correct answer ("${correctOption}"): all structural invariants hold without violation.`,
        `Step 3: Contrast with "${chosenOption}": a boundary exception, unhandled edge condition, or logic contradiction occurs.`,
      ];
      shortcutTip =
        timeSpentSec > 60
          ? `60-Second Exam Shortcut: You took ${timeSpentSec}s on this item. Look for structural patterns first and eliminate extreme distractors to decide within 45s.`
          : `60-Second Exam Shortcut: Eliminate options containing absolute absolutes ('always', 'never') when probabilistic or dynamic states are involved.`;
    }

    return NextResponse.json({
      whyChosenOptionFailed,
      dryRunSteps,
      shortcutTip,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        whyChosenOptionFailed: "The chosen option violates core syllabus invariants.",
        dryRunSteps: [
          "Step 1: Parse input constraints.",
          "Step 2: Trace the correct option invariants.",
          "Step 3: Identify the boundary failure in the chosen option.",
        ],
        shortcutTip: "60-Second Exam Shortcut: Verify base cases and operator precedence first.",
      },
      { status: 200 }
    );
  }
}
