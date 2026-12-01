import type { ReactNode } from 'react'

import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { cn } from '@/utils/classnames'

export interface ChromeWindowProps {
  // Install icon to click
  isInstallTarget?: boolean
  isMenuOpen?: boolean
  children?: ReactNode
}

/**
 * Computer browser window
 * @param {ChromeWindowProps} props - Target & overlay
 * @return {JSX.Element}
 */

export const ChromeWindow = ({ isInstallTarget, isMenuOpen, children }: ChromeWindowProps) => (
  <span className="os-window os-desk" aria-hidden="true">
    <span className="desk-tabs">
      <span className="desk-lights">
        <i />
        <i />
        <i />
      </span>
      <span className="desk-tab">{SYSTEM_LABELS.app}</span>
    </span>
    <span className="desk-toolbar">
      <OsIcon glyph="back" />
      <OsIcon glyph="forward" />
      <OsIcon glyph="reload" />
      <span className="desk-address">
        <OsIcon glyph="lock" />
        {SYSTEM_LABELS.host}
        <span className={cn('desk-install', isInstallTarget && 'os-tap')}>
          <OsIcon glyph="installDesk" />
        </span>
      </span>
      <span className={cn('desk-kebab', isMenuOpen && 'desk-pressed')}>
        <OsIcon glyph="kebab" />
      </span>
    </span>
    <SitePage />
    {children}
  </span>
)
