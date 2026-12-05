import 'server-only'

import type { StopGoHandCard, StopGoPiles } from '@/core/lib/play/stopgo'
import { saveSeat, seatOf, writeMoves } from '@/core/services/play/stopgo/StopGoTable'
import type { StopGoLockedTable } from '@/core/services/play/stopgo/StopGoTable'
import { StopGoMoveKinds } from '@/utils/constants/games/stopgo'

/**
 * Hand & discard after a card leaves
 * @param {StopGoLockedTable} table - Table
 * @param {string} accountId - Player
 * @param {StopGoHandCard} card - Card leaving
 * @return {Promise<void>} - Written
 */

export const releaseCard = async (
  table: StopGoLockedTable,
  accountId: string,
  card: StopGoHandCard
): Promise<void> => {
  const seat = seatOf(table, accountId)!
  table.game.discard = [...table.game.discard, { id: card.id, key: card.key }]
  await saveSeat(table, accountId, {
    hand: seat.hand.filter((entry) => entry.id !== card.id),
    strikes: 0,
  })
}

/**
 * Hand after safety laid down
 * @param {StopGoLockedTable} table - Table
 * @param {string} accountId - Player
 * @param {StopGoHandCard} card - Safety leaving the hand
 * @return {Promise<void>} - Written
 */

export const layCard = async (
  table: StopGoLockedTable,
  accountId: string,
  card: StopGoHandCard
): Promise<void> => {
  const seat = seatOf(table, accountId)!
  await saveSeat(table, accountId, {
    hand: seat.hand.filter((entry) => entry.id !== card.id),
    strikes: 0,
  })
}

/**
 * Keep piles left by a draw
 * @param {StopGoLockedTable} table - Table
 * @param {string} accountId - Player drawing
 * @param {StopGoPiles} piles - Piles after
 * @return {Promise<void>} - Reshuffle logged
 */

export const keepPiles = async (
  table: StopGoLockedTable,
  accountId: string,
  piles: StopGoPiles
): Promise<void> => {
  const { game } = table
  const isShuffled = piles.reshuffles > game.reshuffles
  game.drawPile = piles.pile
  game.discard = piles.discard
  game.reshuffles = piles.reshuffles
  table.isDirty = true
  if (isShuffled) await writeMoves(table, [{ kind: StopGoMoveKinds.Shuffle, accountId }])
}
