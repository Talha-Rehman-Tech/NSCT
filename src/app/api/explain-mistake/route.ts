import { NextRequest, NextResponse } from "next/server";

interface ExplainMistakeRequest {
  questionId?: string;
  questionText?: string;
  selectedOption?: string;
  correctOption?: string;
  codeSnippet?: string;
  timeSpentSec?: number;
  subjectName?: string;
  topicName?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ExplainMistakeRequest = await req.json().catch(() => ({}));
    const {
      questionId = "",
      questionText = "Question statement",
      selectedOption = "Selected Option",
      correctOption = "Correct Option",
      codeSnippet = "",
      timeSpentSec = 0,
      subjectName = "Computer Science",
      topicName = "Core Competency",
    } = body;

    const isSlow = timeSpentSec > 60;
    const isPointers =
      questionText.toLowerCase().includes("pointer") ||
      questionText.toLowerCase().includes("malloc") ||
      codeSnippet.includes("*") ||
      codeSnippet.includes("->");

    const isBigO =
      questionText.toLowerCase().includes("complexity") ||
      questionText.toLowerCase().includes("big-o") ||
      selectedOption.includes("O(") ||
      correctOption.includes("O(");

    const isDeadlock =
      questionText.toLowerCase().includes("deadlock") ||
      questionText.toLowerCase().includes("coffman") ||
      questionText.toLowerCase().includes("banker");

    const isDatabase =
      questionText.toLowerCase().includes("join") ||
      questionText.toLowerCase().includes("sql") ||
      questionText.toLowerCase().includes("normal") ||
      questionText.toLowerCase().includes("acid");

    let whyChosenOptionFailed = "";
    let dryRunSteps: string[] = [];
    let shortcutTip = "";

    if (isPointers) {
      whyChosenOptionFailed = `Choosing "${selectedOption}" confuses pointer dereferencing with address arithmetic. Adding to a pointer increments memory address by sizeof(T) bytes rather than index units, or dereferences unallocated heap memory.`;
      dryRunSteps = [
        "Step 1 (Base Address): Inspect the pointer's base type T. Notice pointer arithmetic `ptr + k` shifts memory by `k * sizeof(T)` bytes.",
        "Step 2 (Dereferencing): Evaluating `*(ptr + k)` accesses the value at index k, while `*ptr + k` retrieves the first element and adds scalar k.",
        "Step 3 (Resolution): Trace the exact parenthesis: the chosen option evaluated the wrong operator precedence or targeted dangling/deallocated memory.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: Look at operator precedence immediately: `*ptr++` returns value and increments pointer; `(*ptr)++` increments the value itself.";
    } else if (isBigO) {
      whyChosenOptionFailed = `Choosing "${selectedOption}" incorrectly assumes all iterations execute uniformly or overestimates nested loop boundaries.`;
      dryRunSteps = [
        "Step 1 (Loop Bounds): Identify loop control variables (e.g. `i++` linear vs `j *= 2` logarithmic).",
        "Step 2 (Step Multiplication): Count the inner loop operations per outer cycle: inner loop halving/doubling executes in log2(n) iterations.",
        "Step 3 (Total Work Sum): Multiplying n outer iterations by log2(n) inner iterations strictly yields O(n log n), disproving the chosen bound.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: Whenever loop counter jumps multiplicatively (`i *= 2` or `i /= 2`), immediately mark its cost as O(log n), not O(n).";
    } else if (isDeadlock) {
      whyChosenOptionFailed = `Option "${selectedOption}" overlooks that an unsafe state is not synonymous with deadlock, or misunderstands Coffman condition negation.`;
      dryRunSteps = [
        "Step 1 (Coffman Check): Verify all 4 conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait). Negating any one condition prevents deadlock.",
        "Step 2 (Resource Simulation): In Banker's algorithm, calculate Need = Max - Allocation, and compare against current Available vector.",
        "Step 3 (Sequence Trace): Check if a valid topological sequence exists where Need[i] <= Available. If yes, the state is safe, refuting the chosen answer.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: Deadlock Prevention breaks a Coffman condition statically; Deadlock Avoidance checks dynamic safety before allocating.";
    } else if (isDatabase) {
      whyChosenOptionFailed = `Option "${selectedOption}" fails because in SQL three-valued logic (3VL), comparisons with NULL evaluate to UNKNOWN (treated as FALSE in filters), or violates functional dependency preservation.`;
      dryRunSteps = [
        "Step 1 (Condition Evaluation): Inspect WHERE / ON predicates with NULL values: `column = NULL` is UNKNOWN and drops the row.",
        "Step 2 (Key Dependency Analysis): Identify the candidate key. In 2NF, check for partial dependencies on composite keys. In 3NF, check for transitive non-prime dependencies.",
        "Step 3 (Anomaly Validation): Decomposing into the chosen structure leaves orphan foreign keys or loses functional dependencies.",
      ];
      shortcutTip =
        "60-Second Exam Shortcut: 2NF only applies when the primary key is composite; if the table has a single-column primary key, it is already in 2NF!";
    } else {
      whyChosenOptionFailed = `Option "${selectedOption}" fails because it introduces an invalid assumption or edge-case violation contrary to core ${topicName || subjectName} principles.`;
      dryRunSteps = [
        `Step 1 (Input Constraint): Parse constraints and preconditions stated in the question stem.`,
        `Step 2 (Invariant Trace): Trace execution against the correct answer ("${correctOption}"): all structural invariants hold without violation.`,
        `Step 3 (Point of Failure): Comparing with "${selectedOption}": a boundary exception, unhandled edge condition, or logic contradiction occurs.`,
      ];
      shortcutTip = isSlow
        ? `60-Second Exam Shortcut: You took ${timeSpentSec}s on this item. Look for structural patterns first and eliminate extreme distractors to decide within 45s.`
        : `60-Second Exam Shortcut: Read the question stem's negative keywords ('NOT', 'EXCEPT', 'VIOLATES') carefully to avoid trap options.`;
    }

    return NextResponse.json({
      success: true,
      questionId,
      whyChosenOptionFailed,
      dryRunSteps,
      shortcutTip,
      isSlowPacingAlert: isSlow,
      timeSpentSec,
    });
  } catch (error) {
    console.error("Error in /api/explain-mistake:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate mistake explanation",
        whyChosenOptionFailed: "The chosen option violates standard computational invariants.",
        dryRunSteps: [
          "Step 1: Check problem preconditions and definitions.",
          "Step 2: Trace execution with test input.",
          "Step 3: Observe failure state in selected option.",
        ],
        shortcutTip: "Eliminate extreme distractors and verify boundary conditions.",
      },
      { status: 500 }
    );
  }
}
