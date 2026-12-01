import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const group = readNode(play.group, 'play/play.group')

// Play group settings
export const PLAY_GROUP_SETTINGS = {
  nameMax: readInteger(group.nameMax, { path: 'play/play.group.nameMax', fallback: 40, min: 3 }),
  sizeMax: readInteger(group.sizeMax, { path: 'play/play.group.sizeMax', fallback: 12, min: 2 }),
  perPlayerMax: readInteger(group.perPlayerMax, {
    path: 'play/play.group.perPlayerMax',
    fallback: 5,
    min: 1,
  }),
  messageMax: readInteger(group.messageMax, {
    path: 'play/play.group.messageMax',
    fallback: 500,
    min: 20,
  }),
  messagesShown: readInteger(group.messagesShown, {
    path: 'play/play.group.messagesShown',
    fallback: 60,
    min: 10,
  }),
}
