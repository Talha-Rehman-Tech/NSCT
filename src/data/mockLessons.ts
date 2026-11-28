import { LearningModule } from "./nsct-syllabus.types";
import syllabusData from "./nsct-syllabus.json";

// High-Yield Pre-Seeded Learning Modules matching NSCT Pulse Template
export const SEEDED_LEARNING_MODULES: Record<string, LearningModule> = {
  "databases-08": {
    id: "databases-08",
    competencyAreaId: "databases",
    officialTopicTitle: "Database Design & Normalization",
    contentType: "nsct_pulse_supplementary",
    status: "approved",
    contentOwnership: "NSCT Pulse",
    learningObjectives: [
      "Understand anomalous redundancy in unnormalized relational tables",
      "Decompose relations into 1NF, 2NF, 3NF, and Boyce-Codd Normal Form (BCNF)",
      "Preserve functional dependencies while preventing lossy decompositions"
    ],
    lesson: {
      simpleExplanation: "Normalization is a systematic process of organizing fields and tables of a relational database to minimize data redundancy and dependency issues (insertion, update, and deletion anomalies). We decompose larger tables into smaller, well-structured relations linked via foreign keys.",
      keyConcepts: [
        "1NF: Atomic column values; no repeating groups or composite lists.",
        "2NF: In 1NF and no partial dependencies (every non-key attribute is fully functionally dependent on the entire primary key).",
        "3NF: In 2NF and no transitive dependencies (non-prime attributes do not determine other non-prime attributes).",
        "BCNF: For every non-trivial functional dependency X → Y, X must be a superkey."
      ],
      workedExample: {
        scenario: "Resolving Transitive Dependency in 3NF",
        codeSnippet: `-- Unnormalized Relation:
-- Orders(OrderID [PK], CustomerID, CustomerCity)
-- Functional Dependencies: OrderID -> CustomerID, CustomerID -> CustomerCity

-- Decomposition to 3NF:
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    CustomerCity VARCHAR(100) NOT NULL
);

CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);`,
        explanation: "By factoring out CustomerCity into a separate Customers relation, we eliminate the transitive dependency OrderID -> CustomerCity, removing deletion anomalies when an order is cancelled."
      },
      commonMistakes: [
        "Confusing 2NF with 3NF: Partial dependencies only occur with composite primary keys.",
        "Assuming BCNF always preserves functional dependencies: some dependencies can be lost during BCNF decomposition."
      ],
      quickRevision: [
        "1NF = Atomic values only (no lists or comma-separated values in cells)",
        "2NF = No partial dependencies (critical when PK is composite)",
        "3NF = No transitive dependencies (non-key attribute determining non-key attribute)",
        "BCNF = Strict 3NF where every determinant must be a candidate key",
        "Always verify the lossless-join property during decomposition"
      ]
    },
    practice: {
      questions: [
        {
          id: "db-q-01",
          type: "mcq",
          prompt: "A table R(A, B, C, D) has primary key (A, B) and functional dependency B → C. Which normal form is violated?",
          options: ["1NF", "2NF", "3NF", "BCNF"],
          correctAnswer: "2NF",
          explanation: "Because (A, B) is composite, B → C is a partial dependency (a part of the primary key determines non-prime attribute C). This violates 2NF.",
          difficulty: "easy"
        },
        {
          id: "db-q-02",
          type: "mcq",
          prompt: "What is the primary difference between 3NF and BCNF?",
          options: [
            "3NF requires atomic values whereas BCNF does not",
            "In BCNF, for every X → Y, X must be a superkey without exception",
            "BCNF allows multi-valued dependencies",
            "3NF handles composite primary keys only"
          ],
          correctAnswer: "In BCNF, for every X → Y, X must be a superkey without exception",
          explanation: "3NF allows X → Y if Y is a prime attribute even when X is not a superkey. BCNF removes this relaxation.",
          difficulty: "medium"
        }
      ]
    },
    references: [
      {
        title: "Database System Concepts (7th Edition)",
        publisher: "McGraw-Hill",
        url: "https://db-book.com",
        relevance: "Primary reference for relational normalization algorithms and dependency theory"
      }
    ],
    scopeNotes: ["No unresolved scope issue identified"]
  },

  "operating-systems-07": {
    id: "operating-systems-07",
    competencyAreaId: "operating-systems",
    officialTopicTitle: "Deadlocks",
    contentType: "nsct_pulse_supplementary",
    status: "approved",
    contentOwnership: "NSCT Pulse",
    learningObjectives: [
      "Identify the 4 Coffman conditions required for deadlock to occur",
      "Apply Banker's Algorithm for deadlock avoidance",
      "Differentiate between Deadlock Prevention, Avoidance, and Detection"
    ],
    lesson: {
      simpleExplanation: "A deadlock is a situation where a set of processes are blocked because each process holds a resource and waits for another resource held by another process in the same cycle.",
      keyConcepts: [
        "Mutual Exclusion: At least one resource is held in a non-shareable mode.",
        "Hold and Wait: A process holds resources while requesting new ones.",
        "No Preemption: Resources cannot be forcibly taken from a process.",
        "Circular Wait: A closed chain of processes exists where each process holds at least one resource needed by the next."
      ],
      workedExample: {
        scenario: "Banker's Algorithm Safety State Check",
        codeSnippet: `// Safety Algorithm Condition:
// Need[i][j] <= Work[j]
// When a process finishes:
// Work = Work + Allocation[i]
// Finish[i] = true`,
        explanation: "If Available = [3, 3, 2] and a safe sequence <P1, P3, P0, P2, P4> can be found such that Need[i] <= Available for each step, the system is in a safe state and deadlock is avoided."
      },
      commonMistakes: [
        "Confusing Deadlock Prevention with Deadlock Avoidance: Prevention eliminates at least one Coffman condition statically; Avoidance monitors safe states dynamically.",
        "Assuming unsafe state always means deadlock: An unsafe state is not a deadlock, but deadlock can only occur in an unsafe state."
      ],
      quickRevision: [
        "4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait",
        "Resource Allocation Graph (RAG): Cycle implies deadlock only if single instance per resource type",
        "Banker's algorithm ensures dynamic safety before resource allocation",
        "Ostrich algorithm ignores the problem when deadlock frequency is negligible"
      ]
    },
    practice: {
      questions: [
        {
          id: "os-q-01",
          type: "mcq",
          prompt: "Which Coffman condition is effectively broken by enforcing a global ordering of resource requests?",
          options: ["Mutual Exclusion", "Hold and Wait", "Circular Wait", "No Preemption"],
          correctAnswer: "Circular Wait",
          explanation: "Assigning numerical indices to resources and requiring processes to request them strictly in increasing order prevents circular chains.",
          difficulty: "medium"
        },
        {
          id: "os-q-02",
          type: "mcq",
          prompt: "In Banker's Algorithm, which condition must hold for a state to be considered safe?",
          options: [
            "All resources are currently unallocated",
            "There exists at least one execution sequence where all processes can terminate without deadlock",
            "Processes never request more than one resource at a time",
            "Preemption is enabled on all locked threads"
          ],
          correctAnswer: "There exists at least one execution sequence where all processes can terminate without deadlock",
          explanation: "A state is safe if the system can allocate resources to each process in some order and avoid a deadlock.",
          difficulty: "easy"
        }
      ]
    },
    references: [
      {
        title: "Operating System Concepts (10th Edition)",
        publisher: "Wiley",
        url: "https://os-book.com",
        relevance: "Definitive authority for deadlock models and Banker's safety algorithms"
      }
    ],
    scopeNotes: ["No unresolved scope issue identified"]
  },

  "pf-5": {
    id: "pf-5",
    competencyAreaId: "programming-cpp-java-python",
    officialTopicTitle: "Pointers and dynamic memory allocation",
    contentType: "nsct_pulse_supplementary",
    status: "approved",
    contentOwnership: "NSCT Pulse",
    learningObjectives: [
      "Master pointer arithmetic and dereferencing syntax in C/C++",
      "Differentiate stack allocation from heap memory via malloc/free and new/delete",
      "Prevent common pitfalls including memory leaks, dangling pointers, and double-free errors"
    ],
    lesson: {
      simpleExplanation: "A pointer is a variable that stores the memory address of another variable. Dynamic memory allocation allows programs to request memory from the operating system's heap at runtime rather than having sizes fixed on the stack at compile time.",
      keyConcepts: [
        "Pointer Dereferencing: Accessing or modifying the value located at the address stored in the pointer using the unary * operator.",
        "Pointer Arithmetic: Incrementing a pointer adds sizeof(T) bytes to the address, advancing to the next adjacent element.",
        "Stack vs Heap: Stack variables are managed automatically with fast LIFO scoping; heap allocations persist until explicitly freed.",
        "Dangling Pointer: A pointer pointing to a deallocated memory address.",
        "Memory Leak: Failure to release allocated heap memory, causing progressive resource exhaustion."
      ],
      workedExample: {
        scenario: "Dynamic Array Allocation and Safe Deallocation in C++",
        codeSnippet: `int* arr = new int[5]{10, 20, 30, 40, 50};

// Pointer arithmetic to access elements:
int* ptr = arr;
ptr = ptr + 2; // points to 30

// Deallocation to prevent memory leak:
delete[] arr;
arr = nullptr; // eliminates dangling pointer`,
        explanation: "Allocating an array of 5 integers on the heap, advancing 2 positions using pointer arithmetic, and safely cleaning up heap memory with delete[] while nullifying the pointer."
      },
      commonMistakes: [
        "Writing 'delete arr' instead of 'delete[] arr' for dynamically allocated arrays.",
        "Dereferencing a NULL or wild pointer resulting in segmentation fault (SIGSEGV).",
        "Forgetting to reset a freed pointer to nullptr."
      ],
      quickRevision: [
        "& operator = Address-of operator; * operator = Dereference operator",
        "ptr + 1 adds sizeof(*ptr) bytes, not 1 single byte",
        "In C: malloc returns void*, requires sizeof(); in C++: new type-safely initializes constructors",
        "Always pair malloc() with free(), and new[] with delete[]",
        "Modern C++ recommends smart pointers (unique_ptr, shared_ptr) for automatic RAII cleanup"
      ]
    },
    practice: {
      questions: [
        {
          id: "pf-ptr-01",
          type: "mcq",
          prompt: "Given int a[5] = {1, 2, 3, 4, 5}; and int* p = a; what is the value of *(p + 3)?",
          options: ["1", "3", "4", "5"],
          correctAnswer: "4",
          explanation: "a[0]=1, a[1]=2, a[2]=3, a[3]=4. *(p + 3) accesses index 3, which is 4.",
          difficulty: "easy"
        },
        {
          id: "pf-ptr-02",
          type: "mcq",
          prompt: "What serious condition occurs when a program allocates heap memory repeatedly without releasing it?",
          options: ["Stack overflow", "Memory leak", "Buffer underflow", "Race condition"],
          correctAnswer: "Memory leak",
          explanation: "Unreleased heap memory remains occupied until the process terminates, leading to a memory leak.",
          difficulty: "easy"
        }
      ]
    },
    references: [
      {
        title: "The C++ Programming Language (4th Edition)",
        publisher: "Addison-Wesley",
        url: "https://www.stroustrup.com/4th.html",
        relevance: "Authoritative reference for C++ memory model and pointer semantics"
      }
    ],
    scopeNotes: ["Smart pointers (C++11 RAII) are introduced as best practice; raw pointers remain central to NSCT fundamentals."]
  },

  "ds-1": {
    id: "ds-1",
    competencyAreaId: "data-structures-algorithms",
    officialTopicTitle: "Asymptotic analysis and Big-O notation",
    contentType: "nsct_pulse_supplementary",
    status: "approved",
    contentOwnership: "NSCT Pulse",
    learningObjectives: [
      "Understand Big-O, Big-Omega, and Big-Theta asymptotic bounds",
      "Calculate time and space complexity of nested loops and recursive relations",
      "Apply the Master Theorem to divide-and-conquer recurrences"
    ],
    lesson: {
      simpleExplanation: "Asymptotic analysis evaluates how the runtime or memory footprint of an algorithm scales as the input size n approaches infinity, independent of specific hardware or compiler optimizations.",
      keyConcepts: [
        "Big-O (O): Asymptotic upper bound (worst-case growth rate: f(n) <= c * g(n)).",
        "Big-Omega (Ω): Asymptotic lower bound (best-case lower limit).",
        "Big-Theta (Θ): Asymptotically tight bound (both upper and lower bound).",
        "Common Hierarchy: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)."
      ],
      workedExample: {
        scenario: "Nested Loop Complexity Calculation",
        codeSnippet: `// Loop analysis:
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n; j = j * 2) {
        // Constant time work: O(1)
    }
}
// Outer loop executes n times.
// Inner loop doubles j, executing log2(n) times.
// Total Time Complexity: O(n log n)`,
        explanation: "Because the inner loop increments multiplicatively, it completes in logarithmic steps, yielding O(n * log n) overall."
      },
      commonMistakes: [
        "Confusing worst-case time with Big-O notation: Big-O is a mathematical bound; worst-case is an input scenario.",
        "Ignoring space complexity consumed by the recursive call stack."
      ],
      quickRevision: [
        "O(1): Hash table average lookup, array indexing",
        "O(log n): Binary search, balanced BST operations",
        "O(n): Linear search, array traversal",
        "O(n log n): MergeSort, QuickSort (average), HeapSort",
        "O(n^2): Bubble sort, insertion sort, quadratic matrix operations"
      ]
    },
    practice: {
      questions: [
        {
          id: "ds-bigo-01",
          type: "mcq",
          prompt: "What is the worst-case time complexity of finding an element in an unsorted array of size n?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          correctAnswer: "O(n)",
          explanation: "In the worst case, the target element is at the very last index or absent entirely, requiring n comparisons.",
          difficulty: "easy"
        },
        {
          id: "ds-bigo-02",
          type: "mcq",
          prompt: "According to the Master Theorem, what is the asymptotic solution for recurrence T(n) = 2T(n/2) + O(n)?",
          options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
          correctAnswer: "O(n log n)",
          explanation: "Here a=2, b=2, and f(n)=O(n). Since log_b(a) = log_2(2) = 1 and f(n) = Θ(n^1), Case 2 applies, giving T(n) = Θ(n log n).",
          difficulty: "medium"
        }
      ]
    },
    references: [
      {
        title: "Introduction to Algorithms (CLRS 4th Edition)",
        publisher: "MIT Press",
        url: "https://mitpress.mit.edu/books/introduction-algorithms-fourth-edition",
        relevance: "Standard international textbook for asymptotic analysis and recurrence relations"
      }
    ],
    scopeNotes: ["Focuses on mathematical rigor and standard NSCT exam recurrence forms."]
  }
};

// Generates dynamic, database-ready dummy modules for any of the 149 official topics
export function getLearningModule(topicId: string, topicTitle?: string, areaId?: string): LearningModule {
  // Check exact ID match in pre-seeded lessons
  if (SEEDED_LEARNING_MODULES[topicId]) {
    return SEEDED_LEARNING_MODULES[topicId];
  }

  // Check if topicTitle matches any pre-seeded key
  for (const [key, mod] of Object.entries(SEEDED_LEARNING_MODULES)) {
    if (topicTitle && mod.officialTopicTitle.toLowerCase() === topicTitle.toLowerCase()) {
      return mod;
    }
    if (topicId && key.toLowerCase() === topicId.toLowerCase()) {
      return mod;
    }
  }

  // Search inside nsct-syllabus.json
  let matchedTopic: { id: string; title: string; number?: number } | null = null;
  let matchedArea: { id: string; name: string; weightagePercent: number } | null = null;

  for (const area of syllabusData.competencyAreas) {
    for (const t of area.topics) {
      if (
        t.id === topicId ||
        (topicTitle && t.title.toLowerCase() === topicTitle.toLowerCase()) ||
        (topicTitle && t.title.toLowerCase().includes(topicTitle.toLowerCase())) ||
        (topicId && t.title.toLowerCase().includes(topicId.toLowerCase()))
      ) {
        matchedTopic = t;
        matchedArea = area;
        break;
      }
    }
    if (matchedTopic) break;
  }

  const effectiveTitle = matchedTopic?.title || topicTitle || "Official Exam Topic";
  const effectiveAreaId = matchedArea?.id || areaId || "general";
  const effectiveAreaName = matchedArea?.name || "Official Competency Area";
  const effectiveWeightage = matchedArea?.weightagePercent || 10;
  const effectiveId = matchedTopic?.id || topicId;

  return {
    id: effectiveId,
    competencyAreaId: effectiveAreaId,
    officialTopicTitle: effectiveTitle,
    contentType: "nsct_pulse_supplementary",
    status: "draft",
    contentOwnership: "NSCT Pulse",
    learningObjectives: [
      `Master core theoretical foundations of ${effectiveTitle}`,
      `Identify practical implementation strategies and exam trade-offs`,
      `Analyze edge cases and solve timed competency MCQs for ${effectiveTitle}`
    ],
    lesson: {
      simpleExplanation: `${effectiveTitle} is an official HEC competency topic under ${effectiveAreaName} (${effectiveWeightage}% of paper). It emphasizes foundational principles, common algorithmic or architectural patterns, and standard engineering trade-offs tested in the National Skills Competency Test.`,
      keyConcepts: [
        `Core definitions and structural requirements for ${effectiveTitle}`,
        `Standard design patterns, properties, and industry conventions`,
        `Time/space complexity implications and resource management considerations`,
        `Integration points within the broader ${effectiveAreaName} domain`
      ],
      workedExample: {
        scenario: `Standard Practical Application of ${effectiveTitle}`,
        codeSnippet: `// NSCT Pulse Educational Pattern for ${effectiveTitle}
function verifyConcept(input) {
    // Validate precondition for ${effectiveTitle}
    if (!input) return false;
    return { status: "valid", topic: "${effectiveTitle}" };
}`,
        explanation: `Demonstrates the essential operational pattern for ${effectiveTitle}, ensuring boundary validation and proper error handling.`
      },
      commonMistakes: [
        `Overlooking boundary conditions or edge-case constraints in ${effectiveTitle}`,
        `Applying general assumptions without verifying domain-specific constraints`
      ],
      quickRevision: [
        `Review fundamental definitions and core formulas of ${effectiveTitle}`,
        `Memorize best-case, average-case, and worst-case behavioral characteristics`,
        `Practice active recall using the NSCT Pulse diagnostic drills`,
        `Ensure compliance with official HEC test blueprint benchmarks`
      ]
    },
    practice: {
      questions: [
        {
          id: `${effectiveId}-q1`,
          type: "mcq",
          prompt: `In the context of ${effectiveTitle}, which of the following statements represents the primary architectural or computational principle?`,
          options: [
            `Optimizing the critical path and minimizing unnecessary computational overhead`,
            `Always allocating contiguous memory regardless of access frequency`,
            `Disregarding worst-case scenarios when designing the main loop`,
            `Replacing structured validation with implicit type assumptions`
          ],
          correctAnswer: `Optimizing the critical path and minimizing unnecessary computational overhead`,
          explanation: `Standard competency evaluations prioritize efficiency, optimal resource utilization, and systematic engineering principles.`,
          difficulty: "medium"
        },
        {
          id: `${effectiveId}-q2`,
          type: "mcq",
          prompt: `What is the most critical constraint when implementing solutions involving ${effectiveTitle}?`,
          options: [
            `Handling edge cases such as empty inputs, null pointers, or bounds overflow`,
            `Ignoring transaction rollbacks during failure states`,
            `Using deprecated protocols for backwards compatibility`,
            `Maximizing code length rather than modular clarity`
          ],
          correctAnswer: `Handling edge cases such as empty inputs, null pointers, or bounds overflow`,
          explanation: `Robust implementations must account for edge conditions and exception paths to prevent system crashes or vulnerabilities.`,
          difficulty: "easy"
        }
      ]
    },
    references: [
      {
        title: `HEC National Skills Competency Test Curriculum`,
        url: `https://nsct.hec.gov.pk/AreasOfCompetencies`,
        publisher: `Higher Education Commission, Pakistan`,
        relevance: `Official syllabus authority for ${effectiveAreaName}`
      }
    ],
    scopeNotes: [
      `Official topic title and weightage derived from HEC Annexure-A.`,
      `Teaching content, explanation, and practice MCQs prepared by NSCT Pulse as database-ready modules.`
    ]
  };
}

export function getTopicCompletionStats() {
  const seededCount = Object.keys(SEEDED_LEARNING_MODULES).length;
  return {
    totalOfficialTopics: 149,
    approvedModules: seededCount,
    draftModules: 149 - seededCount,
    readyForDb: true
  };
}
