import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'
import { Device } from '@/composites/pwa/join/guide/shared/Device'
import { HomeGrid } from '@/composites/pwa/join/guide/shared/HomeGrid'
import { OsIcon } from '@/composites/pwa/join/guide/shared/OsIcon'
import { SitePage } from '@/composites/pwa/join/guide/shared/SitePage'
import { IOS_LABELS } from '@/declarations/pwa/guides/labels/ios'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'

/**
 * Add to home confirmation
 * @return {JSX.Element}
 */

export const IosConfirm = () => (
  <Device os="os-ios">
    <span className="ios-form">
      <span className="ios-form-head">
        <span className="ios-close">
          <OsIcon glyph="close" />
        </span>
        <span className="ios-pill os-tap">{IOS_LABELS.add}</span>
      </span>
      <b className="ios-form-title">{IOS_LABELS.addHome}</b>
      <span className="ios-card ios-identity">
        <AppIcon />
        <span className="ios-sheet-name">
          <b>{SYSTEM_LABELS.app}</b>
          <small>{SYSTEM_LABELS.url}</small>
        </span>
      </span>
      <span className="ios-card">
        <span className="ios-row ios-action">
          {IOS_LABELS.webApp}
          <span className="ios-switch" />
        </span>
      </span>
    </span>
  </Device>
)

/**
 * iPhone home screen
 * @return {JSX.Element}
 */

export const IosHome = () => (
  <Device os="os-ios" isWallpaper>
    <HomeGrid />
  </Device>
)

/**
 * iOS permission alert
 * @return {JSX.Element}
 */

export const IosAlert = () => (
  <Device os="os-ios" isVeiled>
    <SitePage />
    <span className="ios-alert">
      <b>{IOS_LABELS.alert}</b>
      <small>{IOS_LABELS.alertText}</small>
      <span className="ios-alert-actions">
        <span>{IOS_LABELS.deny}</span>
        <span className="os-tap">{IOS_LABELS.allow}</span>
      </span>
    </span>
  </Device>
)
