# NSCT Complete Exam Preparation Syllabus

**For:** NSCT Pulse website, content team, developers, and AI lesson-generation tools  
**Official source checked:** 28 November 2026  
**Catalogue:** 10 competency areas · 149 official topic titles · 100% total area weightage

## 1. What this package is

This is the agreed syllabus standard for NSCT Pulse. Its purpose is simple: help a student prepare for the published NSCT competency framework completely, without turning the app into an unnecessarily large general Computer Science course.

The package has two separate layers:

1. **Official HEC syllabus layer:** the 10 competency areas, their published weightages, and the 149 numbered topic titles. These are the source-of-truth checklist.
2. **NSCT Pulse teaching layer:** short explanations, essential concepts, examples, revision notes, and original practice questions written to teach each official topic. This is our supplementary educational content, not HEC-authored material.

Never mix these two layers or label NSCT Pulse-generated lessons/questions as official HEC content.

## 2. The coverage rule

A student should be able to study every official topic title in the JSON catalogue. A lesson is complete when it:

- explains the topic in plain language;
- covers the essential concepts required to understand that topic;
- gives a simple, relevant example where useful;
- highlights common confusions or mistakes where useful;
- provides a short revision summary; and
- includes original practice questions with correct answers and explanations.

Do **not** add unrelated advanced chapters, professional certification content, or entire specialist courses. Include a prerequisite only when it is genuinely needed to understand the official topic, and keep it brief. If something may be relevant but the official scope does not establish it, mark it as an optional note or ask for review rather than silently expanding the syllabus.

## 3. The 10 competency areas

| Competency area | HEC weightage | Official topic titles |
|---|---:|---:|
| Computer Networks and Cloud Computing | 10% | 10 |
| Programming (C++/Java/Python) | 10% | 16 |
| Data Structures & Algorithms | 10% | 12 |
| Operating Systems | 5% | 12 |
| Software Engineering | 10% | 16 |
| Web Development | 10% | 17 |
| AI / Machine Learning and Data Analytics | 10% | 17 |
| Cyber Security | 5% | 16 |
| Databases | 10% | 17 |
| Problem Solving And Analytical Skills | 20% | 16 |
| **Total** | **100%** | **149** |

The exact topic titles and ordering are stored in `nsct-syllabus.json`.

## 4. Files in this package

- `nsct-syllabus.json` — app-ready official competency catalogue. Import this into the website.
- `nsct-syllabus.types.ts` — TypeScript types for the catalogue and supplementary lesson records.
- `TEAM-HANDOFF.md` — simple explanation to share with teammates.
- `AI-LESSON-PROMPT.md` — copy-paste prompt for creating one lesson at a time.
- `LESSON-TEMPLATE.md` — the standard shape of every lesson.
- `CONTENT-QA-CHECKLIST.md` — checks before publishing a lesson.
- `coverage-checklist.csv` — spreadsheet-friendly list of all 149 official topics with content status columns.

## 5. How to add it to the Next.js website

1. Copy `nsct-syllabus.json` and `nsct-syllabus.types.ts` into `src/data/`.
2. Import the JSON in the syllabus page or data service.
3. Render `competencyAreas` as the subject list. Show `weightagePercent` beside each area.
4. Render each area's `topics` as the topic list. Use each topic's stable `id` as the route key or database relation key.
5. Store lesson content separately, keyed by the exact official topic `id`. Do not overwrite the official title with an AI-generated title.
6. Show lesson progress using `not_started`, `draft`, `review`, and `approved` (or equivalent database statuses).

Example:

```ts
import syllabusData from "@/data/nsct-syllabus.json";
import type { NSCTOfficialSyllabus } from "@/data/nsct-syllabus.types";

const syllabus = syllabusData as NSCTOfficialSyllabus;

const areas = syllabus.competencyAreas;
const allTopics = areas.flatMap((area) =>
  area.topics.map((topic) => ({
    ...topic,
    competencyAreaId: area.id,
    competencyAreaName: area.name,
    weightagePercent: area.weightagePercent,
  }))
);
```

## 6. What HEC does and does not specify in this source

The official HEC page/Annexure-A specifies area names, area-level weightages, and topic titles. It does not specify, in this framework, the detailed lesson outline, exact subtopics under each title, lesson length, number of MCQs per topic, difficulty distribution, or a question allocation formula.

Therefore:

- Call the 149 entries **official HEC topic titles**.
- Call our explanations and questions **NSCT Pulse learning content / practice questions**.
- Do not state that a specific number of questions will appear from a topic unless HEC publishes that allocation.
- Do not claim that the practice bank predicts or reproduces the actual exam.
- Re-check the official HEC source if the framework is updated.

## 7. Official sources

- HEC NSCT Areas of Competencies: https://nsct.hec.gov.pk/AreasOfCompetencies
- HEC-hosted Annexure-A PDF: https://nsct.hec.gov.pk/Area%20of%20Competencies%20-%20National%20Skill%20Competency%20Test.pdf

**Validation in this package:** 10 areas, 149 topics, and area weightages totalling 100%. This validates the internal catalogue counts and the listed source; it is not a guarantee about future exam-paper content.
