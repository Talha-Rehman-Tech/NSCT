# TEAM HANDOFF — What we are building

## One-sentence explanation

**NSCT Complete Exam Preparation Syllabus** is the full NSCT Pulse learning path mapped to every topic published in HEC's NSCT competency framework, taught through short explanations, examples, revision notes, and original practice questions.

## Explain it to the team in 30 seconds

"HEC publishes 10 competency areas, their weightages, and 149 topic titles. Our job is to make sure a student can prepare every one of those topics inside NSCT Pulse. We will not add random Computer Science chapters. For each official topic, we will create a simple lesson, the essential concepts, a helpful example, a short revision section, and practice questions. The official list stays separate from the extra teaching material we write."

## How the content is organized

1. **Competency area** — for example, Databases (10%).
2. **Official topic** — for example, Database Design & Normalization.
3. **Learning module** — the NSCT Pulse lesson that teaches that one topic.
4. **Practice** — original questions that check whether the student understood the lesson.

Each learning module must connect to one official topic ID in `nsct-syllabus.json`. Do not create a new official topic because a lesson needs an example or prerequisite.

## Who does what

- **Content writer / AI:** drafts a lesson for one official topic at a time using `AI-LESSON-PROMPT.md`.
- **Subject reviewer:** checks correctness, completeness, relevance, and references.
- **Developer:** displays the official HEC catalogue and the separately stored NSCT Pulse lesson; tracks progress against topic IDs.
- **Project lead:** checks that all 149 rows in `coverage-checklist.csv` reach `approved` before calling the syllabus complete.

## Completion statuses

- `not_started` — no lesson exists.
- `draft` — first lesson draft exists; not ready for students.
- `review` — waiting for subject review or corrections.
- `approved` — reviewed and ready to publish.

A topic is not complete just because its title appears on the website. It is complete only when its teaching module and practice have passed review.

## Do not do these things

- Do not change official HEC topic names or weightages without checking HEC.
- Do not say our lesson subtopics were published by HEC.
- Do not add unrelated advanced content just to make a lesson longer.
- Do not invent exam duration, total marks, topic-level question counts, or guaranteed question patterns.
- Do not publish AI-generated answers without subject review.

## Final definition of done

The syllabus is ready when all **10 competency areas and 149 official topic titles** are represented, and every topic has an approved, focused, understandable lesson plus original practice questions and answer explanations.
