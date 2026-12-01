import { readInteger, readNumber } from '@/declarations/configurations/readers'
import { minGames, tournament } from '@/declarations/play/shared/tournament'

// Play tournament settings
export const PLAY_TOURNAMENT_SETTINGS = {
  minGames,
  maxGames: readInteger(tournament.maxGames, {
    path: 'play/play.tournament.maxGames',
    fallback: 9,
    min: minGames,
  }),
  bonusPerGame: readNumber(tournament.bonusPerGame, {
    path: 'play/play.tournament.bonusPerGame',
    fallback: 0.5,
    min: 0,
  }),
}
