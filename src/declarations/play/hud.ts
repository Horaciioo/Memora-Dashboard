import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Games with their own screen HUD
 * @type {ReadonlySet<PlayGameName>}
 */

export const PLAY_HUD_GAMES: ReadonlySet<PlayGameName> = new Set([
  PlayGames.Baccalaureat,
  PlayGames.Golf,
  PlayGames.Echo,
  PlayGames.Bomb,
  PlayGames.Ludo,
  PlayGames.Glitch,
  PlayGames.Jumble,
  PlayGames.Naval,
  PlayGames.Croquis,
  PlayGames.Suspens,
  PlayGames.StopGo,
  PlayGames.Concordat,
])

/**
 * Block skin of the chat laid over a HUD table, the one of the game's own blocks
 * @type {ReadonlyMap<PlayGameName, string>}
 */

export const PLAY_HUD_SKINS: ReadonlyMap<PlayGameName, string> = new Map([
  [PlayGames.Baccalaureat, 'play-hud-block'],
  [PlayGames.Golf, 'golf-hud-theme golf-block'],
  [PlayGames.Echo, 'play-hud-block'],
  [PlayGames.Bomb, 'play-hud-block'],
  [PlayGames.Ludo, 'play-hud-block'],
  [PlayGames.Glitch, 'play-hud-block'],
  [PlayGames.Jumble, 'play-hud-block'],
  [PlayGames.Naval, 'play-hud-block'],
  [PlayGames.Croquis, 'play-hud-block'],
  [PlayGames.Suspens, 'play-hud-block'],
  [PlayGames.StopGo, 'play-hud-block stopgo-chat'],
  [PlayGames.Concordat, 'play-hud-block'],
])

/**
 * Block skin of a lobby surface, the one of the game's own HUD blocks
 * @param {PlayGameName} game - Game
 * @return {string | undefined}
 */

export const lobbySkinOf = (game: PlayGameName) => PLAY_HUD_SKINS.get(game)

/**
 * Shared HUD copy
 * @type {Record<string, string>}
 */

export const PLAY_HUD_COPY = {
  settings: 'Paramètres',
  exit: 'Quitter',
  scorecard: 'Scores',
  windowed: 'Quitter le plein écran',
  fullscreen: 'Plein écran',
  showChat: 'Afficher le chat',
  hideChat: 'Masquer le chat',
} as const

/**
 * Skin variant of a game's HUD, read from its board: the naval map
 * @param {PlayGameName} game - Game
 * @param {unknown} board - Board view
 * @return {string | undefined} - Variant, none when the HUD has one look
 */

export const hudSkinOf = (game: PlayGameName, board: unknown): string | undefined => {
  if (game !== PlayGames.Naval) return undefined
  const map = (board as { settings?: { map?: unknown } } | null)?.settings?.map

  return typeof map === 'string' ? map : undefined
}

/**
 * Skin variant of a launch vote: the naval map being picked, or already chosen
 * @param {PlayGameName} game - Game
 * @param {{ step: string; chosen: Record<string, string> }} vote - Vote
 * @param {string} leader - Choice leading the current step
 * @return {string | undefined} - Variant
 */

export const voteSkinOf = (
  game: PlayGameName,
  vote: { step: string; chosen: Record<string, string> },
  leader: string
): string | undefined =>
  game === PlayGames.Naval ? (vote.step === 'map' ? leader : vote.chosen.map) : undefined

// Time blocks left out of the HUD on a phone, they never fit the top row
export const PLAY_HUD_PHONE_HIDDEN: ReadonlySet<string> = new Set(['clock', 'fuse', 'time'])
