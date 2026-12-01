'use client'

import { useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { usePlaySessionLoadStore } from '@/core/store/play/playSessionLoad'
import { usePlayCountdownSound } from '@/composites/play/session/sound/usePlayCountdownSound'
import { BAC_BOARD } from '@/declarations/ui/variants'
import type { PlayGameName } from '@/utils/constants/games/play'

// Game box count centred
const STAGE_SELECTOR = '[data-play-box]'

/**
 * Count element in game box
 * @return {Element | null} - Host
 */

const stageHost = (): Element | null =>
  document.fullscreenElement ?? document.querySelector(STAGE_SELECTOR) ?? document.body

/**
 * Nothing to follow
 * @return {() => void} - Unsubscribe
 */

const still = () => () => {}

/**
 * Big 3D number in game box
 * @param {Object} props - Countdown
 * @param {PlayGameName} props.game - Game counting
 * @param {number} props.seconds - Seconds left
 * @param {string} [props.lead] - Line above
 * @param {ReactNode} [props.children] - Gestures under the number
 * @param {string} [props.figureClassName] - Figure in the game colour
 * @param {string} [props.className] - Frame
 * @param {number} props.total - Numbers counted
 * @param {boolean} [props.isSilent] - Game plays its own sounds
 * @return {JSX.Element}
 */

export const PlayCountdown = ({
  game,
  seconds: left,
  total,
  lead,
  children,
  figureClassName = BAC_BOARD.figure,
  className = BAC_BOARD.overlay,
  isSilent = false,
}: {
  game: PlayGameName
  seconds: number
  total: number
  lead?: string
  children?: ReactNode
  figureClassName?: string
  className?: string
  isSilent?: boolean
}) => {
  const seconds = Math.min(left, total)
  const isCovered = usePlaySessionLoadStore((state) => state.isCovered)
  // Before its first number
  const isHeld = isCovered || left > total
  usePlayCountdownSound(seconds, isSilent || isHeld, game)
  const host = useSyncExternalStore(still, stageHost, () => null)
  const isOverlay = className === BAC_BOARD.overlay
  if (isHeld) return null

  const count = (
    <div className={className} aria-live="polite">
      <div className={BAC_BOARD.stage}>
        {lead && <span className={BAC_BOARD.stageLead}>{lead}</span>}
        <span key={seconds} className={`play-tick relative ${figureClassName}`}>
          {seconds}
        </span>
        {children}
      </div>
    </div>
  )

  return isOverlay && host ? createPortal(count, host) : count
}
