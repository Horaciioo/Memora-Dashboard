import { LIVE_COPY } from '@/declarations/lives/copy'
import { LIVE_HUB_COPY } from '@/declarations/lives/hub'
import { LIVE_PLATFORM_REGISTRY } from '@/declarations/lives/registries'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { LIVE_HUB_STYLES } from '@/declarations/ui/variants'
import type { LiveHubCreator } from '@/types/live/lives'
import { formatClock, formatDay } from '@/utils/format/time/dates'

/**
 * Bubble where the creator says its live: frosted when planned, plain on air
 * @param {{ creator: LiveHubCreator }} props - Creator
 * @return {JSX.Element}
 */

export const LiveHubBubble = ({ creator }: { creator: LiveHubCreator }) => {
  const { live } = creator
  const PlatformIcon = live ? ICONS[LIVE_PLATFORM_REGISTRY.get(live.platform).icon] : null

  return (
    <div className={LIVE_HUB_STYLES.speech}>
      <span className={LIVE_HUB_STYLES.dotLarge} aria-hidden="true" />
      <span className={LIVE_HUB_STYLES.dotSmall} aria-hidden="true" />
      <div className={LIVE_HUB_STYLES.bubble}>
        <div className={LIVE_HUB_STYLES.bubbleBody}>
          {live?.isOnAir && <span className={LIVE_HUB_STYLES.liveTag}>{LIVE_HUB_COPY.onAir}</span>}
          {live && !live.isOnAir && (
            <p className={LIVE_HUB_STYLES.bubbleKicker}>{LIVE_HUB_COPY.upcomingLive}</p>
          )}
          <h2 className={LIVE_HUB_STYLES.bubbleTitle}>
            {PlatformIcon && live && (
              <PlatformIcon
                className={LIVE_HUB_STYLES.bubbleGlyph}
                aria-label={LIVE_PLATFORM_REGISTRY.label(live.platform)}
              />
            )}
            {live ? live.title : LIVE_HUB_COPY.nothingPlanned}
          </h2>
          {live && !live.isOnAir && (
            <p className={LIVE_HUB_STYLES.bubbleSub}>
              {`${formatDay(live.plannedStartAt)} · ${
                live.plannedEndAt
                  ? LIVE_COPY.plannedRange
                      .replace('{from}', formatClock(live.plannedStartAt))
                      .replace('{to}', formatClock(live.plannedEndAt))
                  : `${LIVE_COPY.plannedAt} ${formatClock(live.plannedStartAt)}`
              }`}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
