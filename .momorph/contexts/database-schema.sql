-- =============================================================================
-- SAA 2025 — Database Schema
-- Supabase (PostgreSQL) with Row Level Security
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. DEPARTMENTS
-- ---------------------------------------------------------------------------
CREATE TABLE departments (
    id          BIGSERIAL PRIMARY KEY,
    name        TEXT NOT NULL UNIQUE,
    slug        TEXT NOT NULL UNIQUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at  TIMESTAMPTZ
);

CREATE INDEX idx_departments_slug ON departments (slug);

-- ---------------------------------------------------------------------------
-- 2. PROFILES (extends auth.users)
-- ---------------------------------------------------------------------------
CREATE TABLE profiles (
    id              UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
    full_name       TEXT NOT NULL DEFAULT '',
    avatar_url      TEXT,
    department_id   BIGINT REFERENCES departments (id) ON DELETE SET NULL,
    role            TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at      TIMESTAMPTZ
);

CREATE INDEX idx_profiles_department_id ON profiles (department_id);
CREATE INDEX idx_profiles_role ON profiles (role);

-- Auto-create profile on new auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name', ''),
        COALESCE(NEW.raw_user_meta_data ->> 'avatar_url', NEW.raw_user_meta_data ->> 'picture', '')
    );
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 3. HASHTAGS
-- ---------------------------------------------------------------------------
CREATE TABLE hashtags (
    id          BIGSERIAL PRIMARY KEY,
    name        TEXT NOT NULL UNIQUE,        -- e.g. 'Dedicated'
    slug        TEXT NOT NULL UNIQUE,        -- e.g. 'dedicated'
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at  TIMESTAMPTZ
);

CREATE INDEX idx_hashtags_slug ON hashtags (slug);

-- ---------------------------------------------------------------------------
-- 4. KUDOS
-- ---------------------------------------------------------------------------
CREATE TABLE kudos (
    id              BIGSERIAL PRIMARY KEY,
    sender_id       UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
    content         TEXT NOT NULL CHECK (char_length(content) > 0),
    category        TEXT NOT NULL DEFAULT 'general'
                        CHECK (category IN ('general', 'idol_gio_tre', 'nguoi_truyen_cam_hung', 'tan_binh_xuat_sac', 'mentor_tot_nhat', 'doi_nhom_xuat_sac', 'dong_gop_noi_bat')),
    visibility      TEXT NOT NULL DEFAULT 'public'
                        CHECK (visibility IN ('public', 'anonymous')),
    is_highlighted  BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at      TIMESTAMPTZ
);

CREATE INDEX idx_kudos_sender_id ON kudos (sender_id);
CREATE INDEX idx_kudos_created_at ON kudos (created_at DESC);
CREATE INDEX idx_kudos_category ON kudos (category);
CREATE INDEX idx_kudos_is_highlighted ON kudos (is_highlighted) WHERE is_highlighted = TRUE;
-- Composite index for feed query (filter + sort)
CREATE INDEX idx_kudos_visibility_created ON kudos (visibility, created_at DESC) WHERE deleted_at IS NULL;

-- ---------------------------------------------------------------------------
-- 5. KUDO_RECIPIENTS (many-to-many: kudos <-> profiles)
-- ---------------------------------------------------------------------------
CREATE TABLE kudo_recipients (
    id              BIGSERIAL PRIMARY KEY,
    kudo_id         BIGINT NOT NULL REFERENCES kudos (id) ON DELETE CASCADE,
    recipient_id    UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (kudo_id, recipient_id)
);

CREATE INDEX idx_kudo_recipients_kudo_id ON kudo_recipients (kudo_id);
CREATE INDEX idx_kudo_recipients_recipient_id ON kudo_recipients (recipient_id);

-- ---------------------------------------------------------------------------
-- 6. KUDO_HASHTAGS (many-to-many: kudos <-> hashtags)
-- ---------------------------------------------------------------------------
CREATE TABLE kudo_hashtags (
    id          BIGSERIAL PRIMARY KEY,
    kudo_id     BIGINT NOT NULL REFERENCES kudos (id) ON DELETE CASCADE,
    hashtag_id  BIGINT NOT NULL REFERENCES hashtags (id) ON DELETE CASCADE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (kudo_id, hashtag_id)
);

CREATE INDEX idx_kudo_hashtags_kudo_id ON kudo_hashtags (kudo_id);
CREATE INDEX idx_kudo_hashtags_hashtag_id ON kudo_hashtags (hashtag_id);

-- ---------------------------------------------------------------------------
-- 7. KUDO_LIKES
-- ---------------------------------------------------------------------------
CREATE TABLE kudo_likes (
    id          BIGSERIAL PRIMARY KEY,
    kudo_id     BIGINT NOT NULL REFERENCES kudos (id) ON DELETE CASCADE,
    user_id     UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (kudo_id, user_id)
);

CREATE INDEX idx_kudo_likes_kudo_id ON kudo_likes (kudo_id);
CREATE INDEX idx_kudo_likes_user_id ON kudo_likes (user_id);

-- ---------------------------------------------------------------------------
-- 8. SECRET_BOX_REWARDS
-- ---------------------------------------------------------------------------
CREATE TABLE secret_box_rewards (
    id          BIGSERIAL PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT,
    image_url   TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at  TIMESTAMPTZ
);

-- ---------------------------------------------------------------------------
-- 9. SECRET_BOXES
-- ---------------------------------------------------------------------------
CREATE TABLE secret_boxes (
    id          BIGSERIAL PRIMARY KEY,
    user_id     UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
    reward_id   BIGINT REFERENCES secret_box_rewards (id) ON DELETE SET NULL,
    opened_at   TIMESTAMPTZ,                -- NULL = unopened
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_secret_boxes_user_id ON secret_boxes (user_id);
CREATE INDEX idx_secret_boxes_reward_id ON secret_boxes (reward_id);
CREATE INDEX idx_secret_boxes_opened_at ON secret_boxes (opened_at DESC NULLS LAST) WHERE opened_at IS NOT NULL;
-- Composite index for "10 recent gift recipients" query
CREATE INDEX idx_secret_boxes_user_opened ON secret_boxes (user_id, opened_at DESC);

-- =============================================================================
-- VIEWS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- kudo_stats: Per-user aggregated statistics for the sidebar
-- ---------------------------------------------------------------------------
CREATE OR REPLACE VIEW kudo_stats AS
SELECT
    p.id                                                         AS user_id,
    COALESCE(sent.cnt, 0)                                        AS kudos_sent,
    COALESCE(received.cnt, 0)                                    AS kudos_received,
    COALESCE(hearts.cnt, 0)                                      AS hearts_received,
    COALESCE(boxes_opened.cnt, 0)                                AS secret_boxes_opened,
    COALESCE(boxes_pending.cnt, 0)                               AS secret_boxes_pending
FROM profiles p
LEFT JOIN LATERAL (
    SELECT COUNT(*)::INT AS cnt FROM kudos WHERE sender_id = p.id AND deleted_at IS NULL
) sent ON TRUE
LEFT JOIN LATERAL (
    SELECT COUNT(*)::INT AS cnt FROM kudo_recipients kr
    JOIN kudos k ON k.id = kr.kudo_id
    WHERE kr.recipient_id = p.id AND k.deleted_at IS NULL
) received ON TRUE
LEFT JOIN LATERAL (
    SELECT COUNT(*)::INT AS cnt FROM kudo_likes kl
    JOIN kudo_recipients kr ON kr.kudo_id = kl.kudo_id
    WHERE kr.recipient_id = p.id
) hearts ON TRUE
LEFT JOIN LATERAL (
    SELECT COUNT(*)::INT AS cnt FROM secret_boxes WHERE user_id = p.id AND opened_at IS NOT NULL
) boxes_opened ON TRUE
LEFT JOIN LATERAL (
    SELECT COUNT(*)::INT AS cnt FROM secret_boxes WHERE user_id = p.id AND opened_at IS NULL
) boxes_pending ON TRUE;

-- ---------------------------------------------------------------------------
-- kudo_with_details: Denormalized view for feed & highlight queries
-- ---------------------------------------------------------------------------
CREATE OR REPLACE VIEW kudo_with_details AS
SELECT
    k.id,
    k.content,
    k.category,
    k.visibility,
    k.is_highlighted,
    k.created_at,
    -- Sender
    k.sender_id,
    sp.full_name                                                  AS sender_name,
    sp.avatar_url                                                 AS sender_avatar,
    sd.name                                                       AS sender_department,
    -- Recipients (aggregated JSON array)
    COALESCE(
        (SELECT json_agg(json_build_object(
            'id', rp.id,
            'full_name', rp.full_name,
            'avatar_url', rp.avatar_url,
            'department', rd.name
        ))
        FROM kudo_recipients kr
        JOIN profiles rp ON rp.id = kr.recipient_id
        LEFT JOIN departments rd ON rd.id = rp.department_id
        WHERE kr.kudo_id = k.id),
        '[]'::json
    )                                                             AS recipients,
    -- Hashtags (aggregated JSON array)
    COALESCE(
        (SELECT json_agg(json_build_object(
            'id', h.id,
            'name', h.name,
            'slug', h.slug
        ))
        FROM kudo_hashtags kh
        JOIN hashtags h ON h.id = kh.hashtag_id
        WHERE kh.kudo_id = k.id),
        '[]'::json
    )                                                             AS hashtags,
    -- Like count
    (SELECT COUNT(*) FROM kudo_likes kl WHERE kl.kudo_id = k.id) AS like_count
FROM kudos k
JOIN profiles sp ON sp.id = k.sender_id
LEFT JOIN departments sd ON sd.id = sp.department_id
WHERE k.deleted_at IS NULL;

-- =============================================================================
-- ROW LEVEL SECURITY
-- =============================================================================

-- Enable RLS on all tables
ALTER TABLE departments       ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE hashtags          ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudos             ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudo_recipients   ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudo_hashtags     ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudo_likes        ENABLE ROW LEVEL SECURITY;
ALTER TABLE secret_box_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE secret_boxes      ENABLE ROW LEVEL SECURITY;

-- -------------------------
-- DEPARTMENTS — read-only for all authenticated users
-- -------------------------
CREATE POLICY "departments: anyone can read"
    ON departments FOR SELECT
    TO authenticated
    USING (deleted_at IS NULL);

-- -------------------------
-- PROFILES
-- -------------------------
CREATE POLICY "profiles: anyone can read"
    ON profiles FOR SELECT
    TO authenticated
    USING (deleted_at IS NULL);

CREATE POLICY "profiles: users can update own"
    ON profiles FOR UPDATE
    TO authenticated
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- -------------------------
-- HASHTAGS — read-only for all authenticated users
-- -------------------------
CREATE POLICY "hashtags: anyone can read"
    ON hashtags FOR SELECT
    TO authenticated
    USING (deleted_at IS NULL);

-- -------------------------
-- KUDOS
-- -------------------------
CREATE POLICY "kudos: anyone can read non-deleted"
    ON kudos FOR SELECT
    TO authenticated
    USING (deleted_at IS NULL);

CREATE POLICY "kudos: authenticated users can create"
    ON kudos FOR INSERT
    TO authenticated
    WITH CHECK (sender_id = auth.uid());

CREATE POLICY "kudos: sender can update own"
    ON kudos FOR UPDATE
    TO authenticated
    USING (sender_id = auth.uid())
    WITH CHECK (sender_id = auth.uid());

CREATE POLICY "kudos: sender can soft-delete own"
    ON kudos FOR DELETE
    TO authenticated
    USING (sender_id = auth.uid());

-- -------------------------
-- KUDO_RECIPIENTS
-- -------------------------
CREATE POLICY "kudo_recipients: anyone can read"
    ON kudo_recipients FOR SELECT
    TO authenticated
    USING (TRUE);

CREATE POLICY "kudo_recipients: kudo sender can insert"
    ON kudo_recipients FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM kudos WHERE id = kudo_id AND sender_id = auth.uid()
        )
    );

-- -------------------------
-- KUDO_HASHTAGS
-- -------------------------
CREATE POLICY "kudo_hashtags: anyone can read"
    ON kudo_hashtags FOR SELECT
    TO authenticated
    USING (TRUE);

CREATE POLICY "kudo_hashtags: kudo sender can insert"
    ON kudo_hashtags FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM kudos WHERE id = kudo_id AND sender_id = auth.uid()
        )
    );

-- -------------------------
-- KUDO_LIKES
-- -------------------------
CREATE POLICY "kudo_likes: anyone can read"
    ON kudo_likes FOR SELECT
    TO authenticated
    USING (TRUE);

CREATE POLICY "kudo_likes: users can like"
    ON kudo_likes FOR INSERT
    TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "kudo_likes: users can unlike own"
    ON kudo_likes FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- -------------------------
-- SECRET_BOX_REWARDS — read-only
-- -------------------------
CREATE POLICY "secret_box_rewards: anyone can read"
    ON secret_box_rewards FOR SELECT
    TO authenticated
    USING (deleted_at IS NULL);

-- -------------------------
-- SECRET_BOXES
-- -------------------------
CREATE POLICY "secret_boxes: users can read own"
    ON secret_boxes FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "secret_boxes: users can read opened (for leaderboard)"
    ON secret_boxes FOR SELECT
    TO authenticated
    USING (opened_at IS NOT NULL);

CREATE POLICY "secret_boxes: users can open own"
    ON secret_boxes FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

-- =============================================================================
-- SEED DATA (hashtags)
-- =============================================================================
INSERT INTO hashtags (name, slug) VALUES
    ('Dedicated',   'dedicated'),
    ('Inspiring',   'inspiring'),
    ('Creative',    'creative'),
    ('Supportive',  'supportive'),
    ('Leadership',  'leadership'),
    ('Teamwork',    'teamwork')
ON CONFLICT (slug) DO NOTHING;
