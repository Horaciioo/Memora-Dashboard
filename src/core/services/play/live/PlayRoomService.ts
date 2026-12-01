import 'server-only'

import { prisma } from '@/core/lib/db'
import { forbidden } from '@/core/lib/errors'
import { subscribeLive } from '@/core/lib/lives/chat/bus'
import { logger } from '@/core/lib/logger'
import { mayEnter, mayOversee } from '@/core/lib/play/room/access'
import { isPresent, toEngineSession } from '@/core/lib/play/room/session'
import { clearDeadline, scheduleDeadline, timerKey } from '@/core/lib/play/room/timers'
import { eventFrame, eventOf, signalFrame } from '@/core/lib/realtime/server/frames'
import { joinPresence } from '@/core/lib/realtime/server/presence'
import type { RealtimeConnection } from '@/core/lib/realtime/server/types'
import { resolvePermissions } from '@/core/services/auth/PermissionsService'
import { abandonRunning } from '@/core/services/play/room/PlayIdleService'
import { engineOf, loadSession } from '@/core/services/play/room/PlaySessionService'
import { PLAY_STREAM_EVENTS, PLAY_TOPICS } from '@/declarations/play/progress/topics'
import { PLAY_SETTINGS } from '@/declarations/play'
import { Permissions } from '@/utils/constants/access/permissions'
import { PlayStatuses } from '@/utils/constants/games/play'
import { MINUTE_MS } from '@/utils/constants/time'

/**
 * Sockets following one game on this process
 * @typedef {Object} PlayRoom
 */

interface PlayRoom {
  members: Set<RealtimeConnection>
  stopBus: () => void
  // One push in flight, one queued behind it
  isPushing: boolean
  isQueued: boolean
}

// Survives dev hot reloads
const globalForRooms = globalThis as unknown as { playRooms?: Map<string, PlayRoom> }

const rooms = (globalForRooms.playRooms ??= new Map())

// Signals handed on as they are, the board goes on its own
const FORWARDED: string[] = [
  PLAY_STREAM_EVENTS.changed,
  PLAY_STREAM_EVENTS.started,
  PLAY_STREAM_EVENTS.failed,
  PLAY_STREAM_EVENTS.vote,
  PLAY_STREAM_EVENTS.chat,
  PLAY_STREAM_EVENTS.diff,
]

/**
 * Read the game once, then send each reader its own board
 * @param {string} sessionId - Game
 * @param {Iterable<RealtimeConnection>} readers - Sockets to serve
 * @return {Promise<void>} - Sent
 */

const sendBoards = async (
  sessionId: string,
  readers: Iterable<RealtimeConnection>
): Promise<void> => {
  const session = await loadSession(sessionId)
  if (session.status === PlayStatuses.Lobby) return

  const engine = engineOf(session.game)
  const table = toEngineSession(session)
  const topic = PLAY_TOPICS.session(sessionId)

  // Same board for all, one frame serialised once
  if (engine.isViewShared) {
    const frame = eventFrame(topic, PLAY_STREAM_EVENTS.board, {
      board: await engine.view(table, ''),
    })
    for (const member of readers) member.send(frame)
    return
  }

  // One view per member, whatever their tabs
  const byViewer = new Map<string, RealtimeConnection[]>()
  for (const member of readers) {
    byViewer.set(member.session.id, [...(byViewer.get(member.session.id) ?? []), member])
  }
  // One read drawn for each reader, else one read each
  const drawFor = await engine.viewFor?.(table)

  await Promise.all(
    [...byViewer].map(async ([viewerId, members]) => {
      const board = drawFor ? drawFor(viewerId) : await engine.view(table, viewerId)
      const frame = eventFrame(topic, PLAY_STREAM_EVENTS.board, { board })
      for (const member of members) member.send(frame)
    })
  )
}

/**
 * Push boards, signals in a burst merged into the latest read
 * @param {string} sessionId - Game
 * @param {PlayRoom} room - Readers
 * @return {Promise<void>} - Pushed
 */

const pushBoards = async (sessionId: string, room: PlayRoom): Promise<void> => {
  if (room.isPushing) {
    room.isQueued = true
    return
  }
  room.isPushing = true
  do {
    room.isQueued = false
    try {
      await sendBoards(sessionId, room.members)
    } catch (error) {
      logger.warn('[play] board push failed', error)
    }
  } while (room.isQueued && room.members.size > 0)
  room.isPushing = false
}

/**
 * Open the room of a game on this process
 * @param {string} sessionId - Game
 * @return {PlayRoom} - Room
 */

const openRoom = (sessionId: string): PlayRoom => {
  const topic = PLAY_TOPICS.session(sessionId)
  const room: PlayRoom = {
    members: new Set(),
    stopBus: () => {},
    isPushing: false,
    isQueued: false,
  }

  room.stopBus = subscribeLive(topic, (payload) => {
    const event = eventOf(payload)
    if (FORWARDED.includes(event)) {
      const frame = signalFrame(topic, payload)
      for (const member of room.members) member.send(frame)
    }
    // Chat and diffs never redraw the board
    if (event !== PLAY_STREAM_EVENTS.chat && event !== PLAY_STREAM_EVENTS.diff) {
      void pushBoards(sessionId, room)
    }
  })
  rooms.set(sessionId, room)

  return room
}

/**
 * Accounts with a socket in the room of a game
 * @param {string} sessionId - Game
 * @return {Set<string>} - Connected accounts
 */

export const connectedAccountIds = (sessionId: string): Set<string> =>
  new Set([...(rooms.get(sessionId)?.members ?? [])].map((member) => member.session.id))

/**
 * Stop a running game once no player is connected for a while
 * @param {string} sessionId - Game
 * @return {void}
 */

const watchEmptyTable = (sessionId: string): void =>
  scheduleDeadline(
    timerKey('away', sessionId),
    new Date(Date.now() + PLAY_SETTINGS.idle.emptyTableMinutes * MINUTE_MS),
    async () => {
      const session = await loadSession(sessionId)
      if (session.status !== PlayStatuses.Running) return

      // A player back in the room keeps the game
      const connected = new Set([...(rooms.get(sessionId)?.members ?? [])].map((m) => m.session.id))
      if (session.seats.some((seat) => isPresent(seat) && connected.has(seat.accountId))) return

      await abandonRunning(sessionId)
    }
  )

/**
 * Follow a game: boards pushed on each move, the reader seated in the room's presence
 * @param {string} sessionId - Game
 * @param {RealtimeConnection} connection - Socket
 * @return {Promise<() => void>} - Leave
 */

export const joinPlayRoom = async (
  sessionId: string,
  connection: RealtimeConnection
): Promise<() => void> => {
  // Unknown and private games refuse the socket, admins watch unseen
  const session = await loadSession(sessionId)
  const isInvited = await mayEnter(prisma, session, connection.session.id)
  const canManage = resolvePermissions(connection.session).can(Permissions.PlayManage)
  if (!isInvited && !mayOversee(session, canManage)) throw forbidden()
  const room = rooms.get(sessionId) ?? openRoom(sessionId)
  room.members.add(connection)
  clearDeadline(timerKey('away', sessionId))
  // The stands move through presence, no page read
  const leavePresence = isInvited
    ? joinPresence(PLAY_TOPICS.session(sessionId), connection)
    : () => {}
  // Only the newcomer's board, missed moves included
  void sendBoards(sessionId, [connection]).catch((error: unknown) =>
    logger.warn('[play] board push failed', error)
  )

  return () => {
    leavePresence()
    room.members.delete(connection)
    if (room.members.size === 0) watchEmptyTable(sessionId)
    if (room.members.size > 0 || rooms.get(sessionId) !== room) return
    room.stopBus()
    rooms.delete(sessionId)
  }
}
