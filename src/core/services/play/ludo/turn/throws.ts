import 'server-only'

import type { LudoLine } from '@/core/lib/play/ludo'
import { storedPending, writeLines } from '@/core/services/play/ludo/LudoTable'
import type { LudoTable } from '@/core/services/play/ludo/LudoTable'
import type { EngineStep } from '@/types/games/play/engine'

interface DiceWait {
  waiting: string[]
  rolls: Record<string, number>
}

interface Face {
  dice: number
  effect?: string
}

/**
 * Faces thrown this round
 * @param {DiceWait} pending - Throw waiting
 * @param {string[]} throwers - Players throwing now
 * @param {(accountId: string) => Face} faceFor - Face one player throws
 * @return {Object} - Round
 */

export const throwRound = (
  pending: DiceWait,
  throwers: string[],
  faceFor: (accountId: string) => Face
) => {
  const rolls = { ...pending.rolls }
  const waiting = pending.waiting.filter((accountId) => !throwers.includes(accountId))
  const lines: LudoLine[] = throwers.map((accountId, index) => {
    const { dice, effect } = faceFor(accountId)
    rolls[accountId] = dice

    return {
      kind: 'DUEL',
      accountId,
      dice,
      ...(effect ? { effect } : {}),
      value: !waiting.length && index === throwers.length - 1 ? 1 : 0,
    }
  })

  return { rolls, waiting, lines }
}

/**
 * Faces written while others still throw
 * @param {LudoTable} table - Locked board
 * @param {LudoLine[]} lines - Lines of the faces thrown
 * @param {Object} pending - Throw still waiting
 * @return {Promise<EngineStep>} - Step
 */

export const keepWaiting = async (
  table: LudoTable,
  lines: LudoLine[],
  pending: Parameters<typeof storedPending>[0]
): Promise<EngineStep> => {
  const rev = await writeLines(table, lines)
  await table.tx.ludoGame.update({
    where: { sessionId: table.session.id },
    data: { rev, pending: storedPending(pending) },
  })

  return { changed: true, finished: false, deadline: table.table.turnEndsAt }
}
