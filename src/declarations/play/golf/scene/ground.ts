/**
 * Ground grid & resting ball glow
 * @type {Object}
 */

export const GOLF_SCENE_GROUND = {
  grid: {
    // Joint darkening
    joint: 0.06,
    jointWidth: 0.04,
    // Tint spread cell to cell
    tint: 0.035,
    // Finer cells fade out
    fadeFrom: 0.12,
    fadeTo: 0.45,
    // Lit cells round resting ball
    halo: {
      radius: 0.95,
      amplitude: 0.3,
      period: 2.4,
      // Strength of own & others ball
      mine: 0.85,
      other: 0.45,
      // Light & fade timing on roll
      lightUp: 0.5,
      fadeOut: 0.12,
      // Soft edge
      edge: 1.5,
    },
  },
} as const
