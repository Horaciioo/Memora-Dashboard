import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { HomeGrid } from '@/composites/pwa/join/guide/shared/HomeGrid'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { ONE_LABELS } from '@/declarations/pwa/guides/labels/samsung'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'

/**
 * Add confirmation sheet
 * @return {JSX.Element}
 */

export const OneConfirm = () => (
  <Device os="os-one" isVeiled>
    <SitePage />
    <span className="one-sheet">
      <b className="one-title">{ONE_LABELS.home}</b>
      <span className="one-identity">
        <AppIcon />
        {SYSTEM_LABELS.app}
      </span>
      <span className="one-actions">
        <span>{ONE_LABELS.cancel}</span>
        <span className="os-tap">{ONE_LABELS.add}</span>
      </span>
    </span>
  </Device>
)

/**
 * Galaxy home screen
 * @return {JSX.Element}
 */

export const OneHome = () => (
  <Device os="os-one" isWallpaper>
    <HomeGrid />
  </Device>
)

/**
 * One UI permission sheet
 * @return {JSX.Element}
 */

export const OneAlert = () => (
  <Device os="os-one" isVeiled>
    <SitePage />
    <span className="one-sheet one-permission">
      <AppIcon />
      <b className="one-title">{ONE_LABELS.alert}</b>
      <span className="one-row os-tap">{ONE_LABELS.allow}</span>
      <span className="one-row">{ONE_LABELS.deny}</span>
    </span>
  </Device>
)
