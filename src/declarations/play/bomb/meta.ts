import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { BOMB_EMBERS } from '@/declarations/play/bomb/copy'
import { BOMB_SETTINGS } from '@/declarations/play/bomb/settings'

// Bomb identity
export const BOMB_META: PlayGameMeta = {
  label: 'Bomb Party',
  slug: 'bomb-party',
  tagline: 'Une syllabe, un mot, passe la bombe avant qu’elle explose.',
  tone: '--play-bomb',
  logo: 'playBomb',
  backdrop: 'fuse',
  ground: BOMB_EMBERS.ground,
  minPlayers: BOMB_SETTINGS.minPlayers,
  maxPlayers: BOMB_SETTINGS.maxPlayers,
  playable: true,
  maturity: 'new',
}
