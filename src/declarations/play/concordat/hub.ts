import { ConcordatSizes, ConcordatStyles } from '@/utils/constants/games/concordat'

/**
 * Concordat hub world map behind menu
 * @type {Object}
 */

export const CONCORDAT_HUB = {
  ground: 'concordat-map',
  // Fixed world
  map: { seed: 8, size: ConcordatSizes.Small, style: ConcordatStyles.World, actors: 12 },
  // Pixels per tile once painted
  pixel: 4,
  // Land colour share on shore
  outline: 1,
  // Pale sea line along shore
  foam: [150, 154, 156],
  // Light from north west height step
  relief: 0,
  // RGB per terrain id
  land: [
    [0, 0, 0],
    [230, 216, 170],
    [212, 214, 156],
    [176, 192, 128],
    [208, 196, 152],
    [226, 224, 214],
    [74, 118, 164],
    [232, 212, 164],
  ],
  // RGB of the sea
  sea: [74, 118, 164],
  // One flat water colour
  depths: [
    [74, 118, 164],
    [74, 118, 164],
    [74, 118, 164],
    [74, 118, 164],
    [74, 118, 164],
  ],
  reach: 18,
  warp: 0.7,
} as const
