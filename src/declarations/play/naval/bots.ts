import navalNode from '@/configurations/play/bots/naval.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const naval = readNode(navalNode, 'play/bots.naval')

// Naval bot tuning
export const NAVAL_BOT_SETTINGS = {
  thinkMs: delay(naval.thinkMs, 'play/bots.naval.thinkMs'),
  mistakeRate: perLevel(naval.mistakeRate, 'play/bots.naval.mistakeRate', 0.2),
}
