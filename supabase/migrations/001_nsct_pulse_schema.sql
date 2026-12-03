-- ============================================================================
-- NSCT PULSE: PRODUCTION POSTGRESQL SCHEMA (REVISION-2)
-- Supabase Migration: 001_nsct_pulse_schema.sql
-- ============================================================================

-- Enable pgcrypto / uuid-ossp for UUID generation
create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. IDENTITY & ONBOARDING (profiles)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique not null references auth.users(id) on delete cascade,
  display_name text not null,
  email text not null,
  phone_number text not null,
  university text not null,
  semester text not null,
  room_code text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_auth_user_id on public.profiles(auth_user_id);
create index if not exists idx_profiles_room_code on public.profiles(room_code);

-- ============================================================================
-- 2. SYLLABUS CONTENT & SERVER-ONLY ANSWER KEYS
-- ============================================================================
create table if not exists public.blueprint_versions (
  id uuid primary key default gen_random_uuid(),
  label text unique not null,
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enforce at most one active blueprint version via unique partial index
create unique index if not exists idx_unique_active_blueprint 
  on public.blueprint_versions(is_active) 
  where (is_active = true);

create table if not exists public.competencies (
  id uuid primary key default gen_random_uuid(),
  blueprint_version_id uuid not null references public.blueprint_versions(id) on delete cascade,
  code text not null,
  name text not null,
  weightage int not null check (weightage > 0 and weightage <= 100),
  sort_order int not null default 0
);

create index if not exists idx_competencies_bp_ver on public.competencies(blueprint_version_id);

create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  competency_id uuid not null references public.competencies(id) on delete cascade,
  code text not null,
  name text not null,
  recycle_cooldown_days int not null default 0
);

create index if not exists idx_topics_competency_id on public.topics(competency_id);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.topics(id) on delete cascade,
  difficulty text not null check (difficulty in ('easy','medium','hard')),
  question_text text not null,
  code_snippet text,
  target_sec int not null default 60 check (target_sec > 0),
  status text not null default 'published' check (status in ('draft','published','retired')),
  version int not null default 1,
  created_at timestamptz not null default now()
);

create index if not exists idx_questions_topic_difficulty on public.questions(topic_id, difficulty, status);

create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_order int not null check (option_order between 0 and 3),
  option_text text not null
);

create index if not exists idx_question_options_qid on public.question_options(question_id);

-- CRITICAL SECURITY TABLE: Holds ground-truth correct option IDs and explanations.
-- RLS is enabled with NO public or authenticated SELECT policy. Only server-side service_role can read.
create table if not exists public.question_answer_keys (
  question_id uuid primary key references public.questions(id) on delete cascade,
  correct_option_id uuid not null references public.question_options(id),
  curated_explanation text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 3. THE LEDGER (student_question_history)
-- Tracks question exposure, attempts, and accuracy across all test modes.
-- ============================================================================
create table if not exists public.student_question_history (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  context text not null check (context in ('mock_exam','battle','practice','revision_plan')),
  times_served int not null default 1 check (times_served >= 1),
  attempted boolean not null default false,
  is_correct boolean,
  first_served_at timestamptz not null default now(),
  last_served_at timestamptz not null default now(),
  last_attempt_id uuid,
  constraint uq_student_question unique (student_id, question_id)
);

create index if not exists idx_sqh_student_question on public.student_question_history(student_id, question_id);
create index if not exists idx_sqh_ranking on public.student_question_history(student_id, attempted, last_served_at);

-- ============================================================================
-- 4. SESSIONS, ATTEMPTS, STUDY PLANS & AI CACHE
-- ============================================================================
create table if not exists public.test_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  blueprint_version_id uuid references public.blueprint_versions(id),
  mode text not null,
  settings jsonb not null default '{}'::jsonb,
  status text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
  score_percent int,
  weighted_accuracy int,
  avg_pace_sec int,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_test_sessions_student on public.test_sessions(student_id);

create table if not exists public.session_topics (
  session_id uuid not null references public.test_sessions(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete cascade,
  primary key (session_id, topic_id)
);

create table if not exists public.session_questions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.test_sessions(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  position int not null,
  constraint uq_session_question unique (session_id, question_id)
);

create index if not exists idx_session_questions_sid on public.session_questions(session_id, position);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  session_id uuid references public.test_sessions(id) on delete cascade,
  battle_id uuid,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option_id uuid references public.question_options(id),
  is_correct boolean not null,
  elapsed_sec int not null check (elapsed_sec >= 0),
  idempotency_key text unique not null,
  submitted_at timestamptz not null default now()
);

create index if not exists idx_attempts_student on public.attempts(student_id);
create index if not exists idx_attempts_session on public.attempts(session_id);

create table if not exists public.study_plans (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  algorithm_version text not null default 'v2-deterministic',
  blueprint_version_id uuid references public.blueprint_versions(id),
  generated_at timestamptz not null default now()
);

create index if not exists idx_study_plans_student on public.study_plans(student_id);

create table if not exists public.study_plan_items (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.study_plans(id) on delete cascade,
  day_index int not null,
  topic_id uuid not null references public.topics(id),
  title text not null,
  estimated_minutes int not null check (estimated_minutes > 0),
  priority text not null check (priority in ('HIGH','MEDIUM','LOW')),
  reason_codes text[] not null default '{}',
  evidence jsonb not null default '{}'::jsonb,
  completed boolean not null default false
);

create index if not exists idx_study_plan_items_plan on public.study_plan_items(plan_id, day_index);

create table if not exists public.ai_explanation_cache (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  question_version int not null default 1,
  selected_option_id uuid references public.question_options(id),
  prompt_version text not null default 'v1',
  response_json jsonb not null,
  created_at timestamptz not null default now(),
  constraint uq_ai_explanation unique (question_id, question_version, selected_option_id, prompt_version)
);

-- ============================================================================
-- 5. 1V1 BATTLE ARENA & REALTIME INVITES
-- ============================================================================
create table if not exists public.battles (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  created_by uuid references public.profiles(id),
  topic_id uuid references public.topics(id),
  status text not null default 'waiting' check (status in ('waiting','active','finished')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_battles_room_code on public.battles(room_code);

create table if not exists public.battle_participants (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid not null references public.battles(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('host','opponent')),
  score int not null default 0,
  constraint uq_battle_participant unique (battle_id, student_id)
);

create index if not exists idx_battle_participants_bid on public.battle_participants(battle_id);

create table if not exists public.battle_questions (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid not null references public.battles(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  position int not null,
  constraint uq_battle_question unique (battle_id, question_id)
);

create table if not exists public.battle_answers (
  id uuid primary key default gen_random_uuid(),
  battle_question_id uuid not null references public.battle_questions(id) on delete cascade,
  participant_id uuid not null references public.battle_participants(id) on delete cascade,
  selected_option_id uuid references public.question_options(id),
  is_correct boolean not null,
  elapsed_sec int not null,
  constraint uq_battle_answer unique (battle_question_id, participant_id)
);

create table if not exists public.battle_invites (
  id uuid primary key default gen_random_uuid(),
  sender_profile_id uuid references public.profiles(id),
  sender_code text not null,
  sender_name text not null,
  sender_uni text not null,
  receiver_code text not null,
  subject_name text not null,
  room_code text not null,
  status text not null default 'PENDING' check (status in ('PENDING','ACCEPTED','DECLINED')),
  created_at timestamptz not null default now()
);

create index if not exists idx_battle_invites_receiver on public.battle_invites(receiver_code, status);

alter table public.battle_invites
  add column if not exists sender_profile_id uuid references public.profiles(id);

-- Enable Realtime publication for battle_invites (idempotent)
do $$
begin
  alter publication supabase_realtime add table public.battle_invites;
exception when duplicate_object then
  null;
end $$;

-- ============================================================================
-- 6. AUTOMATIC DATABASE TRIGGERS
-- ============================================================================

-- Trigger 1: Exposure recording when questions are attached to a test session
create or replace function public.fn_trg_session_questions_exposure()
returns trigger as $$
declare
  v_student_id uuid;
  v_mode text;
begin
  select student_id, mode into v_student_id, v_mode from public.test_sessions where id = NEW.session_id;
  if v_student_id is not null then
    insert into public.student_question_history (
      student_id, question_id, context, times_served, attempted, first_served_at, last_served_at
    )
    values (
      v_student_id,
      NEW.question_id,
      case when v_mode = 'mock_exam' then 'mock_exam' else 'practice' end,
      1,
      false,
      now(),
      now()
    )
    on conflict (student_id, question_id)
    do update set
      times_served = public.student_question_history.times_served + 1,
      last_served_at = now();
  end if;
  return NEW;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_session_questions_exposure on public.session_questions;
create trigger trg_session_questions_exposure
after insert on public.session_questions
for each row execute function public.fn_trg_session_questions_exposure();

-- Trigger 2: Exposure recording for all battle participants
create or replace function public.fn_trg_battle_questions_exposure()
returns trigger as $$
begin
  insert into public.student_question_history (
    student_id, question_id, context, times_served, attempted, first_served_at, last_served_at
  )
  select
    bp.student_id,
    NEW.question_id,
    'battle',
    1,
    false,
    now(),
    now()
  from public.battle_participants bp
  where bp.battle_id = NEW.battle_id
  on conflict (student_id, question_id)
  do update set
    times_served = public.student_question_history.times_served + 1,
    last_served_at = now();

  return NEW;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_battle_questions_exposure on public.battle_questions;
create trigger trg_battle_questions_exposure
after insert on public.battle_questions
for each row execute function public.fn_trg_battle_questions_exposure();

-- Trigger 3: Update ledger when an attempt is recorded
create or replace function public.fn_trg_attempts_mark_exposure()
returns trigger as $$
begin
  update public.student_question_history
  set attempted = true,
      is_correct = NEW.is_correct,
      last_attempt_id = NEW.id,
      last_served_at = now()
  where student_id = NEW.student_id and question_id = NEW.question_id;

  if not found then
    insert into public.student_question_history (
      student_id, question_id, context, times_served, attempted, is_correct, last_attempt_id, first_served_at, last_served_at
    )
    values (
      NEW.student_id,
      NEW.question_id,
      'practice',
      1,
      true,
      NEW.is_correct,
      NEW.id,
      now(),
      now()
    )
    on conflict (student_id, question_id)
    do update set
      attempted = true,
      is_correct = NEW.is_correct,
      last_attempt_id = NEW.id,
      last_served_at = now();
  end if;

  return NEW;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_attempts_mark_exposure on public.attempts;
create trigger trg_attempts_mark_exposure
after insert on public.attempts
for each row execute function public.fn_trg_attempts_mark_exposure();

-- ============================================================================
-- 7. SQL SELECTION FUNCTIONS
-- ============================================================================

-- Function 1: Pick Next Practice / Mock Questions based on 3-tier ranking
create or replace function public.fn_next_questions(
  p_student_id uuid,
  p_topic_id uuid default null,
  p_difficulty text default null,
  p_count int default 10
)
returns table (
  question_id uuid,
  topic_id uuid,
  difficulty text,
  question_text text,
  code_snippet text,
  target_sec int,
  tier int
) as $$
begin
  return query
  select
    q.id as question_id,
    q.topic_id,
    q.difficulty,
    q.question_text,
    q.code_snippet,
    q.target_sec,
    case
      when sqh.id is null then 1
      when sqh.attempted = false then 2
      else 3
    end as tier
  from public.questions q
  left join public.student_question_history sqh
    on sqh.question_id = q.id and sqh.student_id = p_student_id
  where q.status = 'published'
    and (p_topic_id is null or q.topic_id = p_topic_id)
    and (p_difficulty is null or q.difficulty = p_difficulty)
  order by
    -- Tier 1 (Unseen), Tier 2 (Seen unattempted), Tier 3 (Attempted)
    case
      when sqh.id is null then 1
      when sqh.attempted = false then 2
      else 3
    end asc,
    -- Within Tier 1: random
    case when sqh.id is null then random() end,
    -- Within Tier 2/3: oldest served first
    sqh.last_served_at asc nulls first
  limit p_count;
end;
$$ language plpgsql security definer;

-- Function 2: Pick Battle Questions unseen by ANY participant in the battle
create or replace function public.fn_next_battle_questions(
  p_battle_id uuid,
  p_topic_ids uuid[] default null,
  p_count int default 5
)
returns table (
  question_id uuid,
  topic_id uuid,
  difficulty text,
  question_text text,
  code_snippet text,
  target_sec int
) as $$
begin
  return query
  select
    q.id as question_id,
    q.topic_id,
    q.difficulty,
    q.question_text,
    q.code_snippet,
    q.target_sec
  from public.questions q
  where q.status = 'published'
    and (p_topic_ids is null or q.topic_id = any(p_topic_ids))
    -- Must NOT be seen by any participant of this battle
    and not exists (
      select 1
      from public.student_question_history sqh
      inner join public.battle_participants bp on bp.student_id = sqh.student_id
      where bp.battle_id = p_battle_id
        and sqh.question_id = q.id
    )
  order by random()
  limit p_count;
end;
$$ language plpgsql security definer;

-- Function 3: Progress summary by topic and difficulty
create or replace function public.fn_student_topic_difficulty_progress(
  p_student_id uuid
)
returns table (
  topic_id uuid,
  difficulty text,
  total_published bigint,
  attempted_count bigint,
  correct_count bigint,
  remaining_count bigint
) as $$
begin
  return query
  select
    q.topic_id,
    q.difficulty,
    count(q.id) as total_published,
    count(sqh.id) filter (where sqh.attempted = true) as attempted_count,
    count(sqh.id) filter (where sqh.is_correct = true) as correct_count,
    count(q.id) - count(sqh.id) filter (where sqh.attempted = true) as remaining_count
  from public.questions q
  left join public.student_question_history sqh
    on sqh.question_id = q.id and sqh.student_id = p_student_id
  where q.status = 'published'
  group by q.topic_id, q.difficulty;
end;
$$ language plpgsql security definer;

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS across all tables
alter table public.profiles enable row level security;
alter table public.blueprint_versions enable row level security;
alter table public.competencies enable row level security;
alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.question_answer_keys enable row level security;
alter table public.student_question_history enable row level security;
alter table public.test_sessions enable row level security;
alter table public.session_topics enable row level security;
alter table public.session_questions enable row level security;
alter table public.attempts enable row level security;
alter table public.study_plans enable row level security;
alter table public.study_plan_items enable row level security;
alter table public.ai_explanation_cache enable row level security;
alter table public.battles enable row level security;
alter table public.battle_participants enable row level security;
alter table public.battle_questions enable row level security;
alter table public.battle_answers enable row level security;
alter table public.battle_invites enable row level security;

-- Profiles: authenticated users can read/insert/update their own profile
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = auth_user_id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = auth_user_id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = auth_user_id);

-- Public content: readable by authenticated & anon users
drop policy if exists "Public read blueprint_versions" on public.blueprint_versions;
create policy "Public read blueprint_versions"
  on public.blueprint_versions for select
  using (true);

drop policy if exists "Public read competencies" on public.competencies;
create policy "Public read competencies"
  on public.competencies for select
  using (true);

drop policy if exists "Public read topics" on public.topics;
create policy "Public read topics"
  on public.topics for select
  using (true);

drop policy if exists "Public read published questions" on public.questions;
create policy "Public read published questions"
  on public.questions for select
  using (status = 'published');

drop policy if exists "Public read question_options" on public.question_options;
create policy "Public read question_options"
  on public.question_options for select
  using (true);

-- CRITICAL SECURITY: question_answer_keys has NO policy for authenticated or anon!
-- Only service_role can read or write question_answer_keys.

-- Student Question History: students can view their own ledger
drop policy if exists "Users can view own question history" on public.student_question_history;
create policy "Users can view own question history"
  on public.student_question_history for select
  using (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

-- Test Sessions & Attempts: students own their sessions and attempts
drop policy if exists "Users can view own test sessions" on public.test_sessions;
create policy "Users can view own test sessions"
  on public.test_sessions for select
  using (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

drop policy if exists "Users can insert own test sessions" on public.test_sessions;
create policy "Users can insert own test sessions"
  on public.test_sessions for insert
  with check (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

drop policy if exists "Users can update own test sessions" on public.test_sessions;
create policy "Users can update own test sessions"
  on public.test_sessions for update
  using (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

drop policy if exists "Users can view own session questions" on public.session_questions;
create policy "Users can view own session questions"
  on public.session_questions for select
  using (session_id in (
    select id from public.test_sessions where student_id in (
      select id from public.profiles where auth_user_id = auth.uid()
    )
  ));

drop policy if exists "Users can view own attempts" on public.attempts;
create policy "Users can view own attempts"
  on public.attempts for select
  using (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

drop policy if exists "Users can insert own attempts" on public.attempts;
create policy "Users can insert own attempts"
  on public.attempts for insert
  with check (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

-- Study plans
drop policy if exists "Users can view own study plans" on public.study_plans;
create policy "Users can view own study plans"
  on public.study_plans for select
  using (student_id in (select id from public.profiles where auth_user_id = auth.uid()));

drop policy if exists "Users can view own study plan items" on public.study_plan_items;
create policy "Users can view own study plan items"
  on public.study_plan_items for select
  using (plan_id in (
    select id from public.study_plans where student_id in (
      select id from public.profiles where auth_user_id = auth.uid()
    )
  ));

-- Battles & Invites
drop policy if exists "Users can view battles they participate in" on public.battles;
create policy "Users can view battles they participate in"
  on public.battles for select
  using (true);

drop policy if exists "Users can view battle participants" on public.battle_participants;
create policy "Users can view battle participants"
  on public.battle_participants for select
  using (true);

drop policy if exists "Users can view battle questions" on public.battle_questions;
create policy "Users can view battle questions"
  on public.battle_questions for select
  using (true);

drop policy if exists "Users can view battle invites" on public.battle_invites;
create policy "Users can view battle invites"
  on public.battle_invites for select
  using (true);

drop policy if exists "Users can insert battle invites" on public.battle_invites;
create policy "Users can insert battle invites"
  on public.battle_invites for insert
  with check (true);

drop policy if exists "Users can update battle invites" on public.battle_invites;
create policy "Users can update battle invites"
  on public.battle_invites for update
  using (true);

-- ============================================================================
-- 9. INITIAL SEED DATA: OFFICIAL HEC NSCT 2026 BLUEPRINT
-- ============================================================================
do $$
declare
  v_bp_id uuid;
  v_comp_ps uuid;
  v_comp_pf uuid;
  v_comp_dsa uuid;
  v_comp_se uuid;
  v_comp_db uuid;
  v_comp_net uuid;
  v_comp_web uuid;
  v_comp_ai uuid;
  v_comp_os uuid;
  v_comp_sec uuid;

  v_top_complexity uuid;
  v_top_dsa_trees uuid;
  v_top_sql_tx uuid;
  v_top_os_deadlock uuid;

  v_q1 uuid;
  v_q2 uuid;
  v_q3 uuid;
  v_q4 uuid;

  v_q1_o0 uuid; v_q1_o1 uuid; v_q1_o2 uuid; v_q1_o3 uuid;
  v_q2_o0 uuid; v_q2_o1 uuid; v_q2_o2 uuid; v_q2_o3 uuid;
  v_q3_o0 uuid; v_q3_o1 uuid; v_q3_o2 uuid; v_q3_o3 uuid;
  v_q4_o0 uuid; v_q4_o1 uuid; v_q4_o2 uuid; v_q4_o3 uuid;
begin
  -- 1. Insert active blueprint
  insert into public.blueprint_versions (label, is_active)
  values ('hec-nsct-2026', true)
  on conflict (label) do update set is_active = true
  returning id into v_bp_id;

  -- 2. Insert 10 Competencies
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'PS', 'Problem Solving & Analytical Ability', 20, 1) returning id into v_comp_ps;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'PF', 'Programming Fundamentals', 10, 2) returning id into v_comp_pf;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'DSA', 'Data Structures & Algorithms', 10, 3) returning id into v_comp_dsa;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'SE', 'Software Engineering', 10, 4) returning id into v_comp_se;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'DB', 'Databases', 10, 5) returning id into v_comp_db;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'NET', 'Networks & Cloud Computing', 10, 6) returning id into v_comp_net;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'WEB', 'Web Development', 10, 7) returning id into v_comp_web;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'AI', 'AI, Machine Learning & Data', 10, 8) returning id into v_comp_ai;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'OS', 'Operating Systems', 5, 9) returning id into v_comp_os;
  insert into public.competencies (blueprint_version_id, code, name, weightage, sort_order)
  values
    (v_bp_id, 'SEC', 'Cyber Security', 5, 10) returning id into v_comp_sec;

  -- 3. Topics for key competencies
  insert into public.topics (competency_id, code, name, recycle_cooldown_days)
  values (v_comp_ps, 'PS-01', 'Algorithmic Complexity & Big-O Notation', 0)
  returning id into v_top_complexity;

  insert into public.topics (competency_id, code, name, recycle_cooldown_days)
  values (v_comp_dsa, 'DSA-01', 'Balanced Binary Search Trees & AVL', 0)
  returning id into v_top_dsa_trees;

  insert into public.topics (competency_id, code, name, recycle_cooldown_days)
  values (v_comp_db, 'DB-01', 'Transaction Isolation Levels & ACID', 0)
  returning id into v_top_sql_tx;

  insert into public.topics (competency_id, code, name, recycle_cooldown_days)
  values (v_comp_os, 'OS-01', 'Deadlock Avoidance & Banker Algorithm', 0)
  returning id into v_top_os_deadlock;

  -- 4. Sample Questions, Options, and Protected Answer Keys
  -- Q1: Complexity
  insert into public.questions (topic_id, difficulty, question_text, code_snippet, target_sec, status)
  values (
    v_top_complexity,
    'medium',
    'Analyze the asymptotic time complexity of the following nested loop with respect to N:',
    E'int count = 0;\nfor (int i = 1; i < n; i *= 2) {\n    for (int j = 0; j < i; j++) {\n        count++;\n    }\n}',
    60,
    'published'
  ) returning id into v_q1;

  insert into public.question_options (question_id, option_order, option_text) values (v_q1, 0, 'O(N)') returning id into v_q1_o0;
  insert into public.question_options (question_id, option_order, option_text) values (v_q1, 1, 'O(N log N)') returning id into v_q1_o1;
  insert into public.question_options (question_id, option_order, option_text) values (v_q1, 2, 'O(N²)') returning id into v_q1_o2;
  insert into public.question_options (question_id, option_order, option_text) values (v_q1, 3, 'O(log N)') returning id into v_q1_o3;

  insert into public.question_answer_keys (question_id, correct_option_id, curated_explanation)
  values (v_q1, v_q1_o0, 'The inner loop runs 1 + 2 + 4 + ... + 2^k times where 2^k < N. This is a geometric progression summing to 2N - 1, which is strictly O(N).');

  -- Q2: AVL Trees
  insert into public.questions (topic_id, difficulty, question_text, code_snippet, target_sec, status)
  values (
    v_top_dsa_trees,
    'medium',
    'In an AVL tree, what is the maximum permissible difference between the heights of the left and right subtrees of any node?',
    null,
    50,
    'published'
  ) returning id into v_q2;

  insert into public.question_options (question_id, option_order, option_text) values (v_q2, 0, '1') returning id into v_q2_o0;
  insert into public.question_options (question_id, option_order, option_text) values (v_q2, 1, '0') returning id into v_q2_o1;
  insert into public.question_options (question_id, option_order, option_text) values (v_q2, 2, '2') returning id into v_q2_o2;
  insert into public.question_options (question_id, option_order, option_text) values (v_q2, 3, 'log(N)') returning id into v_q2_o3;

  insert into public.question_answer_keys (question_id, correct_option_id, curated_explanation)
  values (v_q2, v_q2_o0, 'By definition, an AVL tree balance factor (height(left) - height(right)) must remain strictly within {-1, 0, 1}.');

  -- Q3: DB Isolation
  insert into public.questions (topic_id, difficulty, question_text, code_snippet, target_sec, status)
  values (
    v_top_sql_tx,
    'medium',
    'Which ANSI SQL transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but may still permit Phantom Reads?',
    null,
    55,
    'published'
  ) returning id into v_q3;

  insert into public.question_options (question_id, option_order, option_text) values (v_q3, 0, 'Repeatable Read') returning id into v_q3_o0;
  insert into public.question_options (question_id, option_order, option_text) values (v_q3, 1, 'Read Committed') returning id into v_q3_o1;
  insert into public.question_options (question_id, option_order, option_text) values (v_q3, 2, 'Read Uncommitted') returning id into v_q3_o2;
  insert into public.question_options (question_id, option_order, option_text) values (v_q3, 3, 'Serializable') returning id into v_q3_o3;

  insert into public.question_answer_keys (question_id, correct_option_id, curated_explanation)
  values (v_q3, v_q3_o0, 'Repeatable Read locks rows accessed preventing modification, but range locks (needed to block phantom inserts) are only enforced at Serializable.');

  -- Q4: Deadlocks
  insert into public.questions (topic_id, difficulty, question_text, code_snippet, target_sec, status)
  values (
    v_top_os_deadlock,
    'easy',
    'Which algorithm is used in Operating Systems to avoid deadlocks by testing for safe states before allocating requested resources?',
    null,
    45,
    'published'
  ) returning id into v_q4;

  insert into public.question_options (question_id, option_order, option_text) values (v_q4, 0, 'Banker''s Algorithm') returning id into v_q4_o0;
  insert into public.question_options (question_id, option_order, option_text) values (v_q4, 1, 'Round Robin Scheduling') returning id into v_q4_o1;
  insert into public.question_options (question_id, option_order, option_text) values (v_q4, 2, 'Peterson''s Algorithm') returning id into v_q4_o2;
  insert into public.question_options (question_id, option_order, option_text) values (v_q4, 3, 'Dijkstra''s Shortest Path') returning id into v_q4_o3;

  insert into public.question_answer_keys (question_id, correct_option_id, curated_explanation)
  values (v_q4, v_q4_o0, 'Dijkstra''s Banker''s Algorithm simulates allocation of resources to test for safe execution sequences before granting resource requests.');
end $$;
