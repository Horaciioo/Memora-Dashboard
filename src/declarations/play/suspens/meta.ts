import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { SUSPENS_HUB } from '@/declarations/play/suspens/copy'
import { SUSPENS_SETTINGS } from '@/declarations/play/suspens/settings'

// Suspens identity
export const SUSPENS_META: PlayGameMeta = {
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
  maturity: 'new',
}
