-- ThikSync PostgreSQL Schema
-- Run this via: psql -U postgres -d thik_sync -f schema.sql
-- Or executed programmatically by seed.js

-- Enable uuid extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- USERS
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username    VARCHAR(255) UNIQUE,
  email       VARCHAR(255) UNIQUE,
  password    VARCHAR(255),
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  age_group           VARCHAR(20) NOT NULL DEFAULT '26-35',
  location            VARCHAR(255) NOT NULL DEFAULT 'Bengaluru, India',
  language            VARCHAR(20) NOT NULL DEFAULT 'en-US',
  timezone            VARCHAR(100) NOT NULL DEFAULT 'Asia/Kolkata',
  time_preferences    JSONB NOT NULL DEFAULT '{"mostActive": ["evening"]}',
  device_preferences  JSONB NOT NULL DEFAULT '{"primary": "mobile"}',
  interaction_style   JSONB NOT NULL DEFAULT '{"pace": "moderate", "explorationLevel": 0.5, "feedbackFrequency": "medium"}',
  interests           JSONB NOT NULL DEFAULT '{"entertainment": [], "education": [], "shopping": []}',
  engagement_level    JSONB NOT NULL DEFAULT '{"overall": 0.5, "byDomain": {"entertainment": 0.5, "education": 0.5, "ecommerce": 0.5}}',
  privacy_level       VARCHAR(20) NOT NULL DEFAULT 'medium',
  data_sharing        JSONB NOT NULL DEFAULT '{"crossDomain": true, "analytics": true, "thirdParty": false}',
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ITEMS (unified catalog)
-- ============================================================
CREATE TABLE IF NOT EXISTS items (
  id          VARCHAR(255) PRIMARY KEY,
  title       VARCHAR(500) NOT NULL,
  type        VARCHAR(50) NOT NULL,     -- 'entertainment' | 'learning' | 'shopping'
  category    VARCHAR(255) NOT NULL,
  genres      JSONB NOT NULL DEFAULT '[]',
  description TEXT NOT NULL DEFAULT '',
  image_url   VARCHAR(1000) NOT NULL DEFAULT '',
  price       FLOAT,
  metadata    JSONB NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_items_type ON items(type);

-- ============================================================
-- INTERACTIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS interactions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id     VARCHAR(255),
  domain      VARCHAR(50) NOT NULL,
  type        VARCHAR(50) NOT NULL,
  value       JSONB,
  context     JSONB NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_interactions_user_id ON interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_type ON interactions(type);

-- ============================================================
-- ENROLLMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS enrollments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id       VARCHAR(255) NOT NULL REFERENCES items(id),
  progress        FLOAT NOT NULL DEFAULT 0.0,
  current_lesson  VARCHAR(255) NOT NULL DEFAULT '',
  streak          INTEGER NOT NULL DEFAULT 0,
  last_active     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- ============================================================
-- CARTS
-- ============================================================
CREATE TABLE IF NOT EXISTS carts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  items       JSONB NOT NULL DEFAULT '[]',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- PURCHASES
-- ============================================================
CREATE TABLE IF NOT EXISTS purchases (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  items           JSONB NOT NULL DEFAULT '[]',
  total           FLOAT NOT NULL,
  payment_method  VARCHAR(50) NOT NULL DEFAULT 'credit_card',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS notifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       VARCHAR(500) NOT NULL,
  message     TEXT NOT NULL,
  type        VARCHAR(50) NOT NULL,
  is_read     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);

-- ============================================================
-- AUTO-UPDATE updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['users','profiles','items','interactions','enrollments','carts','purchases','notifications']
  LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS set_updated_at ON %I;
      CREATE TRIGGER set_updated_at
        BEFORE UPDATE ON %I
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    ', t, t);
  END LOOP;
END;
$$;
