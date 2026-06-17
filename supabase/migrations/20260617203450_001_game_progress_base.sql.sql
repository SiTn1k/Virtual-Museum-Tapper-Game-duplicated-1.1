CREATE TABLE IF NOT EXISTS game_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telegram_id bigint UNIQUE,
  device_id text UNIQUE,
  
  level integer NOT NULL DEFAULT 1,
  xp real NOT NULL DEFAULT 0,
  xp_to_next_level real NOT NULL DEFAULT 100,
  total_xp real NOT NULL DEFAULT 0,
  
  currency real NOT NULL DEFAULT 20,
  total_currency_earned real NOT NULL DEFAULT 20,
  tap_power integer NOT NULL DEFAULT 1,
  passive_xp_per_second real NOT NULL DEFAULT 0,
  
  owned_generators jsonb NOT NULL DEFAULT '[]',
  unlocked_epochs text[] NOT NULL DEFAULT ARRAY['trypillia'],
  epoch_id text NOT NULL DEFAULT 'trypillia',
  
  artifact_parts jsonb NOT NULL DEFAULT '{}',
  completed_artifacts text[] NOT NULL DEFAULT '{}',
  artifact_dupes jsonb NOT NULL DEFAULT '{}',
  
  referrer_id bigint,
  referrals_count integer NOT NULL DEFAULT 0,
  referral_earnings real NOT NULL DEFAULT 0,
  username text,
  first_name text,
  photo_url text,
  
  active_boosters jsonb NOT NULL DEFAULT '{}',
  last_check_in text,
  current_streak integer NOT NULL DEFAULT 0,
  
  -- Premium shop fields
  offline_extend INTEGER DEFAULT 0,
  permanent_xp_multiplier FLOAT DEFAULT 1.0,
  premium_badge TEXT,
  purchased_premium JSONB DEFAULT '[]'::jsonb,
  daily_ad_views JSONB,
  prestige_level INTEGER DEFAULT 0,
  
  last_saved_at timestamptz NOT NULL DEFAULT NOW(),
  created_at timestamptz NOT NULL DEFAULT NOW()
);

ALTER TABLE game_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_progress" ON game_progress;
CREATE POLICY "anon_read_progress" ON game_progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_progress" ON game_progress;
CREATE POLICY "anon_insert_progress" ON game_progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_progress" ON game_progress;
CREATE POLICY "anon_update_progress" ON game_progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_progress" ON game_progress;
CREATE POLICY "anon_delete_progress" ON game_progress FOR DELETE
  TO anon, authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_game_progress_telegram ON game_progress(telegram_id);
CREATE INDEX IF NOT EXISTS idx_game_progress_device ON game_progress(device_id);
CREATE INDEX IF NOT EXISTS idx_game_progress_referrer ON game_progress(referrer_id);
CREATE INDEX IF NOT EXISTS idx_game_progress_total_xp ON game_progress(total_xp DESC);
CREATE INDEX IF NOT EXISTS idx_game_progress_referrals ON game_progress(referrals_count DESC);
CREATE INDEX IF NOT EXISTS idx_game_progress_prestige_level ON game_progress(prestige_level DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_game_progress_level ON game_progress(level DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_game_progress_ranking ON game_progress(prestige_level DESC NULLS LAST, level DESC NULLS LAST, total_xp DESC NULLS LAST);

-- Constraints
ALTER TABLE game_progress
ADD CONSTRAINT check_offline_extend CHECK (offline_extend >= 0 AND offline_extend <= 3);

ALTER TABLE game_progress
ADD CONSTRAINT check_xp_multiplier CHECK (permanent_xp_multiplier >= 1.0);