import play from '@/configurations/play/play.json'
import { readInteger, readNode } from '@/declarations/configurations/readers'

export const tournament = readNode(play.tournament, 'play/play.tournament')

// Tournament game bounds
export const minGames = readInteger(tournament.minGames, {
  path: 'play/play.tournament.minGames',
  fallback: 2,
  min: 2,
})
