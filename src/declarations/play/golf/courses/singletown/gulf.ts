import { boosted, slab } from '@/declarations/play/golf/courses/build'
import type { GolfHoleLayout } from '@/core/lib/play/golf/types'
import { GolfSurfaces } from '@/utils/constants/games/golf'

// Gulf between lip & island
const GULF = 6

/**
 * La Ligne plate & void
 * @return {GolfHoleLayout} - Hole
 */

export const gulfHole = (): GolfHoleLayout => ({
  tee: [0, 1.5],
  cup: [0, 20.7],
  par: 2,
  pads: [
    slab(-1.2, 0, 2.4, 5, 0),
    boosted(slab(-1.2, 5, 2.4, 2, 0), [0, 1]),
    slab(-1.2, 7, 2.4, 2, 0, 1, { open: 'n' }),
    slab(-1.5, 9 + GULF, 3, 6, 0, 0, { open: 's', surface: GolfSurfaces.Sand }),
  ],
  orbs: [[0, 3.5]],
})
