import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const levels = readNode(play.levels, 'play/play.levels')

// Play levels settings
export const PLAY_LEVELS_SETTINGS = {
  max: readInteger(levels.max, { path: 'play/play.levels.max', fallback: 150000, min: 1 }),
  base: readInteger(levels.base, { path: 'play/play.levels.base', fallback: 320, min: 1 }),
  step: readInteger(levels.step, { path: 'play/play.levels.step', fallback: 32, min: 0 }),
}
