import { REVIEW_DUE_PHASES } from '@/core/lib/academy/journey/parkour'
import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import { AcademyStages } from '@/utils/constants/training/academy'
import type { AcademyStageName } from '@/utils/constants/access/hierarchy'

/**
 * Placeable moments
 * @typedef {'periodOne' | 'reviewOne' | 'periodTwo' | 'reviewTwo'} PlacementKey
 */

export type PlacementKey = 'periodOne' | 'reviewOne' | 'periodTwo' | 'reviewTwo'

/**
 * Stage each placeable moment sets
 * @type {Record<PlacementKey, AcademyStageName>}
 */

export const PLACEMENTS: Record<PlacementKey, AcademyStageName> = {
  periodOne: AcademyStages.Discovery,
  reviewOne: AcademyStages.ReviewOne,
  periodTwo: AcademyStages.Practice,
  reviewTwo: AcademyStages.ReviewFinal,
}

// Stages in running order
const STAGE_ORDER: AcademyStageName[] = [
  AcademyStages.Preparation,
  AcademyStages.Discovery,
  AcademyStages.ReviewOne,
  AcademyStages.Practice,
  AcademyStages.ReviewFinal,
  AcademyStages.Bonus,
]

/**
 * Whether moment is placeable
 * @param {string} key - Moment key
 * @return {boolean} - Placeable
 */

export const isPlacement = (key: string): key is PlacementKey => key in PLACEMENTS

/**
 * Stages at or after one
 * @param {AcademyStageName} stage - First stage kept
 * @return {AcademyStageName[]} - Stages from there
 */

export const stagesFrom = (stage: AcademyStageName): AcademyStageName[] =>
  STAGE_ORDER.slice(STAGE_ORDER.indexOf(stage))

// Phases that stay fixed
const FIXED_PHASES: ParkourPhase[] = [
  'needsReferent',
  'awaitingInfo',
  'ready',
  'graduated',
  'dismissed',
  'resigned',
]

/**
 * Whether phase is movable
 * @param {ParkourPhase} phase - Phase the junior stands in
 * @return {boolean} - Movable
 */

export const canBePlaced = (phase: ParkourPhase): boolean => !FIXED_PHASES.includes(phase)

/**
 * Whole promotion gestures
 * @typedef {'reviewOne' | 'secondPeriod' | 'reviewTwo'} BulkAction
 */

export type BulkAction = 'reviewOne' | 'secondPeriod' | 'reviewTwo'

/**
 * Phases moved & waiting
 * @typedef {Object} BulkRule
 * @property {ParkourPhase[]} moves - Phases it moves along
 * @property {ParkourPhase[]} waits - Phases that must pass first
 */

interface BulkRule {
  moves: ParkourPhase[]
  waits: ParkourPhase[]
}

/**
 * Rule of each promotion gesture
 * @type {Record<BulkAction, BulkRule>}
 */

export const BULK_RULES: Record<BulkAction, BulkRule> = {
  reviewOne: { moves: ['periodOne'], waits: ['needsReferent', 'awaitingInfo', 'ready'] },
  secondPeriod: {
    moves: ['periodOneDone'],
    waits: ['periodOne', 'reviewOneDue', 'reviewOneSubmitted'],
  },
  reviewTwo: {
    moves: ['periodTwo'],
    waits: ['periodOne', 'reviewOneDue', 'reviewOneSubmitted', 'periodOneDone'],
  },
}

/**
 * Juniors a gesture moves & leaves waiting
 * @param {BulkAction} action - Gesture
 * @param {ParkourPhase[]} phases - Phase of each junior
 * @return {{ moves: number, waits: number }} - Both counts
 */

export const bulkTally = (
  action: BulkAction,
  phases: ParkourPhase[]
): { moves: number; waits: number } => ({
  moves: phases.filter((phase) => BULK_RULES[action].moves.includes(phase)).length,
  waits: phases.filter((phase) => BULK_RULES[action].waits.includes(phase)).length,
})

/**
 * Gestures of the admin tab
 * @typedef {BulkAction | 'remind' | 'recount'} SteerKey
 */

export type SteerKey = BulkAction | 'remind' | 'recount'

/**
 * Junior seen by admin
 * @typedef {Object} SteerSeat
 * @property {ParkourPhase} phase - Phase the junior stands in
 * @property {boolean} hasReferent - A referent follows the junior
 */

export interface SteerSeat {
  phase: ParkourPhase
  hasReferent: boolean
}

/**
 * Where a gesture stands
 * @typedef {Object} SteerState
 * @property {number} moves - Juniors it concerns
 * @property {number} waits - Juniors left behind
 * @property {boolean} enabled - Can be run now
 */

export interface SteerState {
  moves: number
  waits: number
  enabled: boolean
}

/**
 * Preview of a promotion gesture
 * @param {SteerKey} key - Gesture
 * @param {SteerSeat[]} seats - Juniors of the promotion
 * @param {{ running: boolean, secondPeriodOpen: boolean }} promotion - Promotion state
 * @return {SteerState} - Counts & availability
 */

export const steerState = (
  key: SteerKey,
  seats: SteerSeat[],
  promotion: { running: boolean; secondPeriodOpen: boolean }
): SteerState => {
  const idle = { moves: 0, waits: 0, enabled: false }
  if (!promotion.running) return idle

  if (key === 'recount') {
    const moves = seats.filter((seat) => canBePlaced(seat.phase)).length

    return { moves, waits: 0, enabled: moves > 0 }
  }
  if (key === 'remind') {
    const moves = seats.filter(
      (seat) => seat.hasReferent && REVIEW_DUE_PHASES.includes(seat.phase)
    ).length

    return { moves, waits: 0, enabled: moves > 0 }
  }

  const tally = bulkTally(
    key,
    seats.map((seat) => seat.phase)
  )

  return {
    ...tally,
    enabled: key === 'secondPeriod' ? !promotion.secondPeriodOpen : tally.moves > 0,
  }
}
