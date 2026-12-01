'use client'

import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { DossierPosition } from '@/composites/modview/sanctions/DossierPosition'
import { climbedLadders } from '@/composites/modview/sanctions/DossierLadders'
import { ViewerHighlights } from '@/composites/modview/mobile/ViewerHighlights'
import { ViewerBanBox } from '@/composites/modview/viewer/ViewerBanBox'
import { ViewerChatHistory } from '@/composites/modview/viewer/ViewerChatHistory'
import { ViewerMetrics } from '@/composites/modview/viewer/ViewerMetrics'
import { ViewerNotes } from '@/composites/modview/viewer/ViewerNotes'
import { ViewerSanctionList } from '@/composites/modview/viewer/ViewerSanctionList'
import { ViewerSanctions } from '@/composites/modview/viewer/ViewerSanctions'
import { ViewerTabs } from '@/composites/modview/viewer/ViewerTabs'
import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { useAvatar } from '@/core/hooks/data/lives/chat/useAvatars'
import { useBanDetail } from '@/core/hooks/data/lives/viewer/useBanDetail'
import { useViewerChat } from '@/core/hooks/data/lives/chat/useViewerChat'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { useViewerDossier } from '@/core/hooks/data/lives/viewer/useViewerDossier'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { QUERY_KEYS } from '@/core/lib/api/keys'
import type { PanelMemory } from '@/core/lib/modview/chat/commands'
import { MODVIEW_USER_COPY } from '@/declarations/modview/copy'
import { MODVIEW_MOBILE, MODVIEW_USER } from '@/declarations/ui/variants'
import type { ChatMessage, Chatter } from '@/types/live/modview'
import type { SanctionOffenseCard, SanctionPanelView } from '@/types/live/sanctions'
import { cn } from '@/utils/classnames'

type ViewerTab = 'sanctions' | 'notes' | 'situations'
type ListTab = 'messages' | 'sanctions'

export interface ViewerCardProps {
  chatter: Chatter
  messages: ChatMessage[]
  // Sanctions the viewer got on this live
  liveSanctions: number
  // Acts aimed at the viewer on this live, any kind, a change reloads their record
  actCount?: number
  gate: GateCheck
  onAct: ActRunner
  onClose: () => void
  isWatched: boolean
  onWatch: () => void
  // Viewer card on Twitch's mod view
  twitchUrl?: string | null
  // Sits in the right column instead of over the stage
  isDocked?: boolean
  // Width of the docked column, in pixels
  width?: number
  // Dossier of a real live
  dossier?: {
    liveId: string
    panel: SanctionPanelView | null
    memory: PanelMemory
    onPrefill: (offense: SanctionOffenseCard, rung: number, chatter: Chatter) => void
  }
}

/**
 * One viewer: their Twitch, two figures, where they stand, what they said and the gestures
 * @param {ViewerCardProps} props - Card props
 * @return {JSX.Element}
 */

export const ViewerCard = ({
  chatter,
  messages,
  liveSanctions,
  actCount = 0,
  gate,
  onAct,
  onClose,
  isWatched,
  onWatch,
  twitchUrl,
  isDocked,
  width,
  dossier,
}: ViewerCardProps) => {
  const [tab, setTab] = useState<ViewerTab>('sanctions')
  const isMobile = useIsMobileShell()
  const { preferences } = useModPreferences()
  // Timeouts first on a phone
  const [list, setList] = useState<ListTab>(isMobile ? 'sanctions' : 'messages')
  const liveId = dossier?.liveId ?? null
  const { history } = useViewerDossier(liveId, chatter.id)
  const queryClient = useQueryClient()
  const seenActs = useRef(actCount)

  // A gesture from anyone lands in the record at once
  useEffect(() => {
    if (!liveId || seenActs.current === actCount) return
    seenActs.current = actCount
    void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.liveViewer(liveId, chatter.id) })
    void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.liveViewerChat(liveId, chatter.id) })
  }, [actCount, liveId, chatter.id, queryClient])
  const chat = useViewerChat(liveId, chatter.id)
  const lastLine = [...messages].reverse().find((message) => !message.deletedBy)
  const { detail } = useBanDetail(liveId, chatter.id)
  const picture = useAvatar(chatter.id) ?? detail?.avatar ?? null
  const banner = detail?.banner ?? null
  const identity = (
    <>
      <Avatar
        name={chatter.name}
        src={picture}
        size="lg"
        title=""
        className={MODVIEW_USER.portrait}
      />
      <h3 className={MODVIEW_USER.name}>{chatter.name}</h3>
    </>
  )

  // Notes need a real live to hang on
  const tabs: { key: ViewerTab; label: string }[] = [
    { key: 'sanctions', label: MODVIEW_USER_COPY.tabSanctions },
    ...(dossier
      ? [
          { key: 'notes' as const, label: MODVIEW_USER_COPY.tabNotes },
          { key: 'situations' as const, label: MODVIEW_USER_COPY.tabSituation },
        ]
      : []),
  ]

  const lists: { key: ListTab; label: string }[] = [
    { key: 'messages', label: MODVIEW_USER_COPY.tabMessages },
    { key: 'sanctions', label: MODVIEW_USER_COPY.tabSanctions },
  ]

  return (
    <aside
      className={
        isDocked ? MODVIEW_USER.docked : isMobile ? MODVIEW_MOBILE.sheet : MODVIEW_USER.panel
      }
      style={isDocked && width ? { width } : undefined}
      aria-label={MODVIEW_USER_COPY.title}
    >
      <header className={MODVIEW_USER.head}>
        <Button
          variant="ghost"
          icon="close"
          className={MODVIEW_USER.close}
          aria-label={MODVIEW_USER_COPY.close}
          onClick={onClose}
        />
        {banner && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={banner} alt="" className={MODVIEW_USER.banner} />
        )}
        {twitchUrl ? (
          <a
            href={twitchUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={MODVIEW_USER_COPY.openOnTwitch}
            className={cn(MODVIEW_USER.identity, MODVIEW_USER.identityLink)}
          >
            {identity}
          </a>
        ) : (
          <div className={MODVIEW_USER.identity}>{identity}</div>
        )}
      </header>

      <ViewerTabs tabs={tabs} value={tab} onChange={setTab} />

      <div className={MODVIEW_USER.scroll}>
        {isMobile && <ViewerHighlights history={history} />}
        <ViewerMetrics
          messages={dossier ? chat.total : messages.length}
          sanctions={dossier ? (history?.length ?? null) : liveSanctions}
          liveMessages={dossier ? messages.length : 0}
          liveSanctions={dossier ? liveSanctions : 0}
        />

        {tab === 'sanctions' && (
          <div className={MODVIEW_USER.situation}>
            <div className={MODVIEW_USER.gestures}>
              <ViewerBanBox liveId={liveId} chatterId={chatter.id} />
              <ViewerSanctions
                chatter={chatter}
                lastLine={lastLine}
                gate={gate}
                onAct={onAct}
                isWatched={isWatched}
                onWatch={onWatch}
              />
            </div>

            <p className={MODVIEW_USER.listsTitle}>{MODVIEW_USER_COPY.historyTitle}</p>
            <section className={MODVIEW_USER.lists}>
              {!preferences.mergeHistory && (
                <ViewerTabs isBold tabs={lists} value={list} onChange={setList} />
              )}
              {preferences.mergeHistory ? (
                <ViewerChatHistory
                  liveId={liveId}
                  chatterId={chatter.id}
                  liveMessages={messages}
                  sanctions={history}
                />
              ) : list === 'messages' ? (
                <ViewerChatHistory liveId={liveId} chatterId={chatter.id} liveMessages={messages} />
              ) : (
                <ViewerSanctionList history={history} />
              )}
            </section>
          </div>
        )}
        {tab === 'situations' && dossier && (
          <div className={MODVIEW_USER.notes}>
            <DossierPosition
              ladders={climbedLadders(dossier.memory[chatter.id], dossier.panel)}
              chatter={chatter}
              onPrefill={dossier.onPrefill}
            />
          </div>
        )}
        {tab === 'notes' && dossier && (
          <ViewerNotes liveId={dossier.liveId} chatter={chatter} gate={gate} />
        )}
      </div>
    </aside>
  )
}
