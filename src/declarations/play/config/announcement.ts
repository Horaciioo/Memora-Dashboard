import type { FieldDefinition } from '@/types/content/forms'
import { PLAY_CONFIG_COPY, PLAY_CONFIG_LIMITS } from '@/declarations/play/config/general'

/**
 * Field of the announcement drawer
 * @type {FieldDefinition[]}
 */

export const PLAY_ANNOUNCEMENT_FIELDS: FieldDefinition[] = [
  {
    name: 'announcement',
    kind: 'textarea',
    label: PLAY_CONFIG_COPY.announcementField,
    maxLength: PLAY_CONFIG_LIMITS.announcementMax,
  },
]
