import stopgoNode from '@/configurations/play/bots/stopgo.json'
import { readNode, readNumber } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const stopgo = readNode(stopgoNode, 'play/bots.stopgo')

// Stopgo bot tuning
export const STOPGO_BOT_SETTINGS = {
  thinkMs: delay(stopgo.thinkMs, 'play/bots.stopgo.thinkMs'),
  nearFinish: perLevel(stopgo.nearFinish, 'play/bots.stopgo.nearFinish', 0.5),
  revealMargin: perLevel(stopgo.revealMargin, 'play/bots.stopgo.revealMargin', 100),
  threatKm: readNumber(stopgo.threatKm, {
    path: 'play/bots.stopgo.threatKm',
    fallback: 250,
    min: 25,
  }),
  finishZoneKm: readNumber(stopgo.finishZoneKm, {
    path: 'play/bots.stopgo.finishZoneKm',
    fallback: 200,
    min: 25,
  }),
}
