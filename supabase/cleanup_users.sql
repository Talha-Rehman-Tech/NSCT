-- =============================================================================
-- NSCT Pulse — Clean All Demo & Existing User Data
-- Preserves the entire question bank & answers:
--   - blueprint_versions
--   - competencies
--   - topics
--   - questions
--   - question_options
--   - question_answer_keys
--   - ai_explanation_cache
-- =============================================================================

BEGIN;

-- 1. Clear all user activity, battle, session, study-plan, and profile tables in public schema
DO $$
DECLARE
  tbl text;
  user_tables text[] := ARRAY[
    'public.battle_answers',
    'public.battle_questions',
    'public.battle_participants',
    'public.battle_invites',
    'public.battle_rooms',
    'public.battles',
    'public.study_plan_items',
    'public.study_plans',
    'public.attempts',
    'public.session_questions',
    'public.session_topics',
    'public.test_sessions',
    'public.test_attempts',
    'public.student_question_history',
    'public.student_profiles',
    'public.profiles'
  ];
BEGIN
  FOREACH tbl IN ARRAY user_tables LOOP
    IF to_regclass(tbl) IS NOT NULL THEN
      EXECUTE format('TRUNCATE TABLE %s RESTART IDENTITY CASCADE;', tbl);
    END IF;
  END LOOP;
END $$;

-- 2. Clear Supabase Auth user accounts, sessions, tokens, and audit logs
DELETE FROM auth.sessions;
DELETE FROM auth.refresh_tokens;
DELETE FROM auth.identities;
DELETE FROM auth.mfa_factors;
DELETE FROM auth.one_time_tokens;
DELETE FROM auth.flow_state;
DELETE FROM auth.audit_log_entries;
DELETE FROM auth.users;

COMMIT;
