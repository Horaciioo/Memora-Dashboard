import golfNode from '@/configurations/play/bots/golf.json'
import { readNode, readNumber } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const golf = readNode(golfNode, 'play/bots.golf')

// Golf bot tuning
export const GOLF_BOT_SETTINGS = {
  thinkMs: delay(golf.thinkMs, 'play/bots.golf.thinkMs'),
  candidates: readNumber(golf.candidates, {
    path: 'play/bots.golf.candidates',
    fallback: 48,
    min: 8,
  }),
  // Finer aims around the best one
  refine: readNumber(golf.refine, { path: 'play/bots.golf.refine', fallback: 12, min: 0 }),
  // Search time cap of one stroke
  searchMs: readNumber(golf.searchMs, {
    path: 'play/bots.golf.searchMs',
    fallback: 150,
    min: 20,
  }),
  angleNoise: perLevel(golf.angleNoise, 'play/bots.golf.angleNoise', 0.07),
  powerNoise: perLevel(golf.powerNoise, 'play/bots.golf.powerNoise', 0.12),
}
