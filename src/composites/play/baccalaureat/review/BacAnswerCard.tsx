import { BacBallot } from '@/composites/play/baccalaureat/review/BacBallot'
import type { BacPlayer, BacRoundView } from '@/composites/play/baccalaureat/types'
import { BAC_BOARD_COPY, fillPlayMessage } from '@/declarations/play'
import type { liveVerdict } from '@/core/lib/play/baccalaureat'
import { BAC_BOARD } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface BacAnswerCardProps {
  answer: BacRoundView['answers'][number] | undefined
  verdict: ReturnType<typeof liveVerdict>
  isScored: boolean
  isShared: boolean
  isWrongLetter: boolean
  // Who judged the word
  voters: { accepted: BacPlayer[]; rejected: BacPlayer[] }
  // Ballot buttons
  onVote?: (accepted: boolean) => void
  isSaving: boolean
}

/**
 * Table cell tinted verdict
 * @param {BacAnswerCardProps} props - Word & state
 * @return {JSX.Element}
 */

export const BacAnswerCard = ({
  answer,
  verdict,
  isScored,
  isShared,
  isWrongLetter,
  voters,
  onVote,
  isSaving,
}: BacAnswerCardProps) => {
  const tag = isWrongLetter
    ? BAC_BOARD_COPY.wrongLetter
    : isShared
      ? BAC_BOARD_COPY.duplicate
      : null

  // Ballot open on this word
  const cast = !isScored && answer ? onVote : undefined
  const isLocked = isSaving || answer?.myVote !== null

  return (
    <div
      className={cn(
        BAC_BOARD.card,
        verdict === 'yes' && BAC_BOARD.cardYes,
        verdict === 'no' && BAC_BOARD.cardNo
      )}
    >
      <div className={BAC_BOARD.cardBody}>
        {answer ? (
          <span className={cn(BAC_BOARD.cardWord, verdict === 'no' && BAC_BOARD.cardWordOff)}>
            {answer.word}
          </span>
        ) : (
          <span className={BAC_BOARD.cardEmpty}>{BAC_BOARD_COPY.empty}</span>
        )}
        {answer && tag && <span className={BAC_BOARD.cardTag}>{tag}</span>}
      </div>
      {answer && (
        <div className={BAC_BOARD.ballots}>
          <BacBallot
            kind="yes"
            voters={voters.accepted}
            isMine={answer.myVote === true}
            isLocked={isLocked}
            onCast={cast && (() => cast(true))}
          />
          <BacBallot
            kind="no"
            voters={voters.rejected}
            isMine={answer.myVote === false}
            isLocked={isLocked}
            onCast={cast && (() => cast(false))}
          />
          {isScored && (
            <span className={cn(BAC_BOARD.points, !answer.points && BAC_BOARD.pointsNone)}>
              {fillPlayMessage(BAC_BOARD_COPY.points, { points: answer.points })}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
