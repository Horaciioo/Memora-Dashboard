import agenda from '@/configurations/system/agenda.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Busy detection windows and caps
 * @type {{ busyHorizonDays: number, busyDefaultMinutes: number, busyListMax: number }}
 */

export const AGENDA_SETTINGS = {
  busyHorizonDays: readInteger(agenda.busyHorizonDays, {
    path: 'system/agenda.busyHorizonDays',
    fallback: 90,
    min: 1,
  }),
  busyDefaultMinutes: readInteger(agenda.busyDefaultMinutes, {
    path: 'system/agenda.busyDefaultMinutes',
    fallback: 60,
    min: 1,
  }),
  busyListMax: readInteger(agenda.busyListMax, {
    path: 'system/agenda.busyListMax',
    fallback: 3,
    min: 1,
  }),
}
