import 'server-only'

import { prisma } from '@/core/lib/db'
import { conflict, forbidden, notFound } from '@/core/lib/errors'
import { readBodyText } from '@/core/lib/play'
import {
  BaccalaureatPhases,
  baccalaureatSettingsOf,
  finishedVoters,
  fitsLetter,
  keepsAnswer,
  roundPhase,
  scoreAnswers,
} from '@/core/lib/play/baccalaureat'
import { BACCALAUREAT_SETTINGS, PLAY_ERRORS } from '@/declarations/play'
import type { EngineSession, EngineStep } from '@/types/games/play/engine'
import { latestRound } from '@/core/services/play/baccalaureat/BaccalaureatRoundService'

/**
 * Judge someone else's word
 * @param {EngineSession} session - Game
 * @param {string} accountId - Voter
 * @param {Record<string, unknown>} raw - Body with answerId and accepted
 * @return {Promise<EngineStep>} - Step
 */

export const castVote = async (
  session: EngineSession,
  accountId: string,
  raw: Record<string, unknown>
): Promise<EngineStep> => {
  const answerId = readBodyText(raw, 'answerId', PLAY_ERRORS.unknownAction)
  const answer = await prisma.baccalaureatAnswer.findFirst({
    where: { id: answerId, round: { sessionId: session.id } },
    include: { round: true },
  })
  if (!answer) throw notFound(PLAY_ERRORS.roundMissing)
  if (roundPhase(answer.round) !== BaccalaureatPhases.Review)
    throw conflict(PLAY_ERRORS.notReviewing)
  if (answer.accountId === accountId) throw forbidden(PLAY_ERRORS.ownAnswer)

  // A vote is locked once cast
  const voteKey = { answerId_voterId: { answerId, voterId: accountId } }
  if (await prisma.baccalaureatVote.findUnique({ where: voteKey }))
    throw conflict(PLAY_ERRORS.alreadyVoted)
  await prisma.baccalaureatVote.upsert({
    where: voteKey,
    create: { answerId, voterId: accountId, accepted: raw.accepted !== false },
    update: {},
  })
  await scoreIfJudged(session, answer.roundId)

  return { changed: true, finished: false, deadline: null }
}

/**
 * Count the round once nobody has anything left to judge
 * @param {EngineSession} session - Game
 * @param {string} roundId - Round
 * @return {Promise<boolean>} - Counted by this call
 */

export const scoreIfJudged = async (session: EngineSession, roundId: string): Promise<boolean> => {
  const answers = await prisma.baccalaureatAnswer.findMany({
    where: { roundId },
    select: { accountId: true, votes: { select: { voterId: true } } },
  })
  const isComplete = finishedVoters(answers, session.players).length === session.players.length

  return isComplete ? scoreRound(session, roundId) : false
}

/**
 * Count the round, once
 * @param {EngineSession} session - Game
 * @param {string} roundId - Round
 * @return {Promise<boolean>} - Counted by this call
 */

export const scoreRound = async (session: EngineSession, roundId: string): Promise<boolean> =>
  prisma.$transaction(async (tx) => {
    // Claim the count
    const { count } = await tx.baccalaureatRound.updateMany({
      where: { id: roundId, closedAt: { not: null }, scoredAt: null },
      data: { scoredAt: new Date() },
    })
    if (!count) return false

    const round = await tx.baccalaureatRound.findUniqueOrThrow({
      where: { id: roundId },
      include: { answers: { include: { votes: true } } },
    })

    // Verdict of the others still seated
    const judged = round.answers.map((answer) => {
      const votes = answer.votes.filter(
        (vote) => vote.voterId !== answer.accountId && session.players.includes(vote.voterId)
      )
      const rejects = votes.filter((vote) => !vote.accepted).length

      return {
        ...answer,
        valid: keepsAnswer({
          fits: fitsLetter(answer.word, round.letter),
          accepts: votes.length - rejects,
          rejects,
        }),
      }
    })
    const points = scoreAnswers(judged, baccalaureatSettingsOf(session.settings).sharedRule)

    // Answers grouped by result
    const groups = Map.groupBy(judged, (answer) => `${answer.valid}:${points.get(answer.id) ?? 0}`)
    for (const [key, answers] of groups) {
      const [valid, value] = key.split(':')
      await tx.baccalaureatAnswer.updateMany({
        where: { id: { in: answers.map((answer) => answer.id) } },
        data: { valid: valid === 'true', points: Number(value) },
      })
    }

    // Stopper paid when every word holds
    const stopperWords = judged.filter((answer) => answer.accountId === round.stoppedById)
    const categories = baccalaureatSettingsOf(session.settings).categories.length
    const bonus =
      stopperWords.length >= categories && stopperWords.every((answer) => answer.valid)
        ? BACCALAUREAT_SETTINGS.points.stopBonus
        : 0
    if (bonus) await tx.baccalaureatRound.update({ where: { id: roundId }, data: { bonus } })

    // Seat totals
    const earned = Map.groupBy(judged, (answer) => answer.accountId)
    for (const [accountId, answers] of earned) {
      const total =
        answers.reduce((sum, answer) => sum + (points.get(answer.id) ?? 0), 0) +
        (accountId === round.stoppedById ? bonus : 0)
      if (total) {
        await tx.playSeat.updateMany({
          where: { sessionId: session.id, accountId },
          data: { score: { increment: total } },
        })
      }
    }

    return true
  })

/**
 * Host cuts the review short
 * @param {EngineSession} session - Game
 * @return {Promise<string>} - Round to count
 */

export const reviewedRoundId = async (session: EngineSession): Promise<string> => {
  const round = await latestRound(session.id)
  if (!round || roundPhase(round) !== BaccalaureatPhases.Review)
    throw conflict(PLAY_ERRORS.notReviewing)

  return round.id
}
