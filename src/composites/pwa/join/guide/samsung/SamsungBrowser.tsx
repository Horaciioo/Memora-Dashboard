import { SamsungBar } from '@/composites/pwa/join/guide/samsung/SamsungBar'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { ONE_LABELS } from '@/declarations/pwa/guides/labels/samsung'
import { cn } from '@/utils/classnames'

/**
 * Browser with menu button
 * @return {JSX.Element}
 */

export const OneBar = () => (
  <Device os="os-one">
    <SitePage />
    <SamsungBar isTarget />
  </Device>
)

/**
 * Menu as icon grid
 * @return {JSX.Element}
 */

export const OneMenu = () => (
  <Device os="os-one" isVeiled>
    <SitePage />
    <span className="one-sheet one-grid">
      {ONE_LABELS.grid.map((item) => (
        <span key={item.label} className={cn('one-item', 'isTarget' in item && 'os-tap')}>
          <OsIcon glyph={item.glyph} />
          {item.label}
        </span>
      ))}
    </span>
    <SamsungBar />
  </Device>
)

/**
 * Destinations of the page
 * @return {JSX.Element}
 */

export const OneAddTo = () => (
  <Device os="os-one" isVeiled>
    <SitePage />
    <span className="one-sheet">
      <b className="one-title">{ONE_LABELS.addTitle}</b>
      {ONE_LABELS.places.map((place) => (
        <span key={place} className={cn('one-row', place === ONE_LABELS.home && 'os-tap')}>
          {place}
        </span>
      ))}
    </span>
  </Device>
)
