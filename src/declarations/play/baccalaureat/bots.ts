import baccalaureatNode from '@/configurations/play/bots/baccalaureat.json'
import { readBounds, readNode } from '@/declarations/configurations/readers'
import type { Bounds } from '@/declarations/configurations/readers'
import type { PlayBotKindName } from '@/utils/constants/games/play'
import { delay, perLevel, LEVELS } from '@/declarations/play/shared/botReaders'

const baccalaureat = readNode(baccalaureatNode, 'play/bots.baccalaureat')

// Writing moment per level
const writeAt = readNode(baccalaureat.writeAt, 'play/bots.baccalaureat.writeAt')

// Baccalaureat bot tuning
export const BACCALAUREAT_BOT_SETTINGS = {
  holeRate: perLevel(baccalaureat.holeRate, 'play/bots.baccalaureat.holeRate', 0.3),
  writeAt: Object.fromEntries(
    LEVELS.map((level) => [
      level,
      readBounds(writeAt[level], {
        path: `play/bots.baccalaureat.writeAt.${level}`,
        fallback: { min: 0.6, max: 0.85 },
      }),
    ])
  ) as Record<PlayBotKindName, Bounds>,
  typoRate: perLevel(baccalaureat.typoRate, 'play/bots.baccalaureat.typoRate', 0.06),
  blunderRate: perLevel(baccalaureat.blunderRate, 'play/bots.baccalaureat.blunderRate', 0.02),
  voteMs: delay(baccalaureat.voteMs, 'play/bots.baccalaureat.voteMs'),
}
