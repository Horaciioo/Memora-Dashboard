import { SafariBar } from '@/composites/pwa/join/guide/ios/SafariBar'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { IOS_LABELS } from '@/declarations/pwa/guides/labels/ios'

/**
 * Safari with more button
 * @return {JSX.Element}
 */

export const IosBar = () => (
  <Device os="os-ios">
    <SitePage />
    <SafariBar isTarget />
  </Device>
)

/**
 * Opened Safari menu
 * @return {JSX.Element}
 */

export const IosMenu = () => (
  <Device os="os-ios">
    <SitePage />
    <span className="ios-popover">
      <span className="ios-row os-tap">
        <OsIcon glyph="share" />
        {IOS_LABELS.share}
      </span>
      {IOS_LABELS.menu.map(({ glyph, label }) => (
        <span key={label} className="ios-row">
          <OsIcon glyph={glyph} />
          {label}
        </span>
      ))}
    </span>
    <SafariBar />
  </Device>
)
