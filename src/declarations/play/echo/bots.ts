import echoNode from '@/configurations/play/bots/echo.json'
import { readNode } from '@/declarations/configurations/readers'
import { delay, perLevel } from '@/declarations/play/shared/botReaders'

const echo = readNode(echoNode, 'play/bots.echo')

// Echo bot tuning
export const ECHO_BOT_SETTINGS = {
  thinkMs: delay(echo.thinkMs, 'play/bots.echo.thinkMs'),
  failRate: perLevel(echo.failRate, 'play/bots.echo.failRate', 0.2),
}
