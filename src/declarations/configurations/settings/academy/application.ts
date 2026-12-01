import application from '@/configurations/system/application.json'
import { readInteger } from '@/declarations/configurations/readers'
import { maxPerPage } from '@/declarations/configurations/settings/forms/pagination'

/**
 * Installed application
 * @type {{ installHintVisits: number, appTalkLaterHours: number, updateCheckMs: number, dockSlots: number, pushTtlSeconds: number, pushRecipientsPerJob: number, journalPageSize: number }}
 */

export const APPLICATION_SETTINGS = {
  // Visits before install hint
  installHintVisits: readInteger(application.installHintVisits, {
    path: 'system/application.installHintVisits',
    fallback: 3,
    min: 1,
  }),
  // Quiet time after Later
  appTalkLaterHours: readInteger(application.appTalkLaterHours, {
    path: 'system/application.appTalkLaterHours',
    fallback: 12,
    min: 1,
    max: 168,
  }),
  // Gap between two update checks
  updateCheckMs: readInteger(application.updateCheckMs, {
    path: 'system/application.updateCheckMs',
    fallback: 1_800_000,
    min: 60_000,
  }),
  // Pages beside Home
  dockSlots: readInteger(application.dockSlots, {
    path: 'system/application.dockSlots',
    fallback: 3,
    min: 1,
    max: 4,
  }),
  // Push service keeps undelivered push
  pushTtlSeconds: readInteger(application.pushTtlSeconds, {
    path: 'system/application.pushTtlSeconds',
    fallback: 86_400,
    min: 60,
    max: 2_419_200,
  }),
  pushRecipientsPerJob: readInteger(application.pushRecipientsPerJob, {
    path: 'system/application.pushRecipientsPerJob',
    fallback: 200,
    min: 1,
  }),
  journalPageSize: readInteger(application.journalPageSize, {
    path: 'system/application.journalPageSize',
    fallback: 50,
    min: 1,
    max: maxPerPage,
  }),
}
