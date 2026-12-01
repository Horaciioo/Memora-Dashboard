import ludoNode from '@/configurations/play/bots/ludo.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay } from '@/declarations/play/shared/botReaders'

// Raw nodes
const ludo = readNode(ludoNode, 'play/bots.ludo')

// Ludo bot tuning
export const LUDO_BOT_SETTINGS = { thinkMs: delay(ludo.thinkMs, 'play/bots.ludo.thinkMs') }
