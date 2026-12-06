import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { LUDO_FELT } from '@/declarations/play/ludo/copy'
import { LUDO_SETTINGS } from '@/declarations/play/ludo/settings'

// Ludo identity
export const LUDO_META: PlayGameMeta = {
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
  maturity: 'new',
}
