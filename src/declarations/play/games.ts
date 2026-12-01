import { createRegistry } from '@/core/lib/registry'
import { BOMB_EMBERS } from '@/declarations/play/bomb/copy'
import { BOMB_SETTINGS } from '@/declarations/play/bomb/settings'
import { CROQUIS_HUB } from '@/declarations/play/croquis/copy'
import { CROQUIS_SETTINGS } from '@/declarations/play/croquis/settings'
import { ECHO_HUB } from '@/declarations/play/echo/copy'
import { ECHO_SETTINGS } from '@/declarations/play/echo/settings'
import { GOLF_TURF } from '@/declarations/play/golf/copy'
import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'
import { CONCORDAT_HUB } from '@/declarations/play/concordat/hub'
import { CONCORDAT_SETTINGS } from '@/declarations/play/concordat/settings'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'
import { STOPGO_HUB } from '@/declarations/play/stopgo/art'
import { SUSPENS_HUB } from '@/declarations/play/suspens/copy'
import { SUSPENS_SETTINGS } from '@/declarations/play/suspens/settings'
import { GLITCH_HUB } from '@/declarations/play/glitch/copy'
import { GLITCH_SETTINGS } from '@/declarations/play/glitch/settings'
import { JUMBLE_HUB } from '@/declarations/play/jumble/copy'
import { JUMBLE_SETTINGS } from '@/declarations/play/jumble/settings'
import { LUDO_FELT } from '@/declarations/play/ludo/copy'
import { LUDO_SETTINGS } from '@/declarations/play/ludo/settings'
import { NAVAL_SEA } from '@/declarations/play/naval/copy'
import { NAVAL_SETTINGS } from '@/declarations/play/naval/settings'
import { APP_ENVIRONMENT } from '@/declarations/system/infrastructure/environments'
import { PLAY_PAPER } from '@/declarations/play/art/paper'
import { BACCALAUREAT_SETTINGS } from '@/declarations/play/settings'
import { PlayGames } from '@/utils/constants/games/play'
import { STOPGO_SLUG } from '@/utils/constants/games/stopgo'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Identity of one game
 * @typedef {Object} PlayGameMeta
 * @property {string} label - Display name
 * @property {string} slug - URL segment
 * @property {string} tagline - Card pitch
 * @property {string} tone - Colour token
 * @property {string} logo - Logo glyph key
 * @property {string} backdrop - Background motif
 * @property {string | null} ground - Hub page ground, the room when null
 * @property {number} minPlayers - Seat floor
 * @property {number} maxPlayers - Seat ceiling
 * @property {boolean} playable - Engine shipped
 * @property {boolean} [soloBots] - A solo table is filled with bots
 */

export interface PlayGameMeta {
  label: string
  slug: string
  tagline: string
  tone: string
  logo: string
  backdrop: string
  ground: string | null
  minPlayers: number
  maxPlayers: number
  playable: boolean
  soloBots?: boolean
}

/**
 * Games of Memora Play
 * @type {Registry<PlayGameName, PlayGameMeta>}
 */

export const PLAY_GAMES = createRegistry<PlayGameName, PlayGameMeta>({
  [PlayGames.Baccalaureat]: {
    label: 'Baccalauréat',
    slug: 'baccalaureat',
    tagline: 'Une lettre, des catégories, le plus rapide gagne.',
    tone: '--play-baccalaureat',
    logo: 'playBaccalaureat',
    backdrop: 'double-grid',
    ground: PLAY_PAPER.ground,
    minPlayers: BACCALAUREAT_SETTINGS.minPlayers,
    maxPlayers: BACCALAUREAT_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Golf]: {
    label: 'Golf',
    slug: 'golf',
    tagline: 'Un parcours, un swing, le moins de coups possible.',
    tone: '--play-golf',
    logo: 'playGolf',
    backdrop: 'turf',
    ground: GOLF_TURF.ground,
    minPlayers: GOLF_SETTINGS.minPlayers,
    maxPlayers: GOLF_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Bomb]: {
    label: 'Bomb Party',
    slug: 'bomb-party',
    tagline: 'Une syllabe, un mot, passe la bombe avant qu’elle explose.',
    tone: '--play-bomb',
    logo: 'playBomb',
    backdrop: 'fuse',
    ground: BOMB_EMBERS.ground,
    minPlayers: BOMB_SETTINGS.minPlayers,
    maxPlayers: BOMB_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Echo]: {
    label: 'Écho',
    slug: 'echo',
    tagline: 'Deux cartes, un symbole en commun : trouve-le avant tout le monde.',
    tone: '--play-echo',
    logo: 'playEcho',
    backdrop: 'cards',
    ground: ECHO_HUB.ground,
    minPlayers: ECHO_SETTINGS.minPlayers,
    maxPlayers: ECHO_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Croquis]: {
    label: 'Croquis',
    slug: 'croquis',
    tagline: 'Un mot à dessiner, les autres doivent le deviner avant la fin du temps.',
    tone: '--play-croquis',
    logo: 'playCroquis',
    backdrop: 'sketch',
    ground: CROQUIS_HUB.ground,
    minPlayers: CROQUIS_SETTINGS.minPlayers,
    maxPlayers: CROQUIS_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Suspens]: {
    label: 'Suspens',
    slug: 'suspens',
    tagline: 'Un mot caché, des lettres à deviner avant que le bonhomme soit pendu.',
    tone: '--play-suspens',
    logo: 'playSuspens',
    backdrop: 'gallows',
    ground: SUSPENS_HUB.ground,
    minPlayers: SUSPENS_SETTINGS.minPlayers,
    maxPlayers: SUSPENS_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Glitch]: {
    label: 'Glitch',
    slug: 'glitch',
    tagline: 'Deux images presque identiques, repère toutes les différences avant les autres.',
    tone: '--play-glitch',
    logo: 'playGlitch',
    backdrop: 'twins',
    ground: GLITCH_HUB.ground,
    minPlayers: GLITCH_SETTINGS.minPlayers,
    maxPlayers: GLITCH_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Jumble]: {
    label: 'Jumble',
    slug: 'jumble',
    tagline: 'Des lettres en vrac, remets le mot dans l’ordre avant tout le monde.',
    tone: '--play-jumble',
    logo: 'playJumble',
    backdrop: 'tiles',
    ground: JUMBLE_HUB.ground,
    minPlayers: JUMBLE_SETTINGS.minPlayers,
    maxPlayers: JUMBLE_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Ludo]: {
    label: 'Ludo',
    slug: 'ludo',
    tagline: 'Quatre couleurs, un dé, ramène tes pions à la maison.',
    tone: '--play-ludo',
    logo: 'playLudo',
    backdrop: 'board',
    ground: LUDO_FELT.ground,
    minPlayers: LUDO_SETTINGS.minPlayers,
    maxPlayers: LUDO_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Naval]: {
    label: 'Bataille navale',
    slug: 'bataille-navale',
    tagline: 'Place ta flotte, devine où l’ennemi se cache, coule-le avant qu’il te coule.',
    tone: '--play-naval',
    logo: 'playNaval',
    backdrop: 'sea',
    ground: NAVAL_SEA.ground,
    minPlayers: NAVAL_SETTINGS.minPlayers,
    maxPlayers: NAVAL_SETTINGS.maxPlayers,
    playable: APP_ENVIRONMENT === 'dev' || APP_ENVIRONMENT === 'staging',
  },
  [PlayGames.StopGo]: {
    label: 'Stop & Go',
    slug: STOPGO_SLUG,
    tagline: 'Une course de cartes, des attaques à poser et des parades à garder, arrive pile.',
    tone: '--play-stopgo',
    logo: 'playStopGo',
    backdrop: 'road',
    ground: STOPGO_HUB.ground,
    minPlayers: STOPGO_SETTINGS.minPlayers,
    maxPlayers: STOPGO_SETTINGS.maxPlayers,
    playable: true,
  },
  [PlayGames.Concordat]: {
    label: 'Concordat',
    slug: 'concordat',
    tagline:
      'Étends ton territoire, bâtis, négocie, trahis. Une carte, des nations, un seul gagnant.',
    tone: '--play-concordat',
    logo: 'playConcordat',
    backdrop: 'map',
    ground: CONCORDAT_HUB.ground,
    minPlayers: CONCORDAT_SETTINGS.minPlayers,
    maxPlayers: CONCORDAT_SETTINGS.maxPlayers,
    soloBots: true,
    // Dev and staging until the final audit
    playable: APP_ENVIRONMENT === 'dev' || APP_ENVIRONMENT === 'staging',
  },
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
