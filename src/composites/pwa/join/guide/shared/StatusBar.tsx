import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'

/**
 * Clock signal & battery
 * @return {JSX.Element}
 */

export const StatusBar = () => (
  <span className="os-status">
    <span>{SYSTEM_LABELS.time}</span>
    <span className="os-notch" />
    <span className="os-status-right">
      <span className="os-signal" />
      <span className="os-battery" />
    </span>
  </span>
)
