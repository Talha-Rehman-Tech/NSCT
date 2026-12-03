INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  confirmation_token,
  recovery_token,
  email_change_token_new,
  email_change,
  email_change_token_current,
  phone_change,
  phone_change_token,
  reauthentication_token,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  role,
  aud
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  '00000000-0000-0000-0000-000000000000',
  'talha.demo@cui.edu.pk',
  '$2a$10$abcdefghijklmnopqrstuu',
  now(),
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Talha Rehman"}',
  now(),
  now(),
  'authenticated',
  'authenticated'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO profiles (
  id,
  auth_user_id,
  display_name,
  email,
  phone_number,
  university,
  semester,
  room_code,
  created_at
) VALUES (
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000000',
  'Talha Rehman',
  'talha.demo@cui.edu.pk',
  '+92 300 1234567',
  'COMSATS University Islamabad',
  '7th Semester',
  'CUI-2026',
  now()
) ON CONFLICT (id) DO NOTHING;

INSERT INTO profiles (
  auth_user_id,
  display_name,
  email,
  phone_number,
  university,
  semester,
  room_code,
  created_at
) VALUES (
  '00d4c76e-e1d6-4107-a804-83cf4864a427',
  'Talha Rehman',
  'talharehman2567@gmail.com',
  '+92 300 1234567',
  'COMSATS University Islamabad',
  '7th Semester',
  'CUI-4829',
  now()
) ON CONFLICT (auth_user_id) DO NOTHING;
