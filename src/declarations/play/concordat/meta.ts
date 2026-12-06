import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { CONCORDAT_HUB } from '@/declarations/play/concordat/hub'
import { CONCORDAT_SETTINGS } from '@/declarations/play/concordat/settings'
import { APP_ENVIRONMENT } from '@/declarations/system/infrastructure/environments'

// Concordat identity
export const CONCORDAT_META: PlayGameMeta = {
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
  // Dev & staging until the final audit
  playable: APP_ENVIRONMENT === 'dev' || APP_ENVIRONMENT === 'staging',
  maturity: 'beta',
}
