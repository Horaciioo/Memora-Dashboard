import type { ReactNode } from 'react'

import { LudoPhonePlate } from '@/composites/play/ludo/LudoPhonePlate'
import { effectsOf } from '@/composites/play/ludo/LudoPlates'
import type { LudoPlatesProps } from '@/composites/play/ludo/LudoPlates'
import { isHomeStep } from '@/core/lib/play/ludo/track'
import { LUDO_CORNERS } from '@/declarations/play/ludo/board'
import { LUDO_HUD_COPY } from '@/declarations/play'
import { LUDO_PHONE, LUDO_PHONE_ROWS } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface LudoPhoneRowProps extends Omit<LudoPlatesProps, 'className'> {
  edge: 'top' | 'bottom'
  // View turn
  turns: number
  // Players without a socket
  away: Set<string>
  // Die shown beside its holder, null when it lies elsewhere
  die: ReactNode
  dieId: string | null
  // Pawns needed to win, told between the two players of the cross
  goal?: number
}

/**
 * Pawns needed to win
 * @param {Object} props - Goal
 * @param {number} props.count - Pawns
 * @param {string} props.className - Place
 * @return {JSX.Element}
 */

export const LudoGoal = ({ count, className }: { count: number; className: string }) => (
  <span className={cn(LUDO_PHONE.goal, className)}>
    <span className={LUDO_PHONE.goalCaption}>{LUDO_HUD_COPY.goal}</span>
    <span className={LUDO_PHONE.goalFigure}>{count}</span>
  </span>
)

/**
 * Players along one edge of the phone board, each on the side of their colour
 * @param {LudoPhoneRowProps} props - Players and edge
 * @return {JSX.Element}
 */

export const LudoPhoneRow = ({
  map,
  seats,
  edge,
  turns,
  turnId,
  viewerId,
  clock,
  looks,
  isChaos,
  stalledId,
  away,
  die,
  dieId,
  goal,
}: LudoPhoneRowProps) => {
  const corners: readonly number[] = LUDO_PHONE_ROWS[map.name][edge]
  // Left of the middle first, the rest against the right edge
  const half = Math.ceil(corners.length / 2)
  const seatAt = (screen: number) =>
    seats.find((seat) => (seat.corner + turns) % map.corners === screen)
  const plates = (slice: readonly number[], isRight: boolean) =>
    slice.map((screen) => {
      const seat = seatAt(screen)
      if (!seat) return null

      return (
        <LudoPhonePlate
          key={seat.accountId}
          face={seat}
          colour={LUDO_CORNERS[looks[seat.accountId] ?? seat.corner]}
          turn={seat.accountId === turnId ? clock : null}
          home={seat.pawns.filter((step) => isHomeStep(map, step)).length}
          joker={isChaos ? seat.joker : null}
          effects={isChaos ? effectsOf(seat, seat.accountId === viewerId) : []}
          isStalled={seat.accountId === stalledId}
          isAway={away.has(seat.accountId)}
          isRight={isRight}
          isBottom={edge === 'bottom'}
          die={seat.accountId === dieId ? die : null}
        />
      )
    })

  return (
    <div className={cn(LUDO_PHONE.row, LUDO_PHONE[edge])}>
      <div className={LUDO_PHONE.side}>{plates(corners.slice(0, half), false)}</div>
      {goal !== undefined && <LudoGoal count={goal} className={LUDO_PHONE.goalCentred} />}
      <div className={LUDO_PHONE.side}>{plates(corners.slice(half), true)}</div>
    </div>
  )
}
