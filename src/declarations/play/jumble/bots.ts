import jumbleNode from '@/configurations/play/bots/jumble.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const jumble = readNode(jumbleNode, 'play/bots.jumble')

// Jumble bot tuning
export const JUMBLE_BOT_SETTINGS = {
  thinkMs: delay(jumble.thinkMs, 'play/bots.jumble.thinkMs'),
  failRate: perLevel(jumble.failRate, 'play/bots.jumble.failRate', 0.2),
}
