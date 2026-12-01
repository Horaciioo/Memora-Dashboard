'use client'

import type { CSSProperties } from 'react'

import { PlayAvatar } from '@/composites/play/skin/PlayAvatar'
import { GolfViewKeys } from '@/composites/play/golf/hud/GolfViewKeys'
import type { GolfFace } from '@/composites/play/golf/types'
import { seatPaint } from '@/composites/play/golf/types'
import { useGolfClockSound } from '@/composites/play/golf/useGolfClockSound'
import { usePlayPrefsStore } from '@/core/store/play/playPrefs'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { useServerNow } from '@/core/hooks/interaction/state/time/useServerNow'
import type { GolfBoardState } from '@/core/lib/play/golf'
import { fillPlayMessage } from '@/declarations/play/copy'
import { GOLF_BOARD_COPY } from '@/declarations/play/golf/copy'
import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { GOLF_BOARD } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { formatCountdown } from '@/utils/format/time/countdown'
import { GolfPhases } from '@/utils/constants/games/play'
import type { GolfPhaseName } from '@/utils/constants/games/play'
import { SECOND_MS } from '@/utils/constants/time'

export interface GolfHudProps {
  board: GolfBoardState
  faces: GolfFace[]
  phase: GolfPhaseName
  // Own strokes, none for spectators
  strokes: number | null
  // Par of the hole, none for points holes
  par?: number | null
  maxStrokes: number
  isOverview: boolean
  onOverview: () => void
  sessionId: string
  isSeated: boolean
}

/**
 * Top of the course: hole and clock, every player's strokes, view and sound keys
 * @param {GolfHudProps} props - Board and view
 * @return {JSX.Element}
 */

export const GolfHud = ({
  board,
  faces,
  phase,
  strokes,
  par = null,
  maxStrokes,
  isOverview,
  onOverview,
  sessionId,
  isSeated,
}: GolfHudProps) => {
  const now = useServerNow(new Date(board.serverTime))
  const left = phase === GolfPhases.Playing ? (board.endsAt - now) / SECOND_MS : 0
  useGolfClockSound(left)
  const DoneIcon = ICONS.golfFlag
  const isHidden = usePlayPrefsStore((state) => state.isHudHidden)
  // The clock never fits the phone row
  const hasClock = !useIsMobileShell()
  const keys = (
    <GolfViewKeys
      isOverview={isOverview}
      onOverview={onOverview}
      sessionId={sessionId}
      isSeated={isSeated}
    />
  )

  // Only the keys stay, to bring the HUD back
  if (isHidden) {
    return (
      <div className={GOLF_BOARD.top}>
        <div className="ml-auto">{keys}</div>
      </div>
    )
  }

  return (
    <div className={GOLF_BOARD.top}>
      <div className={GOLF_BOARD.hole}>
        <div className={GOLF_BOARD.holeBlock}>
          <span className={GOLF_BOARD.caption}>
            {fillPlayMessage(GOLF_BOARD_COPY.holeOf, { index: board.hole + 1, total: board.holes })}
          </span>
        </div>
        <span className={GOLF_BOARD.divider} aria-hidden="true" />
        {par !== null && (
          <>
            <div className={GOLF_BOARD.holeBlock}>
              <span className={GOLF_BOARD.caption}>{GOLF_BOARD_COPY.par}</span>
              <span className={GOLF_BOARD.figure}>{par}</span>
            </div>
            <span className={GOLF_BOARD.divider} aria-hidden="true" />
          </>
        )}
        {strokes !== null && (
          <>
            <div className={GOLF_BOARD.holeBlock}>
              <span className={GOLF_BOARD.caption}>{GOLF_BOARD_COPY.stroke}</span>
              <span key={strokes} className={cn(GOLF_BOARD.figure, 'play-pop')}>
                {Number.isFinite(maxStrokes) ? `${strokes} / ${maxStrokes}` : strokes}
              </span>
            </div>
            {hasClock && <span className={GOLF_BOARD.divider} aria-hidden="true" />}
          </>
        )}
        {hasClock && (
          <div className={GOLF_BOARD.holeBlock}>
            <span className={GOLF_BOARD.caption}>{GOLF_BOARD_COPY.clock}</span>
            <span
              className={cn(
                GOLF_BOARD.figure,
                left > 0 && left <= GOLF_SETTINGS.clockLowSeconds && GOLF_BOARD.clockLow
              )}
            >
              {formatCountdown(
                phase === GolfPhases.Countdown ? (board.endsAt - board.startsAt) / SECOND_MS : left
              )}
            </span>
          </div>
        )}
      </div>

      <ul className={GOLF_BOARD.players}>
        {board.players.map((player) => {
          const face = faces.find((entry) => entry.accountId === player.accountId)
          if (!face) return null

          return (
            <li
              key={player.accountId}
              className={cn(GOLF_BOARD.player, player.hasLeft && GOLF_BOARD.playerGone)}
              title={face.name}
            >
              <span
                className={GOLF_BOARD.playerFace}
                style={{ '--tw-ring-color': seatPaint(face.color) } as CSSProperties}
              >
                <PlayAvatar
                  accountId={face.accountId}
                  name={face.name}
                  src={face.avatarUrl}
                  size="sm"
                />
              </span>
              {player.isHoled && (
                <span className={GOLF_BOARD.playerMark}>
                  <DoneIcon className={GOLF_BOARD.playerMarkIcon} aria-hidden="true" />
                </span>
              )}
              <span className={GOLF_BOARD.playerStrokes}>{player.strokes}</span>
            </li>
          )
        })}
      </ul>

      {keys}
    </div>
  )
}
