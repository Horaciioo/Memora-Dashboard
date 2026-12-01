import 'server-only'

import { publishLive } from '@/core/lib/lives/chat/bus'
import type { PlayVoteState } from '@/core/lib/play/room/vote'
import { PLAY_STREAM_EVENTS, PLAY_TOPICS } from '@/declarations/play/progress/topics'
import type { PlayMessageView } from '@/types/games/play/chat'

/**
 * Tell game players to reread
 * @param {string} sessionId - Game
 * @param {boolean} [lobby] - Lobby list moved too
 * @param {boolean} [isBoardOnly] - Only the board to read
 * @return {Promise<void>} - Sent
 */

export const signalPlay = async (
  sessionId: string,
  lobby = false,
  isBoardOnly = false
): Promise<void> => {
  const type = isBoardOnly ? PLAY_STREAM_EVENTS.moved : PLAY_STREAM_EVENTS.changed
  const payload = { type, sessionId, at: Date.now() }
  await publishLive(PLAY_TOPICS.session(sessionId), payload)
  if (lobby) await publishLive(PLAY_TOPICS.lobbies, payload)
}

/**
 * Tell game players it starts
 * @param {string} sessionId - Game
 * @return {Promise<void>} - Sent
 */

export const signalStarted = async (sessionId: string): Promise<void> => {
  await publishLive(PLAY_TOPICS.session(sessionId), {
    type: PLAY_STREAM_EVENTS.started,
    sessionId,
    at: Date.now(),
  })
}

/**
 * Tell game players table failed
 * @param {string} sessionId - Game
 * @return {Promise<void>} - Sent
 */

export const signalFailed = async (sessionId: string): Promise<void> => {
  await publishLive(PLAY_TOPICS.session(sessionId), {
    type: PLAY_STREAM_EVENTS.failed,
    sessionId,
    at: Date.now(),
  })
}

/**
 * Launch vote picks to game readers
 * @param {string} sessionId - Game
 * @param {PlayVoteState} vote - Vote with its picks
 * @return {Promise<void>} - Sent
 */

export const signalVote = async (sessionId: string, vote: PlayVoteState): Promise<void> => {
  await publishLive(PLAY_TOPICS.session(sessionId), {
    type: PLAY_STREAM_EVENTS.vote,
    sessionId,
    vote,
    at: Date.now(),
  })
}

/**
 * Tell Play pages tables moved
 * @return {Promise<void>} - Sent
 */

export const signalLobbies = async (): Promise<void> => {
  await publishLive(PLAY_TOPICS.lobbies, { type: PLAY_STREAM_EVENTS.changed, at: Date.now() })
}

/**
 * New chat line to game readers
 * @param {string} sessionId - Game
 * @param {PlayMessageView} message - Line
 * @return {Promise<void>} - Sent
 */

export const signalChat = async (sessionId: string, message: PlayMessageView): Promise<void> => {
  await publishLive(PLAY_TOPICS.session(sessionId), {
    type: PLAY_STREAM_EVENTS.chat,
    sessionId,
    message,
  })
}

/**
 * Tell members their invitations moved
 * @param {string[] | null} accountIds - Members
 * @return {Promise<void>} - Sent
 */

export const signalNotices = async (accountIds: string[] | null): Promise<void> => {
  await publishLive(PLAY_TOPICS.notices, {
    type: PLAY_STREAM_EVENTS.changed,
    accountIds,
    at: Date.now(),
  })
}

/**
 * Tell group members their group moved
 * @param {string[]} accountIds - Members & invited
 * @return {Promise<void>} - Sent
 */

export const signalGroups = async (accountIds: string[]): Promise<void> => {
  await publishLive(PLAY_TOPICS.groups, {
    type: PLAY_STREAM_EVENTS.changed,
    accountIds,
    at: Date.now(),
  })
}
