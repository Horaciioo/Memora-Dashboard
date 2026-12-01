import retention from '@/configurations/system/retention.json'
import { readInteger } from '@/declarations/configurations/readers'

/**
 * How long each family of personal data is kept
 * @type {{ expiredSessionDays: number, readNotificationDays: number, activityLogDays: number, moderationLogDays: number, chatMessageDays: number, rejectedCandidateDays: number, bannedCandidateDays: number, orphanFileHours: number, consentVersion: number, unbanDecidedDays: number }}
 */

export const RETENTION_SETTINGS = {
  expiredSessionDays: readInteger(retention.expiredSessionDays, {
    path: 'system/retention.expiredSessionDays',
    fallback: 7,
    min: 1,
  }),
  readNotificationDays: readInteger(retention.readNotificationDays, {
    path: 'system/retention.readNotificationDays',
    fallback: 90,
    min: 1,
  }),
  pushDeliveryDays: readInteger(retention.pushDeliveryDays, {
    path: 'system/retention.pushDeliveryDays',
    fallback: 30,
    min: 1,
  }),
  activityLogDays: readInteger(retention.activityLogDays, {
    path: 'system/retention.activityLogDays',
    fallback: 365,
    min: 30,
  }),
  moderationLogDays: readInteger(retention.moderationLogDays, {
    path: 'system/retention.moderationLogDays',
    fallback: 180,
    min: 7,
  }),
  chatMessageDays: readInteger(retention.chatMessageDays, {
    path: 'system/retention.chatMessageDays',
    fallback: 180,
    min: 1,
  }),
  rejectedCandidateDays: readInteger(retention.rejectedCandidateDays, {
    path: 'system/retention.rejectedCandidateDays',
    fallback: 180,
    min: 1,
  }),
  bannedCandidateDays: readInteger(retention.bannedCandidateDays, {
    path: 'system/retention.bannedCandidateDays',
    fallback: 730,
    min: 1,
  }),
  orphanFileHours: readInteger(retention.orphanFileHours, {
    path: 'system/retention.orphanFileHours',
    fallback: 24,
    min: 1,
  }),
  consentVersion: readInteger(retention.consentVersion, {
    path: 'system/retention.consentVersion',
    fallback: 1,
    min: 1,
  }),
  // Decided requests go with their history
  unbanDecidedDays: readInteger(retention.unbanDecidedDays, {
    path: 'system/retention.unbanDecidedDays',
    fallback: 365,
    min: 30,
  }),
}
