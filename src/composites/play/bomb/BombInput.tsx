'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { usePlayAct } from '@/core/hooks/data/play/usePlayAct'
import { BOMB_BOARD_COPY, BOMB_SETTINGS } from '@/declarations/play'
import { BOMB_BOARD } from '@/declarations/ui/variants'

/**
 * Player word field
 * @param {Object} props - Field
 * @param {string} props.sessionId - Game
 * @param {string} props.initial - Text already typed
 * @param {string | null} props.refused - Word just refused
 * @param {boolean} props.isMine - Viewer holds the bomb
 * @param {string} props.turnKey - Changes at every turn
 * @return {JSX.Element}
 */

export const BombInput = ({
  sessionId,
  initial,
  refused,
  isMine,
  turnKey,
}: {
  sessionId: string
  initial: string
  refused: string | null
  isMine: boolean
  turnKey: string
}) => {
  const { act, isSaving } = usePlayAct(sessionId)
  // Typing runs apart
  const typing = usePlayAct(sessionId)
  const [text, setText] = useState(initial)
  const field = useRef<HTMLInputElement>(null)
  const pending = useRef<number | null>(null)

  // Fresh field every turn
  const turn = `${turnKey}:${isMine}`
  const [shownTurn, setShownTurn] = useState(turn)
  if (turn !== shownTurn) {
    setShownTurn(turn)
    setText(initial)
  }

  // Takes focus back from chat
  useEffect(() => {
    if (isMine) field.current?.focus()
  }, [isMine, turnKey])

  // Refused word wiped on landing
  const [wiped, setWiped] = useState<string | null>(null)
  if (refused !== wiped) {
    setWiped(refused)
    if (refused) setText('')
  }

  // Ready to retype
  useEffect(() => {
    if (refused) field.current?.focus()
  }, [refused])

  // Drop the queued keystroke
  useEffect(
    () => () => {
      if (pending.current) window.clearTimeout(pending.current)
      pending.current = null
    },
    [turn]
  )

  // Latest text
  const share = (next: string) => {
    setText(next)
    if (!isMine || pending.current) return
    pending.current = window.setTimeout(() => {
      pending.current = null
      void typing.act({ type: 'type', text: field.current?.value ?? next })
    }, BOMB_SETTINGS.typingPaceMs)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!isMine || !text.trim() || isSaving) return
    // Late keystroke wipes refusal
    if (pending.current) window.clearTimeout(pending.current)
    pending.current = null
    void act({ type: 'submit', word: text })
  }

  return (
    <form className={BOMB_BOARD.form} onSubmit={submit}>
      <input
        ref={field}
        value={text}
        onChange={(event) => share(event.target.value)}
        maxLength={BOMB_SETTINGS.wordLength}
        placeholder={BOMB_BOARD_COPY.placeholder}
        aria-label={BOMB_BOARD_COPY.placeholder}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className={BOMB_BOARD.input}
      />
      <Button
        type="submit"
        variant="arcade"
        isLoading={isSaving}
        disabled={!isMine || !text.trim()}
        // Phone keyboard stays open
        onPointerDown={(event) => event.preventDefault()}
      >
        {BOMB_BOARD_COPY.submit}
      </Button>
    </form>
  )
}
