import type { FieldDefinition } from '@/types/content/forms'
import { PLAY_CONFIG_COPY, PLAY_CONFIG_LIMITS } from '@/declarations/play/config/general'

/**
 * Fields of the boost drawer
 * @type {FieldDefinition[]}
 */

export const PLAY_BOOST_FIELDS: FieldDefinition[] = [
  {
    name: 'percent',
    kind: 'number',
    label: PLAY_CONFIG_COPY.boostPercent,
    hint: PLAY_CONFIG_COPY.boostPercentHint,
    required: true,
    min: 1,
    max: PLAY_CONFIG_LIMITS.boostMax,
  },
  {
    name: 'until',
    kind: 'datetime',
    label: PLAY_CONFIG_COPY.boostUntil,
    hint: PLAY_CONFIG_COPY.boostUntilHint,
  },
]
