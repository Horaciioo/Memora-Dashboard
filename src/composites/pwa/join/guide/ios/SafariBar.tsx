import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { cn } from '@/utils/classnames'

/**
 * Floating Safari toolbar
 * @param {boolean} [isTarget] - More button to touch
 * @return {JSX.Element}
 */

export const SafariBar = ({ isTarget }: { isTarget?: boolean }) => (
  <span className="ios-bar">
    <span className="ios-round">
      <OsIcon glyph="back" />
    </span>
    <span className="ios-address">
      {SYSTEM_LABELS.host}
      <OsIcon glyph="reload" />
    </span>
    <span className={cn('ios-round', isTarget && 'os-tap')}>
      <OsIcon glyph="more" />
    </span>
  </span>
)
