import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { ECHO_HUB } from '@/declarations/play/echo/copy'
import { ECHO_SETTINGS } from '@/declarations/play/echo/settings'

// Echo identity
export const ECHO_META: PlayGameMeta = {
  label: 'Écho',
  slug: 'echo',
  tagline: 'Deux cartes, un symbole en commun : trouve-le avant tout le monde.',
  tone: '--play-echo',
  logo: 'playEcho',
  backdrop: 'cards',
  ground: ECHO_HUB.ground,
  minPlayers: ECHO_SETTINGS.minPlayers,
  maxPlayers: ECHO_SETTINGS.maxPlayers,
  playable: true,
  maturity: 'new',
}
