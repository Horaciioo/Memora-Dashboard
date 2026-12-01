'use client'

import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { PlayLeaveDialog } from '@/composites/play/mobile/game/PlayLeaveDialog'
import { PlayInviteSection } from '@/composites/play/session/invite/PlayInviteSection'
import { usePlayOnline } from '@/composites/play/mobile/PlayOnline'
import { usePlayInvites } from '@/core/hooks/data/play/social/usePlayInvites'
import { groupCandidates, PlayInviteGroups } from '@/core/lib/play/room/inviteGroups'
import { PLAY_FRIENDS_COPY, PLAY_HUB_COPY, PLAY_SETTINGS } from '@/declarations/play'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { PLAY_INVITE } from '@/declarations/ui/variants'
import type { PlayInviteCandidate } from '@/types/games/play/chat'
import { cn } from '@/utils/classnames'
import { PLAY_INVITE_SHOWN, PlayInviteRoles } from '@/utils/constants/games/play'
import { foldText } from '@/utils/format/text/strings'
import { MINUTE_MS } from '@/utils/constants/time'

// Last call to all, remembered per browser
const EVERYONE_KEY = 'play-everyone-at'

/**
 * Minutes left before another call to all
 * @return {number} - Zero when free
 */

const waitMinutes = (): number => {
  try {
    const at = Number(localStorage.getItem(EVERYONE_KEY) ?? 0)
    const left = at + PLAY_SETTINGS.everyoneCooldownMinutes * MINUTE_MS - Date.now()

    return left > 0 ? Math.ceil(left / MINUTE_MS) : 0
  } catch {
    return 0
  }
}

export interface PlayInvitePickerProps {
  sessionId: string
  candidates: PlayInviteCandidate[]
  // Players can still sit down
  canSeat: boolean
  onDone: () => void
  alignEnd?: boolean
  // Centred under its trigger
  centered?: boolean
  // Opens over its trigger, at the foot of a column
  above?: boolean
  // Sits in the flow instead of floating
  inline?: boolean
  // Lobby tools under the list
  extras?: ReactNode
}

/**
 * Search then one tap invites a member, online ones first
 * @param {PlayInvitePickerProps} props - Game and candidates
 * @return {JSX.Element}
 */

export const PlayInvitePicker = ({
  sessionId,
  candidates,
  canSeat,
  onDone,
  alignEnd,
  centered,
  above,
  inline,
  extras,
}: PlayInvitePickerProps) => {
  const { isSaving, invite } = usePlayInvites()
  const online = usePlayOnline()
  const [isSpectator, setSpectator] = useState(!canSeat)
  const [query, setQuery] = useState('')
  const [sent, setSent] = useState<string[]>([])
  const [isAsking, setAsking] = useState(false)
  const [wait, setWait] = useState(waitMinutes)

  const groups = useMemo(
    () => groupCandidates(candidates, new Set(online.map((member) => member.accountId))),
    [candidates, online]
  )
  // Members in Play now, then lately played with, one row each
  const onlineIds = new Set(online.map((member) => member.accountId))
  const sections = [
    {
      title: PLAY_FRIENDS_COPY.title,
      // Friends here now come first
      people: candidates
        .filter((entry) => entry.isFriend)
        .sort((a, b) => Number(onlineIds.has(b.id)) - Number(onlineIds.has(a.id)))
        .slice(0, PLAY_INVITE_SHOWN),
    },
    {
      title: PLAY_HUB_COPY.inviteOnline,
      people: groups[PlayInviteGroups.Online].slice(0, PLAY_INVITE_SHOWN),
    },
    {
      title: PLAY_HUB_COPY.invitePlayedWith,
      // Only people met at a table, the latest game first
      people: [...groups[PlayInviteGroups.Recent], ...groups[PlayInviteGroups.PlayedWith]]
        .filter((entry) => entry.hasPlayedWith)
        .sort((a, b) => b.playedAt - a.playedAt)
        .slice(0, PLAY_INVITE_SHOWN),
    },
  ]
  const matches = useMemo(
    () => candidates.filter((entry) => foldText(entry.displayName).includes(foldText(query))),
    [candidates, query]
  )
  const role = isSpectator ? PlayInviteRoles.Spectator : PlayInviteRoles.Player
  const EveryoneIcon = ICONS.playCall
  const CloseIcon = ICONS.playClose
  const SpectatorIcon = ICONS.playSpectators

  const send = async (id: string) => {
    if (sent.includes(id)) return
    if (await invite(sessionId, role, { accountIds: [id] })) setSent((current) => [...current, id])
  }
  const everyone = async () => {
    if (await invite(sessionId, role, { everyone: true })) {
      try {
        localStorage.setItem(EVERYONE_KEY, String(Date.now()))
      } catch {
        // Server keeps the cooldown anyway
      }
      onDone()
    }
    setAsking(false)
    setWait(waitMinutes())
  }

  return (
    <>
      {!above && <div aria-hidden="true" className={PLAY_INVITE.scrim} onClick={onDone} />}
      <div
        ref={(node) => {
          if (!node || !inline) return
          const trigger = node.previousElementSibling?.getBoundingClientRect()
          const box = node.getBoundingClientRect()
          if (trigger)
            node.style.setProperty('--arrow-x', `${trigger.left + trigger.width / 2 - box.left}px`)
          node.scrollIntoView({ block: 'nearest' })
        }}
        className={
          inline
            ? PLAY_INVITE.panelInline
            : above
              ? PLAY_INVITE.panelDock
              : cn(
                  PLAY_INVITE.panel,
                  alignEnd && PLAY_INVITE.panelEnd,
                  centered && PLAY_INVITE.panelCentered
                )
        }
      >
        {!above && <span aria-hidden="true" className={PLAY_INVITE.arrow} />}
        <div className={PLAY_INVITE.head}>
          <input
            autoFocus
            value={query}
            placeholder={PLAY_HUB_COPY.inviteSearch}
            aria-label={PLAY_HUB_COPY.inviteSearch}
            className={PLAY_INVITE.search}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            type="button"
            className={cn(PLAY_INVITE.close, PLAY_INVITE.closeMobile)}
            aria-label={PLAY_HUB_COPY.inviteClose}
            onClick={onDone}
          >
            <CloseIcon className={PLAY_INVITE.closeIcon} aria-hidden="true" />
          </button>
        </div>

        <div className={cn(PLAY_INVITE.people, query.trim() !== '' && PLAY_INVITE.peopleSearch)}>
          {query.trim() !== '' ? (
            <>
              <PlayInviteSection people={matches} sent={sent} onSend={send} />
              {matches.length === 0 && (
                <p className={PLAY_INVITE.empty}>{PLAY_HUB_COPY.inviteNobody}</p>
              )}
            </>
          ) : (
            <>
              {sections.map(({ title, people }) => (
                <PlayInviteSection
                  key={title}
                  title={title}
                  people={people}
                  sent={sent}
                  onSend={send}
                />
              ))}
            </>
          )}
        </div>

        <div className={PLAY_INVITE.foot}>
          <div className={PLAY_INVITE.options}>
            <button
              type="button"
              className={PLAY_INVITE.option}
              disabled={isSaving || wait > 0}
              onClick={() => setAsking(true)}
            >
              <EveryoneIcon className={PLAY_INVITE.choiceIcon} />
              {wait > 0
                ? PLAY_HUB_COPY.inviteEveryoneWait.replace('{minutes}', String(wait))
                : PLAY_HUB_COPY.inviteEveryoneOption}
            </button>
            {canSeat && (
              <button
                type="button"
                aria-pressed={isSpectator}
                className={PLAY_INVITE.option}
                onClick={() => setSpectator((current) => !current)}
              >
                <SpectatorIcon className={PLAY_INVITE.choiceIcon} />
                {PLAY_HUB_COPY.inviteSpectatorOption}
              </button>
            )}
          </div>
          {extras}
        </div>
      </div>
      {isAsking && (
        <PlayLeaveDialog
          isCalm
          title={PLAY_HUB_COPY.inviteEveryoneTitle}
          text={PLAY_HUB_COPY.inviteEveryoneText.replace(
            '{minutes}',
            String(PLAY_SETTINGS.everyoneCooldownMinutes)
          )}
          confirm={PLAY_HUB_COPY.inviteEveryoneConfirm}
          cancel={PLAY_HUB_COPY.inviteEveryoneCancel}
          pending={isSaving}
          onCancel={() => setAsking(false)}
          onConfirm={everyone}
        />
      )}
    </>
  )
}
