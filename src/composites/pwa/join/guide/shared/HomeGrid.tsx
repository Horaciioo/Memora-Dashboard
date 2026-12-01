import { AppIcon } from '@/composites/pwa/join/guide/shared/AppIcon'
import { SYSTEM_LABELS } from '@/declarations/pwa/guides/labels/shared'
import { HOME_NEIGHBOURS } from '@/declarations/pwa/guides/appIcon'

/**
 * Home screen holding Memora
 * @return {JSX.Element}
 */

export const HomeGrid = () => (
  <>
    <span className="os-grid">
      {HOME_NEIGHBOURS.map((tone) => (
        <span key={tone} className="os-tile" data-tone={tone} />
      ))}
      <span className="os-launch">
        <span className="os-tap os-launch-icon">
          <AppIcon />
        </span>
        {SYSTEM_LABELS.app}
      </span>
    </span>
    <span className="os-dock">
      {HOME_NEIGHBOURS.slice(0, 4).map((tone) => (
        <span key={tone} className="os-tile" data-tone={tone} />
      ))}
    </span>
  </>
)
