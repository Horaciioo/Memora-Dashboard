import { blindHole } from '@/declarations/play/golf/courses/randomtown/blind'
import { descentHole } from '@/declarations/play/golf/courses/randomtown/descent'
import { discHole } from '@/declarations/play/golf/courses/randomtown/disc'
import { fansHole } from '@/declarations/play/golf/courses/randomtown/fans'
import { pisteHole } from '@/declarations/play/golf/courses/randomtown/piste'
import { terracesHole } from '@/declarations/play/golf/courses/randomtown/terraces'
import type { GolfHoleLayout } from '@/core/lib/play/golf/types'

/**
 * RandomTown
 * @type {GolfHoleLayout[]}
 */

export const RANDOMTOWN_HOLES: GolfHoleLayout[] = [
  discHole(),
  descentHole(),
  pisteHole(),
  blindHole(),
  fansHole(),
  terracesHole(),
]
