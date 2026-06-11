/**
 * One motion vocabulary for the whole film.
 * Every animation on the site draws from these tokens —
 * that consistency is what makes it feel like one continuous piece.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  fast: 0.6,
  base: 0.9,
  slow: 1.4,
} as const;

/** Standard reveal travel distance, px. Small enough to feel invisible. */
export const RISE = 12;

/** Opacity for previously-read text that stays on screen but yields focus. */
export const MUTED = 0.35;
