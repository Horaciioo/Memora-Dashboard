import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const idle = readNode(play.idle, 'play/play.idle')

// Play idle settings
export const PLAY_IDLE_SETTINGS = {
  gameMinutes: readInteger(idle.gameMinutes, {
    path: 'play/play.idle.gameMinutes',
    fallback: 15,
    min: 1,
  }),
  emptyTableMinutes: readInteger(idle.emptyTableMinutes, {
    path: 'play/play.idle.emptyTableMinutes',
    fallback: 3,
    min: 1,
  }),
  awaySeconds: readInteger(idle.awaySeconds, {
    path: 'play/play.idle.awaySeconds',
    fallback: 20,
    min: 1,
  }),
  lostNoticeSeconds: readInteger(idle.lostNoticeSeconds, {
    path: 'play/play.idle.lostNoticeSeconds',
    fallback: 3,
    min: 1,
  }),
}
