import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { PLAY_PAPER } from '@/declarations/play/art/paper'
import { BACCALAUREAT_SETTINGS } from '@/declarations/play/baccalaureat/settings'

// Baccalaureat identity
export const BACCALAUREAT_META: PlayGameMeta = {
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
  maturity: 'new',
}
