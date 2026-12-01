'use client'

import { useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'

import { PlayGameChatBar } from '@/composites/play/mobile/game/PlayGameChatBar'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { cn } from '@/utils/classnames'
import { PlayChat } from '@/composites/play/session/chat/PlayChat'

import { PLAY_CHAT_BUBBLE, PLAY_GAME_BAR } from '@/declarations/ui/variants'
import { BAC_SESSION_COPY } from '@/declarations/play'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Chat stuck to the right edge, a bubble that opens and closes, same height as the box in the middle
 * @param {Object} props - Bubble
 * @param {Object} props.chat - Chat props, fold gesture added here
 * @param {ReactNode} props.above - Link centred right above the chat box
 * @param {string} props.skin - Block skin of the game
 * @param {PlayGameName} props.game - Game, the phone bar wears its skin
 * @return {JSX.Element}
 */

export const PlayChatBubble = ({
  chat,
  above,
  skin,
  game,
}: {
  chat: Omit<ComponentProps<typeof PlayChat>, 'isSide' | 'onFold'>
  above?: ReactNode
  // Block skin of the game, the arcade look when empty
  skin?: string
  game: PlayGameName
}) => {
  const [isOpen, setOpen] = useState(true)
  const [isFolding, setFolding] = useState(false)
  const ChatIcon = ICONS.playChat
  const isMobile = useIsMobileShell()

  // Phone: bar glued to the bottom
  if (isMobile) {
    return (
      <>
        <div className={PLAY_GAME_BAR.spacer} aria-hidden="true" />
        <PlayGameChatBar chat={chat} game={game} />
      </>
    )
  }

  return isOpen ? (
    <aside
      className={cn(PLAY_CHAT_BUBBLE.open, isFolding && PLAY_CHAT_BUBBLE.folding)}
      onAnimationEnd={(event) => {
        if (!isFolding || event.target !== event.currentTarget) return
        setOpen(false)
        setFolding(false)
      }}
    >
      {above && <div className={PLAY_CHAT_BUBBLE.above}>{above}</div>}
      <PlayChat {...chat} isSide skin={skin} onFold={() => setFolding(true)} />
    </aside>
  ) : (
    <button
      type="button"
      className={PLAY_CHAT_BUBBLE.closed}
      aria-label={BAC_SESSION_COPY.unfoldSide}
      onClick={() => setOpen(true)}
    >
      <ChatIcon className={PLAY_CHAT_BUBBLE.icon} aria-hidden="true" />
    </button>
  )
}
