'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import type { PlayFace } from '@/composites/play/session/BacSessionCrowd'
import { PlayInviteAnchor } from '@/composites/play/session/invite/PlayInviteAnchor'
import { PlayFeedRow } from '@/composites/play/session/chat/PlaySessionFeed'
import { PlayFeedBridge } from '@/composites/play/session/chat/feedBridge'
import type { PlayFeedSource } from '@/composites/play/session/chat/feedBridge'
import { PlayLoadLine } from '@/composites/play/session/chat/PlayLoadLine'
import { PlayChatLine } from '@/composites/play/session/chat/PlayChatLine'
import { PlayChatPeople } from '@/composites/play/session/chat/PlayChatPeople'
import type { PlaySessionLoad } from '@/core/hooks/interaction/state/play/usePlaySessionLoad'
import { usePlayChatLines } from '@/core/hooks/data/play/social/usePlayChatLines'
import { usePlayChatDraft } from '@/core/hooks/data/play/social/usePlayChatDraft'
import { usePlayPeopleMenu } from '@/core/hooks/interaction/state/play/usePlayPeopleMenu'
import type { PlayPeopleTable } from '@/core/hooks/interaction/state/play/usePlayPeopleMenu'
import { BAC_SESSION_COPY, PLAY_CHAT, PLAY_HUB_COPY } from '@/declarations/play'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { BAC_SESSION, PLAY_CHAT_UI } from '@/declarations/ui/variants'
import type { PlayInviteCandidate, PlayMessageView } from '@/types/games/play/chat'
import { cn } from '@/utils/classnames'

/**
 * Seat the right-click menu reads
 * @typedef {Object} PlayChatSeat
 */

export interface PlayChatSeat {
  accountId: string
  hasLeft: boolean
  isHost: boolean
}

export interface PlayChatProps {
  sessionId: string
  messages: PlayMessageView[]
  // Who sits at the table, for the menu on a name
  seats: PlayChatSeat[]
  table: Omit<PlayPeopleTable, 'sessionId'>
  // Sits in the session column instead of beside the lobby
  isSide?: boolean
  // Laid over a table: the last lines and the composer, nothing else
  isHud?: boolean
  // Block skin of the game over the side panel
  skin?: string
  // Null when the reader cannot invite
  invite: { candidates: PlayInviteCandidate[]; canSeat: boolean } | null
  // Session page folds it away
  onFold?: () => void
  // Players and spectators drawn under the tabs
  crowd?: { players: PlayFace[]; spectators: PlayFace[] }
  // Game feed, mixed in by the tabs
  feed?: ReactNode
  // Tab shown first
  initialTab?: PlayChatTab
  // Loading of the table, told by Memora in the feed
  load?: PlaySessionLoad
}

// Tabs of a box with a feed
const TABS = [
  { key: 'feed', label: PLAY_HUB_COPY.chatTabFeed },
  { key: 'chat', label: PLAY_HUB_COPY.chatTabChat },
  { key: 'all', label: PLAY_HUB_COPY.chatTabAll },
] as const

export type PlayChatTab = (typeof TABS)[number]['key']

/**
 * Chat line or feed line, on one clock
 * @typedef {Object} PlayChatItem
 */

type PlayChatItem =
  | { id: string; at: number; message: PlayMessageView }
  | { id: string; at: number; entry: PlayFeedSource['feed'][number] }
  | { id: string; at: number; load: PlaySessionLoad }

/**
 * Discord-like chat of a game, its feed and its crowd in the same box
 * @param {PlayChatProps} props - Game, lines and invite rights
 * @return {JSX.Element}
 */

export const PlayChat = ({
  sessionId,
  messages: rendered,
  seats,
  table,
  isSide,
  isHud,
  skin,
  invite,
  onFold,
  crowd,
  feed,
  initialTab = 'all',
  load,
}: PlayChatProps) => {
  const { lines: messages, add } = usePlayChatLines(sessionId, rendered)
  const { draft, setDraft, onKeyDown } = usePlayChatDraft(sessionId, add)
  const [tab, setTab] = useState<PlayChatTab>(initialTab)
  const [source, setSource] = useState<PlayFeedSource | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const FoldIcon = ICONS.playFold
  const AddIcon = ICONS.playAdd
  const menuOf = usePlayPeopleMenu({ ...table, sessionId })
  const hasFeed = Boolean(feed)
  const shown = hasFeed ? tab : 'chat'

  // Same lines twice keep the box still
  const publish = useCallback(
    (next: PlayFeedSource) =>
      setSource((current) =>
        current?.feed === next.feed && current.players === next.players ? current : next
      ),
    []
  )

  const items = useMemo<PlayChatItem[]>(() => {
    const said =
      shown === 'feed'
        ? []
        : messages.map((message) => ({
            id: message.id,
            at: Date.parse(message.createdAt),
            message,
          }))
    const told =
      shown === 'chat' || !source
        ? []
        : source.feed.map((entry) => ({ id: entry.id, at: new Date(entry.at).getTime(), entry }))

    const loading: PlayChatItem[] =
      load && hasFeed && shown !== 'chat' ? [{ id: 'memora-load', at: load.at, load }] : []

    return [...said, ...told, ...loading].sort((left, right) => left.at - right.at)
  }, [shown, messages, source, load, hasFeed])

  const shownItems = isHud ? items.slice(-PLAY_CHAT.hudLines) : items

  // Menu of a name, from its seat
  const menuOn = (author: PlayMessageView['author']) => {
    const seat = seats.find((entry) => entry.accountId === author.id)

    return menuOf(
      {
        accountId: author.id,
        isSeated: Boolean(seat && !seat.hasLeft),
        hasSeat: Boolean(seat),
        isHost: Boolean(seat?.isHost),
      },
      author.name
    )
  }

  // Newest line stays in view
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [items.length])

  return (
    <aside
      className={cn(
        isHud ? PLAY_CHAT_UI.panelHud : isSide ? PLAY_CHAT_UI.panelSide : PLAY_CHAT_UI.panel,
        skin
      )}
    >
      {!isHud && (
        <header className={PLAY_CHAT_UI.head}>
          {hasFeed ? (
            <div className={PLAY_CHAT_UI.tabs} role="tablist" aria-label={PLAY_HUB_COPY.chatTabs}>
              {TABS.map((entry) => (
                <button
                  key={entry.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === entry.key}
                  className={cn(PLAY_CHAT_UI.tab, tab === entry.key && PLAY_CHAT_UI.tabOn)}
                  onClick={() => setTab(entry.key)}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          ) : (
            <h2 className={PLAY_CHAT_UI.title}>{PLAY_HUB_COPY.chatTitle}</h2>
          )}
          {onFold && (
            <button
              type="button"
              className={BAC_SESSION.fold}
              aria-label={BAC_SESSION_COPY.foldSide}
              onClick={onFold}
            >
              <FoldIcon className={BAC_SESSION.foldIcon} aria-hidden="true" />
            </button>
          )}
        </header>
      )}

      {crowd && !isHud && <PlayChatPeople {...crowd} />}
      {/* Feeds hand their lines up and draw nothing */}
      {feed && <PlayFeedBridge.Provider value={publish}>{feed}</PlayFeedBridge.Provider>}

      <ul ref={list} className={isHud ? PLAY_CHAT_UI.listHud : PLAY_CHAT_UI.list}>
        {items.length === 0 && (
          <li className={PLAY_CHAT_UI.empty}>
            {shown === 'feed' ? BAC_SESSION_COPY.feedEmpty : PLAY_HUB_COPY.chatEmpty}
          </li>
        )}
        {shownItems.map((item, index) => {
          if ('load' in item) return <PlayLoadLine key={item.id} load={item.load} />
          if ('entry' in item) {
            return (
              <PlayFeedRow
                key={item.id}
                entry={item.entry}
                copy={source?.copy ?? {}}
                players={source?.players ?? []}
              />
            )
          }
          const before = shownItems[index - 1]

          return (
            <li key={item.id}>
              <PlayChatLine
                message={item.message}
                previous={before && 'message' in before ? before.message : undefined}
                onMenu={menuOn(item.message.author)}
                isHud={isHud}
              />
            </li>
          )
        })}
      </ul>

      {shown !== 'feed' && (
        <div className={isHud ? PLAY_CHAT_UI.composerHud : PLAY_CHAT_UI.composer}>
          {invite && (
            <PlayInviteAnchor
              sessionId={sessionId}
              {...invite}
              above
              trigger={(toggle, isOpen) => (
                <button
                  type="button"
                  className={cn(
                    PLAY_CHAT_UI.invite,
                    isHud && PLAY_CHAT_UI.inviteHud,
                    isOpen && PLAY_CHAT_UI.inviteOn
                  )}
                  aria-label={PLAY_HUB_COPY.chatInvite}
                  title={PLAY_HUB_COPY.chatInvite}
                  aria-expanded={isOpen}
                  onClick={toggle}
                >
                  <AddIcon className={PLAY_CHAT_UI.inviteIcon} aria-hidden="true" />
                </button>
              )}
            />
          )}
          <textarea
            rows={1}
            value={draft}
            maxLength={PLAY_CHAT.maxLength}
            placeholder={PLAY_HUB_COPY.chatPlaceholder}
            aria-label={PLAY_HUB_COPY.chatPlaceholder}
            className={cn(PLAY_CHAT_UI.input, isHud && PLAY_CHAT_UI.inputHud)}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
      )}
    </aside>
  )
}
