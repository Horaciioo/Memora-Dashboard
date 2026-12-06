'use client'

import { DirectivesBubble } from '@/composites/modview/directives/DirectivesBubble'
import { DirectivesPanel } from '@/composites/modview/directives/DirectivesPanel'
import { PanelButton } from '@/composites/modview/layout/SidebarPanelButton'
import { useLiveDirectives } from '@/core/hooks/data/lives/useLiveDirectives'
import { DIRECTIVES_COPY as COPY } from '@/declarations/lives/directives'

export interface DirectivesEntryProps {
  liveId: string
  canAdd: boolean
  isOpen: boolean
  onToggle: () => void
}

/**
 * Sidebar entry of the directives
 * @param {DirectivesEntryProps} props - Entry props
 * @return {JSX.Element}
 */

export const DirectivesEntry = ({ liveId, canAdd, isOpen, onToggle }: DirectivesEntryProps) => {
  const state = useLiveDirectives(liveId, isOpen)

  return (
    <PanelButton
      icon="directives"
      label={COPY.title}
      isOpen={isOpen}
      onToggle={onToggle}
      anchor="top"
      isWide
      floating={
        state.bubble.length > 0 && (
          <DirectivesBubble directives={state.bubble} onDismiss={state.dismiss} />
        )
      }
    >
      <DirectivesPanel state={state} canAdd={canAdd} />
    </PanelButton>
  )
}
