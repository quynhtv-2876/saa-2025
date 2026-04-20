-- =============================================================================
-- Seed data for local development
-- =============================================================================

-- Create test users in auth.users (triggers profile creation)
INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_user_meta_data, created_at, updated_at)
VALUES
  ('a1000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'nguyen.a@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Nguyen Van A","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=nguyen-a"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'tran.b@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Tran Thi B","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=tran-b"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'le.c@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Le Minh C","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=le-c"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'pham.d@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Pham Duc D","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=pham-d"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'hoang.e@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Hoang E","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=hoang-e"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'vu.f@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Vu Thi F","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=vu-f"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'do.g@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Do Van G","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=do-g"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'bui.h@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Bui H","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=bui-h"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000009', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'ngo.i@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Ngo I","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=ngo-i"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'dang.k@sun-asterisk.com', crypt('password', gen_salt('bf')), now(), '{"full_name":"Dang K","avatar_url":"https://api.dicebear.com/7.x/avataaars/svg?seed=dang-k"}', now(), now())
ON CONFLICT (id) DO NOTHING;

-- Create departments
INSERT INTO departments (name, slug) VALUES
  ('Engineering', 'engineering'),
  ('Product', 'product'),
  ('Design', 'design'),
  ('QA', 'qa'),
  ('HR', 'hr'),
  ('Marketing', 'marketing'),
  ('Sales', 'sales'),
  ('Finance', 'finance')
ON CONFLICT (slug) DO NOTHING;

-- Assign departments to profiles
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'product') WHERE id = 'a1000000-0000-0000-0000-000000000001';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'engineering') WHERE id = 'a1000000-0000-0000-0000-000000000002';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'design') WHERE id = 'a1000000-0000-0000-0000-000000000003';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'qa') WHERE id = 'a1000000-0000-0000-0000-000000000004';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'hr') WHERE id = 'a1000000-0000-0000-0000-000000000005';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'marketing') WHERE id = 'a1000000-0000-0000-0000-000000000006';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'engineering') WHERE id = 'a1000000-0000-0000-0000-000000000007';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'engineering') WHERE id = 'a1000000-0000-0000-0000-000000000008';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'engineering') WHERE id = 'a1000000-0000-0000-0000-000000000009';
UPDATE profiles SET department_id = (SELECT id FROM departments WHERE slug = 'sales') WHERE id = 'a1000000-0000-0000-0000-000000000010';

-- Seed some kudos for the feed
INSERT INTO kudos (id, sender_id, content, category, visibility, is_highlighted) VALUES
  (1, 'a1000000-0000-0000-0000-000000000001', 'Cảm ơn bạn đã hỗ trợ mình hoàn thành dự án đúng hạn. Tinh thần làm việc của bạn rất tuyệt vời!', 'idol_gio_tre', 'public', true),
  (2, 'a1000000-0000-0000-0000-000000000003', 'Anh D là người mentor tuyệt vời nhất mà mình từng gặp! Cảm ơn anh đã chỉ dẫn mình từ những ngày đầu.', 'mentor_tot_nhat', 'public', true),
  (3, 'a1000000-0000-0000-0000-000000000005', 'Chúc mừng chị F đã đạt giải nhân viên xuất sắc quý 4! Những đóng góp của chị thật sự ấn tượng.', 'dong_gop_noi_bat', 'public', true)
ON CONFLICT DO NOTHING;

INSERT INTO kudo_recipients (kudo_id, recipient_id) VALUES
  (1, 'a1000000-0000-0000-0000-000000000002'),
  (2, 'a1000000-0000-0000-0000-000000000004'),
  (3, 'a1000000-0000-0000-0000-000000000006')
ON CONFLICT DO NOTHING;

INSERT INTO kudo_hashtags (kudo_id, hashtag_id) VALUES
  (1, 1), (1, 2),
  (2, 4), (2, 5),
  (3, 3), (3, 1)
ON CONFLICT DO NOTHING;

-- Sync BIGSERIAL sequences with explicit IDs inserted above
SELECT setval('kudos_id_seq', COALESCE((SELECT MAX(id) FROM kudos), 0));
SELECT setval('departments_id_seq', COALESCE((SELECT MAX(id) FROM departments), 0));
SELECT setval('kudo_recipients_id_seq', COALESCE((SELECT MAX(id) FROM kudo_recipients), 0));
SELECT setval('kudo_hashtags_id_seq', COALESCE((SELECT MAX(id) FROM kudo_hashtags), 0));
