import { PlayLeaderboard } from '@/composites/play/hub/leaderboard/PlayLeaderboard'
import type { PlayLeaderboardProps } from '@/composites/play/hub/leaderboard/PlayLeaderboard'
import { PlayGameSelect } from '@/composites/play/shared/PlayGameSelect'
import { PLAY_BOX, PLAY_LEADER_PODIUM } from '@/declarations/ui/variants'
import type { PlayGameName } from '@/utils/constants/games/play'

export interface PlayRankingBoxProps extends PlayLeaderboardProps {
  games: PlayGameName[]
  // Null every game together
  game: PlayGameName | null
}

/**
 * Ranking box game menu
 * @param {PlayRankingBoxProps} props - Games
 * @return {JSX.Element}
 */

export const PlayRankingBox = ({ games, game, leaders, meId }: PlayRankingBoxProps) => {
  return (
    <section className={PLAY_BOX.flat}>
      <PlayLeaderboard key={game ?? 'all'} leaders={leaders} meId={meId}>
        <PlayGameSelect
          current={game}
          games={games}
          page="ranking"
          className={PLAY_LEADER_PODIUM.gameField}
        />
      </PlayLeaderboard>
    </section>
  )
}
