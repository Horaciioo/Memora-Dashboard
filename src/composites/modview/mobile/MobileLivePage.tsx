'use client'

import type { ReactNode } from 'react'

import { MobileInfoTicker } from '@/composites/modview/mobile/MobileInfoTicker'
import { MobileStream } from '@/composites/modview/mobile/MobileStream'
import { MobileSuggestions } from '@/composites/modview/mobile/MobileSuggestions'
import type { SuggestionListProps } from '@/composites/modview/suggestions/SuggestionList'
import { useModPreferences } from '@/core/hooks/interaction/state/moderation/useModPreferences'
import { MODVIEW_MOBILE } from '@/declarations/ui/variants'
import type { ModViewState } from '@/types/live/modview'

export interface MobileLivePageProps {
  state: ModViewState
  suggest: SuggestionListProps
  // The chat window
  chat: ReactNode
  // Opens the info page
  onOpenInfo: () => void
}

/**
 * Stream on top
 * @param {MobileLivePageProps} props - Page props
 * @return {JSX.Element}
 */

export const MobileLivePage = ({ state, suggest, chat, onOpenInfo }: MobileLivePageProps) => {
  const { preferences } = useModPreferences()

  return (
    <div className={MODVIEW_MOBILE.pageBody}>
      {preferences.showStream && <MobileStream state={state} />}
      <MobileSuggestions {...suggest} />
      <MobileInfoTicker state={state} onOpen={onOpenInfo} />
      {chat}
    </div>
  )
}
