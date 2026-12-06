import type { FeatureDefinition } from '@/declarations/features/types'

/**
 * Christmas switch key
 * @type {string}
 */

export const CHRISTMAS_FEATURE = 'season-christmas'

/**
 * Seasonal decors
 * @type {FeatureDefinition[]}
 */

export const SEASON_FEATURES: FeatureDefinition[] = [
  {
    key: CHRISTMAS_FEATURE,
    label: 'Noël',
    description: 'Neige, couleurs de fête et bonnet, du 6 décembre au 6 janvier.',
    kind: 'system',
    section: 'seasons',
  },
]
