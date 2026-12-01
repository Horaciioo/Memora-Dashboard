import type { IntentGate } from '@/core/lib/modview/gate'
import { isPredictionOpen } from '@/core/lib/modview/votes/prediction'
import type { VoteCommandName } from '@/declarations/modview/actions/commands'
import { MODVIEW_COMMAND_COPY, MODVIEW_VOTE_COPY } from '@/declarations/modview/copy'
import type { ModViewIntent, ModViewState } from '@/types/live/modview'
import { Permissions } from '@/utils/constants/access/permissions'
import type { PermissionName } from '@/utils/constants/access/permissions'

export type VoteKind = 'poll' | 'prediction'

/**
 * Box a vote command opens
 * @typedef {Object} VoteDialog
 */

export interface VoteDialog {
  vote: VoteKind
  view: 'create' | 'denied' | 'manage'
  // Prediction managed, the box never moves to another
  predictionId?: string
}

/**
 * What a vote command leads to
 * @typedef {Object} VoteOutcome
 */

export type VoteOutcome = { dialog: VoteDialog } | { intent: ModViewIntent } | { hint: string }

const refused = (check: IntentGate): VoteOutcome => ({
  hint: MODVIEW_COMMAND_COPY.refused.replace('{reason}', check.reason ?? ''),
})

/**
 * Decide what a vote command does
 * @param {VoteCommandName} command - Command typed
 * @param {Object} context - Mod View
 * @param {ModViewState} context.state - Live state
 * @param {PermissionName[]} context.permissions - Held on this live
 * @param {(intent: ModViewIntent) => IntentGate} context.gate - Permission check
 * @return {VoteOutcome} - Box, gesture or refusal
 */

export const resolveVoteCommand = (
  command: VoteCommandName,
  context: {
    state: Pick<ModViewState, 'poll' | 'prediction'>
    permissions: PermissionName[]
    gate: (intent: ModViewIntent) => IntentGate
  }
): VoteOutcome => {
  const { state, permissions, gate } = context
  const vote: VoteKind = command === 'prediction' ? 'prediction' : 'poll'
  const needed = vote === 'poll' ? Permissions.LivePoll : Permissions.LivePrediction
  if (!permissions.includes(needed)) return { dialog: { vote, view: 'denied' } }

  if (vote === 'prediction') {
    const check = gate({ kind: 'predictionEnd', predictionId: '', status: 'CANCELED' })
    if (!check.allowed) return refused(check)
    const open = isPredictionOpen(state.prediction) ? state.prediction : null

    return {
      dialog: open ? { vote, view: 'manage', predictionId: open.id } : { vote, view: 'create' },
    }
  }

  const check = gate({ kind: 'pollEnd', pollId: '' })
  if (!check.allowed) return refused(check)
  const { poll } = state
  const isRunning = poll?.status === 'active'

  if (command === 'poll') {
    return isRunning
      ? { hint: MODVIEW_VOTE_COPY.pollRunning }
      : { dialog: { vote, view: 'create' } }
  }

  const isDelete = command === 'deletepoll'
  if (!poll || (!isDelete && !isRunning)) return { hint: MODVIEW_VOTE_COPY.noPoll }

  return { intent: { kind: 'pollEnd', pollId: poll.id, ...(isDelete ? { archive: true } : {}) } }
}
