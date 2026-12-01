import 'server-only'

import { prisma } from '@/core/lib/db'
import { buildInsights } from '@/core/lib/lives/insights'
import type { LiveBaseline, LiveInsights } from '@/core/lib/lives/insights'
import { buildLiveReport } from '@/core/lib/lives/reports/report'
import type { LiveReport } from '@/core/lib/lives/reports/report'
import type { AccessScope } from '@/core/services/auth/ScopeService'
import { readBaseline } from '@/core/services/lives/monitoring/LiveBaselineService'
import { readLive } from '@/core/services/lives/LiveService'
import { liveNotes } from '@/core/services/lives/modview/ViewerCommentService'
import { readLiveTeam } from '@/core/services/lives/team/ModStintService'
import { readCoverage } from '@/core/services/lives/team/WatchCoverageService'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import type { LiveLogLine, LiveModTime } from '@/types/live/moderation'
import type { LiveNote } from '@/types/live/team'
import type { LiveView } from '@/types/live/lives'
import type { PermissionName } from '@/utils/constants/access/permissions'
import { HOUR_MS, MINUTE_MS } from '@/utils/constants/time'

/**
 * Report of a live and its log
 * @typedef {Object} LiveReportDetail
 * @property {LiveView} live - Live
 * @property {LiveReport} report - Figures
 * @property {LiveLogLine[]} log - Latest lines
 * @property {LiveModTime[]} team - Who moderated and for how long
 * @property {LiveNote[]} notes - Notes left on viewers during the live
 * @property {LiveInsights} insights - Chart data
 * @property {LiveBaseline | null} baseline - Average of earlier lives
 * @property {{ start: string, end: string }} period - Span the charts cover
 * @property {boolean} available - The log tables exist
 */

export interface LiveReportDetail {
  live: LiveView
  report: LiveReport
  log: LiveLogLine[]
  team: LiveModTime[]
  notes: LiveNote[]
  insights: LiveInsights
  baseline: LiveBaseline | null
  period: { start: string; end: string }
  available: boolean
}

/**
 * Read the report of one live
 * @param {string} liveId - Live
 * @param {AccessScope} scope - Viewer's perimeter
 * @param {string} viewerId - Member
 * @param {PermissionName[]} held - Permissions held
 * @return {Promise<LiveReportDetail>} - Report
 */

export const readLiveReport = async (
  liveId: string,
  scope: AccessScope,
  viewerId: string,
  held: PermissionName[]
): Promise<LiveReportDetail> => {
  const live = await readLive(liveId, scope, viewerId, held)
  const start = new Date(live.startedAt ?? live.plannedStartAt)
  // A live left open for days stops at the report ceiling
  const ceiling = new Date(start.getTime() + LIVE_SETTINGS.reportMaxHours * HOUR_MS)
  const end = live.endedAt
    ? new Date(Math.min(Date.parse(live.endedAt), +ceiling))
    : new Date(Math.min(Date.now(), +ceiling))
  // Wider slices keep the charts readable on a long live
  const bucketMinutes = Math.max(
    LIVE_SETTINGS.reportBucketMinutes,
    Math.ceil((end.getTime() - start.getTime()) / MINUTE_MS / LIVE_SETTINGS.reportMaxSlices)
  )

  // Levels tied to the live
  const entries = await prisma.liveconEntry.findMany({
    where: {
      OR: [
        { liveId },
        {
          youtuberId: { in: [live.youtuber.id] },
          startedAt: { lt: end },
          OR: [{ endedAt: null }, { endedAt: { gt: start } }],
        },
      ],
    },
    select: { startedAt: true, endedAt: true, level: { select: { level: true, name: true } } },
    orderBy: { startedAt: 'asc' },
  })
  const levels = entries.map((entry) => ({
    level: entry.level.level,
    name: entry.level.name,
    from: entry.startedAt < start ? start : entry.startedAt,
    to: entry.endedAt,
  }))

  // The log tables may not be migrated yet
  const [actions, presences, samples, baseline] = await Promise.all([
    prisma.moderationAction
      .findMany({
        where: { liveId },
        orderBy: { occurredAt: 'desc' },
        include: { actor: { select: { displayName: true } } },
      })
      .catch(() => null),
    prisma.modViewPresence
      .findMany({ where: { liveId }, include: { account: { select: { displayName: true } } } })
      .catch(() => null),
    // A client generated before the table existed has no model for it
    (async () =>
      prisma.liveSample.findMany({
        where: { liveId, at: { lte: end } },
        orderBy: { at: 'asc' },
        select: { at: true, viewers: true },
      }))().catch(() => []),
    readBaseline(live.youtuber.id, liveId, start).catch(() => null),
  ])

  // The tables may not exist yet
  const team = await readLiveTeam(liveId, end, live.endedAt !== null).catch(() => [])
  const notes = await liveNotes({
    youtuberId: live.youtuber.id,
    platform: live.platform,
    start,
    end,
  }).catch(() => [])

  const coverage = await readCoverage(liveId, start, end).catch(() => null)

  const nameOf = (row: { actor: { displayName: string } | null; actorLogin: string | null }) =>
    row.actor?.displayName ?? row.actorLogin ?? '?'

  const report = buildLiveReport({
    actions: (actions ?? []).map((row) => ({
      kind: row.kind,
      actorAccountId: row.actorAccountId,
      actorName: nameOf(row),
      targetPlatformUserId: row.targetPlatformUserId,
      occurredAt: row.occurredAt,
      succeeded: row.status === 'SUCCEEDED',
    })),
    presences: (presences ?? []).map((row) => ({
      accountId: row.accountId,
      name: row.account.displayName,
      visibleSeconds: row.visibleSeconds,
      activeSeconds: row.activeSeconds,
    })),
    levels,
    start,
    end,
    bucketMinutes,
  })

  const insights = buildInsights({
    actions: (actions ?? []).map((row) => ({
      kind: row.kind,
      actorKey: row.actorAccountId ?? `platform:${nameOf(row)}`,
      actorName: nameOf(row),
      isMember: row.actorAccountId !== null,
      targetLogin: row.targetLogin,
      reason: row.reason,
      occurredAt: row.occurredAt,
      succeeded: row.status === 'SUCCEEDED',
      origin: row.origin,
      liveconLevel: row.liveconLevel,
    })),
    samples,
    levels,
    start,
    end,
    bucketMinutes,
  })

  return {
    live,
    report: { ...report, coverage },
    insights,
    team,
    notes,
    baseline,
    period: { start: start.toISOString(), end: end.toISOString() },
    available: actions !== null && presences !== null,
    log: (actions ?? []).slice(0, LIVE_SETTINGS.logLines).map((row) => ({
      id: row.id,
      kind: row.kind,
      actorKey: row.actorAccountId ?? `platform:${nameOf(row)}`,
      actorName: nameOf(row),
      isMember: row.actorAccountId !== null,
      targetLogin: row.targetLogin,
      durationSeconds: row.durationSeconds,
      reason: row.reason,
      excerpt: row.messageExcerpt,
      origin: row.origin,
      status: row.status,
      liveconLevel: row.liveconLevel,
      occurredAt: row.occurredAt.toISOString(),
    })),
  }
}
