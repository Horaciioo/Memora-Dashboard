// Prefix of one game's topic
const SESSION_PREFIX = 'play:partie:'

/**
 * Topics of the Play bus
 * @type {{ lobbies: string, notices: string, groups: string, session: (id: string) => string, sessionIdOf: (topic: string) => string | null }}
 */

export const PLAY_TOPICS = {
  // Lobbies opening & filling
  lobbies: 'play:lobbies',
  // Invitations & followed games
  notices: 'play:notices',
  // Groups members invitations proposals
  groups: 'play:groups',
  session: (id: string) => `${SESSION_PREFIX}${id}`,
  sessionIdOf: (topic: string): string | null =>
    topic.startsWith(SESSION_PREFIX) ? topic.slice(SESSION_PREFIX.length) || null : null,
}

/**
 * Event names written on the socket
 * @type {Record<string, string>}
 */

export const PLAY_STREAM_EVENTS = {
  // Seats or stage moved
  changed: 'changed',
  // The host started the game
  started: 'started',
  // The table failed to open
  failed: 'failed',
  // Picks of the launch vote
  vote: 'vote',
  // Only the board moved
  moved: 'moved',
  // Board of the reader
  board: 'board',
  // One chat line
  chat: 'chat',
  // Real-time game changes
  diff: 'diff',
} as const
