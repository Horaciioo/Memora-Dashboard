'use client'

import { PlayLauncher } from '@/composites/play/hub/launcher/PlayLauncher'
import type { PlayHubGame } from '@/core/lib/play/hub/hubGames'
import type { PlayConfigView } from '@/types/games/play/admin'
import type { PlayLobbyCard } from '@/types/games/play/lobby'

export interface PlayHomeProps {
  games: PlayHubGame[]
  config: PlayConfigView
  tables: PlayLobbyCard[]
  isBanned: boolean
}

/**
 * Launcher home
 * @param {PlayHomeProps} props - Catalogue and tables
 * @return {JSX.Element}
 */

export const PlayHome = (props: PlayHomeProps) => <PlayLauncher {...props} />
