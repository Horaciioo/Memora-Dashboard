import management from '@/configurations/system/management.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Management board bounds
 * @type {{ rowLimit: number, recentNoteDays: number, newcomerDays: number, veteranDays: number }}
 */

export const MANAGEMENT_SETTINGS = {
  rowLimit: readInteger(management.rowLimit, {
    path: 'system/management.rowLimit',
    fallback: 500,
    min: 1,
  }),
  recentNoteDays: readInteger(management.recentNoteDays, {
    path: 'system/management.recentNoteDays',
    fallback: 30,
    min: 1,
  }),
  newcomerDays: readInteger(management.newcomerDays, {
    path: 'system/management.newcomerDays',
    fallback: 30,
    min: 1,
  }),
  veteranDays: readInteger(management.veteranDays, {
    path: 'system/management.veteranDays',
    fallback: 365,
    min: 1,
  }),
}
