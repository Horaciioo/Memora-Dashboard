import bombNode from '@/configurations/play/bots/bomb.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const bomb = readNode(bombNode, 'play/bots.bomb')

// Bomb bot tuning
export const BOMB_BOT_SETTINGS = {
  thinkMs: delay(bomb.thinkMs, 'play/bots.bomb.thinkMs'),
  failRate: perLevel(bomb.failRate, 'play/bots.bomb.failRate', 0.1),
}
