import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import type { ModReasonChoice, ModReasonKind } from '@/types/live/actions'

export const REASON_KINDS = ['warn', 'timeout', 'ban'] as const satisfies readonly ModReasonKind[]

/**
 * Bounds of the saved reasons
 * @type {Record<string, number>}
 */

export const REASON_LIMITS = {
  maxTotal: LIVE_SETTINGS.savedReasonsMax,
  maxName: LIVE_SETTINGS.savedReasonNameMax,
  maxFavorites: LIVE_SETTINGS.savedReasonFavoritesMax,
  maxId: 40,
} as const

/**
 * Origin tag of a reason
 * @type {Record<ModReasonChoice['source'], { label: string, className: string }>}
 */

export const REASON_SOURCES: Record<
  ModReasonChoice['source'],
  { label: string; className: string }
> = {
  personal: { label: 'Personnel', className: 'text-[var(--color-ink-accent)]' },
  panel: { label: 'Panel', className: 'text-[var(--color-info)]' },
}

/**
 * Button reusing the last reason, per sanction
 * @type {Record<ModReasonKind, { last: string, none: string }>}
 */

export const REASON_LAST_COPY: Record<ModReasonKind, { last: string; none: string }> = {
  warn: { last: 'Dernier averto. envoyé ({name})', none: 'Aucun averto. envoyé' },
  timeout: { last: 'Dernier TO envoyé ({name})', none: 'Aucun TO envoyé' },
  ban: { last: 'Dernier ban envoyé ({name})', none: 'Aucun ban envoyé' },
}

/**
 * Wording of the saved reasons
 * @type {Record<string, string>}
 */

export const REASON_COPY = {
  page: 'Mes raisons',
  intro: 'Tes raisons s’affichent dans la box d’avertissement, d’exclusion et de ban.',
  favorites: 'Favoris',
  noFavorite: 'Aucun favori pour cette sanction. Choisis-en dans « Mes raisons ».',
  all: 'Toutes les raisons',
  panel: 'Panel',
  add: 'Nouvelle raison',
  full: 'Liste pleine',
  empty: 'Aucune raison enregistrée.',
  edit: 'Modifier',
  remove: 'Retirer',
  grab: 'Glisser pour réordonner',
  unnamed: 'Nouvelle raison',
  kind: 'Type de sanction',
  name: 'Nom',
  nameHint: 'Spam',
  text: 'Description',
  textHint: 'La raison envoyée avec la sanction',
  textMissing: 'Une raison sans description n’est pas gardée.',
  favorite: 'Mettre en favori',
  unfavorite: 'Retirer des favoris',
  favoritesFull: '{max} favoris au maximum',
} as const
