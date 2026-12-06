import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { JUMBLE_HUB } from '@/declarations/play/jumble/copy'
import { JUMBLE_SETTINGS } from '@/declarations/play/jumble/settings'

// Jumble identity
export const JUMBLE_META: PlayGameMeta = {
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
  maturity: 'new',
}
