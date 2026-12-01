import play from '@/declarations/play/shared/file'
import { readInteger, readNode, readNumber } from '@/declarations/configurations/readers'

// Raw nodes
const xp = readNode(play.xp, 'play/play.xp')

// Play xp settings
export const PLAY_XP_SETTINGS = {
  win: readInteger(xp.win, { path: 'play/play.xp.win', fallback: 400, min: 0 }),
  draw: readInteger(xp.draw, { path: 'play/play.xp.draw', fallback: 200, min: 0 }),
  loss: readInteger(xp.loss, { path: 'play/play.xp.loss', fallback: 100, min: 0 }),
  firstGameMultiplier: readNumber(xp.firstGameMultiplier, {
    path: 'play/play.xp.firstGameMultiplier',
    fallback: 2,
    min: 1,
  }),
  // Extra share on a game's first win
  firstWinBonus: readNumber(xp.firstWinBonus, {
    path: 'play/play.xp.firstWinBonus',
    fallback: 0.2,
    min: 0,
  }),
}
