const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dir = 'C:/Users/Talha Rehman/.gemini/antigravity/brain/f29fc222-bf72-4e10-b634-06c98457e9b3/.user_uploaded';

const fileMap = [
  'media_1796046033038_8ed1446b.json', // AI
  'media_1796046033133_27685282.json', // Networks
  'media_1796046033165_2b966992.json', // Cyber
  'media_1796046033169_1c876f27.json', // SE
  'media_1796046033175_15386edd.json', // DB
  'media_1796046033183_d19bc6d2.json', // DSA
  'media_1796046033192_b7115678.json', // OS
  'media_1796046033194_28034e72.json', // Prog
  'media_1796046033196_e488a5a8.json', // Web
  'media_1796046033206_649e481a.json'  // PS
];

const compCodeMap = {
  'ai-data': 'AI',
  'networks-cloud': 'NET',
  'cybersecurity': 'SEC',
  'software-eng': 'SE',
  'databases': 'DB',
  'dsa': 'DSA',
  'os': 'OS',
  'prog-fund': 'PF',
  'web-dev': 'WEB',
  'problem-solving': 'PS'
};

function deterministicUUID(ns, name) {
  const hash = crypto.createHash('sha1').update(ns + ':' + name).digest('hex');
  const p1 = hash.substring(0, 8);
  const p2 = hash.substring(8, 12);
  const p3 = '5' + hash.substring(13, 16);
  const octet = (parseInt(hash.substring(16, 18), 16) & 0x3f) | 0x80;
  const p4 = octet.toString(16).padStart(2, '0') + hash.substring(18, 20);
  const p5 = hash.substring(20, 32);
  return p1 + '-' + p2 + '-' + p3 + '-' + p4 + '-' + p5;
}

function escapeSql(str) {
  if (str === null || str === undefined) return 'NULL';
  return "'" + String(str).replace(/'/g, "''") + "'";
}

function normalizeDifficulty(diff) {
  const d = (diff || '').toLowerCase();
  if (d === 'easy') return 'easy';
  if (d === 'moderate' || d === 'medium') return 'medium';
  if (d === 'difficult' || d === 'hard') return 'hard';
  return 'medium';
}

function formatExplanation(exp) {
  if (!exp) return 'Curated explanation for this question.';
  if (typeof exp === 'string') return exp;
  let text = exp.whyCorrect ? `Correct: ${exp.whyCorrect}` : '';
  if (exp.whyIncorrect && typeof exp.whyIncorrect === 'object') {
    const wrongNotes = Object.entries(exp.whyIncorrect)
      .map(([k, v]) => `Option ${String.fromCharCode(65 + parseInt(k))}: ${v}`)
      .join(' | ');
    if (wrongNotes) {
      text += text ? `\n\nWhy other options are incorrect: ${wrongNotes}` : wrongNotes;
    }
  }
  return text || 'Curated explanation for this question.';
}

const topicsMap = new Map(); // topicId -> { id, compCode, code, name }
const questionsList = []; // array of question objects
const optionsList = []; // array of option objects
const answerKeysList = []; // array of answer key objects

fileMap.forEach(f => {
  let raw = fs.readFileSync(path.join(dir, f), 'utf8');
  if (f === 'media_1796046033206_649e481a.json') {
    raw = raw.replace(
      /"3":\s*"Red herring diverts to an unrelated topic\."\s*\}\s*\{\s*"id":\s*"nsct26-ps-02-m-01"/,
      '"3": "Red herring diverts to an unrelated topic."\n    }\n  }\n},\n{\n  "id": "nsct26-ps-02-m-01"'
    );
  }
  let normalized = raw.replace(/\]\s*\[/g, ',');
  const data = JSON.parse(normalized);

  data.forEach(q => {
    const compCode = compCodeMap[q.subjectId] || 'PS';
    const topicUUID = deterministicUUID('nsct-topic', q.topicId);

    if (!topicsMap.has(q.topicId)) {
      topicsMap.set(q.topicId, {
        id: topicUUID,
        compCode: compCode,
        code: q.topicId.toUpperCase(),
        name: q.topicName
      });
    }

    const questionUUID = deterministicUUID('nsct-question', q.id);
    const diff = normalizeDifficulty(q.difficulty);
    const targetSec = q.targetSec || 60;

    questionsList.push({
      id: questionUUID,
      topic_id: topicUUID,
      difficulty: diff,
      question_text: q.question,
      code_snippet: q.codeSnippet || null,
      target_sec: targetSec,
      status: 'published',
      version: 1
    });

    let correctOptUUID = null;

    q.options.forEach((optText, idx) => {
      const optUUID = deterministicUUID('nsct-option', q.id + ':opt:' + idx);
      if (idx === q.correctOptionIndex) {
        correctOptUUID = optUUID;
      }

      optionsList.push({
        id: optUUID,
        question_id: questionUUID,
        option_order: idx,
        option_text: optText
      });
    });

    answerKeysList.push({
      question_id: questionUUID,
      correct_option_id: correctOptUUID,
      curated_explanation: formatExplanation(q.explanation)
    });
  });
});

console.log(`Prepared:`);
console.log(`- Topics: ${topicsMap.size}`);
console.log(`- Questions: ${questionsList.length}`);
console.log(`- Options: ${optionsList.length}`);
console.log(`- Answer Keys: ${answerKeysList.length}`);

// Write SQL file
const outSqlPath = path.join(__dirname, '../../supabase/seed_question_bank.sql');
const sqlStream = fs.createWriteStream(outSqlPath, { encoding: 'utf8' });

sqlStream.write(`-- HEC NSCT 2026 Question Bank Seed Script
-- Automatically generated for 10 official syllabus competency areas
-- Total Questions: ${questionsList.length}

BEGIN;

-- 1. Insert Topics
`);

const topicValues = Array.from(topicsMap.values()).map(t => {
  return `('${t.id}', (SELECT id FROM competencies WHERE code = '${t.compCode}' LIMIT 1), ${escapeSql(t.code)}, ${escapeSql(t.name)}, 0)`;
});

sqlStream.write(`INSERT INTO topics (id, competency_id, code, name, recycle_cooldown_days)
VALUES
${topicValues.join(',\n')}
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  code = EXCLUDED.code;

-- 2. Insert Questions (batched)
`);

const CHUNK_SIZE = 400;

for (let i = 0; i < questionsList.length; i += CHUNK_SIZE) {
  const chunk = questionsList.slice(i, i + CHUNK_SIZE);
  const qValues = chunk.map(q => {
    return `('${q.id}', '${q.topic_id}', '${q.difficulty}', ${escapeSql(q.question_text)}, ${escapeSql(q.code_snippet)}, ${q.target_sec}, '${q.status}', ${q.version})`;
  });

  sqlStream.write(`INSERT INTO questions (id, topic_id, difficulty, question_text, code_snippet, target_sec, status, version)
VALUES
${qValues.join(',\n')}
ON CONFLICT (id) DO UPDATE SET
  topic_id = EXCLUDED.topic_id,
  difficulty = EXCLUDED.difficulty,
  question_text = EXCLUDED.question_text,
  code_snippet = EXCLUDED.code_snippet,
  target_sec = EXCLUDED.target_sec;
\n`);
}

sqlStream.write(`-- 3. Insert Question Options (batched)\n`);

for (let i = 0; i < optionsList.length; i += CHUNK_SIZE) {
  const chunk = optionsList.slice(i, i + CHUNK_SIZE);
  const optValues = chunk.map(o => {
    return `('${o.id}', '${o.question_id}', ${o.option_order}, ${escapeSql(o.option_text)})`;
  });

  sqlStream.write(`INSERT INTO question_options (id, question_id, option_order, option_text)
VALUES
${optValues.join(',\n')}
ON CONFLICT (id) DO UPDATE SET
  option_text = EXCLUDED.option_text;
\n`);
}

sqlStream.write(`-- 4. Insert Question Answer Keys (batched)\n`);

for (let i = 0; i < answerKeysList.length; i += CHUNK_SIZE) {
  const chunk = answerKeysList.slice(i, i + CHUNK_SIZE);
  const akValues = chunk.map(ak => {
    return `('${ak.question_id}', '${ak.correct_option_id}', ${escapeSql(ak.curated_explanation)})`;
  });

  sqlStream.write(`INSERT INTO question_answer_keys (question_id, correct_option_id, curated_explanation)
VALUES
${akValues.join(',\n')}
ON CONFLICT (question_id) DO UPDATE SET
  correct_option_id = EXCLUDED.correct_option_id,
  curated_explanation = EXCLUDED.curated_explanation;
\n`);
}

sqlStream.write(`COMMIT;
-- Seed complete
`);

sqlStream.end(() => {
  console.log(`Successfully generated SQL file at: ${outSqlPath}`);
});
