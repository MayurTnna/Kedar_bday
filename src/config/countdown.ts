/**
 * ============================================================================
 * PROJECT KEDAR — COUNTDOWN LAUNCH CONFIGURATION
 * ============================================================================
 * Change ONLY `COUNTDOWN_TARGET_ISO` below to test or adjust the unlock time.
 *
 * Format: "YYYY-MM-DDTHH:mm:ss+05:30"  (IST timezone)
 * Example for testing 1 minute from now: "2026-11-30T21:25:00+05:30"
 * Production birthday midnight:          "2026-12-03T00:00:00+05:30"
 */
export const COUNTDOWN_TARGET_ISO = "2026-11-30T22:17:00+05:30";

export const COUNTDOWN_SETTINGS = {
  /** Set to false if you ever want to bypass the countdown completely */
  enabled: true,
  /** Audio track played continuously on loop during the countdown */
  tickAudioSrc: "/audio/doomsday-countdown.mp3",
  /** Background image path */
  backgroundImage: "/images/scenes/doomsday-bg.jpg",
  /** Headline displayed directly above the timer */
  headline: "KEDAR'S DAY IS COMING",
} as const;
