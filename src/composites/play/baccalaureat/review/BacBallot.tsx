import { PlayAvatar } from '@/composites/play/skin/PlayAvatar'
import type { BacPlayer } from '@/composites/play/baccalaureat/types'
import { BAC_BOARD_COPY } from '@/declarations/play'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { BAC_BOARD } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

// One side of the ballot
const SIDES = {
  yes: {
    icon: 'playTick',
    action: BAC_BOARD_COPY.accept,
    result: BAC_BOARD_COPY.accepted,
    hover: BAC_BOARD.ballotYes,
    on: BAC_BOARD.ballotOnYes,
    side: BAC_BOARD.sideYes,
  },
  no: {
    icon: 'playClose',
    action: BAC_BOARD_COPY.reject,
    result: BAC_BOARD_COPY.refused,
    hover: BAC_BOARD.ballotNo,
    on: BAC_BOARD.ballotOnNo,
    side: BAC_BOARD.sideNo,
  },
} as const

export interface BacBallotProps {
  kind: keyof typeof SIDES
  // Players on this side
  voters: BacPlayer[]
  // Reader picked this side
  isMine: boolean
  // Absent once nothing to cast
  onCast?: () => void
  isLocked: boolean
}

/**
 * Check or cross with its voters
 * @param {BacBallotProps} props - Side & voters
 * @return {JSX.Element | null}
 */

export const BacBallot = ({ kind, voters, isMine, onCast, isLocked }: BacBallotProps) => {
  const { icon, action, result, hover, on, side } = SIDES[kind]
  const Icon = ICONS[icon]
  const glyph = <Icon className={BAC_BOARD.ballotIcon} aria-hidden="true" />
  if (!onCast && !voters.length) return null

  return (
    <span className={cn(BAC_BOARD.side, voters.length > 0 && side)}>
      {onCast ? (
        <button
          type="button"
          disabled={isLocked}
          aria-label={action}
          aria-pressed={isMine}
          className={cn(BAC_BOARD.ballot, hover, isMine && on)}
          onClick={onCast}
        >
          {glyph}
        </button>
      ) : (
        <span className={cn(BAC_BOARD.ballot, on)} role="img" aria-label={result}>
          {glyph}
        </span>
      )}
      {voters.length > 0 && (
        <span className={BAC_BOARD.sideVoters}>
          {voters.map((voter) => (
            <PlayAvatar
              key={voter.accountId}
              accountId={voter.accountId}
              name={voter.name}
              src={voter.avatarUrl}
              title={voter.name}
              size="xs"
              isInert
            />
          ))}
        </span>
      )}
    </span>
  )
}
