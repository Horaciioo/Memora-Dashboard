import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { cn } from '@/utils/classnames'

/**
 * Samsung Internet bottom bars
 * @param {boolean} [isTarget] - Menu button to touch
 * @return {JSX.Element}
 */

export const SamsungBar = ({ isTarget }: { isTarget?: boolean }) => (
  <span className="one-bars">
    <span className="one-address">
      <OsIcon glyph="lock" />
      {SYSTEM_LABELS.host}
      <OsIcon glyph="reload" />
    </span>
    <span className="one-toolbar">
      <OsIcon glyph="back" />
      <OsIcon glyph="forward" />
      <OsIcon glyph="home" />
      <OsIcon glyph="star" />
      <OsIcon glyph="tabs" />
      <span className={cn('one-menu', isTarget && 'os-tap')}>
        <OsIcon glyph="menu" />
      </span>
    </span>
  </span>
)
