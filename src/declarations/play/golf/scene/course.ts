/**
 * Ground
 * @type {Object}
 */

export const GOLF_SCENE_COURSE = {
  // Pit from physics cup points
  cup: { segments: 28, shade: { funnel: 0.3, wall: 0.65 } },
  // Balls resting in the cup
  stack: { gap: 0.09, jitter: 0.035, popMs: 320 },
  pole: { radius: 0.018, segments: 8 },
  // Glass walls opacity
  glass: { opacity: 0.28 },
  // Points badge canvas & ring
  points: {
    pixels: 128,
    ring: 8,
    size: 0.7,
    lift: 0.5,
    tints: ['shade', 'boost', 'orb-deep', 'bad'] as const,
  },
  flag: { width: 0.42, height: 0.28, drop: 0.16, sway: 0.25, swaySpeed: 2.4, knob: 0.04 },
  // Chevron scroll along push
  chevron: { size: 1.1, lift: 0.01, tiles: 2, speed: 0.8, inner: 0.82 },
  // Slope height lines & shading
  contour: { step: 0.08, line: 0.14, shade: 0.9 },
  // Boost slab pulse timing
  boost: { pulseMs: 600, waitMs: 130, pop: 0.14, rise: 0.03 },
  // Sink & opacity
  water: {
    sink: 0.04,
    opacity: 0.86,
    wave: { x: 2.6, z: 3.1, diagonal: 1.9, speed: 0.9, crest: 0.95 },
    deep: { reach: 1.4, shade: 0.4 },
    foam: { width: 0.1, wobble: 0.04, ripple: 9, speed: 2 },
    glint: { density: 9, chance: 0.995, rate: 2 },
    crest: 0.3,
  },
  // Sand grain texture & fleck share
  sand: {
    cells: 64,
    cell: 0.07,
    dark: 0.84,
    flecks: 0.12,
    band: { every: 9, wave: 2.5, tone: 0.94 },
  },
  // Cubic wall colour patches
  patch: { cells: 32, cell: 0.5, dark: 0.82, big: { count: 16, min: 4, max: 9, dark: 0.88 } },
  // Thin block under course
  island: { depth: 5 },
  roughness: { turf: 0.95, ice: 0.15, surface: 0.9, side: 1, rail: 0.7, block: 0.8 },
  // Debug wireframes & flags
  hitbox: { lift: 0.01, segments: 32, query: 'hitboxes' },
  light: { hemisphere: 1.6, sun: 1.6 },
  fog: { near: 30, far: 90 },
  sun: { offset: [5, 12, 3] as const, map: 2048, margin: 2, bias: -0.0004, normalBias: 0.02 },
} as const
