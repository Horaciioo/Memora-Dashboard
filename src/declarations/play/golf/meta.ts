import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { GOLF_TURF } from '@/declarations/play/golf/copy'
import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'

// Golf identity
export const GOLF_META: PlayGameMeta = {
  label: 'Golf',
  slug: 'golf',
  tagline: 'Un parcours, un swing, le moins de coups possible.',
  tone: '--play-golf',
  logo: 'playGolf',
  backdrop: 'turf',
  ground: GOLF_TURF.ground,
  minPlayers: GOLF_SETTINGS.minPlayers,
  maxPlayers: GOLF_SETTINGS.maxPlayers,
  playable: true,
  maturity: 'new',
}
