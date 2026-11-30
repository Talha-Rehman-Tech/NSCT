# NSCT Pulse — Production Backend Architecture

**Status:** target architecture and implementation plan  
**Scope:** current Next.js client, Express API, Supabase/PostgreSQL schema, question bank, practice history, study planner, mistake explainer, and 1v1 arena.

This document describes what is in the repository today and what must be implemented before real students, durable accounts, or paid AI calls are supported. It is a design document, not a claim that the target system is already deployed.

## 1. Executive decision

Keep the current **Next.js + TypeScript frontend** and make the existing **Express + TypeScript server** the single canonical product API. Use **Supabase Auth and PostgreSQL** for identity and durable application data. PostgreSQL remains the source of truth for question content, sessions, answer events, exposure history, and battle results.

Use a **modular monolith** for the first production release:

- The Express server owns authentication checks, authorization, business rules, API contracts, and database transactions.
- PostgreSQL owns durable records, constraints, queue selection, and transactional consistency.
- Supabase Auth supplies verified identities; Supabase Realtime may broadcast sanitized battle state after authorization is implemented.
- AI calls happen server-side through an adapter. Use a deterministic study planner and curated question explanations as the first, reliable baseline. Call a hosted LLM only when a curated mistake explanation is missing or a personalized explanation is explicitly requested.
- Do not add microservices, Redis, a Python API, or a general-purpose message broker before load or product requirements justify them. Add a worker/queue for slow or scheduled jobs when there is an actual workload.

The practical language choice is **TypeScript/Node.js for the product backend**. The project already has an Express TypeScript server and a TypeScript Next.js client. Python/FastAPI remains a good later option for independently deployed custom ML inference, GPU workloads, or Python-specific model tooling. An AI feature that calls a hosted model API does not, by itself, require a Python backend.

## 2. Current repository assessment

### What is present

- `client/` contains the Next.js 14 App Router interface and current routes for onboarding, practice, quiz/test, review, dashboard, syllabus, and arena.
- `server/` contains an Express TypeScript server, routes for health/profile/attempts/battle, a Supabase admin client, and a JSON-file `dbStore`.
- `supabase/schema.sql` describes the intended relational model: profiles, versioned blueprints, competencies, topics, questions/options, protected answer keys, student question history, sessions, attempts, battles, AI explanation cache, selection functions/triggers, and RLS.
- The client has a Supabase client, browser data helpers, mock question banks, local storage, and demo fallbacks.
- There are both Express routes and Next.js API routes for profiles, attempts, and battles. This duplicates behavior and creates a risk that one UI path writes different data than another.

### Current implementation gaps

- The Express routes currently use the JSON-file store for several operations. A local JSON file is not a shared, transactional, multi-instance production database.
- The attempt/profile APIs accept user IDs from the request and use demo defaults. A request-provided ID is not proof of identity.
- The Next.js API routes use privileged Supabase access and also include mock/offline fallbacks. Some failures are converted into success-shaped responses.
- The Supabase server client falls back from the service-role key to the anon key. These must be separate configurations; a missing service-role key must fail closed for privileged operations.
- The Express CORS callback currently accepts arbitrary origins after its allow-list check. Production CORS must use an exact allow-list.
- The current browser code generates or scores some sessions locally from bundled questions. Correct answers and scores cannot be trusted when they originate from the browser.
- The new SQL schema's final block enables RLS and creates policies, while its comments say that this block should be applied only after real Supabase Auth is connected. Treat that mismatch as a migration/deployment gate: do not apply the RLS block to production until identity mapping and policies have been tested. RLS is not a substitute for server-side authentication.
- The system has question data in TypeScript/demo files, but no production 2,000–2,500 question content pipeline or verified authoritative content catalogue yet.
- The AI adapter accepts question/answer-key fields from the caller and can return generic fallbacks. Production explanation requests must use canonical server-side question and attempt records.
- The new SQL file is a complete schema script, not a safe repeatable deployment migration: its `CREATE TYPE`, table, policy, and trigger statements are not generally idempotent. Do not run it on every application startup or blindly rerun it against an existing database.

The UI can remain in place while its data access is migrated. The goal is to replace mock behavior behind the UI gradually without maintaining two competing sources of truth.

## 3. Product requirements and operational goals

### Functional requirements

1. Authenticate students and bind every profile, session, attempt, plan, and battle action to the verified student identity.
2. Maintain a content bank of approximately **2,000–2,500 MCQs**, organized by blueprint, competency, topic, difficulty, and publication/review status.
3. Keep an append-only history of every answer attempt, including repeated attempts, chosen option, correctness, elapsed time, question content version, and source.
4. Choose practice/mock questions by topic and difficulty, preferring questions never shown to the current student, then abandoned questions, then older answered questions.
5. Provide a separate, optional content-quality/reviewer queue for questions not yet independently reviewed by eligible high-performing students. Do not conflate this with a student's personal practice queue.
6. Generate a transparent, evidence-based weak-topic revision plan using accuracy, pace, official blueprint weightage, recency, and evidence confidence.
7. Explain a student's incorrect answer step by step and provide a shortcut intended to solve the item in **under 60 seconds**, when the question supports such a shortcut.
8. Support fair 1v1 battles with server-authoritative questions, answers, scores, and debrief history.

### Initial service objectives

These are proposed starting targets, not current measured guarantees. Revisit them after traffic estimates and load tests:

| Operation | Initial objective |
|---|---|
| Standard non-AI API read/write | p95 below 300 ms, excluding cold starts and network transit |
| Create a practice session | p95 below 500 ms for up to 100 questions |
| Record one answer | p95 below 300 ms |
| Study plan (deterministic) | p95 below 700 ms for normal per-student history |
| AI mistake explanation | Return a bounded response, with a server timeout and a clear retryable failure if the provider is slow |
| Availability | Start with a managed platform's documented SLA; set an application availability target after launch data exists |

Load testing must use the expected peak concurrent users, not only total registered accounts. A 2,500-row question bank is small for PostgreSQL; correctness, query shape, concurrency, and database connection management are more important than premature sharding.

## 4. Target architecture

```text
Next.js client (browser)
  - UI and navigation
  - no answer-key authority
  - calls one HTTPS API origin
          |
          v
Express API (TypeScript modular monolith)
  - request IDs, schema validation, rate limits
  - Supabase Auth token verification
  - domain services: identity, content, practice, attempts,
    analytics, study plans, explanations, battles
  - PostgreSQL repositories / transactional RPC calls
  - server-side AI provider adapter
          |
          +--------------------------+
          |                          |
          v                          v
Supabase PostgreSQL              AI provider
  - authoritative records          - hosted model initially
  - constraints and functions       - Python/FastAPI later only
  - RLS as defense in depth           if independent inference needed
          |
          +--> Supabase Realtime (authorized, sanitized battle updates)
          +--> Object storage later (only for approved uploaded materials)
          +--> background worker later (long-running or scheduled jobs)
```

### Responsibility boundaries

| Component | Owns | Must not own |
|---|---|---|
| Next.js client | Rendering, navigation, in-progress UI state, input capture | Correct answers, durable scores, trusted user IDs, model-provider credentials |
| Express API | Authentication/authorization, validation, business rules, response DTOs, rate limits, orchestration | Long-term state in process memory or local files |
| PostgreSQL | Source-of-truth data, constraints, transaction boundaries, selection ledger | Unvalidated model output as trusted facts |
| Supabase Auth | Sign-in, verified identity, token issuance and refresh | Product-specific scoring or study recommendation logic |
| AI adapter | Safe provider call, prompt/schema version, timeout, output validation, usage metadata | User authorization or independent access to arbitrary student records |
| Realtime transport | Deliver state changes to authorized battle participants | Decide correctness or accept client-controlled scores |

### Modular monolith layout

Keep a single Express deployable initially, but separate the code by feature and layer:

```text
server/src/
  app.ts
  server.ts
  config/
  middleware/        # auth, request id, validation, rate limits, errors
  modules/
    auth/
    profiles/
    content/
    practice/
    attempts/
    analytics/
    study-plans/
    explanations/
    battles/
  database/
    client.ts
    repositories/
    migrations/
  integrations/
    ai/
    realtime/
  observability/
```

Route handlers should be thin: validate input, obtain the verified principal, call a use case, and map domain errors to HTTP status codes. Feature logic should be testable without running an HTTP server. Keep one canonical implementation; remove or turn the duplicate Next.js API routes into temporary, explicit proxies during migration.

## 5. Content catalogue: 2,000–2,500 MCQs

### Storage and organization

Keep question data relational:

- `blueprint_versions` identifies the official syllabus revision and effective date.
- `competencies` records HEC areas and their blueprint weightages.
- `topics` belongs to a competency and may carry an authoritative topic weight if one exists.
- `questions` contains stem, difficulty, status, content version, provenance, and review metadata.
- `question_options` stores ordered options.
- `question_answer_keys` stores the correct option and reviewed explanation separately from public question content.

2,500 MCQs do not require a separate question database, vector database, or document store. PostgreSQL indexes on `(topic_id, status, difficulty)` and stable IDs are adequate. Use object storage only if the product later needs images, PDFs, or other sizable media.

### Import and editorial process

Create a controlled content-import path rather than inserting a large batch through the student API:

1. Maintain source content in a version-controlled import file or editorial tool with stable external IDs.
2. Import into staging and validate required fields, option count/order, correct-option mapping, topic and difficulty references, duplicate stems, source/provenance, and explanation presence.
3. Reject malformed rows with actionable row-level errors; do not partially publish a batch without a report.
4. Require review by an authorized content editor and a second independent reviewer before publication.
5. Publish in a database transaction, preserving stable question IDs and incrementing `content_version` when stem/options/key/explanation change.
6. Record the blueprint/content version assigned to every session question so historical attempt interpretation remains reproducible.
7. Track question-bank coverage by `(topic, difficulty)` with `v_topic_difficulty_bank_size`; define minimum coverage based on maximum session length and freshness requirements.

Do not delete or silently rewrite a question that has historical attempts. Retire it or create a new content version. A content correction should preserve auditability and should invalidate only the relevant explanation cache entries.

### Bank health

For each topic/difficulty bucket, show editors:

- published count, draft count, retired count;
- median and maximum times a learner will see a repeat at expected usage;
- number of distinct students who have answered it;
- answer distribution and correctness rates, with minimum sample sizes;
- quality flags, reports, and reviewer status.

The 2,000–2,500 target should be checked against the number of active topic/difficulty buckets. A large total bank can still have empty buckets if content distribution is uneven.

## 6. Question queues and the “best students” requirement

The phrase “prefer questions that haven’t been answered yet by the best students” describes a different concern from serving practice questions to an individual learner. Use **two separate queues** so cohort behavior does not accidentally override fairness or personalization.

### 6.1 Learner practice/mock queue

The supplied schema's `fn_next_questions(student, topic, difficulty, count)` defines the intended personal selection tiers:

1. **Never served to this student:** highest priority.
2. **Served but not attempted:** next priority; these are questions from an abandoned session.
3. **Already attempted:** use the oldest `last_served_at` first; repeats are allowed immediately because the bank is intentionally finite.

This queue is based on the student's own exposure ledger, not on whether another student's attempt exists. It ensures a new student can still receive a question even if a high performer has seen it. A question's popularity among other students must not hide it from the learner.

The ledger in `student_question_history` is a compact **selection/progress projection**, not the complete history. The `attempts` table is the immutable event history and must retain every attempt, including repeated attempts. `student_question_history.is_correct` and `last_attempt_id` represent the latest result only; use `attempts` to calculate lifetime/recent accuracy.

### 6.2 High-performer content-validation queue

If the goal is to have strong students help find ambiguous or defective MCQs, implement a distinct reviewer queue:

- Only opted-in, eligible reviewers can be in this cohort. Define eligibility with a minimum amount of recent, verified activity and a confidence-aware performance rule; do not qualify someone from one high-scoring quiz.
- The queue prioritizes published or candidate questions **not yet independently answered/reviewed by enough eligible students**.
- Assignment and completion records should be separate from ordinary exposure history, with status, assigned reviewer, assigned time, submitted feedback, and conflict/report flags.
- Collect structured feedback (ambiguous stem, multiple plausible answers, incorrect key, typo, difficulty mismatch) and blind the correct answer until the reviewer submits their response.
- A high-performing student's response is evidence, not proof of correctness. Require content-editor review before changing answer keys or publishing.
- Use privacy-safe aggregate reporting. Do not expose identifiable student accuracy or rank to other students.

Add tables such as `question_review_assignments` and `question_review_submissions` in a future migration if this quality workflow is confirmed. Avoid overloading `student_question_history.context`; it describes exposure in practice/mock/battle/revision, not editorial review assignment.

If the intended behavior is instead that ordinary learners should get questions **before** high-performing students have answered them, implement that as a separate, optional novelty signal or advanced-practice mode. It can only be a tie-break after the current learner's own freshness tiers; it must not demote that learner's never-seen questions, block pool fallback, or imply that unanswered-by-top-cohort means “better.” Define the high-performer cohort from a minimum recent sample and a confidence-aware threshold, refresh membership on a schedule, and expose only cohort aggregates. Keep this policy feature-flagged until its learning benefit is measured.

### 6.3 Atomic session selection

The SQL selection function currently returns questions but does not reserve them. Concurrent requests from the same student/topic/difficulty can select the same never-seen questions before either request inserts `session_questions`. In production, make session creation atomic:

1. Authenticate the student and validate mode, topic(s), difficulty, and count.
2. Start a database transaction; lock the relevant per-student selection scope (for example an advisory lock keyed by student/topic/difficulty).
3. Create the session and selected topic rows.
4. Select eligible questions in the tiers above, with deterministic tie-breaking.
5. Insert `session_questions`; the exposure trigger records them in `student_question_history`.
6. Commit before returning the safe question payload.
7. On an empty/undersized bucket, return an explicit availability result and apply a documented fallback; do not silently substitute unrelated questions.

Implement this as a transaction-safe database function/RPC or a repository transaction with equivalent locking. Do not call the current `STABLE` read-only selector and assume the result is reserved.

### 6.4 Weighted mock question allocation

For an all-subject mock:

- Use the active `blueprint_version_id` fixed at session creation.
- Allocate question quotas according to competency weightage using a deterministic largest-remainder method so integer rounding sums exactly to `requested_count`.
- Resolve topic distribution using explicit topic weights when approved; otherwise distribute across active topics according to a documented policy.
- Select each topic/difficulty bucket with the same learner exposure tiers.
- When a requested bucket lacks enough published questions, either draw from another eligible bucket under a visible configured fallback or reject/reduce the session with a clear message. Record any deviation in the session.
- Shuffle display order only after selection; persist that order in `session_questions`.

Do not use `Math.random()` sorting in the browser as a production selector. If randomized selection is needed, use an unbiased shuffle in the backend and persist the outcome. Mock question selection should be reproducible from stored session rows, not recreated later.

### 6.5 Battle question queue

For fair 1v1 battles, `fn_next_battle_questions` intentionally selects only questions unseen by either participant and does not recycle. This protects fairness but means both users' exposure histories constrain availability.

- Insert and validate both participants before selecting questions.
- Select and persist the set in one transaction.
- Require enough fresh questions in each requested topic/difficulty bucket; if there are not enough, ask for another bucket or start a smaller battle. Never silently give different freshness conditions to the two players.
- The current `ORDER BY random()` is acceptable for a small bank, but benchmark it; use a random offset/seeded ordering approach if it becomes a measured bottleneck.
- Reveal questions/options to both players but never answer keys before both answers are locked or the battle question closes.

## 7. Data model and schema evolution

The supplied [`supabase/schema.sql`](./supabase/schema.sql) is the baseline. Its key entities and responsibilities are:

| Existing table/function | Responsibility |
|---|---|
| `profiles` | Product profile linked to Supabase Auth through `auth_user_id`; room code for invites |
| `blueprint_versions`, `competencies`, `topics` | Versioned HEC content hierarchy and weighting |
| `questions`, `question_options`, `question_answer_keys` | Published question content with answer-key separation |
| `student_question_history` | One row per student/question pair tracking whether served/attempted and last served/result |
| `test_sessions`, `session_topics`, `session_questions` | Session configuration and frozen question set/order |
| `attempts` | Answer event, correctness, elapsed time, source, idempotency key |
| `battles`, `battle_participants`, `battle_questions`, `battle_answers` | Authoritative battle and participant answer records |
| `ai_explanation_cache` | Optional cache keyed by question/version/selected option/locale/model/prompt version |
| `fn_next_questions` | Personal queue selection |
| `fn_next_battle_questions` | Fresh-for-both battle selection |
| exposure/attempt triggers | Update learner history projections |
| `v_topic_difficulty_bank_size` | Content operations view of published bank sizes |
| `fn_student_topic_difficulty_progress` | Per-student answered/unanswered counts per bucket |

### Important schema improvements before production

Treat these as migration requirements to review and test, not edits to apply ad hoc to the live database:

1. **Make schema changes migration-based.** Split the full SQL into ordered migrations. Test a clean install and an upgrade from the current deployed revision. Do not repeatedly apply `schema.sql`.
2. **Auth identity must be mandatory at launch.** Backfill `profiles.auth_user_id`, enforce the intended relationship to `auth.users(id)`, and prevent anonymous/demo identities from entering production data.
3. **RLS coverage is incomplete by design today.** The current file enables policies for selected tables only. Define and test RLS for profiles, sessions, session children, all battle tables, public content, reviewer tables, and any new plan tables. Be especially careful: broad participant policies can allow one battle participant to alter the other participant's rows.
4. **Do not let clients submit trusted identity or derived fields.** The API must derive `student_id` from the verified token and derive `is_correct` from the protected answer key.
5. **Protect answer keys at every layer.** Public question queries must join only `questions` and `question_options`; answer-key access must be server-only. Add constraints ensuring `correct_option_id` belongs to the same question's option set, and require exactly the allowed option count (usually four) before publication.
6. **Version all answer-relevant content.** The schema stores `question_content_version` in sessions/history/cache, but question options and answer keys are mutable rows. Use immutable content revisions or a revision table so a historic attempt can be interpreted against the exact stem/options/key shown at the time.
7. **Make question exposure context exact.** `fn_record_session_exposure()` maps `timed_drill` to `practice`, while `exposure_context` has no `timed_drill` value. Decide whether this is intentional or add a matching context.
8. **Separate attempted exposure from attempt history.** Keep `attempts` append-only; define how `student_question_history` summarizes latest or aggregate state and rebuild it from attempts if needed.
9. **Enforce answer/session consistency.** Ensure an attempt's `session_question_id` belongs to the same session/question and student, and ensure the selected option belongs to the referenced question. The current schema's individual foreign keys do not enforce every cross-table relationship.
10. **Add transaction-safe queue reservation.** Current selectors read without locking/reserving. Add per-student/bucket locking around selection plus session row insertion.
11. **Harden idempotency.** Make idempotency keys scoped to authenticated student and operation, and persist the request/result association. A global text uniqueness constraint is workable only if the API generates globally unique keys and collision behavior is handled.
12. **Review `ON DELETE` semantics.** Historical attempts should not disappear because a question/profile was deleted accidentally. Prefer retirement and account deletion/anonymization workflows over cascading away valuable audit history; comply with retention and deletion commitments.
13. **Add study-plan persistence.** The current schema has an explanation cache but no `study_plans` or `study_plan_items`. Add plan snapshots with algorithm/blueprint version, evidence, and completion state.
14. **Add quality-review workflow tables** if high-performing student question vetting is part of the confirmed product scope.
15. **Add indexes from query plans.** The current indexes are a good start; likely additions include `(student_id, question_id)` access on attempts, recent attempts by student/topic through an appropriate join/summary, session question ordering, battle participant/question reads, and cache expiry cleanup. Avoid speculative indexes without checking query plans.
16. **Review nullable uniqueness in the AI cache.** PostgreSQL unique constraints allow multiple null values by default. If `selected_option_id` can be null, use a normalized non-null cache key or a suitable unique index so cache de-duplication works as intended.

### Event history and summaries

`attempts` is the audit/event source for learning behavior. Keep one row per submitted answer. Do not overwrite an old attempt when a student retries. Store at least:

- student, question, exact question revision and selected option;
- source (`practice`, `mock_exam`, `battle`);
- correctness derived by the backend;
- `elapsed_ms`, submission timestamp, and server-generated ID;
- idempotency key and linkage to session question or battle answer.

For analytics, begin with indexed SQL aggregations over the 2,000–2,500 question bank and the student's own attempts. If per-student summaries become slow, add rebuildable rollup tables/materialized views with a documented freshness target. `student_question_history` should remain a compact scheduling projection, not the sole evidence of learning.

## 8. API design

Use the Express server as canonical API with a consistent `/api/v1` prefix. Existing unversioned endpoints can be supported temporarily during migration, but clients must move to the versioned routes. Use JSON, schema validation, stable error codes, pagination, request IDs, and explicit status codes.

### Endpoint catalogue

| Method and route | Purpose |
|---|---|
| `GET /health/live` | Process liveness; no database or provider details |
| `GET /health/ready` | Readiness for required services, for deployment probes |
| `GET /api/v1/me` | Current verified profile |
| `PATCH /api/v1/me` | Update allowed profile fields for current user |
| `GET /api/v1/blueprint` | Active blueprint, competency and topic catalogue |
| `GET /api/v1/questions/{id}` | Safe published question payload; never returns answer key |
| `POST /api/v1/sessions` | Create practice/mock session and reserve selected questions |
| `GET /api/v1/sessions/{id}` | Get owned session and safe question state |
| `POST /api/v1/sessions/{id}/answers` | Submit one answer; server scores and records idempotently |
| `POST /api/v1/sessions/{id}/complete` | Close session and compute score from persisted attempts |
| `GET /api/v1/sessions` | Paginated current-user history |
| `GET /api/v1/analytics/topics` | Accuracy, pace, confidence/sample size by topic |
| `POST /api/v1/study-plan` | Generate or refresh plan |
| `GET /api/v1/study-plan/current` | Get current persisted plan |
| `PATCH /api/v1/study-plan/items/{id}` | Mark an authorized item complete/skipped |
| `POST /api/v1/explain-mistake` | Explain an owned incorrect attempt |
| `POST /api/v1/battles` | Create a battle/invite |
| `POST /api/v1/battles/{id}/accept` | Accept an authorized invite |
| `GET /api/v1/battles/{id}` | Get sanitized participant-visible room state |
| `POST /api/v1/battles/{id}/answers` | Submit participant answer, scored server-side |
| `POST /api/v1/battles/{id}/complete` | Finalize result after server validation |
| `POST /api/v1/content/reviews/assignments/{id}/submit` | Submit eligible reviewer feedback, if enabled |

### Example: create a practice session

Request:

```json
{
  "mode": "practice",
  "questionCount": 20,
  "topics": [
    { "topicId": "uuid", "difficulty": "medium", "count": 10 },
    { "topicId": "uuid", "difficulty": "easy", "count": 10 }
  ]
}
```

The client does not send `student_id`, correct answers, question stems as authoritative content, or scores. The server validates allowed modes/counts/topics, derives the student from the token, picks and persists the question set, then responds with `sessionId`, content version, safe stem/options, and order. The server should return a clear `409` or `422` if inventory cannot meet the request rather than silently using unrelated content.

### Example: submit an answer

Request:

```json
{
  "sessionQuestionId": "uuid",
  "selectedOptionId": "uuid",
  "elapsedMs": 41800,
  "idempotencyKey": "client-generated-unique-operation-id"
}
```

Within one transaction the API verifies ownership, session state, question membership, option membership, and idempotency; loads the server-only answer key; derives correctness; inserts `attempts`; inserts/updates the relevant `battle_answers` only for battle flow; updates the history projection through triggers; and returns the result allowed by current UX. Use an idempotency key for retries after network failure. The UI can optimistically show a pending state but must reconcile with the server response.

### Error contract

Return a predictable shape and never turn database/provider failure into fake success:

```json
{
  "error": {
    "code": "QUESTION_POOL_EXHAUSTED",
    "message": "There are not enough eligible questions for this selection.",
    "requestId": "server-generated-correlation-id",
    "retryable": false
  }
}
```

Use `400`/`422` for invalid input, `401` for no/invalid identity, `403` for forbidden actions, `404` for inaccessible/not found resources where appropriate, `409` for state/idempotency conflicts, `429` for rate limits, and `5xx` for unexpected dependency/system failures.

## 9. Feature: weak-topic study planner

### Route and authority

`POST /api/v1/study-plan` uses the verified student's saved attempts. The client may request a time budget and planning horizon but cannot provide trusted accuracy, elapsed-time aggregates, or official weightage. Server-side code loads the active blueprint version and derives the evidence.

### Initial algorithm: deterministic and explainable

For each topic (and optionally topic/difficulty), calculate:

- recent and lifetime attempted counts;
- correctness rate, with a minimum-evidence/confidence indicator;
- median or trimmed mean elapsed time and share of attempts over the configured pace target;
- last practice time / recency;
- competency blueprint weightage and optional approved topic weight;
- whether the learner has already completed a plan task on it.

Rank with a documented, versioned score, for example:

```text
priority =
  weakness_component
  + pace_risk_component
  + blueprint_importance_component
  + recency_component
  - mastered_or_recently_revised_component
```

Normalize each component and publish its version/weights. Avoid treating one wrong answer as conclusive: shrink low-sample accuracy toward a neutral baseline or label it “low confidence.” Do not claim the weights are evidence-based until calibrated on outcomes.

The current UI/schema uses a 60-second target in places, while older UI has used 20 seconds. Define whether “60s pace” means a per-question target, median target, or per-topic share of slow answers. Store the target/config version; do not mix these measurements. Per-question target may later vary by topic/difficulty.

### Plan generation and persistence

1. Load a consistent snapshot of attempts and the active blueprint.
2. Aggregate by topic in SQL or a query service.
3. Rank deterministically and allocate tasks to available daily study minutes.
4. Persist `study_plans` and ordered `study_plan_items` with evidence snapshot, algorithm version, blueprint version, generated timestamp, and status.
5. Return the plan with short human-readable reason codes such as `LOW_ACCURACY`, `SLOW_PACE`, `HIGH_BLUEPRINT_WEIGHT`, `LOW_SAMPLE_CONFIDENCE`.
6. If there is not enough student history, return a clearly identified starter/diagnostic plan based on blueprint coverage, not fabricated personal performance.
7. Rebuild only on explicit refresh or meaningful new evidence; retain prior plan snapshots for audit and comparison.

Do not require an LLM for core ranking. An LLM can optionally phrase the ranked items in friendly language, but it must not invent topics, weights, or performance evidence.

### Response example

```json
{
  "planId": "uuid",
  "algorithmVersion": "planner-v1",
  "blueprintVersion": "hec-nsct-2026-01",
  "generatedAt": "2026-11-30T00:00:00Z",
  "days": [
    {
      "date": "2026-11-30",
      "items": [
        {
          "id": "uuid",
          "topicId": "uuid",
          "title": "Review transaction isolation",
          "estimatedMinutes": 20,
          "priority": "high",
          "reasonCodes": ["LOW_ACCURACY", "SLOW_PACE"],
          "evidence": {
            "attempts": 8,
            "accuracy": 0.375,
            "medianElapsedSeconds": 74,
            "sampleConfidence": "medium",
            "competencyWeightage": 10
          }
        }
      ]
    }
  ]
}
```

## 10. Feature: AI mistake dry-run explainer

### Route and request

`POST /api/v1/explain-mistake` supports Answer Review and Battle Debrief. Prefer an `attemptId` (or a battle-answer linkage) over client-supplied question/answer data:

```json
{
  "attemptId": "uuid",
  "context": "answer_review",
  "locale": "en"
}
```

The server verifies the attempt belongs to the authenticated student and is incorrect, loads the exact question revision/options/key and any reviewed explanation, and only then considers an AI call. For battle debriefs, verify the caller participated in the battle and owns the specific answer.

### Response schema

```json
{
  "questionId": "uuid",
  "source": "curated",
  "explanation": {
    "steps": [
      { "title": "Identify the concept", "body": "..." },
      { "title": "Work through the options", "body": "..." },
      { "title": "Find the misconception", "body": "..." }
    ],
    "whyCorrect": "...",
    "whyYourChoiceWasWrong": "...",
    "shortcut": {
      "text": "...",
      "targetSeconds": 55
    }
  },
  "model": null
}
```

`targetSeconds` must be below 60 when a valid shortcut exists. If it is not possible to provide a safe/valid shortcut for a question, return an explicit “no reliable shortcut” state rather than a false promise.

### Generation, validation, and fallback

1. Return reviewed authored explanation/shortcut first when available.
2. Otherwise call the configured AI provider from the Express server through a provider interface. Supply only the canonical question, options, correct option, student's selected option, vetted topic facts, and output requirements.
3. Require JSON matching a strict schema with bounded step count/length, `whyCorrect`, misconception explanation, and a shortcut with `targetSeconds < 60`.
4. Validate that generated answer aligns with the canonical answer key and does not introduce unsupported facts. For high-stakes or disputed content, prefer editor-reviewed explanations.
5. Save cache metadata using question revision, selected option, locale, model, and prompt version. Cache only safe reusable output; never leak one student's personal context to another.
6. Apply per-user and global rate limits, provider timeouts, concurrency limits, token/output caps, retry policy, and cost monitoring.
7. On provider timeout, invalid JSON, or safety/quality failure, return a reviewed curated explanation if available. Otherwise return an explicit retryable error. Never return a generic template as if it were a successful AI explanation.

Do not send auth tokens or unnecessary profile/history data to the model. Provider retention/training policy and student-data disclosures must be reviewed before launch.

## 11. Authentication, authorization, and security

### Identity

- Supabase Auth is the identity authority.
- Verify bearer tokens or the supported session cookie on the Express server; do not accept `userId` as an authorization claim from JSON/query parameters.
- Map the verified Auth UUID to `profiles.auth_user_id`; derive `profiles.id` on the server.
- Require real authentication before writing profiles, attempts, plans, or battle activity. Remove demo defaults from production mode.
- Use an explicit development/demo mode only in local development, never as an automatic fallback when production services fail.

### Database access

- Use a server-only service credential only in the Express deployment secret store. Never expose it with a `NEXT_PUBLIC_*` variable or include it in client bundles.
- Do not silently substitute the anon key when the service-role key is absent. Fail startup/readiness for configuration that is required for the selected access pattern.
- Prefer user-scoped Supabase/Postgres access where practical. If service-role access is necessary for protected answer keys or transactional RPCs, enforce authorization in the API and restrict the set of callable queries/functions.
- Enable/test RLS for every user-owned table as defense in depth. A service-role key bypasses RLS, so server authorization is still mandatory.
- Ensure content reads never include `question_answer_keys`. Avoid broad `select("*")` on tables containing private or privileged fields.

### HTTP and application controls

- Replace permissive CORS with exact configured production origins.
- Set a small JSON body limit suitable for API inputs; the current 10 MB limit is unnecessary for ordinary answer/profile requests.
- Validate all request bodies with shared schemas and reject unknown or oversized fields.
- Apply rate limits to auth-sensitive, session-creation, battle-invite, AI, and content-review endpoints.
- Use secure transport, secure cookies where used, CSRF defenses for cookie-authenticated state-changing requests, and security headers.
- Return non-enumerable errors for private records and do not reveal whether another user owns a particular session/attempt.
- Redact tokens, secrets, prompts containing personal data, and raw sensitive request bodies from logs.

## 12. 1v1 battle and realtime behavior

The current arena is partly simulated and the existing battle routes use in-memory/demo fallbacks. The target battle service is authoritative:

1. Host creates a battle; server creates invite and battle in a transaction.
2. Invitee accepts only if the invite is addressed to their verified profile.
3. Server selects questions unseen by both participants, stores `battle_questions`, and records both exposures.
4. Clients receive sanitized room updates via Supabase Realtime or another managed WebSocket service.
5. Answers go to the server. Server validates participant/turn/state, records `battle_answers` and `attempts`, and calculates scores.
6. Server closes the battle and persists final score/debrief. Reconnects read durable state from the database.

Realtime payloads should contain public room state only: question/option display state, progress, and sanitized score/status. Never broadcast answer keys or one participant's private answer before rules allow it. Use idempotent commands for answer submission and state transitions. Treat realtime as delivery, not as the source of truth.

## 13. Reliability, performance, and scaling

### Database and queues

- Use managed Supabase PostgreSQL with pooling and TLS.
- Keep requests stateless; never use the JSON file or process maps for production records.
- Use short transactions around session allocation, answer submission, and battle state transitions.
- Keep answer submission off the AI path; an AI provider outage must not block a quiz answer.
- Cache published syllabus/content only with explicit revision-based invalidation. Do not cache personalized analytics without user-scoped keys and freshness rules.
- Use the `v_topic_difficulty_bank_size` view as an editorial signal. Cache/roll up only after query measurements require it.
- The MCQ selection “queue” is an ordered database query/transaction. A separate asynchronous job queue is only needed for long content imports, scheduled aggregates, or asynchronous AI generation.
- If an asynchronous queue is introduced, jobs must be idempotent, retry-bounded, observable, and have a dead-letter/manual recovery path. Do not make a queue the source of truth for attempts.

### Scaling generations

**Generation 0 — Current prototype/demo:** localStorage, static questions, mocked scoring, JSON-file/in-memory Express fallbacks, and duplicated API paths. Suitable for UI iteration only.

**Generation 1 — Production foundation (recommended):** one Express TypeScript API, Supabase Auth/PostgreSQL, versioned migrations, server-authoritative selection/scoring, attempt ledger, tested authorization/RLS, and deterministic planner. Use curated explanations first and provider-backed AI behind the adapter.

**Generation 2 — Isolate real bottlenecks:** add a worker for long tasks or a Python/FastAPI inference service if model utilization, GPU needs, or Python ML dependencies require independent scaling. Keep the product API contracts unchanged and use authenticated internal service calls.

**Generation 3 — Split bounded contexts only when justified:** consider realtime battle or AI inference as separately deployed services if separate teams, traffic patterns, availability requirements, or deployment cadence demand it. Splitting identity/content/attempts prematurely adds network failure modes, distributed tracing, data ownership, and release complexity.

### Health and failure behavior

- `live` reports that the process can respond; it should not expose provider configuration.
- `ready` checks only critical dependencies needed to serve traffic, with bounded timeouts.
- If PostgreSQL is unavailable, durable writes fail explicitly and return an error; do not pretend they were saved in local memory.
- If AI is unavailable, quiz, review, scoring, and deterministic study plans continue. Explanation requests use reviewed content if possible, otherwise return a retryable failure.
- If realtime is unavailable, battle clients can reconnect and fetch current persisted state.
- Use bounded timeouts, controlled retries with jitter for safe idempotent operations, circuit breaking for provider calls, and no retry of non-idempotent writes without an idempotency key.

## 14. Observability and data operations

### Logs and metrics

Use structured logs with request ID, route, status, latency, safe profile reference, and dependency outcome. Track:

- API volume/error rate/latency (p50/p95/p99);
- database latency, pool saturation, slow query count, transaction conflicts;
- session allocation empty buckets, lock wait time, allocation deviation from blueprint;
- attempt idempotency replays/conflicts and failed score finalization;
- topic/difficulty pool size and question repeat rates;
- AI latency, cache hit rate, timeout/validation failure, provider/model, token usage, and cost;
- battle transitions, reconnects, and participant answer submission errors.

Alert on sustained error/latency increases, database unavailable/pool exhausted, unusual AI spend, and failed scheduled/import jobs. Do not put answer text or full AI prompts into general application logs.

### Backups and recovery

- Enable managed backups and point-in-time recovery where available.
- Define initial recovery-point and recovery-time objectives before launch.
- Test restore to a non-production environment on a schedule.
- Keep schema migrations and content import artifacts version-controlled and reviewed.
- Test disaster recovery for profiles, question content, attempts, study plans, and battles—not only that the database process starts.

### Privacy and retention

Document account deletion/anonymization, attempt retention, AI provider data handling, and export requirements. Do not expose public rankings or best-student performance without an explicit product decision and consent. Use cohort aggregates and minimum sample sizes to avoid exposing individual learners.

## 15. Testing strategy

### Unit tests

- queue tier ordering and tie-breaking;
- weighted quota rounding sums exactly to requested count;
- planner ranking, recency, pace, and low-sample confidence;
- answer-key matching and correctness calculation;
- AI response JSON schema, shortcut target validation, and fallback behavior.

### Database/integration tests

Run against a disposable local Supabase/PostgreSQL environment:

- clean migrations and upgrade migrations;
- selection records exposure and excludes already-served questions from Tier 1;
- abandoned sessions remain eligible as Tier 2;
- repeated attempts append rows and update the progress projection;
- concurrent session creation for one student/bucket does not reserve the same question unexpectedly;
- weighted session question counts and stored order are correct;
- answer option belongs to the same question; user cannot submit for another user's session;
- RLS denies cross-user reads/writes and public reads never reveal answer keys;
- battle selection requires questions unseen by both and does not produce unequal sets;
- idempotent retry returns the original answer result without duplicate attempts.

### API/UI/end-to-end tests

- user can sign in, create session, answer, reload, review, and view persisted progress;
- invalid/expired auth is rejected;
- AI provider timeout does not block answering or plan generation;
- review and battle debrief can only explain the caller's own incorrect attempt;
- smoke test live/ready endpoints and verify they do not disclose secrets/configuration.

Run typecheck/build/lint in CI for both `client` and `server`; add migrations and database integration tests as required checks before release.

## 16. Delivery roadmap

### Phase 1 — Close design decisions and establish safe migrations

- Confirm the official blueprint source, exact competency/topic weights, difficulty labels, target question count by bucket, and content provenance.
- Confirm intended meaning of the “best students” queue: use a separate content-quality reviewer workflow unless the product owner explicitly wants cohort history to affect learner practice order.
- Split `supabase/schema.sql` into versioned migrations; test clean install and an upgrade path.
- Fix identity mapping, option/key integrity, answer-version history, queue locking, RLS coverage, and session/attempt consistency constraints.
- Choose production environment, secrets management, database pooling, backup policy, and initial traffic target.

### Phase 2 — Establish one trustworthy API and database path

- Verify Supabase Auth tokens in Express and map them to profiles.
- Replace JSON/in-memory persistence with Postgres repositories and transaction-safe RPCs.
- Move UI profile/session/attempt reads and writes to the canonical Express API.
- Remove success-shaped DB/mock fallbacks from production paths and retire duplicate Next.js route implementations after migration.
- Generate sessions server-side, hide answer keys, and make scoring/attempt persistence authoritative.

### Phase 3 — Build the full question pipeline and queue

- Load the 2,000–2,500 MCQs through staging validation and editorial review.
- Publish content with stable IDs and immutable/retrievable revisions.
- Implement personal topic+difficulty queue, weighted mocks, queue reservations, and bank-health views.
- Add question review assignments for eligible high performers if approved.
- Validate coverage and repeat rates with realistic use simulations.

### Phase 4 — Deliver learning and AI features

- Implement attempt-based analytics and explainable study-plan ranking.
- Add study-plan persistence and completion updates.
- Implement curated mistake explanation first, then server-side AI generation with schema validation/cache/rate limits.
- Add AI cost/latency monitoring and explicit provider-unavailable states.

### Phase 5 — Production readiness and scale

- Implement authoritative battle state and authorized realtime delivery.
- Run auth/RLS, concurrency, load, backup/restore, and recovery tests.
- Configure alerts, dashboards, rate limits, content operations, and incident procedures.
- Introduce workers, Python inference, or more services only when measured need is documented.

## 17. Launch acceptance checklist

- [ ] Express is the single source of product API behavior; no production writes use JSON files or process maps.
- [ ] No production API accepts a user ID from the caller as proof of identity.
- [ ] Supabase Auth identity is linked and required for student-owned data.
- [ ] Service-role credentials are server-only and never fall back silently to the anon key.
- [ ] CORS is restricted to configured origins.
- [ ] Question creation/selection/scoring is server-side; correct keys are never in pre-answer payloads.
- [ ] The database records all attempts append-only, including retries, source, content revision, selected option, correctness, and elapsed time.
- [ ] Queue selection and session creation are transaction-safe under concurrent requests.
- [ ] The learner freshness queue is separate from any high-performer content-validation queue.
- [ ] Weighted mock quotas are versioned, reproducible, and sum to the requested count.
- [ ] The bank has validated content and adequate coverage by topic/difficulty, not just a total count of 2,000–2,500.
- [ ] Planner output is deterministic/versioned, based on actual history, and exposes evidence/confidence/reason codes.
- [ ] Mistake explanation verifies an owned incorrect attempt and returns validated steps plus a truthful under-60-second shortcut when available.
- [ ] AI/provider/database failures are explicit, bounded, and do not create fake successful writes.
- [ ] RLS and server authorization tests cover all user/battle/session data and the protected answer-key table.
- [ ] Backups, restore drills, monitoring, rate limits, and data-retention policies are in place.

## 18. Final recommendation

Build on the supplied PostgreSQL schema, but operationalize it through migrations and close the security/concurrency gaps before production. Make the Express TypeScript server the sole backend, with Supabase Auth/PostgreSQL as the trusted identity/data platform. Use `attempts` as the immutable learning history and `student_question_history` as a rebuildable queue projection.

For student practice, prioritize questions unseen by that student, then abandoned questions, then oldest repeats. If “not answered by the best students” is intended to improve question quality, make it a separate opt-in reviewer queue; do not let cohort history prevent ordinary learners from getting fresh questions. Keep the planner deterministic and make the mistake explainer curated-first with a validated server-side AI fallback. Scale the modular monolith only when observed workload or model requirements call for it.
