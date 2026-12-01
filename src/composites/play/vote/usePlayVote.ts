'use client'

import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'

import { playGolfSound } from '@/composites/play/golf/sound'
import type { PlayVoteState } from '@/core/lib/play/room/vote'
import { preloadSounds } from '@/core/lib/play/visuals/sounds'
import { GOLF_SOUNDS } from '@/declarations/play/golf/look/sounds'
import { GOLF_VOTE_TIMING, GolfVoteActions } from '@/declarations/play/golf/vote'

// Sounds of the vote, fetched on open
const VOTE_SOUNDS = [
  GOLF_SOUNDS.voteChoice,
  GOLF_SOUNDS.voteHop,
  GOLF_SOUNDS.voteConfirm,
  GOLF_SOUNDS.voteBack,
  GOLF_SOUNDS.voteSwitch,
]

export interface PlayVoteInput {
  vote: PlayVoteState
  // Leading card of some picks
  winner: (picks: Record<string, string>) => string
  viewerId: string
  isHost: boolean
  // Spectators never close a step, the server clock does
  isSeated: boolean
  // Sends one action to the vote route, a quiet one raises no toast, null when refused
  onSend: (payload: Record<string, unknown>, isQuiet?: boolean) => Promise<unknown> | void
}

/**
 * Vote of the lobby: own pick shown at once, card most picked, gestures with their sounds
 * @param {PlayVoteInput} input - Vote and sender
 * @return {Object} - Picks, leading card and gestures
 */

export const usePlayVote = ({
  vote,
  winner,
  viewerId,
  isHost,
  isSeated,
  onSend,
}: PlayVoteInput) => {
  // Own pick, shown before the server answers
  const [mine, setMine] = useState<{ step: string; key: string } | null>(null)
  const timers = useRef<number[]>([])
  const picks = mine?.step === vote.step ? { ...vote.picks, [viewerId]: mine.key } : vote.picks
  const leader = winner(picks)

  // Files ready, timers cleared on leave
  useEffect(() => {
    preloadSounds(VOTE_SOUNDS)
    const pending = timers.current

    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])

  useEffect(() => playGolfSound('voteSwitch'), [vote.step])

  const pick = useCallback(
    (key: string) => {
      playGolfSound('voteChoice')
      // The avatar lands a moment later
      timers.current.push(window.setTimeout(() => playGolfSound('voteHop'), GOLF_VOTE_TIMING.land))
      setMine({ step: vote.step, key })
      // A refused pick gives the card back
      void Promise.resolve(onSend({ action: GolfVoteActions.Pick, key, step: vote.step })).then(
        (done) => done === null && setMine((own) => (own?.key === key ? null : own))
      )
    },
    [vote.step, onSend]
  )

  const close = useCallback(
    () => onSend({ action: GolfVoteActions.Close, step: vote.step }),
    [vote.step, onSend]
  )

  // The clock ran out, quiet and only for seated players
  const expire = () => {
    if (isSeated) void onSend({ action: GolfVoteActions.Close, step: vote.step }, true)
  }

  const validate = () => {
    playGolfSound('voteConfirm')
    close()
  }

  const back = () => {
    playGolfSound('voteBack')
    onSend({ action: GolfVoteActions.Cancel })
  }

  // Escape drops the vote, the host's call
  const onEscape = useEffectEvent(() => isHost && back())
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Escape typed in the chat or a field is not a drop
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (event.key === 'Escape' && !event.defaultPrevented) onEscape()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return { picks, leader, pick, close, expire, validate, back }
}
