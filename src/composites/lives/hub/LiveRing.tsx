import { LIVE_HUB_STYLES } from '@/declarations/ui/variants'

/**
 * Steady ring on air portrait
 * @return {JSX.Element}
 */

export const LiveRing = () => (
  <span className={LIVE_HUB_STYLES.liveRing} aria-hidden="true">
    <span className={LIVE_HUB_STYLES.liveSpin} />
    <span className={LIVE_HUB_STYLES.liveWave} />
  </span>
)
