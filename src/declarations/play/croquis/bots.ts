import croquisNode from '@/configurations/play/bots/croquis.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const croquis = readNode(croquisNode, 'play/bots.croquis')

// Croquis bot tuning
export const CROQUIS_BOT_SETTINGS = {
  thinkMs: delay(croquis.thinkMs, 'play/bots.croquis.thinkMs'),
  failRate: perLevel(croquis.failRate, 'play/bots.croquis.failRate', 0.2),
}
