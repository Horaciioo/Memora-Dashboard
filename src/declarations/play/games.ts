import { createRegistry } from '@/core/lib/registry'
import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'
import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { BACCALAUREAT_META } from '@/declarations/play/baccalaureat/meta'
import { GOLF_META } from '@/declarations/play/golf/meta'
import { BOMB_META } from '@/declarations/play/bomb/meta'
import { ECHO_META } from '@/declarations/play/echo/meta'
import { CROQUIS_META } from '@/declarations/play/croquis/meta'
import { SUSPENS_META } from '@/declarations/play/suspens/meta'
import { GLITCH_META } from '@/declarations/play/glitch/meta'
import { JUMBLE_META } from '@/declarations/play/jumble/meta'
import { LUDO_META } from '@/declarations/play/ludo/meta'
import { NAVAL_META } from '@/declarations/play/naval/meta'
import { STOPGO_META } from '@/declarations/play/stopgo/meta'
import { CONCORDAT_META } from '@/declarations/play/concordat/meta'

/**
 * Games of Memora Play
 * @type {Registry<PlayGameName, PlayGameMeta>}
 */

export const PLAY_GAMES = createRegistry<PlayGameName, PlayGameMeta>({
  [PlayGames.Baccalaureat]: BACCALAUREAT_META,
  [PlayGames.Golf]: GOLF_META,
  [PlayGames.Bomb]: BOMB_META,
  [PlayGames.Echo]: ECHO_META,
  [PlayGames.Croquis]: CROQUIS_META,
  [PlayGames.Suspens]: SUSPENS_META,
  [PlayGames.Glitch]: GLITCH_META,
  [PlayGames.Jumble]: JUMBLE_META,
  [PlayGames.Ludo]: LUDO_META,
  [PlayGames.Naval]: NAVAL_META,
  [PlayGames.StopGo]: STOPGO_META,
  [PlayGames.Concordat]: CONCORDAT_META,
})

/**
 * Game behind a URL segment
 * @param {string} slug - URL segment
 * @return {PlayGameName | null} - Game or nothing
 */

export const playGameOfSlug = (slug: string): PlayGameName | null =>
  PLAY_GAMES.keys.find((game) => PLAY_GAMES.get(game).slug === slug) ?? null

/**
 * Path of a game hub
 * @param {string} path - Pathname
 * @return {boolean} - Hub or not
 */

export const isPlayGameHubPath = (path: string): boolean => {
  const [, root, slug, ...deeper] = path.split('/')
  return (
    root === 'play' && deeper.length === 0 && slug !== undefined && playGameOfSlug(slug) !== null
  )
}

/**
 * Keys painted in a game's colour
 * @param {PlayGameName} game - Game
 * @return {Record<string, string>} - Style variables
 */

export const playKeysOf = (game: PlayGameName): Record<string, string> => {
  const { tone } = PLAY_GAMES.get(game)

  return {
    '--play-key': `var(${tone})`,
    '--play-key-deep': `var(${tone}-deep)`,
  }
}
