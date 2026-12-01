import { PlayCareerCounters } from '@/composites/play/member/stats/career/PlayCareerCounters'
import { PlayCareerRecord } from '@/composites/play/member/stats/career/PlayCareerRecord'
import { PlayPageTitle } from '@/composites/play/hub/PlayPageTitle'
import { PLAY_HUB_COPY } from '@/declarations/play'
import { PLAY_PAGE } from '@/declarations/ui/variants'
import type { PlayTileTotals } from '@/types/games/play/profile'

/**
 * Figures & record of a player
 * @param {Object} props - Totals
 * @param {PlayTileTotals} props.totals - Totals of the player
 * @return {JSX.Element}
 */

export const PlayCareerPanels = ({ totals }: { totals: PlayTileTotals }) => (
  <>
    <PlayPageTitle
      heading="h2"
      className={PLAY_PAGE.cell}
      isGrouped
      body={<PlayCareerCounters totals={totals} />}
    >
      {PLAY_HUB_COPY.sectionFigures}
    </PlayPageTitle>
    <PlayPageTitle
      heading="h2"
      className={PLAY_PAGE.cell}
      body={<PlayCareerRecord totals={totals} />}
    >
      {PLAY_HUB_COPY.sectionRecord}
    </PlayPageTitle>
  </>
)
