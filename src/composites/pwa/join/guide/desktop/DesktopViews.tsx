import { ChromeWindow } from '@/composites/pwa/join/guide/desktop/ChromeWindow'
import { DESK_LABELS } from '@/declarations/pwa/guides/labels/desktop'
import { cn } from '@/utils/classnames'

// Entry holding the submenu
const PARENT = DESK_LABELS.menu[DESK_LABELS.menu.length - 1]

/**
 * Address bar install icon
 * @return {JSX.Element}
 */

export const DeskBar = () => <ChromeWindow isInstallTarget />

/**
 * Menu with its submenu
 * @return {JSX.Element}
 */

export const DeskMenu = () => (
  <ChromeWindow isMenuOpen>
    <span className="desk-menu">
      {DESK_LABELS.menu.map((label) => (
        <span key={label} className={cn('desk-row', label === PARENT && 'desk-pressed')}>
          {label}
        </span>
      ))}
    </span>
    <span className="desk-menu desk-submenu">
      <span className="desk-row os-tap">{DESK_LABELS.install}</span>
      <span className="desk-row">{DESK_LABELS.shortcut}</span>
    </span>
  </ChromeWindow>
)

/**
 * Browser permission bubble
 * @return {JSX.Element}
 */

export const DeskAlert = () => (
  <ChromeWindow>
    <span className="desk-menu desk-bubble">
      <b>{DESK_LABELS.alert}</b>
      <span>{DESK_LABELS.alertText}</span>
      <span className="desk-actions">
        <span>{DESK_LABELS.deny}</span>
        <span className="os-tap">{DESK_LABELS.allow}</span>
      </span>
    </span>
  </ChromeWindow>
)
