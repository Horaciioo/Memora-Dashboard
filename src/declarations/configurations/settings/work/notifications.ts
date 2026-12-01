import notifications from '@/configurations/system/notifications.json'
import { readInteger } from '@/declarations/configurations/readers'
import { maxPerPage } from '@/declarations/configurations/settings/forms/pagination'

const pageSize = readInteger(notifications.pageSize, {
  path: 'system/notifications.pageSize',
  fallback: 40,
  min: 1,
  max: maxPerPage,
})

/**
 * Personal notification bounds
 * @type {{ panelSize: number, pageSize: number, maxActions: number, maxMentions: number, mentionResults: number, mentionMatchMs: number, mentionCalmMs: number, staleMs: number }}
 */

export const NOTIFICATION_SETTINGS = {
  pageSize,
  // Quiet time between two rings of the bell
  ringGapMs: readInteger(notifications.ringGapMs, {
    path: 'system/notifications.ringGapMs',
    fallback: 30000,
    min: 1000,
    max: 3_600_000,
  }),
  // Rows per page of the notifications page
  listSize: readInteger(notifications.listSize, {
    path: 'system/notifications.listSize',
    fallback: 10,
    min: 1,
    max: pageSize,
  }),
  // Hours an unread notification waits before it counts as read
  unreadExpiryHours: readInteger(notifications.unreadExpiryHours, {
    path: 'system/notifications.unreadExpiryHours',
    fallback: 24,
    min: 1,
    max: 24 * 30,
  }),
  panelSize: readInteger(notifications.panelSize, {
    path: 'system/notifications.panelSize',
    fallback: 5,
    min: 1,
    max: pageSize,
  }),
  maxActions: readInteger(notifications.maxActions, {
    path: 'system/notifications.maxActions',
    fallback: 3,
    min: 0,
    max: pageSize,
  }),
  maxMentions: readInteger(notifications.maxMentions, {
    path: 'system/notifications.maxMentions',
    fallback: 10,
    min: 1,
  }),
  mentionMatchMs: readInteger(notifications.mentionMatchMs, {
    path: 'system/notifications.mentionMatchMs',
    fallback: 15_000,
    min: 1000,
  }),
  mentionCalmMs: readInteger(notifications.mentionCalmMs, {
    path: 'system/notifications.mentionCalmMs',
    fallback: 10_000,
    min: 1000,
  }),
  mentionResults: readInteger(notifications.mentionResults, {
    path: 'system/notifications.mentionResults',
    fallback: 6,
    min: 1,
  }),
  staleMs: readInteger(notifications.staleMs, {
    path: 'system/notifications.staleMs',
    fallback: 60_000,
    min: 0,
  }),
}

/**
 * Live notification bubbles
 * @type {{ pollMs: number, holdMs: number, closeMs: number, delayMs: number, gapPx: number, edgePx: number }}
 */

export const NUDGE_SETTINGS = {
  pollMs: readInteger(notifications.pollMs, {
    path: 'system/notifications.pollMs',
    fallback: 60000,
    min: 10000,
  }),
  holdMs: readInteger(notifications.nudgeHoldMs, {
    path: 'system/notifications.nudgeHoldMs',
    fallback: 12000,
    min: 1000,
  }),
  closeMs: readInteger(notifications.nudgeCloseMs, {
    path: 'system/notifications.nudgeCloseMs',
    fallback: 320,
    min: 0,
  }),
  delayMs: readInteger(notifications.nudgeDelayMs, {
    path: 'system/notifications.nudgeDelayMs',
    fallback: 400,
    min: 0,
  }),
  gapPx: readInteger(notifications.nudgeGapPx, {
    path: 'system/notifications.nudgeGapPx',
    fallback: 10,
    min: 0,
  }),
  edgePx: readInteger(notifications.nudgeEdgePx, {
    path: 'system/notifications.nudgeEdgePx',
    fallback: 16,
    min: 0,
  }),
} as const
