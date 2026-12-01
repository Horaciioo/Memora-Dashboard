'use client'

import { useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { SectionPresence } from '@/components/structures/presence/SectionPresence'
import { FavoriteToggle } from '@/components/structures/page/header/FavoriteToggle'
import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'
import { PAGE_OPTIONS_HOST_ID, TOP_BAR_TOOLS_HOST_ID } from '@/declarations/ui/decor/banners/hosts'
import { PAGE_STYLES } from '@/declarations/ui/variants'

export interface BannerToolsProps {
  // Page name when trail empty
  title: string
  // Collaborative portraits stay out of spaces
  showPresence?: boolean
  trailingTools?: ReactNode
}

// Host never changes under a page
const subscribeNothing = () => () => {}

/**
 * Page options & star in banner
 * @param {string} title - Page name stand-in for the star
 * @param {boolean} [showPresence] - Shows collaborative portraits
 * @param {ReactNode} [trailingTools] - Extra controls
 * @return {JSX.Element}
 */

export const BannerTools = ({ title, showPresence = true, trailingTools }: BannerToolsProps) => {
  const isMobile = useIsMobileShell()
  const host = useSyncExternalStore(
    subscribeNothing,
    () => document.getElementById(TOP_BAR_TOOLS_HOST_ID),
    () => null
  )

  const tools = (
    <div className={PAGE_STYLES.bannerOptions}>
      {showPresence && <SectionPresence />}
      <div id={PAGE_OPTIONS_HOST_ID} className="contents" />
      <FavoriteToggle title={title} />
      {trailingTools}
    </div>
  )

  return isMobile && host ? createPortal(tools, host) : tools
}
