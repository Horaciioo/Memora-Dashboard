import play from '@/declarations/play/shared/file'
import { readInteger, readNode } from '@/declarations/configurations/readers'

const privateGames = readNode(play.privateGames, 'play/play.privateGames')

// Play private games settings
export const PLAY_PRIVATE_GAMES_SETTINGS = {
  codeLength: readInteger(privateGames.codeLength, {
    path: 'play/play.privateGames.codeLength',
    fallback: 6,
    min: 4,
  }),
  recentDays: readInteger(privateGames.recentDays, {
    path: 'play/play.privateGames.recentDays',
    fallback: 14,
    min: 1,
  }),
  recentListSize: readInteger(privateGames.recentListSize, {
    path: 'play/play.privateGames.recentListSize',
    fallback: 12,
    min: 1,
  }),
}
