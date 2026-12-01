import 'server-only'

import type { Prisma } from '@prisma/client'

import { prisma } from '@/core/lib/db'
import { rankScores, tournamentXp } from '@/core/lib/play'
import { isFeatureOn } from '@/core/services/features'
import { PLAY_JOURNAL, PLAY_OUTCOME_LABELS, PLAY_SETTINGS } from '@/declarations/play'
import { journalPlay } from '@/core/services/play/PlayJournalService'
import type { PlayJournalInput } from '@/core/services/play/PlayJournalService'
import { botIdsAmong, humanResults } from '@/core/services/play/bots/BotRewardService'
import { recordResults } from '@/core/services/play/progress/StatService'
import { cloneTable, loadSession } from '@/core/services/play/room/PlaySessionService'
import { isPresent } from '@/core/lib/play/room/session'
import type { LoadedSession } from '@/core/lib/play/room/session'
import { PlayOutcomes, PlayStatuses } from '@/utils/constants/games/play'

/**
 * Rank the tournament and pay its players
 * @param {Prisma.TransactionClient} tx - Transaction
 * @param {LoadedSession} last - Last game
 * @return {Promise<PlayJournalInput[]>} - Journal lines
 */

const closeTournament = async (
  tx: Prisma.TransactionClient,
  last: LoadedSession
): Promise<PlayJournalInput[]> => {
  const tournament = last.tournament!
  const seats = await tx.playSeat.findMany({
    where: { session: { tournamentId: tournament.id }, kickedAt: null },
    select: { accountId: true, score: true },
  })

  // Cumulated scores, only the last table contends
  const totals = new Map<string, number>()
  for (const seat of seats)
    totals.set(seat.accountId, (totals.get(seat.accountId) ?? 0) + seat.score)
  const gone = new Set(
    [...totals.keys()].filter(
      (accountId) => !last.seats.some((seat) => seat.accountId === accountId && isPresent(seat))
    )
  )
  const pays =
    totals.size - gone.size >= PLAY_SETTINGS.rewards.minPlayers && (await isFeatureOn('play.xp'))
  const ranked = rankScores(totals, gone).map((standing) => ({
    ...standing,
    xp:
      pays && !gone.has(standing.accountId)
        ? tournamentXp(standing.outcome, tournament.gamesCount)
        : 0,
  }))
  const results = humanResults(ranked, await botIdsAmong(tx, [...totals.keys()]))

  await recordResults(
    tx,
    last.game,
    results.map((result) => ({
      accountId: result.accountId,
      outcome: null,
      xp: result.xp,
      seconds: 0,
      tournament: { won: !gone.has(result.accountId) && result.outcome === PlayOutcomes.Win },
    }))
  )
  await tx.playTournament.update({
    where: { id: tournament.id },
    data: { status: PlayStatuses.Finished, finishedAt: new Date() },
  })

  return results.map((result) => ({
    eventType: 'PlayFinished',
    subjectId: result.accountId,
    actorId: null,
    game: last.game,
    template: PLAY_JOURNAL.tournament,
    values: { outcome: PLAY_OUTCOME_LABELS[result.outcome], xp: result.xp },
  }))
}

/**
 * Chain the next game or close the tournament
 * @param {string} sessionId - Game just finished
 * @return {Promise<string | null>} - Next game
 */

export const advanceTournament = async (sessionId: string): Promise<string | null> => {
  const { next, lines } = await prisma.$transaction(async (tx) => {
    const session = await loadSession(sessionId, tx)
    const tournament = session.tournament
    if (!tournament || tournament.status !== PlayStatuses.Running) return { next: null, lines: [] }

    const isLast = (session.tournamentIndex ?? 0) + 1 >= tournament.gamesCount
    if (!isLast && session.seats.some(isPresent)) {
      const id = await cloneTable(tx, session, {
        tournamentId: session.tournamentId,
        tournamentIndex: (session.tournamentIndex ?? 0) + 1,
      })

      return { next: id, lines: [] }
    }

    return { next: null, lines: await closeTournament(tx, session) }
  })
  await journalPlay(...lines)

  return next
}

/**
 * Standings of a tournament so far
 * @param {string} tournamentId - Tournament
 * @return {Promise<{ accountId: string, score: number }[]>} - Totals, best first
 */

export const tournamentStandings = async (tournamentId: string) => {
  const totals = await prisma.playSeat.groupBy({
    by: ['accountId'],
    where: { session: { tournamentId }, kickedAt: null },
    _sum: { score: true },
  })

  return totals
    .map((total) => ({ accountId: total.accountId, score: total._sum.score ?? 0 }))
    .sort((left, right) => right.score - left.score)
}
