import asleepFile from '@/configurations/play/bots/asleep.json'
import callsignsFile from '@/configurations/play/bots/callsigns.json'
import driverFile from '@/configurations/play/bots/driver.json'
import maxPerGameFile from '@/configurations/play/bots/maxPerGame.json'
import { readNode, readNumber, readStringList } from '@/declarations/configurations/readers'
import { PlayBotKinds, PlayGames } from '@/utils/constants/games/play'
import type { PlayBotKindName, PlayGameName } from '@/utils/constants/games/play'
import { LEVELS } from '@/declarations/play/shared/botReaders'
import { LUDO_BOT_SETTINGS } from '@/declarations/play/ludo/bots'
import { NAVAL_BOT_SETTINGS } from '@/declarations/play/naval/bots'
import { CROQUIS_BOT_SETTINGS } from '@/declarations/play/croquis/bots'
import { SUSPENS_BOT_SETTINGS } from '@/declarations/play/suspens/bots'
import { GLITCH_BOT_SETTINGS } from '@/declarations/play/glitch/bots'
import { ECHO_BOT_SETTINGS } from '@/declarations/play/echo/bots'
import { JUMBLE_BOT_SETTINGS } from '@/declarations/play/jumble/bots'
import { BOMB_BOT_SETTINGS } from '@/declarations/play/bomb/bots'
import { BACCALAUREAT_BOT_SETTINGS } from '@/declarations/play/baccalaureat/bots'
import { STOPGO_BOT_SETTINGS } from '@/declarations/play/stopgo/bots'
import { GOLF_BOT_SETTINGS } from '@/declarations/play/golf/bots'

// Games whose bots sleep, read from the config
const ASLEEP_GAMES: readonly string[] = readStringList(asleepFile, {
  path: 'play/bots.asleep',
  fallback: [],
  allowed: Object.values(PlayGames),
})

/**
 * Bots of a game are awake
 * @param {PlayGameName} game - Game
 * @return {boolean} - Awake
 */

export const areBotsAwake = (game: PlayGameName): boolean => !ASLEEP_GAMES.includes(game)

const driver = readNode(driverFile, 'play/bots.driver')

/**
 * Bot tuning per game and level
 * @type {object}
 */

export const PLAY_BOT_SETTINGS = {
  // Bots at one table
  maxPerGame: readNumber(maxPerGameFile, { path: 'play/bots.maxPerGame', fallback: 3, min: 0 }),
  callsigns: readStringList(callsignsFile, { path: 'play/bots.callsigns', fallback: ['Alpha'] }),
  // Refused move tried again, a few times
  driver: {
    retryMs: readNumber(driver.retryMs, {
      path: 'play/bots.driver.retryMs',
      fallback: 4000,
      min: 250,
    }),
    retries: readNumber(driver.retries, { path: 'play/bots.driver.retries', fallback: 2, min: 0 }),
  },
  ludo: LUDO_BOT_SETTINGS,
  naval: NAVAL_BOT_SETTINGS,
  croquis: CROQUIS_BOT_SETTINGS,
  suspens: SUSPENS_BOT_SETTINGS,
  glitch: GLITCH_BOT_SETTINGS,
  echo: ECHO_BOT_SETTINGS,
  jumble: JUMBLE_BOT_SETTINGS,
  bomb: BOMB_BOT_SETTINGS,
  baccalaureat: BACCALAUREAT_BOT_SETTINGS,
  stopgo: STOPGO_BOT_SETTINGS,
  golf: GOLF_BOT_SETTINGS,
}

/**
 * Level names shown to the host
 * @type {Record<PlayBotKindName, string>}
 */

export const PLAY_BOT_LEVEL_LABELS: Record<PlayBotKindName, string> = {
  EASY: 'Facile',
  MEDIUM: 'Moyen',
  HARD: 'Difficile',
}

/**
 * Portrait of a callsign, Lorelei by Lisa Wischofsky (CC0)
 * @param {number} index - Callsign index
 * @return {string} - Image path
 */

export const botAvatarOf = (index: number): string => `/play/bots/avatars/${index}.svg`

/**
 * Levels offered per game, one for Ludo
 * @param {PlayGameName} game - Game
 * @return {PlayBotKindName[]} - Levels
 */

export const botLevelsOf = (game: PlayGameName): PlayBotKindName[] =>
  game === PlayGames.Ludo ? [PlayBotKinds.Medium] : LEVELS

/**
 * Bot copy
 * @type {Record<string, string>}
 */

export const PLAY_BOT_COPY = {
  add: 'Ajouter un bot',
  fill: 'Compléter avec des bots',
  badge: 'Bot',
  level: 'Niveau du bot',
  added: 'Bot ajouté',
  filled: 'Table complétée',
}

/**
 * Seat note of a bot
 * @param {PlayBotKindName} level - Level
 * @return {string} - Note
 */

export const botSeatNote = (level: PlayBotKindName): string =>
  `${PLAY_BOT_COPY.badge} ${PLAY_BOT_LEVEL_LABELS[level].toLowerCase()}`
