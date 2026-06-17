export const GAME_CONSTANTS = {
  // Offline income limits
  OFFLINE: {
    CAP_PRESTIGE_0: 8 * 3600, // 8 hours for Prestige 0
    CAP_PRESTIGE_1: 6 * 3600, // 6 hours for Prestige 1+
    EXTEND_PER_UPGRADE: 3600, // +1 hour per upgrade
    MAX_EXTEND: 3, // max +3 hours (up to 9)
  },

  // Ad system configuration
  ADS: {
    ENERGY_RESTORE_AMOUNT: 50,
    MAX_ENERGY_ADS_PER_DAY: 3,
    MAX_OFFLINE_ADS_PER_DAY: 2,
    SESSION_AD_INTERVAL_MS: 30 * 60 * 1000, // 30 minutes between session ads
    CHEST_AD_INTERVAL: 15, // every 15 chests
    ADSGRAM_COOLDOWN_MS: 30 * 60 * 1000, // 30 min between ads
    AD_SHIELD_DURATION_MS: 5 * 60 * 1000, // 5 min protection after watching
  },

  // Post-ad bonus rewards
  POST_AD_BONUS: {
    XP: 50,
    CURRENCY: 10,
  },

  // Level cap
  MAX_LEVEL: 999,

  // Energy system
  ENERGY: {
    MAX_ENERGY: 1000,
    UPGRADE_BASE_COST: 100,
    UPGRADE_COST_MULTIPLIER: 1.5,
    UPGRADE_ENERGY_BONUS: 50,
    MAX_ENERGY_CAP: 5000,
    REFILL_STARS_COST: 10,
    REFILL_AD_AMOUNT: 300,
    PASSIVE_REGEN_RATE: 1, // energy per second when prestige >= 1
  },
} as const;

export const REFERRER_BONUS = 100;
export const NEW_USER_BONUS = 50;
