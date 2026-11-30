import subprocess, json, re

comp_mapping = {
    'PF': ('programming-fundamentals', 'Programming Fundamentals'),
    'DSA': ('dsa', 'Data Structures and Algorithms'),
    'SE': ('software-engineering', 'Software Engineering'),
    'DB': ('databases', 'Databases'),
    'OS': ('operating-systems', 'Operating Systems'),
    'NET': ('networks-cloud', 'Computer Networks & Cloud'),
    'WEB': ('web-dev', 'Web Development'),
    'AI': ('ai-ml', 'AI & Machine Learning'),
    'SEC': ('cyber-security', 'Cyber Security'),
    'PS': ('problem-solving', 'Problem Solving')
}

diff_mapping = {
    'easy': 'Easy',
    'medium': 'Moderate',
    'hard': 'Difficult'
}

sql = """
WITH ranked_q AS (
  SELECT 
    q.id as q_id,
    c.code as comp_code,
    c.name as comp_name,
    t.id as topic_id,
    t.name as topic_name,
    q.difficulty,
    q.question_text,
    q.code_snippet,
    q.target_sec,
    ak.correct_option_id,
    ak.curated_explanation,
    ROW_NUMBER() OVER(PARTITION BY c.code ORDER BY q.id) as rn
  FROM questions q
  JOIN topics t ON q.topic_id = t.id
  JOIN competencies c ON t.competency_id = c.id
  JOIN question_answer_keys ak ON ak.question_id = q.id
),
selected_q AS (
  SELECT * FROM ranked_q WHERE rn <= 20
)
SELECT json_agg(
  json_build_object(
    'id', sq.q_id,
    'comp_code', sq.comp_code,
    'comp_name', sq.comp_name,
    'topic_id', sq.topic_id,
    'topic_name', sq.topic_name,
    'difficulty', sq.difficulty,
    'question', sq.question_text,
    'code_snippet', sq.code_snippet,
    'target_sec', sq.target_sec,
    'correct_option_id', sq.correct_option_id,
    'explanation', sq.curated_explanation,
    'options', (
      SELECT json_agg(
        json_build_object(
          'id', qo.id,
          'order', qo.option_order,
          'text', qo.option_text
        ) ORDER BY qo.option_order
      )
      FROM question_options qo
      WHERE qo.question_id = sq.q_id
    )
  )
)
FROM selected_q sq;
"""

res = subprocess.run(['docker', 'exec', 'supabase_db_Learn_with_Talha', 'psql', '-U', 'postgres', '-d', 'postgres', '-t', '-A', '-c', sql], capture_output=True, text=True)
raw_questions = json.loads(res.stdout)

processed = []
letter_map = {'A': 0, 'B': 1, 'C': 2, 'D': 3}

for q in raw_questions:
    subject_id, subject_name = comp_mapping.get(q['comp_code'], ('problem-solving', 'Problem Solving'))
    difficulty = diff_mapping.get((q['difficulty'] or '').lower(), 'Moderate')
    
    opts = [o['text'] for o in q['options']]
    correct_idx = 0
    for idx, opt in enumerate(q['options']):
        if opt['id'] == q['correct_option_id']:
            correct_idx = idx
            break
            
    raw_exp = q['explanation'] or ''
    why_correct = ''
    why_incorrect = {}
    
    if 'Why other options are incorrect:' in raw_exp:
        parts = raw_exp.split('Why other options are incorrect:')
        why_correct = parts[0].replace('Correct:', '').strip()
        inc_part = parts[1]
        for sub in inc_part.split('|'):
            m = re.search(r'Option\s+([A-D])\s*:\s*(.*)', sub.strip(), re.IGNORECASE)
            if m:
                opt_letter = m.group(1).upper()
                why_incorrect[letter_map[opt_letter]] = m.group(2).strip()
    else:
        why_correct = raw_exp.replace('Correct:', '').strip()
        
    item = {
        'id': q['id'],
        'subjectId': subject_id,
        'subjectName': subject_name,
        'topicId': q['topic_id'],
        'topicName': q['topic_name'],
        'difficulty': difficulty,
        'targetSec': q['target_sec'] or 60,
        'question': q['question'],
        'options': opts,
        'correctOptionIndex': correct_idx,
        'explanation': {
            'whyCorrect': why_correct,
            'whyIncorrect': why_incorrect
        }
    }
    if q.get('code_snippet'):
        item['codeSnippet'] = q['code_snippet']
    processed.append(item)

# Write to client/src/data/sampleQuestions.ts
ts_content_sample = 'import { Question } from "@/types/nsct";\n\n'
ts_content_sample += '// 200 Authentic HEC NSCT Questions across all 10 Syllabus Competency Areas\n'
ts_content_sample += f'export const SAMPLE_NSCT_QUESTIONS: Question[] = {json.dumps(processed, indent=2)};\n'

with open('client/src/data/sampleQuestions.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content_sample)

# Write to client/src/data/questions.ts
ts_content_bank = 'import { Question } from "@/types";\n\n'
ts_content_bank += '// 200 Authentic HEC NSCT Question Bank across all 10 Syllabus Competency Areas\n'
ts_content_bank += f'export const QUESTION_BANK: Question[] = {json.dumps(processed, indent=2)};\n'

with open('client/src/data/questions.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content_bank)

print(f'Successfully generated {len(processed)} MCQs in sampleQuestions.ts and questions.ts')
