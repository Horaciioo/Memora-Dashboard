'use client'

import { PlayCountdown } from '@/composites/play/baccalaureat/hud/PlayCountdown'
import { secondsTo } from '@/composites/play/baccalaureat/types'
import { BombInput } from '@/composites/play/bomb/BombInput'
import { BombHud } from '@/composites/play/bomb/BombHud'
import { BombResult } from '@/composites/play/bomb/BombResult'
import { BombTable } from '@/composites/play/bomb/BombTable'
import type { BombBoardView, BombFace } from '@/composites/play/bomb/types'
import { blastOf, useBombSounds } from '@/composites/play/bomb/useBombSounds'
import { usePlainBoard } from '@/core/hooks/data/play/games/usePlainBoard'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { useServerNow } from '@/core/hooks/interaction/state/time/useServerNow'
import { bombHeat } from '@/core/lib/play/bomb/table'
import { BOMB_SETTINGS } from '@/declarations/play'
import { BOMB_BOARD } from '@/declarations/ui/variants'
import { PlayGames } from '@/utils/constants/games/play'

export interface BombBoardProps {
  sessionId: string
  board: BombBoardView
  // Every seat
  faces: { accountId: string; name: string; avatarUrl: string | null }[]
  viewerId: string
  isSeated: boolean
}

/**
 * Bomb Party screen bonus letters
 * @param {BombBoardProps} props - Board & table
 * @return {JSX.Element}
 */

export const BombBoard = ({
  sessionId,
  board: initial,
  faces,
  viewerId,
  isSeated,
}: BombBoardProps) => {
  const board = usePlainBoard(sessionId, initial)
  const now = useServerNow(board.serverTime)
  const isMobile = useIsMobileShell()
  const seats: BombFace[] = board.players.map((player) => {
    const face = faces.find((entry) => entry.accountId === player.accountId)

    return { ...player, name: face?.name ?? '', avatarUrl: face?.avatarUrl ?? null }
  })

  const countdown = secondsTo(board.startsAt, now)
  // Fuse lit again at every turn
  const litAt = Math.max(
    new Date(board.startsAt).getTime(),
    blastOf(board),
    board.turnAt ? new Date(board.turnAt).getTime() : 0
  )
  const heat = countdown === 0 ? bombHeat(now - litAt, BOMB_SETTINGS.fuseSeconds.max) : 0
  useBombSounds(board, countdown, heat)

  if (board.isOver) return <BombResult seats={seats} />

  const isBlasting = board.blast !== null && now - blastOf(board) < BOMB_SETTINGS.blastFlashMs
  const isMyTurn = board.isMyTurn && countdown === 0
  // Phone keyboard survives between turns
  const isAlive = seats.some((seat) => seat.accountId === viewerId && !seat.isOut && !seat.hasLeft)
  const hasField = isMyTurn || (isMobile && isAlive)

  return (
    <div className={BOMB_BOARD.board}>
      {countdown > 0 && (
        <PlayCountdown
          game={PlayGames.Bomb}
          seconds={countdown}
          total={BOMB_SETTINGS.countdownSeconds}
          figureClassName={BOMB_BOARD.figure}
          isSilent
        />
      )}

      <BombHud
        sessionId={sessionId}
        board={board}
        seats={seats}
        viewerId={viewerId}
        isSeated={isSeated}
        heat={heat}
      />

      <div className={BOMB_BOARD.stage}>
        <BombTable
          seats={seats}
          prompt={board.prompt}
          turnId={board.turnId}
          draft={board.draft}
          miss={board.miss}
          blastId={isBlasting ? (board.blast?.accountId ?? null) : null}
          heat={heat}
          maxLives={board.settings.maxLives}
        />

        {hasField && (
          <BombInput
            sessionId={sessionId}
            isMine={isMyTurn}
            // Same key page or push
            turnKey={`${board.prompt}:${blastOf(board) || ''}`}
            initial={isMyTurn ? board.draft : ''}
            refused={isMyTurn ? (board.miss?.word ?? null) : null}
          />
        )}
      </div>
    </div>
  )
}
