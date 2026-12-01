import { PlayGameSelect } from '@/composites/play/shared/PlayGameSelect'
import { PLAY_GAMES } from '@/declarations/play'
import type { PlayGameName } from '@/utils/constants/games/play'

/**
 * Game menu of the history
 * @param {Object} props - Filter
 * @param {PlayGameName | null} props.game - Game on
 * @return {JSX.Element}
 */

export const PlayHistoryFilter = ({ game }: { game: PlayGameName | null }) => (
  <PlayGameSelect current={game} games={PLAY_GAMES.keys} page="history" />
)
