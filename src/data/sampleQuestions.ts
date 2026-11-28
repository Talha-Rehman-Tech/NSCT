import { Question } from "@/types/nsct";

export const SAMPLE_NSCT_QUESTIONS: Question[] = [
  // 1. Problem Solving & Analytical Skills
  {
    id: "nsct-ps-01",
    subjectId: "problem-solving",
    subjectName: "Problem Solving & Analytical Skills",
    topicId: "ps-1",
    topicName: "Algorithmic Complexity & Big-O Notation",
    difficulty: "Moderate",
    targetSec: 60,
    question: "Analyze the asymptotic time complexity of the following nested function with respect to N:",
    codeSnippet: `int count = 0;
for (int i = 1; i < n; i *= 2) {
    for (int j = 0; j < i; j++) {
        count++;
    }
}`,
    options: [
      "O(N)",
      "O(N log N)",
      "O(N²)",
      "O(log N)"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "The outer loop runs for values i = 1, 2, 4, 8, ... up to N. The inner loop executes exactly i times. The total number of operations is 1 + 2 + 4 + 8 + ... + 2^k where 2^k < N. This is a geometric progression with sum 2^(k+1) - 1 < 2N. Hence, the overall time complexity is strictly O(N), not O(N log N).",
      whyIncorrect: {
        1: "O(N log N) is an overestimation because the inner loop bound 'i' is not fixed at N; it grows exponentially powers of 2, summing geometrically to ~2N.",
        2: "O(N²) would require both loops to scale linearly up to N.",
        3: "O(log N) only accounts for the outer loop step count, neglecting the work inside the inner loop."
      }
    }
  },
  {
    id: "nsct-ps-02",
    subjectId: "problem-solving",
    subjectName: "Problem Solving & Analytical Skills",
    topicId: "ps-2",
    topicName: "Recurrence Relations & Divide-and-Conquer",
    difficulty: "Difficult",
    targetSec: 60,
    question: "Given the recurrence relation T(n) = 3T(n/4) + n log n, what is the asymptotic bound using the Master Theorem?",
    options: [
      "Θ(n log n)",
      "Θ(n^(log₄ 3))",
      "Θ(n²)",
      "Θ(n^(1.5))"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "In the Master Theorem form T(n) = aT(n/b) + f(n), here a = 3, b = 4, so log_b(a) = log₄(3) ≈ 0.793. The non-recursive term f(n) = n log n = Ω(n^(0.793 + ε)) with ε ≈ 0.2. Furthermore, regularity condition 3*(n/4) log(n/4) <= c * n log n holds for c = 3/4 < 1. Hence Case 3 applies, yielding Θ(n log n).",
      whyIncorrect: {
        1: "Θ(n^(log₄ 3)) would apply if Case 1 held, meaning f(n) was polynomially smaller than n^(log_b a).",
        2: "Θ(n²) overestimates the growth since f(n) is near linear.",
        3: "Θ(n^(1.5)) is not the dominant upper bound."
      }
    }
  },
  // 2. Programming Fundamentals
  {
    id: "nsct-pf-01",
    subjectId: "prog-fund",
    subjectName: "Programming Fundamentals",
    topicId: "pf-5",
    topicName: "Pointers & Dynamic Memory",
    difficulty: "Moderate",
    targetSec: 60,
    question: "What will be printed to stdout after executing the following C++ snippet?",
    codeSnippet: `int arr[] = {10, 20, 30, 40, 50};
int *ptr1 = arr;
int *ptr2 = arr + 3;
cout << *(ptr1 + 2) << " " << (ptr2 - ptr1);`,
    options: [
      "30 3",
      "20 12",
      "30 12",
      "40 3"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "*(ptr1 + 2) dereferences arr[2], which holds 30. Subtracting two pointers of the same type (ptr2 - ptr1) returns the number of elements between them (ptrdiff_t), not the number of bytes: (arr + 3) - arr = 3. Therefore, output is '30 3'.",
      whyIncorrect: {
        1: "ptr1 + 2 is offset by 2 elements to index 2 (value 30), not index 1 (value 20).",
        2: "Pointer arithmetic does not yield byte offsets (12 bytes) in pointer subtraction; the compiler divides by sizeof(int).",
        3: "*(ptr1 + 2) evaluates to 30, not 40."
      }
    }
  },
  {
    id: "nsct-pf-02",
    subjectId: "prog-fund",
    subjectName: "Programming Fundamentals",
    topicId: "pf-2",
    topicName: "Control Structures & Switch Statements",
    difficulty: "Easy",
    targetSec: 60,
    question: "In C/C++, what happens if a 'break' statement is omitted from a non-empty switch case block?",
    options: [
      "Execution falls through into the subsequent case statements until a break or end of switch is encountered",
      "The program throws a compile-time syntax error",
      "The switch statement terminates immediately after executing that single case",
      "A runtime segmentation fault is raised"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Without an explicit 'break', C and C++ exhibit 'fall-through' behavior, sequentially executing all statements in subsequent cases regardless of their case label conditions until a break is found or the switch block closes.",
      whyIncorrect: {
        1: "Fall-through is syntactically valid in C/C++; some compilers only issue optional warnings.",
        2: "The switch block will continue executing downwards rather than terminating.",
        3: "Missing break statements alter control flow logic but do not cause memory access violations."
      }
    }
  },
  // 3. Data Structures & Algorithms
  {
    id: "nsct-dsa-01",
    subjectId: "dsa",
    subjectName: "Data Structures & Algorithms",
    topicId: "ds-4",
    topicName: "Hash Tables, Collisions & Open Addressing",
    difficulty: "Moderate",
    targetSec: 60,
    question: "In open addressing with linear probing, what is the primary consequence of 'primary clustering'?",
    options: [
      "Long contiguous runs of occupied slots form, causing average search and insertion times to degrade towards O(N)",
      "Keys with identical hash codes map to identical secondary hash locations",
      "Hash table capacity automatically doubles before reaching the load factor threshold",
      "Memory is corrupted when two keys share the same initial bucket index"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Primary clustering occurs in linear probing because any collision creates a contiguous block of filled slots. Any new key hashing to any slot within that block will trace to the end of the block, continually lengthening the cluster and increasing expected probe length toward O(N).",
      whyIncorrect: {
        1: "Secondary clustering (seen in quadratic probing) refers to keys sharing the same initial probe sequence.",
        2: "Rehashing/resizing is determined by the load factor ratio α = N/M, not by cluster formation.",
        3: "Open addressing handles collisions via systematic probe sequences without memory corruption."
      }
    }
  },
  {
    id: "nsct-dsa-02",
    subjectId: "dsa",
    subjectName: "Data Structures & Algorithms",
    topicId: "ds-3",
    topicName: "Binary Search Trees & AVL Trees",
    difficulty: "Difficult",
    targetSec: 60,
    question: "After inserting node with key 15 into an AVL tree, an imbalance of balance factor +2 is detected at node 20 with its left child node 10 having balance factor -1. Which rotation resolves this?",
    options: [
      "Left-Right (LR) Double Rotation",
      "Single Right (R) Rotation",
      "Right-Left (RL) Double Rotation",
      "Single Left (L) Rotation"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "When the parent has a balance factor of +2 and its left child has a balance factor of -1, the insertion occurred in the right subtree of the left child (Left-Right case). It requires a Left-Right double rotation: first a Left rotation on child node 10, followed by a Right rotation on parent node 20.",
      whyIncorrect: {
        1: "Single Right rotation is only applied for the Left-Left (LL) case where the left child has balance factor +1 or 0.",
        2: "Right-Left rotation handles the mirror condition where parent is -2 and right child is +1.",
        3: "Single Left rotation handles the Right-Right (RR) case."
      }
    }
  },
  // 4. Software Engineering
  {
    id: "nsct-se-01",
    subjectId: "software-eng",
    subjectName: "Software Engineering",
    topicId: "se-3",
    topicName: "Design Patterns",
    difficulty: "Moderate",
    targetSec: 60,
    question: "Which Gang of Four (GoF) structural design pattern allows incompatible interfaces to collaborate by wrapping an existing class with a new interface?",
    options: [
      "Adapter Pattern",
      "Decorator Pattern",
      "Singleton Pattern",
      "Strategy Pattern"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "The Adapter pattern converts the interface of a class into another interface clients expect, enabling classes to work together that couldn't otherwise because of incompatible interfaces.",
      whyIncorrect: {
        1: "Decorator dynamically adds new responsibilities or behaviors to an object without altering its interface.",
        2: "Singleton is a creational pattern ensuring a class has only one instance with a global point of access.",
        3: "Strategy is a behavioral pattern enabling an algorithm's implementation to be selected at runtime."
      }
    }
  },
  {
    id: "nsct-se-02",
    subjectId: "software-eng",
    subjectName: "Software Engineering",
    topicId: "se-6",
    topicName: "SOLID Principles",
    difficulty: "Easy",
    targetSec: 60,
    question: "The Liskov Substitution Principle (LSP) in SOLID object-oriented design mandates that:",
    options: [
      "Subtypes must be substitutable for their base types without altering the correctness of the program",
      "Classes should be open for extension but closed for modification",
      "Clients should not be forced to depend upon interfaces that they do not use",
      "High-level modules should not depend on low-level modules; both should depend on abstractions"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Barbara Liskov's principle states that if S is a subtype of T, objects of type T may be replaced with objects of type S without breaking application invariants or correctness.",
      whyIncorrect: {
        1: "This defines the Open/Closed Principle (OCP).",
        2: "This defines the Interface Segregation Principle (ISP).",
        3: "This defines the Dependency Inversion Principle (DIP)."
      }
    }
  },
  // 5. Databases
  {
    id: "nsct-db-01",
    subjectId: "databases",
    subjectName: "Databases",
    topicId: "db-3",
    topicName: "SQL Joins",
    difficulty: "Moderate",
    targetSec: 60,
    question: "Consider Table A with 5 rows (values: 1, 1, 2, NULL, 3) and Table B with 3 rows (values: 1, 2, NULL). How many rows are returned by: SELECT * FROM A INNER JOIN B ON A.val = B.val?",
    options: [
      "3 rows",
      "4 rows",
      "5 rows",
      "6 rows"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "In standard SQL three-valued logic, NULL = NULL evaluates to UNKNOWN (false for join predicates). Table A has two rows with val=1 and Table B has one row with val=1 (2 matches). Table A has one row with val=2 and Table B has one row with val=2 (1 match). Value 3 and NULL values have no matches. Total rows = 2 + 1 = 3 rows.",
      whyIncorrect: {
        1: "4 rows would mistakenly assume NULL matches NULL in an INNER JOIN condition.",
        2: "5 rows would resemble a LEFT JOIN result.",
        3: "6 rows would mistakenly double-count non-existent cartesian pairs."
      }
    }
  },
  {
    id: "nsct-db-02",
    subjectId: "databases",
    subjectName: "Databases",
    topicId: "db-5",
    topicName: "ACID Properties & Transactions",
    difficulty: "Difficult",
    targetSec: 60,
    question: "In Two-Phase Locking (2PL), what invariant guarantees conflict serializability of all concurrent transactions?",
    options: [
      "No transaction can acquire a new lock once it has released any lock (Growing phase followed by Shrinking phase)",
      "All shared read locks must be converted to exclusive write locks prior to commit",
      "Transactions must commit in the chronological order of their start timestamps",
      "Locks are automatically downgraded from exclusive to shared after write operations complete"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Basic 2PL mandates two distinct phases: a growing phase where locks may be acquired but not released, and a shrinking phase where locks may be released but no new locks can be acquired. This strict protocol prevents cyclical dependency edges, ensuring conflict serializable schedules.",
      whyIncorrect: {
        1: "Lock conversions are optional and must still obey the growing phase restriction.",
        2: "Timestamp ordering is an alternative concurrency control protocol, not the basis of 2PL.",
        3: "Downgrading an exclusive lock during the growing phase violates basic 2PL release rules."
      }
    }
  },
  // 6. Computer Networks & Cloud
  {
    id: "nsct-nc-01",
    subjectId: "networks-cloud",
    subjectName: "Computer Networks & Cloud",
    topicId: "nc-2",
    topicName: "Subnetting & CIDR",
    difficulty: "Moderate",
    targetSec: 60,
    question: "An organization is assigned IP prefix 192.168.10.0/27. What is the valid assignable host address range and total number of usable hosts?",
    options: [
      "192.168.10.1 to 192.168.10.30 (30 usable hosts)",
      "192.168.10.0 to 192.168.10.31 (32 usable hosts)",
      "192.168.10.1 to 192.168.10.62 (62 usable hosts)",
      "192.168.10.1 to 192.168.10.14 (14 usable hosts)"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "A /27 subnet mask has 32 - 27 = 5 host bits. Total IP addresses = 2^5 = 32. Subtracting 2 reserved addresses (network ID: .0, broadcast: .31) leaves 30 usable host IPs: 192.168.10.1 through 192.168.10.30.",
      whyIncorrect: {
        1: ".0 is the network address and .31 is the directed broadcast address; neither can be assigned to a host interface.",
        2: "62 usable hosts corresponds to a /26 prefix (6 host bits).",
        3: "14 usable hosts corresponds to a /28 prefix (4 host bits)."
      }
    }
  },
  {
    id: "nsct-nc-02",
    subjectId: "networks-cloud",
    subjectName: "Computer Networks & Cloud",
    topicId: "nc-3",
    topicName: "Transport Protocols (TCP vs UDP)",
    difficulty: "Easy",
    targetSec: 60,
    question: "During a TCP connection establishment (Three-Way Handshake), what sequence of flags is exchanged between Client and Server?",
    options: [
      "SYN -> SYN-ACK -> ACK",
      "ACK -> SYN -> ACK",
      "SYN -> ACK -> SYN-ACK",
      "FIN -> ACK -> FIN-ACK"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Client sends a SYN packet to synchronize sequence numbers. Server responds with SYN-ACK acknowledging client's SYN and sending its own SYN. Client finishes the handshake with an ACK.",
      whyIncorrect: {
        1: "ACK cannot precede the initial synchronization packet.",
        2: "Server sends SYN and ACK combined in the second step, not ACK alone.",
        3: "FIN flags are used during TCP connection teardown, not connection setup."
      }
    }
  },
  // 7. Web Development
  {
    id: "nsct-wd-01",
    subjectId: "web-dev",
    subjectName: "Web Development",
    topicId: "wd-2",
    topicName: "JavaScript Event Loop & Microtasks",
    difficulty: "Difficult",
    targetSec: 60,
    question: "What is the exact execution order output to console by this JavaScript code?",
    codeSnippet: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
    options: [
      "1, 4, 3, 2",
      "1, 2, 3, 4",
      "1, 3, 4, 2",
      "1, 4, 2, 3"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Synchronous code executes first: '1' then '4'. When the call stack empties, the Event Loop drains the Microtask queue (Promise.then callbacks) before processing Macrotasks (setTimeout callbacks). Thus, '3' (microtask) logs before '2' (macrotask), producing '1, 4, 3, 2'.",
      whyIncorrect: {
        1: "setTimeout is deferred to the macrotask queue even with a delay of 0ms, so it cannot run before synchronous code.",
        2: "Promise callbacks are asynchronous microtasks; they do not execute synchronously between '1' and '4'.",
        3: "Microtasks have strict priority over macrotasks, meaning '3' always logs before '2'."
      }
    }
  },
  {
    id: "nsct-wd-02",
    subjectId: "web-dev",
    subjectName: "Web Development",
    topicId: "wd-5",
    topicName: "REST API & HTTP Status Codes",
    difficulty: "Easy",
    targetSec: 60,
    question: "Which HTTP status code should a REST API return when a client request is syntactically well-formed, but the user is unauthenticated?",
    options: [
      "401 Unauthorized",
      "403 Forbidden",
      "400 Bad Request",
      "404 Not Found"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "HTTP 401 Unauthorized indicates that the request requires user authentication credentials. (403 Forbidden indicates the user is known but does not have permission to access the resource).",
      whyIncorrect: {
        1: "403 Forbidden applies when the server knows the client's identity but refuses authorization.",
        2: "400 Bad Request indicates malformed syntax, invalid JSON, or routing parameter errors.",
        3: "404 Not Found indicates the URI endpoint or target entity cannot be located."
      }
    }
  },
  // 8. AI/ML & Data
  {
    id: "nsct-ai-01",
    subjectId: "ai-data",
    subjectName: "AI/ML & Data",
    topicId: "ai-2",
    topicName: "Evaluation Metrics",
    difficulty: "Moderate",
    targetSec: 60,
    question: "In a medical diagnostic classifier for cancer detection where failing to flag a malignant case has fatal consequences, which evaluation metric must be maximized?",
    options: [
      "Recall (Sensitivity)",
      "Precision (Specificity)",
      "Accuracy",
      "False Positive Rate"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Recall = TP / (TP + FN). Maximizing recall minimizes False Negatives (cases where a patient has cancer but is misclassified as healthy). In clinical medicine, minimizing false negatives is critical.",
      whyIncorrect: {
        1: "Precision focuses on minimizing False Positives, which is less critical than missing a life-threatening illness.",
        2: "Accuracy is misleading in imbalanced datasets (e.g. 1% cancer incidence).",
        3: "False Positive Rate should be controlled, not maximized."
      }
    }
  },
  {
    id: "nsct-ai-02",
    subjectId: "ai-data",
    subjectName: "AI/ML & Data",
    topicId: "ai-3",
    topicName: "Overfitting & Regularization",
    difficulty: "Easy",
    targetSec: 60,
    question: "What distinct property distinguishes L1 regularization (Lasso) from L2 regularization (Ridge)?",
    options: [
      "L1 regularization drives irrelevant feature weights exactly to zero, performing automated feature selection",
      "L2 regularization completely eliminates unimportant coefficients",
      "L1 regularization only penalizes positive weights",
      "L2 regularization increases model variance to reduce training bias"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Because the L1 penalty term is proportional to the absolute value of weights (|w|), its diamond-shaped constraint boundary creates sparse models by setting less impactful coefficients exactly to 0.",
      whyIncorrect: {
        1: "L2 penalizes the squared magnitude (w²), shrinking weights asymptotically close to zero but rarely exactly to zero.",
        2: "L1 penalizes absolute magnitudes regardless of sign.",
        3: "L2 regularization decreases variance to prevent overfitting."
      }
    }
  },
  // 9. Operating Systems
  {
    id: "nsct-os-01",
    subjectId: "os",
    subjectName: "Operating Systems",
    topicId: "os-3",
    topicName: "Deadlock Conditions & Prevention",
    difficulty: "Difficult",
    targetSec: 60,
    question: "Which of the following conditions is NOT one of the four essential Coffman conditions required for a system deadlock to occur?",
    options: [
      "Preemptive Resource Allocation",
      "Mutual Exclusion",
      "Hold and Wait",
      "Circular Wait"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "The Coffman condition is 'No Preemption' (resources cannot be forcibly taken away from a holding thread). Preemptive resource allocation is actually a method used to PREVENT deadlocks.",
      whyIncorrect: {
        1: "Mutual Exclusion is an essential condition (at least one resource must be non-shareable).",
        2: "Hold and Wait is an essential condition (processes hold resources while requesting others).",
        3: "Circular Wait is an essential condition (a closed chain of processes waiting on each other)."
      }
    }
  },
  {
    id: "nsct-os-02",
    subjectId: "os",
    subjectName: "Operating Systems",
    topicId: "os-4",
    topicName: "Memory Management & Paging",
    difficulty: "Moderate",
    targetSec: 60,
    question: "A system uses a Translation Lookaside Buffer (TLB) with hit rate 90%. Accessing TLB takes 10ns, and accessing main memory takes 100ns. What is the Effective Memory Access Time (EMAT)?",
    options: [
      "120 ns",
      "100 ns",
      "110 ns",
      "190 ns"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "EMAT = (TLB Hit Rate * (TLB Time + Memory Time)) + ((1 - TLB Hit Rate) * (TLB Time + 2 * Memory Time)). Here: 0.90 * (10 + 100) + 0.10 * (10 + 200) = 0.90 * 110 + 0.10 * 210 = 99 + 21 = 120 ns.",
      whyIncorrect: {
        1: "100 ns does not account for the TLB lookup latency on hits or page table access on misses.",
        2: "110 ns only calculates the best-case hit time.",
        3: "190 ns is an overestimate closer to miss penalty."
      }
    }
  },
  // 10. Cybersecurity
  {
    id: "nsct-cy-01",
    subjectId: "cybersecurity",
    subjectName: "Cybersecurity",
    topicId: "cy-2",
    topicName: "OWASP Top 10",
    difficulty: "Easy",
    targetSec: 60,
    question: "What is the most effective primary defense against SQL Injection vulnerabilities in modern web applications?",
    options: [
      "Using Parameterized Queries (Prepared Statements) with bound parameters",
      "Client-side input validation with regular expressions",
      "Base64 encoding all user-supplied input strings before database execution",
      "Disabling database error logging"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Parameterized queries ensure that the database engine treats user input strictly as data literals rather than executable SQL syntax, fundamentally neutralizing injection regardless of character content.",
      whyIncorrect: {
        1: "Client-side validation can be effortlessly bypassed using direct HTTP requests or proxies like Burp Suite.",
        2: "Base64 is a reversible encoding scheme, not an encryption or sanitization technique.",
        3: "Hiding errors prevents information disclosure but leaves the SQL injection vulnerability fully exploitable."
      }
    }
  },
  {
    id: "nsct-cy-02",
    subjectId: "cybersecurity",
    subjectName: "Cybersecurity",
    topicId: "cy-3",
    topicName: "Cryptography",
    difficulty: "Moderate",
    targetSec: 60,
    question: "In public-key cryptography (asymmetric encryption), if Alice wants to send an encrypted message that ONLY Bob can read, which key must Alice encrypt with?",
    options: [
      "Bob's Public Key",
      "Alice's Private Key",
      "Alice's Public Key",
      "Bob's Private Key"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "To ensure confidentiality, Alice encrypts using Bob's public key. Since the mathematical inverse is Bob's private key (which only Bob possesses), only Bob can decrypt and read the message.",
      whyIncorrect: {
        1: "Encrypting with Alice's private key provides digital signature / authentication, but anyone with Alice's public key can decrypt it.",
        2: "Encrypting with Alice's public key would require Alice's private key to decrypt, preventing Bob from reading it.",
        3: "Alice does not and should never have access to Bob's private key."
      }
    }
  }
];
