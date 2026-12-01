import { ChromeBar } from '@/composites/pwa/join/guide/android/ChromeBar'
import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { HomeGrid } from '@/composites/pwa/join/guide/shared/HomeGrid'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { DROID_LABELS } from '@/declarations/pwa/guides/labels/android'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'

/**
 * Material install dialog
 * @return {JSX.Element}
 */

export const DroidDialog = () => (
  <Device os="os-droid" isVeiled>
    <ChromeBar />
    <SitePage />
    <span className="droid-dialog">
      <b>{DROID_LABELS.dialog}</b>
      <span className="droid-identity">
        <AppIcon />
        <span>
          {SYSTEM_LABELS.app}
          <small>{SYSTEM_LABELS.host}</small>
        </span>
      </span>
      <span className="droid-actions">
        <span>{DROID_LABELS.cancel}</span>
        <span className="droid-filled os-tap">{DROID_LABELS.install}</span>
      </span>
    </span>
  </Device>
)

/**
 * Android home screen
 * @return {JSX.Element}
 */

export const DroidHome = () => (
  <Device os="os-droid" isWallpaper>
    <span className="droid-search">{DROID_LABELS.search}</span>
    <HomeGrid />
    <span className="droid-gesture" />
  </Device>
)

/**
 * Android permission dialog
 * @return {JSX.Element}
 */

export const DroidAlert = () => (
  <Device os="os-droid" isVeiled>
    <ChromeBar />
    <SitePage />
    <span className="droid-dialog droid-permission">
      <AppIcon />
      <b>{DROID_LABELS.alert}</b>
      <span className="droid-filled os-tap">{DROID_LABELS.allow}</span>
      <span className="droid-filled droid-tonal">{DROID_LABELS.deny}</span>
    </span>
  </Device>
)
