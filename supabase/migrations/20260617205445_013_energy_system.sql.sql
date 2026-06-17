ALTER TABLE game_progress
ADD COLUMN IF NOT EXISTS energy INTEGER DEFAULT 1000,
ADD COLUMN IF NOT EXISTS max_energy INTEGER DEFAULT 1000,
ADD COLUMN IF NOT EXISTS energy_upgrade_level INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS energy_upgrade_cost INTEGER DEFAULT 100;

COMMENT ON COLUMN game_progress.energy IS 'Current energy points for tap actions';
COMMENT ON COLUMN game_progress.max_energy IS 'Maximum energy capacity';
COMMENT ON COLUMN game_progress.energy_upgrade_level IS 'Number of energy upgrades purchased';
COMMENT ON COLUMN game_progress.energy_upgrade_cost IS 'Cost of next energy upgrade';