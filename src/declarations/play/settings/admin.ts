import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const admin = readNode(play.admin, 'play/play.admin')

// Play admin settings
export const PLAY_ADMIN_SETTINGS = {
  maxXpChange: readInteger(admin.maxXpChange, {
    path: 'play/play.admin.maxXpChange',
    fallback: 10000,
    min: 1,
  }),
  maxCounter: readInteger(admin.maxCounter, {
    path: 'play/play.admin.maxCounter',
    fallback: 100000,
    min: 1,
  }),
  logSize: readInteger(admin.logSize, {
    path: 'play/play.admin.logSize',
    fallback: 150,
    min: 1,
  }),
  maxSelection: readInteger(admin.maxSelection, {
    path: 'play/play.admin.maxSelection',
    fallback: 200,
    min: 1,
  }),
}
