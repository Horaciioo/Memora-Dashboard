'use client'

import { useViewSwitch } from '@/core/hooks/interaction/layout/useViewSwitch'
import { NAVIGATION_VIEW_REGISTRY } from '@/declarations/access/views'
import { ROLE_EMBLEMS } from '@/declarations/members/profiles'
import { nextNavigationView } from '@/declarations/navigation'
import { TONE_VARS } from '@/declarations/ui/theme/tones'
import { BUTTON_STYLES } from '@/declarations/ui/variants'
import type { ViewContext } from '@/types/people/access'
import { cn } from '@/utils/classnames'

export interface ViewToggleProps {
  viewContext: ViewContext
  className?: string
  iconClassName?: string
}

/**
 * Glyph of the level in force
 * @param {ViewContext} viewContext - View resolved server-side
 * @param {string} [className] - Classes overriding the standard glyph button
 * @param {string} [iconClassName] - Classes overriding the standard glyph size
 * @return {JSX.Element | null}
 */

export const ViewToggle = ({ viewContext, className, iconClassName }: ViewToggleProps) => {
  const { view, available, roles, switchable } = viewContext
  const { isSwitching, switchTo } = useViewSwitch(view, roles)

  if (!switchable) return null

  const meta = NAVIGATION_VIEW_REGISTRY.get(view)
  // The glyph is the level in force: Moderator
  const Glyph = ROLE_EMBLEMS[roles[view]].glyph
  const target = nextNavigationView(view, available)
  const targetMeta = NAVIGATION_VIEW_REGISTRY.get(target)

  return (
    <button
      type="button"
      disabled={isSwitching}
      aria-label={targetMeta.label}
      title={`${targetMeta.label} : ${targetMeta.summary}`}
      onClick={() => switchTo(target)}
      style={{ color: TONE_VARS[meta.tone] }}
      className={className ?? cn(BUTTON_STYLES.base, BUTTON_STYLES.icon)}
    >
      <Glyph className={iconClassName ?? 'h-5 w-5 shrink-0'} aria-hidden="true" />
    </button>
  )
}
