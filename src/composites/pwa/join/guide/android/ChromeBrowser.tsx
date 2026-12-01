import { ChromeBar } from '@/composites/pwa/join/guide/android/ChromeBar'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { DROID_LABELS } from '@/declarations/pwa/guides/labels/android'
import { cn } from '@/utils/classnames'

/**
 * Chrome with menu button
 * @return {JSX.Element}
 */

export const DroidBar = () => (
  <Device os="os-droid">
    <ChromeBar isTarget />
    <SitePage />
    <span className="droid-gesture" />
  </Device>
)

/**
 * Opened Chrome menu
 * @return {JSX.Element}
 */

export const DroidMenu = () => (
  <Device os="os-droid">
    <ChromeBar />
    <SitePage />
    <span className="droid-menu">
      <span className="droid-menu-icons">
        <OsIcon glyph="forward" />
        <OsIcon glyph="star" />
        <OsIcon glyph="download" />
        <OsIcon glyph="reload" />
      </span>
      {DROID_LABELS.menu.map((item) => (
        <span key={item.label} className={cn('droid-row', 'isTarget' in item && 'os-tap')}>
          <OsIcon glyph={item.glyph} />
          {item.label}
        </span>
      ))}
    </span>
  </Device>
)
