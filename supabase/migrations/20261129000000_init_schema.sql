-- NSCT Pulse Supabase Database Schema

-- 1. Student Profiles Table
create table if not exists public.student_profiles (
  user_id text primary key,
  full_name text not null,
  email text not null,
  phone_number text not null,
  university text not null,
  semester text not null,
  student_code text unique not null,
  created_at timestamptz default now()
);

-- 2. Test Attempts Table
create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  subject_name text not null,
  score_percent int not null,
  weighted_accuracy int not null,
  avg_pace_sec int not null,
  results jsonb not null,
  created_at timestamptz default now()
);

-- 3. Battle Rooms Table
create table if not exists public.battle_rooms (
  room_code text primary key,
  subject_name text not null,
  host_code text not null,
  host_name text not null,
  questions jsonb not null,
  status text default 'WAITING',
  opponent_code text,
  opponent_name text,
  opponent_uni text,
  host_score int default 0,
  opponent_score int default 0,
  host_current_index int default 0,
  opponent_current_index int default 0,
  host_answers jsonb default '{}'::jsonb,
  opponent_answers jsonb default '{}'::jsonb,
  host_finished boolean default false,
  opponent_finished boolean default false,
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

alter table public.battle_rooms
  add column if not exists opponent_code text,
  add column if not exists opponent_name text,
  add column if not exists opponent_uni text,
  add column if not exists host_score int default 0,
  add column if not exists opponent_score int default 0,
  add column if not exists host_current_index int default 0,
  add column if not exists opponent_current_index int default 0,
  add column if not exists host_answers jsonb default '{}'::jsonb,
  add column if not exists opponent_answers jsonb default '{}'::jsonb,
  add column if not exists host_finished boolean default false,
  add column if not exists opponent_finished boolean default false,
  add column if not exists updated_at timestamptz default now();

-- 4. Battle Invites Table
create table if not exists public.battle_invites (
  id uuid primary key default gen_random_uuid(),
  sender_code text not null,
  sender_name text not null,
  sender_uni text not null,
  receiver_code text not null,
  subject_name text not null,
  room_code text not null,
  status text default 'PENDING',
  created_at timestamptz default now()
);

-- Indices for rapid queries
create index if not exists idx_student_profiles_code on public.student_profiles (student_code);
create index if not exists idx_test_attempts_user on public.test_attempts (user_id);
create index if not exists idx_battle_invites_receiver on public.battle_invites (receiver_code, status);
create index if not exists idx_battle_rooms_code on public.battle_rooms (room_code);

-- Enable Row Level Security (RLS) with open policies for prototype demo
alter table public.student_profiles enable row level security;
alter table public.test_attempts enable row level security;
alter table public.battle_rooms enable row level security;
alter table public.battle_invites enable row level security;

-- Permissive policies for read/write in prototype
drop policy if exists "Allow all operations on student_profiles" on public.student_profiles;
create policy "Allow all operations on student_profiles" on public.student_profiles for all using (true) with check (true);

drop policy if exists "Allow all operations on test_attempts" on public.test_attempts;
create policy "Allow all operations on test_attempts" on public.test_attempts for all using (true) with check (true);

drop policy if exists "Allow all operations on battle_rooms" on public.battle_rooms;
create policy "Allow all operations on battle_rooms" on public.battle_rooms for all using (true) with check (true);

drop policy if exists "Allow all operations on battle_invites" on public.battle_invites;
create policy "Allow all operations on battle_invites" on public.battle_invites for all using (true) with check (true);

-- Enable Realtime (idempotent)
do $$
begin
  alter publication supabase_realtime add table public.battle_invites;
exception when duplicate_object then
  null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.battle_rooms;
exception when duplicate_object then
  null;
end $$;
