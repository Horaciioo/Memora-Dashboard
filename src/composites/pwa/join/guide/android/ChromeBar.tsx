import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { cn } from '@/utils/classnames'

/**
 * Chrome top address bar
 * @param {boolean} [isTarget] - Menu button to touch
 * @return {JSX.Element}
 */

export const ChromeBar = ({ isTarget }: { isTarget?: boolean }) => (
  <span className="droid-bar">
    <OsIcon glyph="home" />
    <span className="droid-address">
      <OsIcon glyph="lock" />
      {SYSTEM_LABELS.host}
    </span>
    <span className="droid-tabs">1</span>
    <span className={cn('droid-kebab', isTarget && 'os-tap')}>
      <OsIcon glyph="kebab" />
    </span>
  </span>
)
