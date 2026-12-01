import perimeter from '@/configurations/system/perimeter.json'
import { readBoolean } from '@/declarations/configurations/readers'

/**
 * Creator perimeter settings
 * @type {{ includeUnassigned: boolean }}
 */

export const SCOPE_SETTINGS = {
  includeUnassigned: readBoolean(perimeter.includeUnassigned, {
    path: 'system/perimeter.includeUnassigned',
    fallback: true,
  }),
}
