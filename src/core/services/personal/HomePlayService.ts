import 'server-only'

import type { PlayHistoryEntry } from '@/types/games/play/history'
import type { PlayLeader } from '@/types/games/play/profile'
import type { PlayLobbyCard } from '@/types/games/play/lobby'

/**
 * What the home shows about Play
 * @typedef {Object} HomePlay
 * @property {PlayLobbyCard[]} tables - Games being played or waiting
 * @property {PlayHistoryEntry[]} recent - Latest games of the reader
 * @property {PlayLeader[]} leaders - Top of the level ranking
 */

export interface HomePlay {
  tables: PlayLobbyCard[]
  recent: PlayHistoryEntry[]
  leaders: PlayLeader[]
}
