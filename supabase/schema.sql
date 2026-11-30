-- ============================================================================
-- NSCT Pulse — PostgreSQL schema.sql
-- ----------------------------------------------------------------------------
-- This is the full, runnable schema for the application, combining:
--   1. The original schema design (identity, syllabus content, ledger,
--      practice sessions, battle arena, answer-key separation).
--   2. The agreed revision: practice/mock-exam selection is now by
--      TOPIC + DIFFICULTY, and repeats are no longer gated by a waiting
--      period — the selection function always cycles through the whole
--      bucket (never-seen -> seen-but-unanswered -> oldest-answered).
--
-- Target: PostgreSQL 15+ (Supabase-managed Postgres 17 per project README).
-- Apply with: psql -f schema.sql
-- ============================================================================

create extension if not exists pgcrypto; -- gen_random_uuid()

-- ----------------------------------------------------------------------------
-- Enumerated types
-- ----------------------------------------------------------------------------
create type question_status as enum ('draft', 'published', 'retired');
create type question_difficulty as enum ('easy', 'medium', 'hard');
create type session_mode as enum ('practice', 'mock_exam', 'timed_drill');
create type session_status as enum ('in_progress', 'completed', 'abandoned');
create type exposure_context as enum ('practice', 'mock_exam', 'battle', 'revision_plan');
create type battle_status as enum ('pending_invite', 'active', 'completed', 'expired', 'cancelled');
create type participant_role as enum ('host', 'opponent');
create type attempt_source as enum ('practice', 'mock_exam', 'battle');

-- ----------------------------------------------------------------------------
-- 1. Identity
-- ----------------------------------------------------------------------------
create table profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,            -- maps to Supabase auth.users(id) once real sign-in replaces browser-only accounts
  room_code text not null unique,      -- e.g. 'CUI-4829', generated at signup
  display_name text not null,
  email text unique,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_active_at timestamptz
);
comment on table profiles is 'One row per student. auth_user_id links to Supabase Auth once real sign-in replaces the current browser-only accounts.';
comment on column profiles.room_code is 'Short human-shareable code used to invite a friend into a 1v1 battle.';

-- ----------------------------------------------------------------------------
-- 2. Content hierarchy: blueprint -> competencies -> topics -> questions
-- ----------------------------------------------------------------------------
create table blueprint_versions (
  id uuid primary key default gen_random_uuid(),
  label text not null unique,          -- e.g. 'hec-nsct-2026-01'
  effective_from date not null,
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);
-- Exactly one blueprint may be active at a time.
create unique index one_active_blueprint on blueprint_versions (is_active) where is_active;

create table competencies (
  id uuid primary key default gen_random_uuid(),
  blueprint_version_id uuid not null references blueprint_versions(id) on delete restrict,
  code text not null,
  title text not null,
  weightage numeric(5,2) not null check (weightage >= 0 and weightage <= 100),
  display_order smallint not null default 0,
  unique (blueprint_version_id, code)
);

create table topics (
  id uuid primary key default gen_random_uuid(),
  competency_id uuid not null references competencies(id) on delete restrict,
  code text not null,
  title text not null,
  weightage numeric(5,2) check (weightage >= 0 and weightage <= 100),
  display_order smallint not null default 0,
  is_active boolean not null default true,
  recycle_cooldown_days smallint check (recycle_cooldown_days > 0),
  unique (competency_id, code)
);
comment on column topics.recycle_cooldown_days is
  'Legacy / informational only as of the topic+difficulty revision: fn_next_questions no longer waits on this column before recycling a question. A short historical value here is still a useful signal that this topic is revisited often and deserves a bigger question bank first.';

create table questions (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references topics(id) on delete restrict,
  content_version int not null default 1,  -- bumped whenever stem/options/answer change
  stem text not null,
  difficulty question_difficulty not null default 'medium',
  status question_status not null default 'draft',
  created_by uuid references profiles(id),
  reviewed_by uuid references profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on column questions.difficulty is
  'First-class selection filter as of the topic+difficulty revision: fn_next_questions and fn_next_battle_questions both key off (topic_id, difficulty), not topic alone.';
create index idx_questions_topic_status on questions (topic_id, status);
create index idx_questions_topic_status_difficulty on questions (topic_id, status, difficulty);

create table question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  option_order smallint not null,
  option_text text not null,
  unique (question_id, option_order)
);

-- Kept in its own table so a public read policy on `questions`/`question_options`
-- never has to (and never can, by accident) expose the correct answer.
create table question_answer_keys (
  question_id uuid primary key references questions(id) on delete cascade,
  correct_option_id uuid not null references question_options(id),
  explanation text not null,
  shortcut_text text,
  shortcut_target_seconds int not null default 60,
  reviewed_by uuid references profiles(id),
  reviewed_at timestamptz
);

-- ----------------------------------------------------------------------------
-- 3. Student question history — the "never leave a student stuck" ledger
-- ----------------------------------------------------------------------------
-- One row per (student, question) pair, ever. Its presence — and whether it
-- is marked `attempted` — is what the selection functions rank on:
--   Tier 1: no row at all                -> never served, highest priority
--   Tier 2: row exists, attempted=false  -> served but abandoned
--   Tier 3: row exists, attempted=true   -> already answered, oldest first
-- There is deliberately no waiting period before Tier 3 becomes eligible:
-- question banks are small (~20 per topic per difficulty), so a cooldown
-- would leave a student with nothing to do instead of something to repeat.
create table student_question_history (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id) on delete cascade,
  question_id uuid not null references questions(id) on delete cascade,
  question_content_version int not null,
  context exposure_context not null,
  first_served_at timestamptz not null default now(),
  last_served_at timestamptz not null default now(),
  times_served int not null default 1 check (times_served >= 1),
  attempted boolean not null default false,
  is_correct boolean,
  last_attempt_id uuid,                -- FK added below, after attempts exists
  recycle_eligible_at timestamptz,     -- legacy column, no longer read by selection; see topics.recycle_cooldown_days comment
  unique (student_id, question_id)
);
create index idx_sqh_student on student_question_history (student_id);
create index idx_sqh_question on student_question_history (question_id);
create index idx_sqh_student_attempted on student_question_history (student_id, attempted, last_served_at);
comment on table student_question_history is
  'Exclusion + progress ledger: once a (student, question) row exists, the selection functions know this question has been shown, and `attempted` tells them whether it still owes the student an answer.';

-- ----------------------------------------------------------------------------
-- 4. Practice / mock-exam sessions
-- ----------------------------------------------------------------------------
create table test_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id) on delete cascade,
  blueprint_version_id uuid not null references blueprint_versions(id),
  mode session_mode not null default 'practice',
  requested_count smallint not null check (requested_count > 0),
  status session_status not null default 'in_progress',
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  score numeric(5,2)
);
create index idx_sessions_student on test_sessions (student_id, started_at desc);

create table session_topics (
  session_id uuid not null references test_sessions(id) on delete cascade,
  topic_id uuid not null references topics(id) on delete restrict,
  primary key (session_id, topic_id)
);

create table session_questions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references test_sessions(id) on delete cascade,
  question_id uuid not null references questions(id) on delete restrict,
  question_content_version int not null,
  display_order smallint not null,
  unique (session_id, question_id),
  unique (session_id, display_order)
);

-- ----------------------------------------------------------------------------
-- 5. Attempts — one row per answer event, from either a session or a battle
-- ----------------------------------------------------------------------------
create table attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references profiles(id) on delete cascade,
  question_id uuid not null references questions(id) on delete restrict,
  session_question_id uuid references session_questions(id) on delete set null,
  battle_answer_id uuid,               -- FK added below, after battle_answers exists
  selected_option_id uuid references question_options(id),
  is_correct boolean not null,         -- always derived server-side, never trusted from the client
  elapsed_ms int not null check (elapsed_ms >= 0),
  source attempt_source not null,
  idempotency_key text not null unique,
  submitted_at timestamptz not null default now(),
  constraint chk_attempt_source_link check (
    (source in ('practice', 'mock_exam') and session_question_id is not null and battle_answer_id is null)
    or
    (source = 'battle' and battle_answer_id is not null and session_question_id is null)
  )
);
create index idx_attempts_student on attempts (student_id, submitted_at desc);
create index idx_attempts_question on attempts (question_id);

alter table student_question_history
  add constraint fk_sqh_last_attempt foreign key (last_attempt_id) references attempts(id) on delete set null;

-- ----------------------------------------------------------------------------
-- 6. 1v1 Battle arena
-- ----------------------------------------------------------------------------
create table battles (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique,
  created_by uuid not null references profiles(id),
  status battle_status not null default 'pending_invite',
  question_count smallint not null default 10 check (question_count > 0),
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz
);

create table battle_participants (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid not null references battles(id) on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  role participant_role not null,
  joined_at timestamptz not null default now(),
  final_score smallint,
  unique (battle_id, student_id)
);

create table battle_questions (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid not null references battles(id) on delete cascade,
  question_id uuid not null references questions(id) on delete restrict,
  question_content_version int not null,
  display_order smallint not null,
  unique (battle_id, question_id),
  unique (battle_id, display_order)
);

create table battle_answers (
  id uuid primary key default gen_random_uuid(),
  battle_question_id uuid not null references battle_questions(id) on delete cascade,
  participant_id uuid not null references battle_participants(id) on delete cascade,
  selected_option_id uuid references question_options(id),
  is_correct boolean not null,
  elapsed_ms int not null check (elapsed_ms >= 0),
  submitted_at timestamptz not null default now(),
  unique (battle_question_id, participant_id)
);

alter table attempts
  add constraint fk_attempts_battle_answer foreign key (battle_answer_id) references battle_answers(id) on delete set null;

-- ----------------------------------------------------------------------------
-- 7. AI explanation cache (optional, supports the mistake explainer)
-- ----------------------------------------------------------------------------
create table ai_explanation_cache (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  question_content_version int not null,
  selected_option_id uuid references question_options(id),
  locale text not null default 'en',
  model text not null,
  prompt_version text not null,
  response jsonb not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  unique (question_id, question_content_version, selected_option_id, locale, model, prompt_version)
);

-- ============================================================================
-- Functions and triggers — topic + difficulty selection, no time-gated recycle
-- ============================================================================

-- Returns up to p_count questions for a student from ONE topic and ONE
-- difficulty, ranked:
--   1. never served to this student                     (highest priority)
--   2. served, but not yet attempted (opened, abandoned) (next)
--   3. already attempted, oldest last_served_at first    (last resort, no delay)
create or replace function fn_next_questions(
  p_student_id uuid,
  p_topic_id uuid,
  p_difficulty question_difficulty,
  p_count int
) returns setof questions
language sql stable as $$
  select q.*
  from questions q
  left join student_question_history h
    on h.student_id = p_student_id and h.question_id = q.id
  where q.topic_id = p_topic_id
    and q.status = 'published'
    and q.difficulty = p_difficulty
  order by
    (h.question_id is null) desc,      -- 1. never served
    coalesce(h.attempted, false) asc,  -- 2. served but unattempted
    h.last_served_at asc nulls first   -- 3. attempted, oldest-answered first
  limit p_count;
$$;
comment on function fn_next_questions is
  'Practice/mock-exam selection entry point. Always returns up to p_count questions for one (topic, difficulty), cycling never-seen -> abandoned -> oldest-answered with no waiting period.';

-- Battle selection is stricter than solo practice: a question is eligible
-- only if NEITHER current participant has ever seen it (in practice, a mock
-- exam, or an earlier battle), within the chosen topic and difficulty. No
-- recycle fallback here on purpose -- letting one opponent see a fresh
-- question while the other gets a stale one would be an unfair match, so
-- battle-eligible topic/difficulty combinations must carry enough headroom
-- instead (see v_topic_difficulty_bank_size).
create or replace function fn_next_battle_questions(
  p_battle_id uuid,
  p_topic_id uuid,
  p_difficulty question_difficulty,
  p_count int
) returns setof questions
language sql stable as $$
  select q.*
  from questions q
  where q.topic_id = p_topic_id
    and q.difficulty = p_difficulty
    and q.status = 'published'
    and not exists (
      select 1
      from battle_participants bp
      join student_question_history h
        on h.student_id = bp.student_id and h.question_id = q.id
      where bp.battle_id = p_battle_id
    )
  order by random()
  limit p_count;
$$;
comment on function fn_next_battle_questions is
  'Use this (never fn_next_questions) to pick questions for a battle: excludes anything either participant has already seen, anywhere, for one (topic, difficulty). No recycle fallback — fairness over freshness.';

-- Records (or refreshes) an exposure row whenever a question is actually
-- added to a session — i.e. the moment it is selected to be shown.
create or replace function fn_record_session_exposure() returns trigger
language plpgsql as $$
declare
  v_student_id uuid;
  v_context exposure_context;
begin
  select ts.student_id,
         case ts.mode
           when 'practice' then 'practice'::exposure_context
           when 'mock_exam' then 'mock_exam'::exposure_context
           else 'practice'::exposure_context
         end
    into v_student_id, v_context
  from test_sessions ts
  where ts.id = new.session_id;

  insert into student_question_history
    (student_id, question_id, question_content_version, context)
  values
    (v_student_id, new.question_id, new.question_content_version, v_context)
  on conflict (student_id, question_id) do update
    set times_served   = student_question_history.times_served + 1,
        last_served_at = now();

  return new;
end;
$$;

create trigger trg_session_questions_exposure
  after insert on session_questions
  for each row execute function fn_record_session_exposure();

-- Battle questions are shown to every current participant at once.
create or replace function fn_record_battle_exposure() returns trigger
language plpgsql as $$
begin
  insert into student_question_history
    (student_id, question_id, question_content_version, context)
  select bp.student_id, new.question_id, new.question_content_version, 'battle'::exposure_context
  from battle_participants bp
  where bp.battle_id = new.battle_id
  on conflict (student_id, question_id) do update
    set times_served   = student_question_history.times_served + 1,
        last_served_at = now();

  return new;
end;
$$;

create trigger trg_battle_questions_exposure
  after insert on battle_questions
  for each row execute function fn_record_battle_exposure();

-- Marks the exposure row once the student actually answers, so dashboards and
-- the progress function can tell "shown" apart from "attempted".
create or replace function fn_mark_exposure_attempted() returns trigger
language plpgsql as $$
begin
  update student_question_history
  set attempted = true,
      is_correct = new.is_correct,
      last_attempt_id = new.id
  where student_id = new.student_id
    and question_id = new.question_id;

  return new;
end;
$$;

create trigger trg_attempts_mark_exposure
  after insert on attempts
  for each row execute function fn_mark_exposure_attempted();

-- Generic updated_at maintenance for the two mutable content tables.
create or replace function fn_touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_touch before update on profiles
  for each row execute function fn_touch_updated_at();

create trigger trg_questions_touch before update on questions
  for each row execute function fn_touch_updated_at();

-- ============================================================================
-- Pool-health & progress reporting (topic + difficulty aware)
-- ============================================================================

-- Content-ops view: one row per (topic, difficulty), including zero-question
-- combinations, so an empty bucket is visible rather than silently absent.
-- Sort ascending to find under-stocked buckets first.
create view v_topic_difficulty_bank_size as
select
  t.id as topic_id,
  t.title as topic_title,
  d.difficulty,
  t.recycle_cooldown_days,
  count(q.id) filter (where q.status = 'published') as published_question_count
from topics t
cross join (select unnest(enum_range(null::question_difficulty)) as difficulty) d
left join questions q on q.topic_id = t.id and q.difficulty = d.difficulty
group by t.id, t.title, d.difficulty, t.recycle_cooldown_days
order by published_question_count asc;
comment on view v_topic_difficulty_bank_size is
  'How many published questions exist per (topic, difficulty). Compare against expected questions-per-session to see which buckets need more content before students notice repeats.';

-- Per-student, live "how many of this topic/difficulty have I actually
-- answered" — powers a progress indicator and tells content writers which
-- buckets a given student is closest to exhausting.
create or replace function fn_student_topic_difficulty_progress(p_student_id uuid)
returns table (
  topic_id uuid,
  topic_title text,
  difficulty question_difficulty,
  total_published int,
  attempted_count int,
  unattempted_count int
)
language sql stable as $$
  select
    t.id,
    t.title,
    d.difficulty,
    count(q.id) filter (where q.status = 'published')::int as total_published,
    count(h.question_id) filter (where h.attempted)::int as attempted_count,
    (count(q.id) filter (where q.status = 'published')
      - count(h.question_id) filter (where h.attempted))::int as unattempted_count
  from topics t
  cross join (select unnest(enum_range(null::question_difficulty)) as difficulty) d
  left join questions q on q.topic_id = t.id and q.difficulty = d.difficulty
  left join student_question_history h
    on h.student_id = p_student_id and h.question_id = q.id
  group by t.id, t.title, d.difficulty;
$$;
comment on function fn_student_topic_difficulty_progress is
  'Per-student pool-health check, one (topic, difficulty) per row. unattempted_count = 0 means this student has answered every published question in that bucket at least once — the next session there will be entirely Tier 3 repeats.';

-- ============================================================================
-- Row-level security (Supabase)
-- ----------------------------------------------------------------------------
-- IMPORTANT: this section assumes real Supabase Auth is wired in and that
-- profiles.auth_user_id is populated for every signed-in student (auth.uid()
-- matches it). While the app is still on browser-only accounts, do not
-- enable this section — the app currently reads/writes using a privileged
-- connection, and these policies would block anonymous access entirely.
-- Apply this block only once real sign-in ships.
-- ============================================================================

alter table student_question_history enable row level security;
alter table attempts                  enable row level security;
alter table test_sessions             enable row level security;
alter table session_topics            enable row level security;
alter table session_questions         enable row level security;
alter table battle_participants       enable row level security;
alter table battle_answers            enable row level security;

-- A student may read/write only their own rows.
create policy sqh_own_rows on student_question_history
  for all using (
    student_id in (select id from profiles where auth_user_id = auth.uid())
  );

create policy attempts_own_rows on attempts
  for all using (
    student_id in (select id from profiles where auth_user_id = auth.uid())
  );

create policy test_sessions_own_rows on test_sessions
  for all using (
    student_id in (select id from profiles where auth_user_id = auth.uid())
  );

create policy session_topics_own_rows on session_topics
  for all using (
    session_id in (
      select id from test_sessions
      where student_id in (select id from profiles where auth_user_id = auth.uid())
    )
  );

create policy session_questions_own_rows on session_questions
  for all using (
    session_id in (
      select id from test_sessions
      where student_id in (select id from profiles where auth_user_id = auth.uid())
    )
  );

-- Battle rows are visible/writable to any current participant of that battle.
create policy battle_participants_own_battle on battle_participants
  for all using (
    battle_id in (
      select battle_id from battle_participants bp
      join profiles p on p.id = bp.student_id
      where p.auth_user_id = auth.uid()
    )
  );

create policy battle_answers_own_battle on battle_answers
  for all using (
    battle_question_id in (
      select bq.id from battle_questions bq
      join battle_participants bp on bp.battle_id = bq.battle_id
      join profiles p on p.id = bp.student_id
      where p.auth_user_id = auth.uid()
    )
  );

-- questions / question_options: public read of published rows only. Never
-- join in correct_option_id or anything from question_answer_keys here.
alter table questions        enable row level security;
alter table question_options enable row level security;

create policy questions_public_read_published on questions
  for select using (status = 'published');

create policy question_options_public_read on question_options
  for select using (
    question_id in (select id from questions where status = 'published')
  );

-- question_answer_keys: deliberately NO policy is created here. With RLS
-- enabled and no policy, every role except a service-role connection is
-- denied — exactly what keeps correct answers server-only.
alter table question_answer_keys enable row level security;

-- ============================================================================
-- End of schema.sql
-- ============================================================================
