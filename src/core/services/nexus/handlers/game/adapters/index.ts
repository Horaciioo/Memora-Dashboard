import { baccalaureatAdapter } from '@/core/services/nexus/handlers/game/adapters/baccalaureat'
import { bombAdapter } from '@/core/services/nexus/handlers/game/adapters/bomb'
import { croquisAdapter } from '@/core/services/nexus/handlers/game/adapters/croquis'
import { echoAdapter } from '@/core/services/nexus/handlers/game/adapters/echo'
import { concordatAdapter } from '@/core/services/nexus/handlers/game/adapters/concordat'
import { stopgoAdapter } from '@/core/services/nexus/handlers/game/adapters/stopgo'
import { suspensAdapter } from '@/core/services/nexus/handlers/game/adapters/suspens'
import { glitchAdapter } from '@/core/services/nexus/handlers/game/adapters/glitch'
import { golfAdapter } from '@/core/services/nexus/handlers/game/adapters/golf'
import { jumbleAdapter } from '@/core/services/nexus/handlers/game/adapters/jumble'
import { ludoAdapter } from '@/core/services/nexus/handlers/game/adapters/ludo'
import { navalAdapter } from '@/core/services/nexus/handlers/game/adapters/naval'
import type { GameAdapter } from '@/core/services/nexus/handlers/game/adapters/types'
import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * One adapter per game
 * @type {Record<PlayGameName, GameAdapter>}
 */

export const GAME_ADAPTERS: Record<PlayGameName, GameAdapter> = {
  [PlayGames.Baccalaureat]: baccalaureatAdapter,
  [PlayGames.Golf]: golfAdapter,
  [PlayGames.Bomb]: bombAdapter,
  [PlayGames.Ludo]: ludoAdapter,
  [PlayGames.Naval]: navalAdapter,
  [PlayGames.Jumble]: jumbleAdapter,
  [PlayGames.Glitch]: glitchAdapter,
  [PlayGames.Suspens]: suspensAdapter,
  [PlayGames.StopGo]: stopgoAdapter,
  [PlayGames.Concordat]: concordatAdapter,
  [PlayGames.Echo]: echoAdapter,
  [PlayGames.Croquis]: croquisAdapter,
}
