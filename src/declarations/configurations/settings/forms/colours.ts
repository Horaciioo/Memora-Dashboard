import colours from '@/configurations/system/colours.json'
import { readString, readStringList } from '@/declarations/configurations/readers'

/**
 * Accent palette offered by the colour wheel
 * @type {{ defaultAccent: string, swatches: string[] }}
 */

export const COLOUR_SETTINGS = {
  defaultAccent: readString(colours.defaultAccent, {
    path: 'system/colours.defaultAccent',
    fallback: 'var(--color-brand-600)',
  }),
  swatches: readStringList(colours.swatches, {
    path: 'system/colours.swatches',
    fallback: [],
  }),
}
