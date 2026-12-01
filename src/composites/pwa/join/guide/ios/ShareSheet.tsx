import type { ReactNode } from 'react'

import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'

/**
 * Share sheet over Safari
 * @param {ReactNode} children - Action cards
 * @return {JSX.Element}
 */

export const ShareSheet = ({ children }: { children: ReactNode }) => (
  <Device os="os-ios" isVeiled>
    <SitePage />
    <span className="ios-sheet">
      <span className="ios-sheet-head">
        <AppIcon />
        <span className="ios-sheet-name">
          <b>{SYSTEM_LABELS.app}</b>
          <small>{SYSTEM_LABELS.host}</small>
        </span>
        <span className="ios-close">
          <OsIcon glyph="close" />
        </span>
      </span>
      <span className="ios-people">
        <span />
        <span />
        <span />
        <span />
      </span>
      {children}
    </span>
  </Device>
)
