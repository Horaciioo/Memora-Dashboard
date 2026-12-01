import home from '@/configurations/system/home.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * Home windows and caps
 * @type {{ birthdayWindowDays: number, birthdayMax: number }}
 */

export const HOME_SETTINGS = {
  birthdayWindowDays: readInteger(home.birthdayWindowDays, {
    path: 'system/home.birthdayWindowDays',
    fallback: 30,
    min: 1,
  }),
  birthdayMax: readInteger(home.birthdayMax, {
    path: 'system/home.birthdayMax',
    fallback: 4,
    min: 1,
  }),
  plannedWindowDays: readInteger(home.plannedWindowDays, {
    path: 'system/home.plannedWindowDays',
    fallback: 30,
    min: 1,
  }),
  plannedMax: readInteger(home.plannedMax, {
    path: 'system/home.plannedMax',
    fallback: 5,
    min: 1,
  }),
  awayMax: readInteger(home.awayMax, {
    path: 'system/home.awayMax',
    fallback: 5,
    min: 1,
  }),
  taskMax: readInteger(home.taskMax, {
    path: 'system/home.taskMax',
    fallback: 4,
    min: 1,
  }),
}
