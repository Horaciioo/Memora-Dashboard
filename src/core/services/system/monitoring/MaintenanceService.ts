import 'server-only'

import { prisma } from '@/core/lib/db'
import { logger } from '@/core/lib/logger'
import { expiryHorizon } from '@/core/lib/notifications/expiry'
import { pruneSessions } from '@/core/services/auth/SessionService'
import { purgeChatMessages } from '@/core/services/lives/chat/ChatHistoryService'
import { purgeModerationLog } from '@/core/services/lives/modview/ModerationLogService'
import { purgeNexusTraces } from '@/core/services/nexus/NexusAuditService'
import { purgeDecidedRequests } from '@/core/services/unban/UnbanRequestService'
import { purgeErrorEvents } from '@/core/services/system/monitoring/ErrorEventService'
import { pruneOrphanFiles } from '@/core/services/system/files/FileService'
import { RETENTION_SETTINGS } from '@/declarations/configurations/settings'
import { RETENTION_POLICIES } from '@/declarations/system/security/privacy'
import { DAY_MS } from '@/utils/constants/time'

/**
 * What one maintenance pass removed
 * @typedef {Object} MaintenanceReport
 * @property {number} sessions - Expired sessions dropped
 * @property {number} notifications - Read notifications dropped
 * @property {number} pushDeliveries - Push journal lines dropped
 * @property {number} activityLogs - Journal entries dropped
 * @property {number} candidates - Rejected candidacies dropped
 * @property {number} bans - Lapsed blacklist entries dropped
 * @property {number} files - Orphan files dropped
 * @property {number} unbanRequests - Decided Deban. requests dropped
 * @property {number} storedBytes - Weight binaries add to backup
 */

export interface MaintenanceReport {
  sessions: number
  notifications: number
  pushDeliveries: number
  activityLogs: number
  moderationLogs: number
  chatMessages: number
  candidates: number
  bans: number
  files: number
  unbanRequests: number
  storedBytes: number
}

/**
 * Build cut-off date of retention
 * @param {number} days - Retention length
 * @return {Date} - Horizon
 */

const horizon = (days: number): Date => new Date(Date.now() - days * DAY_MS)

/**
 * Drop long-read notifications
 * @return {Promise<number>} - Removed count
 */

const pruneNotifications = async (): Promise<number> => {
  // Unread past window count as read
  await prisma.notification.updateMany({
    where: { readAt: null, createdAt: { lt: expiryHorizon() } },
    data: { readAt: new Date() },
  })

  const { count } = await prisma.notification.deleteMany({
    where: { readAt: { not: null, lt: horizon(RETENTION_POLICIES.readNotifications) } },
  })

  return count
}

/**
 * Drop push journal lines past window
 * @return {Promise<number>} - Removed count
 */

const prunePushDeliveries = async (): Promise<number> => {
  const { count } = await prisma.pushDelivery.deleteMany({
    where: { createdAt: { lt: horizon(RETENTION_POLICIES.pushDeliveries) } },
  })

  return count
}

/**
 * Drop journal past retention
 * @return {Promise<number>} - Removed count
 */

const pruneActivityLogs = async (): Promise<number> => {
  const { count } = await prisma.activityLog.deleteMany({
    where: { createdAt: { lt: horizon(RETENTION_POLICIES.activityLogs) } },
  })

  return count
}

/**
 * Drop unbecoming candidacies
 * @return {Promise<number>} - Removed count
 */

const pruneRejectedCandidates = async (): Promise<number> => {
  const cutoff = horizon(RETENTION_POLICIES.rejectedCandidates)

  // Candidate in team is member
  const { count } = await prisma.recruitmentCandidate.deleteMany({
    where: {
      updatedAt: { lt: cutoff },
      OR: [{ outcome: { isTerminal: true } }, { outcomeId: null }],
    },
  })

  return count
}

/**
 * Drop blacklist entries past window
 * @return {Promise<number>} - Removed count
 */

const pruneBans = async (): Promise<number> => {
  const { count } = await prisma.recruitmentBan.deleteMany({
    where: { createdAt: { lt: horizon(RETENTION_POLICIES.bannedCandidates) } },
  })

  return count
}

/**
 * Weigh stored binaries in database
 * @return {Promise<number>} - Bytes held
 */

const storedBytes = async (): Promise<number> => {
  const [row] = await prisma.$queryRaw<{ total: bigint | null }[]>`
    SELECT SUM(octet_length(data))::bigint AS total FROM storage_entries
  `

  return Number(row?.total ?? 0)
}

/**
 * Apply every retention policy once
 * @return {Promise<MaintenanceReport>} - What was removed
 */

export const runMaintenance = async (): Promise<MaintenanceReport> => {
  const [
    sessions,
    notifications,
    pushDeliveries,
    activityLogs,
    moderationLogs,
    chatMessages,
    candidates,
    bans,
    files,
    unbanRequests,
  ] = await Promise.all([
    pruneSessions(RETENTION_POLICIES.expiredSessions),
    pruneNotifications(),
    prunePushDeliveries(),
    pruneActivityLogs(),
    // Table not migrated keeps nothing
    purgeModerationLog().catch(() => 0),
    purgeChatMessages().catch(() => 0),
    pruneRejectedCandidates(),
    pruneBans(),
    pruneOrphanFiles(RETENTION_SETTINGS.orphanFileHours),
    purgeDecidedRequests().catch(() => 0),
  ])

  // Console keeps own report out
  await purgeNexusTraces().catch(() => undefined)
  await purgeErrorEvents().catch(() => undefined)

  const report: MaintenanceReport = {
    sessions,
    notifications,
    pushDeliveries,
    activityLogs,
    moderationLogs,
    chatMessages,
    candidates,
    bans,
    files,
    unbanRequests,
    // Weighed after the sweep
    storedBytes: await storedBytes(),
  }

  logger.info('[maintenance] retention pass complete', report)

  return report
}
