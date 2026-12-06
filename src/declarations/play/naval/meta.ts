import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { NAVAL_SEA } from '@/declarations/play/naval/copy'
import { NAVAL_SETTINGS } from '@/declarations/play/naval/settings'
import { APP_ENVIRONMENT } from '@/declarations/system/infrastructure/environments'

// Naval identity
export const NAVAL_META: PlayGameMeta = {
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
  maturity: 'new',
}
