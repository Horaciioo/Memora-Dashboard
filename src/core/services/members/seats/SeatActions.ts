import 'server-only'

import { prisma } from '@/core/lib/db'
import { notFound } from '@/core/lib/errors'
import type { SeatAction, SeatFamily } from '@/declarations/members/seats'

/**
 * State written on seat per gesture
 * @param {SeatAction} action - Gesture
 * @param {Date} now - Moment of the gesture
 * @return {{ revokedAt?: Date | null, forgottenAt?: Date }} - Columns to write
 */

const stateOf = (action: SeatAction, now: Date) =>
  action === 'restore'
    ? { revokedAt: null }
    : action === 'revoke'
      ? { revokedAt: now }
      : { revokedAt: now, forgottenAt: now }

/**
 * Session seats through interviews led
 * @param {string} accountId - Member
 * @param {string} sessionId - Recruitment session
 * @return {Promise<{ recruiter: boolean, observer: boolean }>} - Seats to carry the state
 */

const interviewTies = async (accountId: string, sessionId: string) => {
  const candidate = { sessionId }
  const [leads, sits] = await Promise.all([
    prisma.candidateRecruiter.count({ where: { accountId, candidate } }),
    prisma.recruitmentSeat.count({ where: { accountId, candidate } }),
  ])

  return { recruiter: leads > 0, observer: sits > 0 }
}

/**
 * Take back
 * @param {string} accountId - Member
 * @param {string} sessionId - Recruitment session
 * @param {SeatAction} action - Gesture
 * @return {Promise<void>} - Seats rewritten
 */

const actOnRecruitment = async (
  accountId: string,
  sessionId: string,
  action: SeatAction
): Promise<void> => {
  const state = stateOf(action, new Date())
  const where = { sessionId, accountId }
  const [recruiter, observer, ties] = await Promise.all([
    prisma.recruitmentRecruiter.count({ where }),
    prisma.recruitmentObserver.count({ where }),
    interviewTies(accountId, sessionId),
  ])

  // An interview alone holds no seat
  const seat = {
    where: { sessionId_accountId: { sessionId, accountId } },
    create: { sessionId, accountId, ...state },
    update: state,
  }

  await prisma.$transaction([
    ...(recruiter > 0 || ties.recruiter ? [prisma.recruitmentRecruiter.upsert(seat)] : []),
    ...(observer > 0 || ties.observer ? [prisma.recruitmentObserver.upsert(seat)] : []),
  ])
}

/**
 * Take back
 * @param {string} accountId - Member
 * @param {string} sessionId - Promotion
 * @param {SeatAction} action - Gesture
 * @return {Promise<void>} - Seat rewritten
 */

const actOnAcademy = async (
  accountId: string,
  sessionId: string,
  action: SeatAction
): Promise<void> => {
  const { count } = await prisma.academySessionReferent.updateMany({
    where: { sessionId, accountId },
    data: stateOf(action, new Date()),
  })

  if (count === 0) throw notFound()
}

/**
 * Apply gesture on temporary seats
 * @param {string} accountId - Member
 * @param {SeatFamily} family - Family of the session
 * @param {string} sessionId - Session identifier
 * @param {SeatAction} action - Gesture
 * @return {Promise<void>} - Seats rewritten
 */

export const applySeatAction = async (
  accountId: string,
  family: SeatFamily,
  sessionId: string,
  action: SeatAction
): Promise<void> =>
  family === 'academy'
    ? actOnAcademy(accountId, sessionId, action)
    : actOnRecruitment(accountId, sessionId, action)
