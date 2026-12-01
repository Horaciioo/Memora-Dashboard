'use client'

import { LiveActions } from '@/composites/lives/board/LiveActions'
import type { LiveActionsProps } from '@/composites/lives/board/LiveActions'
import { LivePreparation } from '@/composites/lives/gate/LivePreparation'
import { Permissions } from '@/utils/constants/access/permissions'
import { LIVE_COPY } from '@/declarations/lives/copy'
import { LIVE_PLATFORM_REGISTRY } from '@/declarations/lives/registries'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { LIVE_TILE } from '@/declarations/ui/variants'
import { formatClock, formatDay } from '@/utils/format/time/dates'

/**
 * Live still to come, a compact portrait tile
 * @param {LiveActionsProps} props - Live and its gestures
 * @return {JSX.Element}
 */

export const LiveTile = (props: LiveActionsProps) => {
  const { live } = props
  const PlatformIcon = ICONS[LIVE_PLATFORM_REGISTRY.get(live.platform).icon]

  return (
    <article className={LIVE_TILE.root}>
      <div className={LIVE_TILE.body}>
        <div className={LIVE_TILE.identity}>
          <h3 className={LIVE_TILE.creator}>
            <PlatformIcon
              className={LIVE_TILE.titleGlyph}
              aria-label={LIVE_PLATFORM_REGISTRY.label(live.platform)}
            />
            {live.title}
          </h3>
          <p className={LIVE_TILE.title}>
            {formatDay(live.plannedStartAt)} ·{' '}
            {live.plannedEndAt
              ? LIVE_COPY.plannedRange
                  .replace('{from}', formatClock(live.plannedStartAt))
                  .replace('{to}', formatClock(live.plannedEndAt))
              : `${LIVE_COPY.plannedAt} ${formatClock(live.plannedStartAt)}`}
          </p>
        </div>
        <div className={LIVE_TILE.panel}>
          <LivePreparation
            live={live}
            canEdit={live.permissions.includes(Permissions.LiveAnnounce) || live.isCoordinating}
          />
        </div>
        <LiveActions {...props} className={LIVE_TILE.actions} />
      </div>
    </article>
  )
}
