'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import type { PageOption } from '@/components/structures/page/header/PageOptions'
import { MobileModProvider, MobileSlotProvider } from '@/composites/modview/mobile/MobileContext'
import { MobileFeedPage } from '@/composites/modview/mobile/MobileFeedPage'
import { MobileHeader } from '@/composites/modview/mobile/MobileHeader'
import { MobileInfoTab } from '@/composites/modview/mobile/MobileInfoTab'
import { MobileLivePage } from '@/composites/modview/mobile/MobileLivePage'
import { MobileSettingsPage } from '@/composites/modview/mobile/MobileSettingsPage'
import { useSnapPager } from '@/composites/modview/mobile/useSnapPager'
import type { SuggestionListProps } from '@/composites/modview/suggestions/SuggestionList'
import type { ActRunner, GateCheck } from '@/composites/modview/types'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { MODVIEW_MOBILE_COPY as COPY } from '@/declarations/modview/mobile'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { MODVIEW_MOBILE } from '@/declarations/ui/variants'
import { useFeatures } from '@/managers/front-end/FeaturesManager'
import type { MobilePageKey } from '@/types/live/preferences'
import type { ModViewState, ModViewWindow } from '@/types/live/modview'

// Title & glyph of each page
const PAGE_TITLES: Record<MobilePageKey, string> = {
  settings: COPY.pageSettings,
  info: COPY.pageInfo,
  live: COPY.pageLive,
  feed: COPY.pageFeed,
}
const PAGE_ICONS: Record<MobilePageKey, IconName> = {
  settings: 'settingsLine',
  info: 'info',
  live: 'stream',
  feed: 'modActions',
}

export interface MobileModViewProps {
  state: ModViewState
  gate: GateCheck
  onAct: ActRunner
  // Windows this platform & seat can open
  windows: ModViewWindow[]
  render: (id: ModViewWindow) => ReactNode
  suggest: SuggestionListProps
  // Viewer dossier
  viewerCard: ReactNode
  options: PageOption[]
  // Live holding the directives
  liveId?: string
  // Responsables may give directives
  canDirect?: boolean
  leaveLiveId?: string
  endLiveId?: string
  // Nothing on air settings first
  isWatchOnly: boolean
}

/**
 * Phone Mod View one page
 * @param {MobileModViewProps} props - Mod View props
 * @return {JSX.Element | null}
 */

export const MobileModView = ({
  state,
  gate,
  onAct,
  windows,
  render,
  suggest,
  viewerCard,
  options,
  liveId,
  canDirect = false,
  leaveLiveId,
  endLiveId,
  isWatchOnly,
}: MobileModViewProps) => {
  const { preferences } = useModPreferences()
  const { isOpen } = useFeatures()
  // Switched off pages drop out
  const order = useMemo(() => {
    const open = preferences.pageOrder.filter((page) => isOpen(`lives.modview.${page}`))
    return open.length ? open : (['live'] as MobilePageKey[])
  }, [preferences.pageOrder, isOpen])
  const at = (page: MobilePageKey) => order.indexOf(page)
  const { ref, index, onScroll, goTo, jumpTo } = useSnapPager(
    Math.max(0, at(isWatchOnly ? 'settings' : 'live'))
  )
  const [slot, setSlot] = useState<HTMLElement | null>(null)

  // New order keeps page in view
  const lastOrder = useRef(order)
  useLayoutEffect(() => {
    if (lastOrder.current === order) return
    const key = lastOrder.current[index]
    lastOrder.current = order
    if (key) jumpTo(order.indexOf(key))
  }, [order, index, jumpTo])

  // Dossier opens over live page
  useEffect(() => {
    if (viewerCard && order.includes('live')) goTo(order.indexOf('live'))
  }, [viewerCard, goTo, order])

  const feed = {
    automod: windows.includes('automod') ? render('automod') : undefined,
    modActions: render('modActions'),
  }

  const current = order[index] ?? 'live'
  const pages: Record<MobilePageKey, ReactNode> = {
    settings: (
      <MobileSettingsPage
        options={options}
        endLiveId={endLiveId}
        liveId={leaveLiveId ?? null}
        state={state}
        gate={gate}
        onAct={onAct}
      />
    ),
    info: (
      <MobileInfoTab
        state={state}
        gate={gate}
        onAct={onAct}
        liveId={liveId}
        canDirect={canDirect}
      />
    ),
    live: (
      <MobileLivePage
        state={state}
        suggest={suggest}
        chat={render('chat')}
        onOpenInfo={() => goTo(at('info'))}
      />
    ),
    feed: <MobileFeedPage windows={feed} />,
  }

  return createPortal(
    <MobileModProvider value>
      <div className={MODVIEW_MOBILE.root}>
        <MobileHeader
          title={PAGE_TITLES[current] ?? COPY.pageLive}
          icon={PAGE_ICONS[current] ?? 'stream'}
          slotRef={setSlot}
          leaveLiveId={leaveLiveId}
        />
        <div ref={ref} className={MODVIEW_MOBILE.pager} onScroll={onScroll}>
          {order.map((page) => (
            <section key={page} className={MODVIEW_MOBILE.page} aria-label={PAGE_TITLES[page]}>
              <MobileSlotProvider value={{ slot, isActive: current === page }}>
                {pages[page]}
              </MobileSlotProvider>
            </section>
          ))}
        </div>
        {viewerCard}
      </div>
    </MobileModProvider>,
    document.body
  )
}
