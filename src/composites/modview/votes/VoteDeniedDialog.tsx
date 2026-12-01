'use client'

import { Button } from '@/components/elements/actions/Button'
import { Dialog } from '@/components/structures/overlays/Dialog'
import {
  MODVIEW_POLL_COPY,
  MODVIEW_PREDICTION_COPY,
  MODVIEW_VOTE_COPY,
} from '@/declarations/modview/copy'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { VoteKind } from '@/core/lib/modview/votes/votes'

// Words per vote
const WORDS = { poll: MODVIEW_POLL_COPY, prediction: MODVIEW_PREDICTION_COPY }

export interface VoteDeniedDialogProps {
  vote: VoteKind
  onClose: () => void
}

/**
 * Said to a seat that may not run a vote
 * @param {VoteKind} vote - Poll or prediction
 * @param {() => void} onClose - Dismiss handler
 * @return {JSX.Element}
 */

export const VoteDeniedDialog = ({ vote, onClose }: VoteDeniedDialogProps) => (
  <Dialog
    open
    onClose={onClose}
    title={WORDS[vote].deniedTitle}
    size="sm"
    footer={
      <Button variant="primary" onClick={onClose}>
        {MODVIEW_VOTE_COPY.deniedClose}
      </Button>
    }
  >
    <p className={MODVIEW_POLL.denied}>{WORDS[vote].denied}</p>
  </Dialog>
)
