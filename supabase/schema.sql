-- ====================================================================
-- NSCT Pulse — HEC NSCT Exam Preparation & Weighted Mock Engine
-- PostgreSQL / Supabase Schema and Seed Migration
-- ====================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. COMPETENCY AREAS (Subject categories with official percentage weightage)
CREATE TABLE IF NOT EXISTS competencies (
    id TEXT PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    weightage NUMERIC(5,2) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. OFFICIAL TOPICS
CREATE TABLE IF NOT EXISTS topics (
    id TEXT PRIMARY KEY,
    competency_id TEXT REFERENCES competencies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    question_count INT DEFAULT 10,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. QUESTION BANK
CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    competency_id TEXT REFERENCES competencies(id) ON DELETE CASCADE,
    topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
    difficulty VARCHAR(20) CHECK (difficulty IN ('Easy', 'Moderate', 'Difficult')),
    question_text TEXT NOT NULL,
    code_snippet TEXT,
    options JSONB NOT NULL, -- Array of 4 string options ["A", "B", "C", "D"]
    correct_option_index INT NOT NULL CHECK (correct_option_index BETWEEN 0 AND 3),
    why_correct TEXT NOT NULL,
    distractors_analysis JSONB, -- Map of { "0": "Why A is wrong", "1": "Why B is wrong", ... }
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. USER PROFILES
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    role VARCHAR(50) DEFAULT 'Student',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TEST SESSIONS & EXAM ATTEMPTS
CREATE TABLE IF NOT EXISTS test_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    competency_id TEXT, -- 'all' or specific subject id
    mode VARCHAR(50) NOT NULL, -- 'practice_untimed', 'practice_timed', 'weighted_mock'
    difficulty VARCHAR(20) NOT NULL,
    total_questions INT NOT NULL,
    duration_minutes INT DEFAULT 0,
    time_spent_seconds INT DEFAULT 0,
    user_answers JSONB NOT NULL, -- { question_id: selected_index }
    flagged_questions JSONB DEFAULT '[]'::jsonb,
    score_correct INT DEFAULT 0,
    score_incorrect INT DEFAULT 0,
    score_unanswered INT DEFAULT 0,
    score_percentage NUMERIC(5,2) DEFAULT 0.00,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. TOPIC MASTERY & ACCURACY TRACKER (For "Topics to Revise" engine)
CREATE TABLE IF NOT EXISTS user_topic_accuracy (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,
    attempted INT DEFAULT 0,
    correct INT DEFAULT 0,
    accuracy_percentage NUMERIC(5,2) GENERATED ALWAYS AS (
        CASE WHEN attempted > 0 THEN ROUND((correct::NUMERIC / attempted::NUMERIC) * 100, 2) ELSE 0 END
    ) STORED,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, topic_id)
);

-- Row Level Security (RLS)
ALTER TABLE competencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_topic_accuracy ENABLE ROW LEVEL SECURITY;

-- Read policies for public syllabus & questions
CREATE POLICY "Allow public read on competencies" ON competencies FOR SELECT USING (true);
CREATE POLICY "Allow public read on topics" ON topics FOR SELECT USING (true);
CREATE POLICY "Allow public read on questions" ON questions FOR SELECT USING (true);

-- User policies
CREATE POLICY "Users can manage own profile" ON user_profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own test sessions" ON test_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own topic accuracy" ON user_topic_accuracy FOR ALL USING (auth.uid() = user_id);

-- ====================================================================
-- SEED DATA: 10 Official Competency Areas
-- ====================================================================
INSERT INTO competencies (id, code, name, weightage, description) VALUES
('programming-fundamentals', 'PF', 'Programming Fundamentals', 10.00, 'Core syntax, structured control flow, object-oriented concepts, and memory principles.'),
('dsa', 'DS', 'Data Structures and Algorithms', 10.00, 'Fundamental data structures, search/sort techniques, graph traversals, and algorithmic complexity.'),
('software-engineering', 'SE', 'Software Engineering', 10.00, 'Software lifecycle models, design patterns, testing methodologies, and clean code standards.'),
('databases', 'DB', 'Databases', 10.00, 'Relational database modeling, SQL, indexing, transaction ACID properties, and concurrency.'),
('operating-systems', 'OS', 'Operating Systems', 5.00, 'Process scheduling, thread synchronization, memory paging, and storage file systems.'),
('networks-cloud', 'NC', 'Computer Networks & Cloud', 10.00, 'Layered network models, TCP/IP, modern routing, cloud infrastructure, and distributed services.'),
('web-dev', 'WD', 'Web Development', 10.00, 'Modern JavaScript, client-server architecture, responsive styling, and web performance.'),
('ai-ml', 'AI', 'AI & Machine Learning', 10.00, 'Statistical modeling, supervised/unsupervised algorithms, deep networks, and evaluation.'),
('cyber-security', 'CY', 'Cyber Security', 5.00, 'Applied cryptography, access controls, vulnerability assessments, and mitigation protocols.'),
('problem-solving', 'PS', 'Problem Solving and Analytical Skills', 20.00, 'Algorithmic thinking, discrete logic, pattern recognition, and optimization problem solving.')
ON CONFLICT (id) DO NOTHING;

-- ====================================================================
-- SEED DATA: 15 Sample MCQs Across Core Subjects with Full Explanations
-- ====================================================================
INSERT INTO questions (id, competency_id, difficulty, question_text, options, correct_option_index, why_correct, distractors_analysis) VALUES
-- 1. DSA - Hash Table
(
    'q-dsa-01',
    'dsa',
    'Easy',
    'Which data structure gives the best average time complexity for checking membership in a collection?',
    '["Linked list", "Array list", "Hash table", "Stack"]'::jsonb,
    2,
    'A Hash Table maps keys directly to bucket indices using a hash function, allowing constant-time O(1) average lookup and membership verification.',
    '{"0": "Linked lists require linear scanning O(n) from head node.", "1": "Array lists require O(n) scan or O(log n) if sorted.", "3": "Stacks only provide O(1) access to top element."}'::jsonb
),
-- 2. DSA - BST
(
    'q-dsa-02',
    'dsa',
    'Moderate',
    'In a balanced Binary Search Tree (BST) with N nodes, what is the worst-case time complexity to search for a key?',
    '["O(1)", "O(log N)", "O(N)", "O(N log N)"]'::jsonb,
    1,
    'Because the tree is explicitly balanced (e.g., AVL or Red-Black), its maximum height is strictly bounded by O(log N).',
    '{"0": "O(1) is characteristic of hash tables, not tree traversal.", "2": "O(N) occurs only in degenerated unbalanced trees.", "3": "O(N log N) applies to sorting algorithms."}'::jsonb
),
-- 3. DSA - Stable Sort
(
    'q-dsa-03',
    'dsa',
    'Difficult',
    'Which of the following sorting algorithms is guaranteed to run in O(N log N) time in the worst case and is also stable?',
    '["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"]'::jsonb,
    2,
    'Merge Sort consistently divides the array into halves and merges them in linear time across all cases with O(N log N) complexity while preserving relative order.',
    '{"0": "Quick Sort degrades to O(N²) on worst-case inputs and is not inherently stable.", "1": "Heap Sort is not stable due to long-distance swaps.", "3": "Selection Sort has O(N²) time complexity."}'::jsonb
),
-- 4. Web Dev - Minification
(
    'q-wd-01',
    'web-dev',
    'Easy',
    'What does minification do to JavaScript and CSS files?',
    '["Removes whitespace and shortens variable/function names to cut file size", "Converts the code into small image files", "Encrypts the code so users cannot read it", "Adds comments to make debugging easier"]'::jsonb,
    0,
    'Minification strips unnecessary whitespace, newlines, comments, and mangles identifier names to cut file payload over the network.',
    '{"1": "Code is never converted to image formats during front-end bundling.", "2": "Minification is not encryption; code remains valid executable plaintext.", "3": "Minification removes comments rather than adding them."}'::jsonb
),
-- 5. Web Dev - CSP
(
    'q-wd-02',
    'web-dev',
    'Moderate',
    'Which HTTP header is primarily used to prevent Cross-Site Scripting (XSS) attacks by restricting the origins from which scripts can be loaded?',
    '["Access-Control-Allow-Origin", "Content-Security-Policy (CSP)", "Strict-Transport-Security (HSTS)", "X-Frame-Options"]'::jsonb,
    1,
    'Content-Security-Policy (CSP) allows server operators to declare an explicit whitelist of trusted source origins for scripts, rendering injected scripts inert.',
    '{"0": "Access-Control-Allow-Origin manages CORS for cross-origin APIs.", "2": "HSTS enforces HTTPS transport.", "3": "X-Frame-Options protects against clickjacking."}'::jsonb
),
-- 6. Web Dev - Event Loop
(
    'q-wd-03',
    'web-dev',
    'Difficult',
    'In the JavaScript Event Loop, which queue has the highest priority and executes immediately after the current synchronous call stack empties?',
    '["Macrotask queue (setImmediate, setTimeout)", "Microtask queue (Promise.then, queueMicrotask)", "I/O polling queue", "Animation frame request queue"]'::jsonb,
    1,
    'The microtask queue has strict priority over macrotasks and is fully drained before the event loop advances to the next turn.',
    '{"0": "Macrotasks execute one per turn only after microtasks empty.", "2": "I/O poll events are standard macrotasks.", "3": "rAF callbacks execute before rendering passes."}'::jsonb
),
-- 7. Programming Fundamentals - Loops
(
    'q-pf-01',
    'programming-fundamentals',
    'Easy',
    'What is the primary difference between a while loop and a do-while loop?',
    '["A while loop checks the condition upfront; a do-while loop executes at least once before checking", "A while loop cannot use boolean conditions", "A do-while loop is only used for numerical ranges", "A while loop runs indefinitely by default"]'::jsonb,
    0,
    'A while loop is entry-controlled. A do-while loop is exit-controlled, ensuring the body runs at least once.',
    '{"1": "While loops evaluate boolean expressions.", "2": "Do-while loops evaluate arbitrary conditions.", "3": "Loops terminate when conditions turn false."}'::jsonb
),
-- 8. Programming Fundamentals - OOP
(
    'q-pf-02',
    'programming-fundamentals',
    'Moderate',
    'Which OOP principle allows a subclass to provide a specific implementation of a method that is already defined in its superclass?',
    '["Encapsulation", "Method Overloading", "Method Overriding (Polymorphism)", "Data Abstraction"]'::jsonb,
    2,
    'Method Overriding redefines an inherited virtual instance method with identical signature to provide specialized subclass behavior.',
    '{"0": "Encapsulation bundles data and restricts access via getters/setters.", "1": "Method overloading differs parameters in the same class.", "3": "Abstraction hides low-level internal details."}'::jsonb
),
-- 9. Programming Fundamentals - Memory Leak
(
    'q-pf-03',
    'programming-fundamentals',
    'Difficult',
    'What happens when dynamically allocated heap memory in C/C++ is not freed and its pointer goes out of scope?',
    '["The operating system immediately deallocates the memory", "A memory leak occurs because the allocated block is unreachable", "A segmentation fault is triggered immediately", "The pointer is automatically converted into a stack variable"]'::jsonb,
    1,
    'When the sole pointer referencing a heap block is lost without calling free(), the memory cannot be reclaimed until process termination, causing a memory leak.',
    '{"0": "The OS does not track individual userland heap allocations in real-time.", "2": "Faults only trigger when invalid addresses are dereferenced.", "3": "Stack and heap variables reside in distinct memory regions."}'::jsonb
),
-- 10. Databases - ACID
(
    'q-db-01',
    'databases',
    'Easy',
    'In relational database ACID properties, which property ensures that all operations in a transaction succeed completely or none take effect?',
    '["Atomicity", "Consistency", "Isolation", "Durability"]'::jsonb,
    0,
    'Atomicity guarantees all-or-nothing execution: either all operations are committed, or the transaction is completely rolled back on error.',
    '{"1": "Consistency maintains integrity constraints.", "2": "Isolation prevents concurrent transaction conflicts.", "3": "Durability guarantees committed data survives crashes."}'::jsonb
),
-- 11. Databases - 3NF
(
    'q-db-02',
    'databases',
    'Moderate',
    'A relation is in Third Normal Form (3NF) if and only if it is in 2NF and has no:',
    '["Multivalued attributes", "Partial functional dependencies", "Transitive functional dependencies", "Foreign keys"]'::jsonb,
    2,
    '3NF eliminates transitive dependencies where a non-prime attribute depends on another non-prime attribute.',
    '{"0": "Multivalued attributes are removed in 1NF.", "1": "Partial dependencies are removed in 2NF.", "3": "Foreign keys are standard and essential in relational databases."}'::jsonb
),
-- 12. Databases - B+ Tree
(
    'q-db-03',
    'databases',
    'Difficult',
    'Why are B+ Trees preferred over Hash Indexes as the default index structure for relational database engines like PostgreSQL and MySQL InnoDB?',
    '["B+ Trees require zero memory buffers", "B+ Trees support efficient range queries, inequalities (>, <), and ordered scans in O(log N)", "Hash indexes have O(N) lookup time on exact match", "B+ Trees do not allow duplicate keys"]'::jsonb,
    1,
    'B+ Tree leaf nodes form a doubly-linked list in sorted order, making range queries, inequality comparisons, and ORDER BY operations efficient.',
    '{"0": "All database indexes leverage buffer pools.", "2": "Hash indexes offer O(1) lookup on exact equality.", "3": "B+ Trees support non-unique secondary indexes."}'::jsonb
),
-- 13. Operating Systems - Coffman Deadlocks
(
    'q-os-01',
    'operating-systems',
    'Easy',
    'Which of the following is NOT one of Coffman''s four necessary conditions for a system deadlock to occur?',
    '["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"]'::jsonb,
    2,
    'The required condition is No Preemption. If preemption is allowed, deadlocks can be resolved by confiscating resources.',
    '{"0": "Mutual Exclusion is a required condition.", "1": "Hold and Wait is a required condition.", "3": "Circular Wait is a required condition."}'::jsonb
),
-- 14. Networks - 3-Way Handshake
(
    'q-nc-01',
    'networks-cloud',
    'Easy',
    'What sequence of packets establishes a reliable connection in the standard TCP three-way handshake?',
    '["ACK -> SYN -> SYN-ACK", "SYN -> SYN-ACK -> ACK", "SYN -> ACK -> DATA", "FIN -> ACK -> FIN-ACK"]'::jsonb,
    1,
    'The client sends SYN, the server replies with SYN-ACK, and the client confirms with ACK to establish a full bidirectional TCP session.',
    '{"0": "TCP handshakes start with SYN from the client.", "2": "SYN-ACK is required before ACK.", "3": "FIN packets terminate TCP sessions."}'::jsonb
),
-- 15. Problem Solving - Propositional Logic
(
    'q-ps-01',
    'problem-solving',
    'Easy',
    'Given propositions P = True and Q = False, what is the truth value of the expression: NOT(P AND Q) AND (P OR Q)?',
    '["True", "False", "Indeterminate", "Null"]'::jsonb,
    0,
    '(P AND Q) is False, so NOT(False) is True. (P OR Q) is True. True AND True evaluates to True.',
    '{"1": "Both conjuncts evaluate to True, making their conjunction True.", "2": "Classical propositional logic is strictly bivalent.", "3": "Expressions evaluate to True or False, not Null."}'::jsonb
)
ON CONFLICT (id) DO NOTHING;
