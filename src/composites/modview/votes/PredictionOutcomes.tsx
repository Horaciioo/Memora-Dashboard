'use client'

import { voteShare } from '@/core/lib/modview/votes/poll'
import { returnRatio } from '@/core/lib/modview/votes/prediction'
import { MODVIEW_PREDICTION_COPY as COPY } from '@/declarations/modview/copy'
import { MODVIEW_POLL } from '@/declarations/ui/variants'
import type { LivePrediction } from '@/types/live/modview'
import { cn } from '@/utils/classnames'
import { countOf, formatRatio } from '@/utils/format/domains/modview'
import { formatNumber } from '@/utils/format/numbers'

export interface PredictionOutcomesProps {
  prediction: LivePrediction
  // Set while a winner is being chosen
  onPick?: (outcomeId: string) => void
}

/**
 * Outcomes with their players, points and return
 * @param {PredictionOutcomesProps} props - Outcomes
 * @return {JSX.Element}
 */

export const PredictionOutcomes = ({ prediction, onPick }: PredictionOutcomesProps) => {
  const total = prediction.outcomes.reduce((sum, outcome) => sum + outcome.points, 0)
  const top = Math.max(...prediction.outcomes.map((outcome) => outcome.points))

  return (
    <ul className={MODVIEW_POLL.outcomes}>
      {prediction.outcomes.map((outcome) => {
        const share = voteShare(outcome.points, total)
        const ratio = returnRatio(outcome, total)
        const leads = prediction.winnerId
          ? prediction.winnerId === outcome.id
          : total > 0 && outcome.points === top
        const Row = onPick ? 'button' : 'div'

        return (
          <li key={outcome.id}>
            <Row
              {...(onPick ? { type: 'button' as const, onClick: () => onPick(outcome.id) } : {})}
              className={cn(MODVIEW_POLL.choice, onPick && MODVIEW_POLL.choicePick)}
            >
              <div
                className={cn(
                  MODVIEW_POLL.choiceFill,
                  leads ? MODVIEW_POLL.choiceFillTop : MODVIEW_POLL.choiceFillRest
                )}
                style={{ width: `${share}%` }}
              />
              <span className={MODVIEW_POLL.choiceName}>{outcome.title}</span>
              <span className={MODVIEW_POLL.choiceVotes}>
                {[
                  countOf(outcome.users, COPY.voter, COPY.voters),
                  COPY.points.replace('{count}', formatNumber(outcome.points)),
                  ...(ratio ? [COPY.ratio.replace('{ratio}', formatRatio(ratio))] : []),
                ].join(', ')}
              </span>
              <span className={MODVIEW_POLL.choiceShare}>{`${share} %`}</span>
            </Row>
          </li>
        )
      })}
    </ul>
  )
}
