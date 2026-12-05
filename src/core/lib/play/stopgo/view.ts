import { STOPGO_CARDS, StopGoTargets } from '@/declarations/play/stopgo/cards'
import type { StopGoCardKey } from '@/declarations/play/stopgo/cards'
import { STOPGO_SETTINGS } from '@/declarations/play/stopgo/settings'
import { StopGoPhases } from '@/utils/constants/games/stopgo'

import { hazardOf, windowOf } from '@/core/lib/play/stopgo/attack'
import { aimableOf, canPlay, counterOf, isMoving } from '@/core/lib/play/stopgo/rules'
import type { StopGoGameSettings } from '@/core/lib/play/stopgo/settings'
import type {
  StopGoGameState,
  StopGoLogLine,
  StopGoSeatState,
  StopGoTable,
} from '@/core/lib/play/stopgo/state'
import { isPicking, needsDraw, sealedOf, sealTargetOf } from '@/core/lib/play/stopgo/special'
import { carOf, isOpenCard, raceOf } from '@/core/lib/play/stopgo/turn'

/**
 * Everything one race read holds
 * @typedef {Object} StopGoViewInput
 */

export interface StopGoViewInput {
  settings: StopGoGameSettings
  game: StopGoGameState
  seats: StopGoSeatState[]
  log: StopGoLogLine[]
  present: ReadonlySet<string>
  now: Date
}

/**
 * Opponents a card may aim at
 * @param {StopGoCardKey} key - Card
 * @param {string} accountId - Player on turn
 * @param {StopGoTable} race - Race
 * @return {string[] | null} - Targets
 */

const targetsFor = (
  key: StopGoCardKey,
  accountId: string,
  race: StopGoTable,
  carrying: ReadonlySet<string>
): string[] | null => {
  const spec = STOPGO_CARDS[key]
  if (!isOpenCard(key)) return null
  if (spec.target === StopGoTargets.None) return canPlay(key, accountId, [], race) ? null : []

  // Opponents who can take the malus
  const aimable = aimableOf(spec, race, accountId).filter(
    (id) =>
      key !== 'mystery' || (!carrying.has(id) && race.cars[id].km >= STOPGO_SETTINGS.mysteryCost)
  )
  if (spec.target === StopGoTargets.One) return aimable.length ? aimable : null

  return canPlay(key, accountId, aimable, race) ? null : aimable
}

/**
 * Reader hand with card moves
 * @param {StopGoViewInput} input - One read of the race
 * @param {StopGoSeatState} seat - Seat of the reader
 * @return {object} - Private part of the board
 */

const privateOf = ({ game, seats, settings }: StopGoViewInput, seat: StopGoSeatState) => {
  const carrying = new Set(
    seats.filter((entry) => sealedOf(entry.sealed).length).map((entry) => entry.accountId)
  )
  const isTurn =
    game.phase === StopGoPhases.Playing && game.turnId === seat.accountId && !game.pending
  const racing = seats.filter((entry) => !entry.finishedAt)
  const race = raceOf(racing, settings.target)
  const window = windowOf(game.pending)
  const isLive = game.phase === StopGoPhases.Playing
  const mustDraw = needsDraw(seat.hand.length, sealedOf(seat.sealed).length)

  return {
    // Safety of hand stopping reader attack
    counterId:
      isLive && window?.waiting.includes(seat.accountId)
        ? (counterOf(seat.hand, hazardOf(window.card))?.id ?? null)
        : null,
    // Attack aimed at the reader
    isAimed: isLive && !!window?.targets.includes(seat.accountId),
    // Turn card waits on pile
    canDraw: isTurn && mustDraw,
    canReveal: isTurn && sealedOf(seat.sealed).length > 0,
    // Opponent of own Mystery choice
    sealTargetId: game.turnId === seat.accountId ? sealTargetOf(game.pending) : null,
    // Slots taken by sealed cards
    sealedCount: sealedOf(seat.sealed).length,
    hand: seat.hand.map((card) => ({ id: card.id, key: card.key, isPicking: !!card.isPicking })),
    // Card id to aimable targets
    playable: Object.fromEntries(
      isTurn && !mustDraw
        ? seat.hand
            .filter((card) => !card.isPicking)
            .map((card) => [card.id, targetsFor(card.key, seat.accountId, race, carrying)] as const)
            .filter(([, targets]) => targets)
        : []
    ),
  }
}

/**
 * Boards of a race
 * @param {StopGoViewInput} input - One read of the race
 * @return {(viewerId: string) => object} - Board of a reader
 */

export const buildBoards = (input: StopGoViewInput) => {
  const { settings, game, seats, log, present, now } = input
  const top = game.discard.at(-1)
  const window = windowOf(game.pending)
  const players = seats.map((seat) => {
    const car = carOf(seat)

    return {
      accountId: seat.accountId,
      slot: seat.slot,
      km: seat.km,
      isGreen: seat.isGreen,
      isMoving: isMoving(car),
      hazards: seat.hazards,
      isLimited: seat.hazards.includes('limit'),
      shields: seat.shields,
      lastHazard: seat.lastHazard,
      handCount: seat.hand.length + sealedOf(seat.sealed).length,
      // Shown once the race is over
      sealedLeft:
        game.phase === StopGoPhases.Over ? sealedOf(seat.sealed).map((s) => s.card.key) : [],
      strikes: seat.strikes,
      place: seat.place,
      hasLeft: !present.has(seat.accountId),
    }
  })

  const board = {
    phase: game.phase,
    rev: game.rev,
    turnId: game.turnId,
    turnNo: game.turnNo,
    startsAt: game.startsAt,
    turnEndsAt: game.turnEndsAt,
    serverTime: now,
    target: settings.target,
    turnSeconds: settings.turnSeconds,
    mapKm: STOPGO_SETTINGS.mapKm,
    signKm: STOPGO_SETTINGS.signKm,
    // Attack waiting
    window: window
      ? {
          card: window.card,
          fromId: window.fromId,
          targets: window.targets,
          endsAt: game.pendingEndsAt,
        }
      : null,
    // Player choosing a card
    pickerId: isPicking(game.pending) ? game.turnId : null,
    pickEndsAt: isPicking(game.pending) ? game.pendingEndsAt : null,
    pileCount: game.drawPile.length,
    discardCount: game.discard.length,
    discardTop: top ? top.key : null,
    players,
    log: log.map((line) => ({
      rev: line.rev,
      kind: line.kind,
      accountId: line.accountId,
      targetIds: line.targetIds,
      card: line.card,
      km: line.km,
      value: line.value,
    })),
  }

  return (viewerId: string) => {
    const seat = seats.find((entry) => entry.accountId === viewerId)

    // Spectators & admins read public part
    return { ...board, you: seat ? privateOf(input, seat) : null }
  }
}

/**
 * Race board as reader gets
 * @typedef {Object} StopGoBoardView
 */

export type StopGoBoardView = ReturnType<ReturnType<typeof buildBoards>>
