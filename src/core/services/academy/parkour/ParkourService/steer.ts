import 'server-only'
import { REVIEW_DUE_PHASES } from '@/core/lib/academy/journey/parkour'
import { BULK_RULES, PLACEMENTS, stagesFrom } from '@/core/lib/academy/journey/steering'
import type { BulkAction, PlacementKey } from '@/core/lib/academy/journey/steering'
import { prisma } from '@/core/lib/db'
import { conflict, notFound } from '@/core/lib/errors'
import type { AcademyScope } from '@/core/services/academy/AcademyScope'
import {
  DUE_COLUMNS,
  planReview,
  syncStages,
} from '@/core/services/academy/parkour/ParkourService/reviews'
import { loadJunior, phaseOf } from '@/core/services/academy/parkour/ParkourService/shared'
import type { ParkourRow } from '@/core/services/academy/parkour/ParkourService/shared'
import { notify } from '@/core/services/system/NotificationService'
import { STEERING_COPY } from '@/declarations/academy/steering'
import { juniorTargetId } from '@/declarations/notifications/targets'
import {
  AcademyJuniorStatuses,
  AcademySessionStatuses,
  AcademyStages,
  ReviewStatuses,
} from '@/utils/constants/training/academy'

/**
 * Place one loaded junior
 * @param {ParkourRow} row - Junior row
 * @param {PlacementKey} key - Moment reached
 * @return {Promise<boolean>} - Moved
 */

const place = async (row: ParkourRow, key: PlacementKey): Promise<boolean> => {
  const stage = PLACEMENTS[key]
  if (row.stage === stage) return false

  const dueColumn = DUE_COLUMNS[stage as keyof typeof DUE_COLUMNS]

  // What lies ahead is undone
  await prisma.$transaction([
    prisma.academyReview.updateMany({
      where: {
        juniorId: row.id,
        stage: { in: stagesFrom(stage) },
        status: { in: [ReviewStatuses.Submitted, ReviewStatuses.Validated] },
      },
      data: { status: ReviewStatuses.Rejected },
    }),
    prisma.academyJunior.update({
      where: { id: row.id },
      data: { stage, ...(dueColumn ? { [dueColumn]: new Date() } : {}) },
    }),
  ])
  if (dueColumn) await planReview(row, stage)

  return true
}

/**
 * Check a junior can be moved
 * @param {ParkourRow} row - Junior row
 * @return {void} - Throws when not
 */

const assertMovable = (row: ParkourRow): void => {
  if (row.status !== AcademyJuniorStatuses.Active) throw conflict(STEERING_COPY.placeNotActive)
  if (row.session.status !== AcademySessionStatuses.Running) {
    throw conflict(STEERING_COPY.placeNotRunning)
  }
  if (row.stage === AcademyStages.Preparation) throw conflict(STEERING_COPY.placeNotStarted)
}

/**
 * Place one junior
 * @param {string} juniorId - Junior identifier
 * @param {PlacementKey} key - Moment reached
 * @param {AcademyScope} scope - Visibility fragment
 * @return {Promise<void>} - Placed
 */

export const placeJunior = async (
  juniorId: string,
  key: PlacementKey,
  scope: AcademyScope
): Promise<void> => {
  const row = await loadJunior(juniorId, scope)
  assertMovable(row)

  await place(row, key)
}

/**
 * Active juniors of a running promotion
 * @param {string} sessionId - Promotion
 * @param {AcademyScope} scope - Visibility fragment
 * @return {Promise<ParkourRow[]>} - Juniors on the journey
 */

const runningSeats = async (sessionId: string, scope: AcademyScope): Promise<ParkourRow[]> => {
  const session = await prisma.academySession.findFirst({
    where: { id: sessionId, ...scope.session },
    select: { status: true },
  })
  if (!session) throw notFound()
  if (session.status !== AcademySessionStatuses.Running) {
    throw conflict(STEERING_COPY.notRunning)
  }

  const seats = await prisma.academyJunior.findMany({
    where: {
      sessionId,
      status: AcademyJuniorStatuses.Active,
      stage: { not: AcademyStages.Preparation },
      ...scope.juniors,
    },
    select: { id: true },
  })

  return Promise.all(seats.map((seat) => loadJunior(seat.id)))
}

/**
 * Force check-ins for all
 * @param {string} sessionId - Promotion
 * @param {Exclude<BulkAction, 'secondPeriod'>} action - Check-in reached
 * @param {AcademyScope} scope - Visibility fragment
 * @return {Promise<number>} - Juniors moved
 */

export const forceReviews = async (
  sessionId: string,
  action: Exclude<BulkAction, 'secondPeriod'>,
  scope: AcademyScope
): Promise<number> => {
  const seats = await runningSeats(sessionId, scope)
  let moved = 0

  for (const row of seats) {
    if (!BULK_RULES[action].moves.includes(phaseOf(row))) continue
    if (await place(row, action)) moved += 1
  }

  return moved
}

/**
 * Remind referents of check-ins they owe
 * @param {string} sessionId - Promotion
 * @param {AcademyScope} scope - Visibility fragment
 * @return {Promise<number>} - Reminders sent
 */

export const remindReferents = async (sessionId: string, scope: AcademyScope): Promise<number> => {
  const due = (await runningSeats(sessionId, scope)).filter(
    (row) => row.referentId && REVIEW_DUE_PHASES.includes(phaseOf(row))
  )

  for (const row of due) {
    await notify({
      kind: 'PimReviewDue',
      recipients: [row.referentId!],
      actorId: null,
      target: 'junior',
      targetId: juniorTargetId(row.sessionId, row.id),
      subject: row.account.displayName,
    })
  }

  return due.length
}

/**
 * Recount stages from lives
 * @param {string} sessionId - Promotion
 * @param {AcademyScope} scope - Visibility fragment
 * @return {Promise<void>} - Recounted
 */

export const recountStages = async (sessionId: string, scope: AcademyScope): Promise<void> => {
  const seats = await runningSeats(sessionId, scope)

  await syncStages(seats.map((row) => row.id))
}
