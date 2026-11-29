import { Question } from "@/types";

export const QUESTION_BANK: Question[] = [
  // --- DATA STRUCTURES & ALGORITHMS (DSA) ---
  {
    id: "q-dsa-01",
    subjectId: "dsa",
    topicId: "ds-hash-tables",
    topicName: "Hash Tables & Collision Resolution",
    difficulty: "Easy",
    question: "Which data structure gives the best average time complexity for checking membership in a collection?",
    options: [
      "Linked list",
      "Array list",
      "Hash table",
      "Stack"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "A Hash Table maps keys directly to bucket indices using a hash function, allowing constant-time O(1) average lookup and membership verification.",
      whyIncorrect: {
        0: "Option A is incorrect because a singly or doubly linked list requires linear scanning O(n) from the head node to determine membership.",
        1: "Option B is incorrect because an unsorted array list requires scanning up to all n elements O(n), and even a sorted array with binary search requires logarithmic time O(log n).",
        3: "Option D is incorrect because a standard stack interface only provides O(1) access to its top element. Checking general membership requires popping elements, yielding O(n) time."
      }
    }
  },
  {
    id: "q-dsa-02",
    subjectId: "dsa",
    topicId: "ds-trees",
    topicName: "Trees & Binary Search Trees (BST)",
    difficulty: "Moderate",
    question: "In a balanced Binary Search Tree (BST) with N nodes, what is the worst-case time complexity to search for a key?",
    options: [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N log N)"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "Because the tree is explicitly balanced (e.g., AVL or Red-Black), its maximum height is strictly bounded by O(log N). Each comparison eliminates half of the remaining subtree.",
      whyIncorrect: {
        0: "Option A is incorrect because O(1) lookup is characteristic of hash tables, not tree traversal where node height determines depth.",
        2: "Option C is incorrect because O(N) worst-case time only occurs in degenerated (unbalanced) BSTs that resemble linked lists.",
        3: "Option D is incorrect because O(N log N) is typical for comparison-based sorting algorithms, not a single key lookup in a tree."
      }
    }
  },
  {
    id: "q-dsa-03",
    subjectId: "dsa",
    topicId: "ds-sorting",
    topicName: "Sorting Algorithms & Complexities",
    difficulty: "Difficult",
    question: "Which of the following sorting algorithms is guaranteed to run in O(N log N) time in the worst case and is also stable?",
    options: [
      "Quick Sort",
      "Heap Sort",
      "Merge Sort",
      "Selection Sort"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Merge Sort consistently divides the array into halves and merges them in linear time across all cases (best, average, worst) with O(N log N) complexity, while naturally maintaining relative order of equal elements (stability).",
      whyIncorrect: {
        0: "Option A is incorrect because traditional Quick Sort degrades to O(N²) worst-case time on already sorted inputs when pivot selection is poor, and is not inherently stable.",
        1: "Option B is incorrect because Heap Sort, while having O(N log N) worst-case time, is inherently unstable due to long-distance swaps in the heapify step.",
        3: "Option D is incorrect because Selection Sort has an O(N²) time complexity across all cases."
      }
    }
  },

  // --- WEB DEVELOPMENT (WD) ---
  {
    id: "q-wd-01",
    subjectId: "web-dev",
    topicId: "wd-perf",
    topicName: "Web Performance & Asset Minification",
    difficulty: "Easy",
    question: "What does minification do to JavaScript and CSS files?",
    options: [
      "Removes whitespace and shortens variable/function names to cut file size",
      "Converts the code into small image files",
      "Encrypts the code so users cannot read it",
      "Adds comments to make debugging easier"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Minification strips unnecessary whitespace, newlines, comments, and mangles identifier names to the shortest valid characters, drastically reducing payload size over the network.",
      whyIncorrect: {
        1: "Option B is incorrect because code is never converted to image formats during standard front-end asset optimization.",
        2: "Option C is incorrect because minification is not encryption; the code remains executable plaintext and can be beautified or reversed without any decryption key.",
        3: "Option D is incorrect because minification actively deletes all comments to reduce bytes, the exact opposite of adding documentation."
      }
    }
  },
  {
    id: "q-wd-02",
    subjectId: "web-dev",
    topicId: "wd-security",
    topicName: "Frontend Security (XSS, CSRF, CORS)",
    difficulty: "Moderate",
    question: "Which HTTP header is primarily used to prevent Cross-Site Scripting (XSS) attacks by restricting the origins from which scripts can be loaded?",
    options: [
      "Access-Control-Allow-Origin",
      "Content-Security-Policy (CSP)",
      "Strict-Transport-Security (HSTS)",
      "X-Frame-Options"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "Content-Security-Policy (CSP) allows server operators to declare an explicit whitelist of trusted source origins for scripts, stylesheets, and images, rendering unauthorized injected scripts inert.",
      whyIncorrect: {
        0: "Option A is incorrect because Access-Control-Allow-Origin manages Cross-Origin Resource Sharing (CORS) permissions for API requests, not script execution injection policies.",
        2: "Option C is incorrect because HSTS enforces secure HTTPS transport to protect against SSL stripping attacks.",
        3: "Option D is incorrect because X-Frame-Options prevents clickjacking by governing whether a page can be rendered inside an iframe."
      }
    }
  },
  {
    id: "q-wd-03",
    subjectId: "web-dev",
    topicId: "wd-js-core",
    topicName: "Modern JavaScript (ES6+, Event Loop)",
    difficulty: "Difficult",
    question: "In the JavaScript Event Loop, which queue has the highest priority and executes immediately after the current synchronous call stack empties?",
    options: [
      "Macrotask queue (setImmediate, setTimeout)",
      "Microtask queue (Promise.then, queueMicrotask, MutationObserver)",
      "I/O polling queue",
      "Animation frame request queue"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "The microtask queue has strict priority over the macrotask queue. Once the current synchronous frame finishes, all pending microtasks are drained to completion before the event loop advances to the next macrotask.",
      whyIncorrect: {
        0: "Option A is incorrect because macrotasks (such as setTimeout and setInterval callbacks) run one per event loop turn only after the microtask queue is fully cleared.",
        2: "Option C is incorrect because I/O poll events are handled inside the standard macrotask phases of the event loop.",
        3: "Option D is incorrect because requestAnimationFrame callbacks run prior to rendering passes, after microtask completion."
      }
    }
  },

  // --- PROGRAMMING FUNDAMENTALS (PF) ---
  {
    id: "q-pf-01",
    subjectId: "programming-fundamentals",
    topicId: "pf-control",
    topicName: "Control Structures & Loops",
    difficulty: "Easy",
    question: "What is the primary difference between a `while` loop and a `do-while` loop?",
    options: [
      "A `while` loop checks the condition before the first iteration; a `do-while` loop executes at least once before checking",
      "A `while` loop cannot use boolean conditions",
      "A `do-while` loop is only used for numerical ranges",
      "A `while` loop runs indefinitely by default"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "A `while` loop is an entry-controlled loop where the condition is evaluated upfront. A `do-while` loop is exit-controlled, guaranteeing that the body runs at least once regardless of initial truthiness.",
      whyIncorrect: {
        1: "Option B is incorrect because `while` loops fundamentally evaluate boolean conditions.",
        2: "Option C is incorrect because `do-while` loops can evaluate arbitrary conditional logic, not just numbers.",
        3: "Option D is incorrect because any loop terminates when its condition turns false unless deliberately structured as an infinite loop."
      }
    }
  },
  {
    id: "q-pf-02",
    subjectId: "programming-fundamentals",
    topicId: "pf-oop",
    topicName: "Object-Oriented Programming (OOP)",
    difficulty: "Moderate",
    question: "Which OOP principle allows a subclass to provide a specific implementation of a method that is already defined in its superclass?",
    options: [
      "Encapsulation",
      "Method Overloading",
      "Method Overriding (Polymorphism)",
      "Data Abstraction"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Method Overriding is runtime polymorphism where a derived class redefines a virtual/instance method of its parent with identical name and signature to provide specialized behavior.",
      whyIncorrect: {
        0: "Option A is incorrect because encapsulation refers to bundling data with methods and restricting direct access to internal state via access modifiers.",
        1: "Option B is incorrect because method overloading is compile-time polymorphism where methods share the same name within the same class but differ in parameter count or types.",
        3: "Option D is incorrect because abstraction is the concept of exposing essential features while hiding low-level implementation details."
      }
    }
  },
  {
    id: "q-pf-03",
    subjectId: "programming-fundamentals",
    topicId: "pf-pointers",
    topicName: "Pointers & Memory Allocation",
    difficulty: "Difficult",
    question: "What happens when dynamically allocated heap memory in C/C++ is not freed and its pointer goes out of scope?",
    options: [
      "The operating system immediately deallocates the memory",
      "A memory leak occurs because the allocated block is unreachable and cannot be reclaimed until process exit",
      "A segmentation fault is triggered immediately",
      "The pointer is automatically converted into a stack variable"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "When the sole pointer referencing a heap block is lost or reassigned without calling `free()` or `delete`, the application loses all ability to release that block, creating a memory leak.",
      whyIncorrect: {
        0: "Option A is incorrect because the OS does not monitor individual raw heap allocations made by standard userland allocators during runtime.",
        2: "Option C is incorrect because abandoning a pointer doesn't produce an immediate fault; faults only occur when invalid memory addresses are dereferenced.",
        3: "Option D is incorrect because stack variables and heap blocks reside in distinct memory segments and cannot morph into one another."
      }
    }
  },

  // --- DATABASES (DB) ---
  {
    id: "q-db-01",
    subjectId: "databases",
    topicId: "db-transactions",
    topicName: "Transaction Management & ACID",
    difficulty: "Easy",
    question: "In relational database ACID properties, which property ensures that all operations in a transaction succeed completely or none take effect?",
    options: [
      "Atomicity",
      "Consistency",
      "Isolation",
      "Durability"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Atomicity treats the transaction as an indivisible unit of work: either all updates are committed to the database, or in the event of any failure, the entire transaction is rolled back.",
      whyIncorrect: {
        1: "Option B is incorrect because Consistency ensures that data transitions strictly from one valid state to another, satisfying all constraints, cascades, and rules.",
        2: "Option C is incorrect because Isolation ensures concurrent transactions do not interfere with or witness intermediate uncommitted states of each other.",
        3: "Option D is incorrect because Durability guarantees that committed modifications survive system crashes or power failures."
      }
    }
  },
  {
    id: "q-db-02",
    subjectId: "databases",
    topicId: "db-normalization",
    topicName: "Normalization (1NF to BCNF)",
    difficulty: "Moderate",
    question: "A relation is in Third Normal Form (3NF) if and only if it is in 2NF and has no:",
    options: [
      "Multivalued attributes",
      "Partial functional dependencies",
      "Transitive functional dependencies",
      "Foreign keys"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "3NF requires the elimination of transitive dependencies, meaning no non-prime attribute may depend on another non-prime attribute (every determinant must be a candidate key).",
      whyIncorrect: {
        0: "Option A is incorrect because multivalued attributes are removed to satisfy First Normal Form (1NF).",
        1: "Option B is incorrect because partial dependencies (where an attribute depends on a part of a composite key) are eliminated to achieve Second Normal Form (2NF).",
        3: "Option D is incorrect because foreign keys are the fundamental relational mechanism for expressing referential integrity and do not violate normalization."
      }
    }
  },
  {
    id: "q-db-03",
    subjectId: "databases",
    topicId: "db-indexing",
    topicName: "Indexing (B-Tree, Hash) & Query Plans",
    difficulty: "Difficult",
    question: "Why are B+ Trees preferred over Hash Indexes as the default index structure for relational database engines like PostgreSQL and MySQL InnoDB?",
    options: [
      "B+ Trees require zero memory buffers",
      "B+ Trees support efficient range queries, inequalities (>, <), and ordered scans in O(log N)",
      "Hash indexes have O(N) lookup time on exact match",
      "B+ Trees do not allow duplicate keys"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "B+ Tree leaf nodes form a doubly linked list in sorted key order, making range queries, prefix matching, and ORDER BY operations highly efficient, whereas Hash Indexes only support point lookups (=).",
      whyIncorrect: {
        0: "Option A is incorrect because all database storage structures leverage memory buffer pools.",
        2: "Option C is incorrect because hash indexes deliver O(1) average lookup on exact equality matches.",
        3: "Option D is incorrect because B+ Trees can accommodate non-unique secondary indexes without issue."
      }
    }
  },

  // --- OPERATING SYSTEMS (OS) ---
  {
    id: "q-os-01",
    subjectId: "operating-systems",
    topicId: "os-deadlocks",
    topicName: "Deadlock Detection & Banker's Algo",
    difficulty: "Easy",
    question: "Which of the following is NOT one of Coffman's four necessary conditions for a system deadlock to occur?",
    options: [
      "Mutual Exclusion",
      "Hold and Wait",
      "Preemption allowed",
      "Circular Wait"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "The condition required for deadlock is 'No Preemption' (resources cannot be forcibly confiscated from a process). If preemption is allowed, deadlocks can be broken.",
      whyIncorrect: {
        0: "Option A is incorrect because Mutual Exclusion (at least one resource is held non-shareably) is a necessary condition.",
        1: "Option B is incorrect because Hold and Wait (a process holding resources requests others) is a necessary condition.",
        3: "Option D is incorrect because Circular Wait (a closed chain of processes waiting on each other) is a necessary condition."
      }
    }
  },
  {
    id: "q-os-02",
    subjectId: "operating-systems",
    topicId: "os-virtual",
    topicName: "Virtual Memory & Page Replacement",
    difficulty: "Moderate",
    question: "What phenomenon occurs when a computer's operating system spends more time swapping virtual pages to and from disk than executing actual instructions?",
    options: [
      "Segmentation fault",
      "Belady's anomaly",
      "Thrashing",
      "Starvation"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Thrashing happens when the sum of the working sets of active processes exceeds physical RAM, causing continuous page faults and saturating the I/O subsystem.",
      whyIncorrect: {
        0: "Option A is incorrect because a segmentation fault is a hardware-initiated trap when a program accesses unmapped or unauthorized memory.",
        1: "Option B is incorrect because Belady's anomaly is the counter-intuitive phenomenon where increasing page frames leads to more page faults in FIFO replacement.",
        3: "Option D is incorrect because starvation is a scheduling condition where a runnable process is perpetually denied CPU time."
      }
    }
  },

  // --- COMPUTER NETWORKS & CLOUD (NC) ---
  {
    id: "q-nc-01",
    subjectId: "networks-cloud",
    topicId: "nc-transport",
    topicName: "Transport Layer: TCP vs UDP & Handshakes",
    difficulty: "Easy",
    question: "What sequence of packets establishes a reliable connection in the standard TCP three-way handshake?",
    options: [
      "ACK -> SYN -> SYN-ACK",
      "SYN -> SYN-ACK -> ACK",
      "SYN -> ACK -> DATA",
      "FIN -> ACK -> FIN-ACK"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "The client sends a SYN packet to synchronize sequence numbers, the server replies with SYN-ACK, and the client confirms with ACK, establishing the bidirectional connection.",
      whyIncorrect: {
        0: "Option A is incorrect because the initiating client begins with SYN, not ACK.",
        2: "Option C is incorrect because the server must acknowledge the client's initial sequence number with SYN-ACK before data transfer begins.",
        3: "Option D is incorrect because FIN packets are used for TCP connection termination, not establishment."
      }
    }
  },
  {
    id: "q-nc-02",
    subjectId: "networks-cloud",
    topicId: "nc-cloud-models",
    topicName: "Cloud Service Models (IaaS, PaaS, SaaS)",
    difficulty: "Moderate",
    question: "In the cloud shared responsibility model, which layer is completely managed by the cloud provider under a Platform as a Service (PaaS) deployment?",
    options: [
      "Customer application code and business logic",
      "Operating system updates, runtime environment, and hardware infrastructure",
      "Data schema and end-user access permissions",
      "Client browser compatibility"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "Under PaaS (e.g., Azure App Service, Vercel, AWS Elastic Beanstalk), the provider owns and maintains the physical servers, virtualization layer, OS patching, and language runtime, allowing developers to focus solely on application code and configuration.",
      whyIncorrect: {
        0: "Option A is incorrect because the customer remains responsible for writing and maintaining their own application code.",
        2: "Option C is incorrect because the user configures and manages their database schema, secrets, and data policies.",
        3: "Option D is incorrect because client device compatibility is managed by application developers."
      }
    }
  },

  // --- SOFTWARE ENGINEERING (SE) ---
  {
    id: "q-se-01",
    subjectId: "software-engineering",
    topicId: "se-sdlc",
    topicName: "SDLC Models (Agile, Scrum, Waterfall)",
    difficulty: "Easy",
    question: "Which Agile Scrum event is conducted at the end of a sprint specifically to inspect team processes, collaboration, and identify areas of continuous improvement?",
    options: [
      "Sprint Planning",
      "Sprint Review / Demo",
      "Sprint Retrospective",
      "Daily Standup"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "The Sprint Retrospective is dedicated to evaluating what went well, what could be improved, and how the team can optimize its internal workflow in upcoming sprints.",
      whyIncorrect: {
        0: "Option A is incorrect because Sprint Planning defines what work will be accomplished during the sprint.",
        1: "Option B is incorrect because the Sprint Review is focused on demonstrating working product increments to stakeholders for feedback on features.",
        3: "Option D is incorrect because Daily Standup is a brief synchronization meeting to discuss daily progress and immediate blockers."
      }
    }
  },
  {
    id: "q-se-02",
    subjectId: "software-engineering",
    topicId: "se-architecture",
    topicName: "Software Architecture & Design Patterns",
    difficulty: "Moderate",
    question: "Which Gang of Four (GoF) design pattern defines a family of algorithms, encapsulates each one, and makes them interchangeable at runtime?",
    options: [
      "Singleton Pattern",
      "Strategy Pattern",
      "Decorator Pattern",
      "Observer Pattern"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "The Strategy Pattern enables selecting algorithms dynamically by defining a common interface and encapsulating concrete implementations inside separate classes.",
      whyIncorrect: {
        0: "Option A is incorrect because Singleton restricts class instantiation to a single global instance.",
        2: "Option C is incorrect because Decorator dynamically attaches additional responsibilities to an object without subclassing.",
        3: "Option D is incorrect because Observer defines a one-to-many dependency where state changes automatically notify dependent subscribers."
      }
    }
  },

  // --- AI & MACHINE LEARNING (AI) ---
  {
    id: "q-ai-01",
    subjectId: "ai-ml",
    topicId: "ai-eval",
    topicName: "Evaluation Metrics (ROC, F1, Recall)",
    difficulty: "Moderate",
    question: "When evaluating a machine learning classifier on a highly imbalanced dataset (e.g. fraud detection where positive cases are 0.1%), which metric is most misleading?",
    options: [
      "Precision",
      "Recall",
      "Raw Accuracy",
      "Area Under the Precision-Recall Curve (PR-AUC)"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Raw Accuracy is misleading because a naive model predicting 'No Fraud' 100% of the time will achieve 99.9% accuracy while catching zero instances of actual fraud.",
      whyIncorrect: {
        0: "Option A is incorrect because Precision specifically measures how many flagged fraud cases were actually fraudulent.",
        1: "Option B is incorrect because Recall measures what percentage of all actual fraud cases were successfully captured.",
        3: "Option D is incorrect because PR-AUC is specifically designed to provide meaningful assessment under severe class imbalance."
      }
    }
  },
  {
    id: "q-ai-02",
    subjectId: "ai-ml",
    topicId: "ai-overfitting",
    topicName: "Overfitting, Regularization & Cross-Val",
    difficulty: "Difficult",
    question: "What is the key difference in penalty formulation between L1 (Lasso) and L2 (Ridge) regularization?",
    options: [
      "L1 adds the sum of absolute parameter weights promoting sparsity; L2 adds the sum of squared weights shrinking parameters smoothly",
      "L1 is only applicable to decision trees",
      "L2 forces parameter weights to become exactly zero",
      "L1 increases model variance while L2 eliminates bias"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "L1 regularization adds a penalty equal to λ Σ |w_i|, creating diamond-shaped constraint boundaries that drive non-essential coefficients to exactly 0 (feature selection). L2 adds λ Σ w_i², shrinking weights toward 0 without zeroing them.",
      whyIncorrect: {
        1: "Option B is incorrect because Lasso is standard across linear, logistic regression, and neural networks, not decision trees.",
        2: "Option C is incorrect because L2 shrinks weights asymptotically toward zero but rarely produces exact zeros.",
        3: "Option D is incorrect because both regularization techniques reduce variance at the expense of introducing small bias."
      }
    }
  },

  // --- CYBER SECURITY (CY) ---
  {
    id: "q-cy-01",
    subjectId: "cyber-security",
    topicId: "cy-crypto",
    topicName: "Symmetric & Asymmetric Cryptography",
    difficulty: "Easy",
    question: "In asymmetric public-key cryptography, if Alice wants to send an encrypted confidential message that only Bob can read, which key must Alice use to encrypt the message?",
    options: [
      "Alice's private key",
      "Alice's public key",
      "Bob's public key",
      "Bob's private key"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Alice encrypts the message with Bob's public key. Because mathematical pairing allows only Bob's corresponding private key (which only Bob possesses) to decrypt it, confidentiality is maintained.",
      whyIncorrect: {
        0: "Option A is incorrect because encrypting with Alice's private key creates a digital signature (anyone with Alice's public key can decrypt it, providing authenticity but no confidentiality).",
        1: "Option B is incorrect because encrypting with Alice's public key would require Alice's private key to decrypt, preventing Bob from reading it.",
        3: "Option D is incorrect because Bob's private key is secret and never shared with Alice or anyone else."
      }
    }
  },
  {
    id: "q-cy-02",
    subjectId: "cyber-security",
    topicId: "cy-owasp",
    topicName: "OWASP Top 10 Web Vulnerabilities",
    difficulty: "Moderate",
    question: "What is the primary architectural defense against SQL Injection vulnerabilities in modern web applications?",
    options: [
      "Escaping input characters with custom regexes",
      "Parameterized queries / Prepared Statements",
      "Running database instances on non-standard ports",
      "Storing SQL statements in client cookies"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "Prepared statements with parameterized queries treat user inputs strictly as typed data literals rather than executable SQL code, preventing hostile inputs from altering query syntax.",
      whyIncorrect: {
        0: "Option A is incorrect because manual string escaping and custom sanitization regexes are notoriously prone to bypasses.",
        2: "Option C is incorrect because non-standard ports only provide minor obscurity and do not stop SQL command interpretation.",
        3: "Option D is incorrect because client cookies are user-controlled and would exacerbate vulnerabilities."
      }
    }
  },

  // --- PROBLEM SOLVING & ANALYTICAL SKILLS (PS) - 20% WEIGHTAGE ---
  {
    id: "q-ps-01",
    subjectId: "problem-solving",
    topicId: "ps-logic",
    topicName: "Boolean Logic, Truth Tables & Deduction",
    difficulty: "Easy",
    question: "Given propositions P = True and Q = False, what is the truth value of the expression: `NOT(P AND Q) AND (P OR Q)`?",
    options: [
      "True",
      "False",
      "Indeterminate",
      "Null"
    ],
    correctOptionIndex: 0,
    explanation: {
      whyCorrect: "Step 1: (P AND Q) = (True AND False) = False. Step 2: NOT(False) = True. Step 3: (P OR Q) = (True OR False) = True. Step 4: True AND True = True.",
      whyIncorrect: {
        1: "Option B is incorrect because both sub-expressions evaluate to True, making their conjunction True.",
        2: "Option C is incorrect because Boolean values in deterministic propositional logic cannot be indeterminate.",
        3: "Option D is incorrect because truth values evaluate strictly to True or False."
      }
    }
  },
  {
    id: "q-ps-02",
    subjectId: "problem-solving",
    topicId: "ps-patterns",
    topicName: "Numerical & Geometric Pattern Analysis",
    difficulty: "Moderate",
    question: "Consider the sequence: 2, 6, 12, 20, 30, 42, ... What is the 8th term in this sequence?",
    options: [
      "56",
      "72",
      "90",
      "110"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "The sequence represents n * (n + 1) for n = 1, 2, 3...: Term 1 = 1*2 = 2, Term 2 = 2*3 = 6, Term 3 = 3*4 = 12, Term 4 = 4*5 = 20, Term 5 = 5*6 = 30, Term 6 = 6*7 = 42, Term 7 = 7*8 = 56, Term 8 = 8*9 = 72.",
      whyIncorrect: {
        0: "Option A is 56, which is the 7th term in the sequence (7*8).",
        2: "Option C is 90, which is the 9th term in the sequence (9*10).",
        3: "Option D is 110, which is the 10th term in the sequence (10*11)."
      }
    }
  },
  {
    id: "q-ps-03",
    subjectId: "problem-solving",
    topicId: "ps-complexity",
    topicName: "Time-Space Complexity Tradeoffs",
    difficulty: "Difficult",
    question: "You need to find two numbers in an unsorted array of N elements that sum up to target T. Which approach achieves optimal O(N) time complexity?",
    options: [
      "Check all pairs using nested loops",
      "Sort the array in O(N log N) then use two pointers",
      "Store seen numbers in a Hash Set and check if (T - current) exists while iterating once",
      "Use recursive binary search on every element"
    ],
    correctOptionIndex: 2,
    explanation: {
      whyCorrect: "Using a Hash Set allows constant time O(1) membership checks for the complement (T - current). Visiting each of the N elements once yields linear O(N) time and O(N) space.",
      whyIncorrect: {
        0: "Option A is incorrect because checking every pair requires O(N²) time.",
        1: "Option B is incorrect because sorting introduces an O(N log N) bottleneck, which is slower than O(N).",
        3: "Option D is incorrect because binary search cannot be applied directly to an unsorted array without prior sorting."
      }
    }
  },
  {
    id: "q-ps-04",
    subjectId: "problem-solving",
    topicId: "ps-edge-cases",
    topicName: "Edge Case & Boundary Identification",
    difficulty: "Moderate",
    question: "When writing binary search on an array of 32-bit signed integers, why is `mid = (low + high) / 2` considered an implementation bug for very large arrays?",
    options: [
      "Floating point precision errors occur",
      "Integer overflow occurs if `low + high` exceeds 2,147,483,647, turning negative",
      "It misses the middle element when the count is odd",
      "Division by 2 is not supported on CPU registers"
    ],
    correctOptionIndex: 1,
    explanation: {
      whyCorrect: "If `low + high` exceeds the maximum 32-bit signed integer value (INT_MAX), it wraps around to a negative number, resulting in an invalid negative index and array out of bounds error. The safe form is `low + (high - low) / 2`.",
      whyIncorrect: {
        0: "Option A is incorrect because integer division does not invoke floating point logic.",
        2: "Option C is incorrect because integer truncation consistently chooses the floor index.",
        3: "Option D is incorrect because arithmetic shift right or integer division instructions are standard on all processors."
      }
    }
  }
];
