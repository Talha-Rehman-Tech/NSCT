import { Question, PracticeDifficulty, TestMode, TestSession } from "@/types";
import { QUESTION_BANK } from "@/data/questions";
import { SYLLABUS_SUBJECTS } from "@/data/syllabus";

interface GenerateTestOptions {
  subjectId: string | "all";
  difficulty: PracticeDifficulty;
  questionCount: number; // 10, 20, 50, 100
  isTimed?: boolean;
}

export function generateTestSession(options: GenerateTestOptions): TestSession {
  const { subjectId, difficulty, questionCount, isTimed = false } = options;
  const isAllSubjects = subjectId === "all";

  // Determine mode and time limit
  let mode: TestMode = "practice_untimed";
  let durationMinutes = 0;

  if (isAllSubjects) {
    mode = "weighted_mock";
    // Timed weighted mock scaling
    if (questionCount === 10) durationMinutes = 10;
    else if (questionCount === 20) durationMinutes = 20;
    else if (questionCount === 50) durationMinutes = 50;
    else if (questionCount === 100) durationMinutes = 100; // 1 hour 40 mins
    else durationMinutes = questionCount;
  } else {
    mode = isTimed ? "practice_timed" : "practice_untimed";
    if (isTimed) {
      durationMinutes = Math.max(10, Math.round(questionCount * 1.0));
    }
  }

  let selectedQuestions: Question[] = [];

  if (isAllSubjects) {
    // Generate strictly proportional weighted questions
    // 10 subjects sum up to 100%
    SYLLABUS_SUBJECTS.forEach((sub) => {
      // Calculate quota for this subject
      const quota = Math.max(1, Math.round((sub.weightage / 100) * questionCount));
      const pool = QUESTION_BANK.filter((q) => {
        if (q.subjectId !== sub.id) return false;
        if (difficulty !== "Mixed" && q.difficulty !== difficulty) return false;
        return true;
      });

      // Fallback if difficulty filtered too strictly
      const effectivePool = pool.length > 0 ? pool : QUESTION_BANK.filter((q) => q.subjectId === sub.id);
      
      // Shuffle & pick
      const shuffled = [...effectivePool].sort(() => 0.5 - Math.random());
      const picked = shuffled.slice(0, quota);
      selectedQuestions.push(...picked);
    });

    // Adjust length to exactly questionCount
    if (selectedQuestions.length > questionCount) {
      selectedQuestions = selectedQuestions.slice(0, questionCount);
    } else if (selectedQuestions.length < questionCount) {
      // Fill remainder from general question bank
      const remainingCount = questionCount - selectedQuestions.length;
      const extras = QUESTION_BANK.filter((q) => !selectedQuestions.some((sq) => sq.id === q.id));
      const shuffledExtras = [...extras].sort(() => 0.5 - Math.random()).slice(0, remainingCount);
      selectedQuestions.push(...shuffledExtras);
    }

    // Shuffle the final array so subjects are interleaved like real exams
    selectedQuestions.sort(() => 0.5 - Math.random());
  } else {
    // Single subject practice
    const subject = SYLLABUS_SUBJECTS.find((s) => s.id === subjectId);
    const pool = QUESTION_BANK.filter((q) => {
      if (q.subjectId !== subjectId) return false;
      if (difficulty !== "Mixed" && q.difficulty !== difficulty) return false;
      return true;
    });

    const effectivePool = pool.length > 0 ? pool : QUESTION_BANK.filter((q) => q.subjectId === subjectId);
    const shuffled = [...effectivePool].sort(() => 0.5 - Math.random());

    // If available questions < questionCount, duplicate/cycle with unique synthetic clone keys
    while (selectedQuestions.length < questionCount) {
      for (const q of shuffled) {
        if (selectedQuestions.length >= questionCount) break;
        if (selectedQuestions.length < shuffled.length) {
          selectedQuestions.push(q);
        } else {
          // Generate synthetic duplicate instance with distinct id for practice repetition
          selectedQuestions.push({
            ...q,
            id: `${q.id}-clone-${selectedQuestions.length + 1}`,
          });
        }
      }
      if (shuffled.length === 0) {
        // Fallback to generic questions
        QUESTION_BANK.slice(0, questionCount).forEach((q) => selectedQuestions.push(q));
        break;
      }
    }
  }

  const subjectName = isAllSubjects
    ? "All subjects"
    : SYLLABUS_SUBJECTS.find((s) => s.id === subjectId)?.name || "Subject Practice";

  return {
    id: `session-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: Date.now(),
    mode,
    subjectId,
    subjectName,
    difficulty,
    totalQuestions: selectedQuestions.length,
    durationMinutes,
    timeSpentSeconds: 0,
    questions: selectedQuestions,
    userAnswers: {},
    flaggedQuestionIds: [],
    isCompleted: false,
    score: {
      correct: 0,
      incorrect: 0,
      unanswered: selectedQuestions.length,
      percentage: 0,
    },
  };
}
