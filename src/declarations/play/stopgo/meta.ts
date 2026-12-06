import type { PlayGameMeta } from '@/declarations/play/shared/meta'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'
import { STOPGO_HUB } from '@/declarations/play/stopgo/art'
import { STOPGO_SLUG } from '@/utils/constants/games/stopgo'

// StopGo identity
export const STOPGO_META: PlayGameMeta = {
  label: 'Stop & Go',
  slug: STOPGO_SLUG,
  tagline: 'Une course de cartes, des attaques à poser et des parades à garder, arrive pile.',
  tone: '--play-stopgo',
  logo: 'playStopGo',
  backdrop: 'road',
  ground: STOPGO_HUB.ground,
  minPlayers: STOPGO_SETTINGS.minPlayers,
  maxPlayers: STOPGO_SETTINGS.maxPlayers,
  playable: true,
  maturity: 'beta',
}
