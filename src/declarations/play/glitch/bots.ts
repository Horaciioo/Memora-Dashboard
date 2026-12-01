import glitchNode from '@/configurations/play/bots/glitch.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const glitch = readNode(glitchNode, 'play/bots.glitch')

// Glitch bot tuning
export const GLITCH_BOT_SETTINGS = {
  thinkMs: delay(glitch.thinkMs, 'play/bots.glitch.thinkMs'),
  failRate: perLevel(glitch.failRate, 'play/bots.glitch.failRate', 0.1),
}
