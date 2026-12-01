import 'server-only'

import { BACCALAUREAT_ENGINE } from '@/core/engines/play/BaccalaureatEngine'
import { BOMB_ENGINE } from '@/core/engines/play/BombEngine'
import { CONCORDAT_ENGINE } from '@/core/engines/play/ConcordatEngine'
import { CROQUIS_ENGINE } from '@/core/engines/play/CroquisEngine'
import { ECHO_ENGINE } from '@/core/engines/play/EchoEngine'
import { STOPGO_ENGINE } from '@/core/engines/play/StopGoEngine'
import { SUSPENS_ENGINE } from '@/core/engines/play/SuspensEngine'
import { GLITCH_ENGINE } from '@/core/engines/play/GlitchEngine'
import { GOLF_ENGINE } from '@/core/engines/play/GolfEngine'
import { JUMBLE_ENGINE } from '@/core/engines/play/JumbleEngine'
import { LUDO_ENGINE } from '@/core/engines/play/LudoEngine'
import { NAVAL_ENGINE } from '@/core/engines/play/NavalEngine'
import type { PlayEngine } from '@/types/games/play/engine'
import { PlayGames } from '@/utils/constants/games/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Engines shipped so far
 * @type {Partial<Record<PlayGameName, PlayEngine>>}
 */

export const PLAY_ENGINES: Partial<Record<PlayGameName, PlayEngine>> = {
  [PlayGames.Baccalaureat]: BACCALAUREAT_ENGINE,
  [PlayGames.Bomb]: BOMB_ENGINE,
  [PlayGames.Golf]: GOLF_ENGINE,
  [PlayGames.Ludo]: LUDO_ENGINE,
  [PlayGames.Naval]: NAVAL_ENGINE,
  [PlayGames.Jumble]: JUMBLE_ENGINE,
  [PlayGames.Glitch]: GLITCH_ENGINE,
  [PlayGames.Echo]: ECHO_ENGINE,
  [PlayGames.Croquis]: CROQUIS_ENGINE,
  [PlayGames.Suspens]: SUSPENS_ENGINE,
  [PlayGames.StopGo]: STOPGO_ENGINE,
  [PlayGames.Concordat]: CONCORDAT_ENGINE,
}

export type { EngineSession, EngineStep, PlayEngine } from '@/types/games/play/engine'
