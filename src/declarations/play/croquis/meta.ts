import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { CROQUIS_HUB } from '@/declarations/play/croquis/copy'
import { CROQUIS_SETTINGS } from '@/declarations/play/croquis/settings'

// Croquis identity
export const CROQUIS_META: PlayGameMeta = {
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
  maturity: 'new',
}
