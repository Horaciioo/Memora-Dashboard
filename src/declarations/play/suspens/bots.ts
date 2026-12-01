import suspensNode from '@/configurations/play/bots/suspens.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const suspens = readNode(suspensNode, 'play/bots.suspens')

// Suspens bot tuning
export const SUSPENS_BOT_SETTINGS = {
  thinkMs: delay(suspens.thinkMs, 'play/bots.suspens.thinkMs'),
  failRate: perLevel(suspens.failRate, 'play/bots.suspens.failRate', 0.2),
}
