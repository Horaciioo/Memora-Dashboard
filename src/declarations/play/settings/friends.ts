import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const friends = readNode(play.friends, 'play/play.friends')

// Play friends settings
export const PLAY_FRIENDS_SETTINGS = {
  max: readInteger(friends.max, { path: 'play/play.friends.max', fallback: 100, min: 1 }),
  searchMin: readInteger(friends.searchMin, {
    path: 'play/play.friends.searchMin',
    fallback: 2,
    min: 1,
  }),
  searchSize: readInteger(friends.searchSize, {
    path: 'play/play.friends.searchSize',
    fallback: 8,
    min: 1,
  }),
}
