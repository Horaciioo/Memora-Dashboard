import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { GLITCH_HUB } from '@/declarations/play/glitch/copy'
import { GLITCH_SETTINGS } from '@/declarations/play/glitch/settings'

// Glitch identity
export const GLITCH_META: PlayGameMeta = {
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
  maturity: 'new',
}
