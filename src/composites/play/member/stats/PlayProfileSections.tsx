import AppLink from '@/components/elements/navigation/AppLink'
import { PlayRecords } from '@/composites/play/member/stats/career/PlayRecords'
import { PlayTopGames } from '@/composites/play/member/stats/levels/PlayTopGames'
import { PlayFold } from '@/composites/play/mobile/game/PlayFold'
import { PlayHistory } from '@/composites/play/mobile/history/PlayHistory'
import { ROUTES } from '@/declarations/navigation'
import { PLAY_PROFILE_COPY } from '@/declarations/play'
import { PLAY_PROFILE } from '@/declarations/ui/variants'
import type { PlaySheetView } from '@/types/games/play/profile'

/**
 * Most played games, records and last games of a player
 * @param {Object} props - Sheet
 * @param {PlaySheetView} props.sheet - Player sheet
 * @param {string} [props.playerId] - Another player, none for the viewer
 * @return {JSX.Element}
 */

export const PlayProfileSections = ({
  sheet,
  playerId,
}: {
  sheet: PlaySheetView
  playerId?: string
}) => (
  <>
    <PlayTopGames games={sheet.topGames} playerId={playerId} isWide={sheet.records.length === 0} />
    {sheet.records.length > 0 && <PlayRecords records={sheet.records} />}
    <PlayFold title={PLAY_PROFILE_COPY.recent} isWide>
      <PlayHistory entries={sheet.recent} isOwn={!playerId} />
      {!playerId && sheet.recent.length > 0 && (
        <AppLink href={ROUTES.playHistory()} className={PLAY_PROFILE.more}>
          {PLAY_PROFILE_COPY.recentAll}
        </AppLink>
      )}
    </PlayFold>
  </>
)
