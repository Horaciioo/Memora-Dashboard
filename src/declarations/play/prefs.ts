import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'
import { PLAY_CLOCK_PREF } from '@/declarations/play/shared/prefs'
import type { PlayPrefSpec } from '@/declarations/play/shared/prefs'
import { BACCALAUREAT_PREFS } from '@/declarations/play/baccalaureat/prefs'
import { BOMB_PREFS } from '@/declarations/play/bomb/prefs'
import { LUDO_PREFS } from '@/declarations/play/ludo/prefs'
import { STOPGO_PREFS } from '@/declarations/play/stopgo/prefs'

/**
 * Display switches of each game, in menu order
 * @type {Partial<Record<PlayGameName, PlayPrefSpec[]>>}
 */

export const PLAY_PREFS: Partial<Record<PlayGameName, PlayPrefSpec[]>> = {
  [PlayGames.Baccalaureat]: BACCALAUREAT_PREFS,
  [PlayGames.Bomb]: BOMB_PREFS,
  [PlayGames.Ludo]: LUDO_PREFS,
  [PlayGames.StopGo]: STOPGO_PREFS,
  [PlayGames.Echo]: [PLAY_CLOCK_PREF],
  [PlayGames.Glitch]: [PLAY_CLOCK_PREF],
  [PlayGames.Jumble]: [PLAY_CLOCK_PREF],
  [PlayGames.Croquis]: [PLAY_CLOCK_PREF],
  [PlayGames.Suspens]: [PLAY_CLOCK_PREF],
}

/**
 * Copy of the HUD switch and the game switches
 * @type {Record<string, string>}
 */

export const PLAY_PREFS_COPY = {
  hud: 'Afficher le HUD',
  hudHint: 'Joueurs, infos de la partie et scores en surimpression. Les touches restent.',
  title: 'Affichage de la partie',
} as const

/**
 * Store key of a game switch
 * @param {PlayGameName} game - Game
 * @param {string} key - Switch key
 * @return {string} - Store key
 */

export const playPrefId = (game: PlayGameName, key: string): string => `${game}.${key}`

/**
 * Value of a switch before any choice
 * @param {PlayGameName} game - Game
 * @param {string} key - Switch key
 * @return {boolean} - Initial value
 */

export const playPrefInitial = (game: PlayGameName, key: string): boolean =>
  PLAY_PREFS[game]?.find((spec) => spec.key === key)?.initial ?? true
