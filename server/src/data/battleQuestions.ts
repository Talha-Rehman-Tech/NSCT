export interface BattleQuestion {
  id: string;
  subjectName: string;
  topicName: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  targetSec: number;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: {
    whyCorrect: string;
  };
}

export const BATTLE_QUESTIONS: BattleQuestion[] = [
  {
    id: "battle-q-01",
    subjectName: "Problem Solving & Analytical Skills",
    topicName: "Algorithmic Complexity & Big-O",
    difficulty: "Moderate",
    targetSec: 60,
    question: "What is the asymptotic time complexity of a loop where i starts at 1, doubles each time up to N, and an inner loop runs from 0 to i?",
    options: ["O(N)", "O(N log N)", "O(N²)", "O(log N)"],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "The sum of the geometric progression 1 + 2 + 4 + ... + 2^k where 2^k < N equals 2N - 1 = O(N).",
    },
  },
  {
    id: "battle-q-02",
    subjectName: "Object-Oriented Programming (OOP)",
    topicName: "Virtual Functions & vtable",
    difficulty: "Moderate",
    targetSec: 50,
    question: "In C++, how is dynamic dispatch resolved when a virtual function is invoked via a base pointer?",
    options: [
      "Via the vptr pointing to the class vtable resolved at runtime",
      "Via compile-time name mangling lookup",
      "Direct stack offset jumping",
      "Interpreter bytecode translation",
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Each object containing virtual methods has a hidden vptr pointing to the class vtable table of function pointers.",
    },
  },
  {
    id: "battle-q-03",
    subjectName: "Data Structures & Algorithms",
    topicName: "Balanced Search Trees",
    difficulty: "Difficult",
    targetSec: 60,
    question: "In an AVL tree, what is the maximum permissible difference between the heights of the left and right subtrees of any node?",
    options: ["1", "0", "2", "log(N)"],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "By definition, an AVL tree requires the balance factor (height(left) - height(right)) to be in {-1, 0, 1}.",
    },
  },
  {
    id: "battle-q-04",
    subjectName: "Database Systems",
    topicName: "Transaction Isolation & ACID",
    difficulty: "Moderate",
    targetSec: 55,
    question: "Which transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but may still allow Phantom Reads in ANSI SQL-92?",
    options: [
      "Repeatable Read",
      "Read Committed",
      "Read Uncommitted",
      "Serializable",
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Repeatable Read locks accessed rows preventing non-repeatable reads, while range locks (required to prevent phantom reads) are enforced at Serializable.",
    },
  },
  {
    id: "battle-q-05",
    subjectName: "Operating Systems",
    topicName: "Deadlock Detection & Prevention",
    difficulty: "Moderate",
    targetSec: 60,
    question: "Which algorithm is used in Operating Systems to avoid deadlocks by testing for safe states before allocating resources?",
    options: [
      "Banker's Algorithm",
      "Dijkstra's Shortest Path",
      "Round Robin Scheduling",
      "Peterson's Algorithm",
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Dijkstra's Banker's Algorithm simulates resource allocation to determine whether granting a request leaves the system in a safe state.",
    },
  },
];
