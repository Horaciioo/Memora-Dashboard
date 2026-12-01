'use client'

import { Dialog } from '@/components/structures/overlays/Dialog'
import { PollDialog } from '@/composites/modview/votes/PollDialog'
import { PredictionBar } from '@/composites/modview/votes/PredictionBar'
import { PredictionDialog } from '@/composites/modview/votes/PredictionDialog'
import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { VoteDeniedDialog } from '@/composites/modview/votes/VoteDeniedDialog'
import type { VoteDialog } from '@/core/lib/modview/votes/votes'
import { MODVIEW_PREDICTION_COPY } from '@/declarations/modview/copy'
import type { LivePrediction } from '@/types/live/modview'

export interface VoteDialogsProps {
  dialog: VoteDialog | null
  prediction: LivePrediction | null | undefined
  gate: GateCheck
  onAct: ActRunner
  onClose: () => void
}

/**
 * Box opened by a vote command
 * @param {VoteDialogsProps} props - Dialogs
 * @return {JSX.Element | null}
 */

export const VoteDialogs = ({ dialog, prediction, gate, onAct, onClose }: VoteDialogsProps) => {
  if (!dialog) return null
  if (dialog.view === 'denied') return <VoteDeniedDialog vote={dialog.vote} onClose={onClose} />

  if (dialog.view === 'manage') {
    return prediction && prediction.id === dialog.predictionId ? (
      <Dialog open onClose={onClose} title={MODVIEW_PREDICTION_COPY.manageTitle}>
        <PredictionBar key={prediction.id} prediction={prediction} gate={gate} onAct={onAct} />
      </Dialog>
    ) : null
  }

  return dialog.vote === 'poll' ? (
    <PollDialog onStart={onAct} onClose={onClose} />
  ) : (
    <PredictionDialog onStart={onAct} onClose={onClose} />
  )
}
