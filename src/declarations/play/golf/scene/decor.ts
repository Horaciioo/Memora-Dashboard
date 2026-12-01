/**
 * Decor around the course
 * @type {Object}
 */

export const GOLF_SCENE_DECOR = {
  // Columns hanging down the walls
  specks: { twoFrom: 3, min: 0.45, max: 0.75, minDrop: 0.5, maxDrop: 1.6, sink: 0.55, under: 0.12 },
  // Lumpy cube clouds around the course
  mist: {
    puffs: 14,
    cubes: 5,
    size: 3.4,
    cubeMin: 0.45,
    flat: 0.6,
    spread: 1.4,
    below: 1.6,
    rise: 0.4,
    opacity: 0.5,
    drift: 0.05,
    // Golden angle spreads the puffs evenly
    turn: 2.39996,
    // Low layers under slabs
    low: {
      layers: 9,
      top: 0.35,
      depth: 3.2,
      size: 7,
      spread: 0.75,
      opacity: 0.42,
      speed: 0.06,
      drift: 0.35,
    },
  },
  // Rounded cubes around & under the course
  decorCubes: {
    count: 22,
    tries: 260,
    sizes: [3, 4, 6, 8],
    // Share of plain chipped holed shapes
    shares: [0.55, 0.25, 0.2],
    corner: 0.12,
    // Distance from the course
    near: 0.62,
    far: 1.35,
    // Heights
    low: -7,
    high: 0.5,
    // Kept off the course
    margin: 3,
    // Minimum gap between two cubes
    spacing: 2,
    // Default camera wedge kept clear
    wedge: 0.75,
    wedgeReach: 16,
    // Chip & frame of the shapes
    chip: 0.32,
    hole: 0.42,
    tones: 3,
  },
  // Puffy clouds around the course
  clouds: {
    count: 12,
    near: 0.7,
    far: 1.6,
    low: -4,
    high: 2.5,
    minLumps: 3,
    maxLumps: 5,
    gap: 0.9,
    rise: 0.4,
    minSize: 0.6,
    maxSize: 1.2,
    drift: 0.012,
  },
  // Plain block against course edge
  blocks: {
    // Share of holes with a block
    chance: 0.4,
    minSize: 7,
    maxSize: 12,
    minHeight: 6,
    maxHeight: 11,
    // Sunk past the course edge
    overlap: 0.6,
    // Paint tones picked from the palette
    tones: 3,
  },
  sky: { radius: 90, segments: 24 },
  // Stars of the space map
  stars: { count: 220, reach: 0.95, size: 2 },
} as const
