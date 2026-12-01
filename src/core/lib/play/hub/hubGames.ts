import { PLAY_GAMES } from '@/declarations/play'
import type { PlayGameName } from '@/utils/constants/games/play'

export interface PlayHubGame {
  game: PlayGameName
  playable: boolean
}

/**
 * Hub games featured & rest
 * @param {PlayHubGame[]} games - Catalogue
 * @param {PlayGameName[]} chosen - Games admins put on banner
 * @return {{ featured: PlayGameName[], rest: PlayHubGame[] }} - Banner games & cards
 */

export const splitPlayGames = (games: PlayHubGame[], chosen: PlayGameName[]) => {
  // Banner follows admins order
  const featured = chosen.filter((game) =>
    games.some((entry) => entry.game === game && entry.playable)
  )
  const rest = games
    .filter((entry) => !featured.includes(entry.game))
    .sort(
      (a, b) =>
        Number(b.playable) - Number(a.playable) ||
        PLAY_GAMES.get(a.game).label.localeCompare(PLAY_GAMES.get(b.game).label, 'fr')
    )

  return { featured, rest }
}
