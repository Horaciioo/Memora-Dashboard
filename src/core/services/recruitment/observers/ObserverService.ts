import 'server-only'

import { prisma } from '@/core/lib/db'
import { conflict, forbidden, notFound } from '@/core/lib/errors'
import { readSeatStates } from '@/core/services/recruitment/readers/SeatReader'

/**
 * Observer sits in on
 * @param {string} candidateId - Candidate identifier
 * @param {string} accountId - Observer
 * @param {boolean} joined - Wanted state
 * @param {boolean} canManage - Manages recruitment
 * @return {Promise<string>} - Session identifier
 */

export const setObserving = async (
  candidateId: string,
  accountId: string,
  joined: boolean,
  canManage: boolean
): Promise<string> => {
  const candidate = await prisma.recruitmentCandidate.findUnique({
    where: { id: candidateId },
    select: { sessionId: true },
  })
  if (!candidate) throw notFound()

  // Leaving always works
  if (!joined) {
    await prisma.recruitmentSeat.deleteMany({ where: { candidateId, accountId } })

    return candidate.sessionId
  }

  // Session seat keeps page open
  const state = (await readSeatStates(accountId, candidate.sessionId)).get(candidate.sessionId)
  if (!canManage && !state?.observing && !state?.recruiting) throw forbidden()

  // Recruiter never observes own candidate interview
  const leads = await prisma.candidateRecruiter.findUnique({
    where: { candidateId_accountId: { candidateId, accountId } },
  })
  if (leads) throw conflict()

  await prisma.recruitmentSeat.upsert({
    where: { candidateId_accountId: { candidateId, accountId } },
    create: { candidateId, accountId },
    update: {},
  })

  return candidate.sessionId
}
