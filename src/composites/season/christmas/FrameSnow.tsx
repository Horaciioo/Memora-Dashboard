import { Snowfall } from '@/composites/season/christmas/Snowfall'
import { SEASON_SETTINGS } from '@/declarations/configurations/settings/season'
import { CHRISTMAS } from '@/declarations/ui/blocks/shell/layout/christmas'

/**
 * Snow behind the pages
 * @return {JSX.Element}
 */

export const FrameSnow = () => (
  <Snowfall
    count={SEASON_SETTINGS.frameFlakes}
    className={CHRISTMAS.frameSnow}
    flakeClassName={CHRISTMAS.flake}
  />
)
