import 'server-only'

import { publishLive } from '@/core/lib/lives/chat/bus'
import { logger } from '@/core/lib/logger'
import { applySceneBatch, blankModView, shedChatBurst } from '@/core/lib/modview/chat/feed'
import type { SceneEvent } from '@/core/lib/modview/view/scene'
import { APP_NAME } from '@/declarations/app'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'
import { LIVE_STREAM_EVENTS, LIVE_TOPICS } from '@/declarations/lives/topics'
import { runtime } from '@/managers/infrastructure/Core/runtime'
import type { HeldMessage } from '@/types/live/chat'
import type { ModViewState } from '@/types/live/modview'
import { LivePlatforms } from '@/utils/constants/live/lives'
import { HOUR_SECONDS, MINUTE_MS, SECOND_MS } from '@/utils/constants/time'

// A live's memory outlives it this long at most
const ROOM_TTL_SECONDS = LIVE_SETTINGS.memoryHours * HOUR_SECONDS

/**
 * What a live remembers of its chat
 * @typedef {Object} RoomMemory
 * @property {number} seq - Last flush
 */

export type RoomMemory = Pick<
  ModViewState,
  'messages' | 'acts' | 'held' | 'pinned' | 'poll' | 'prediction' | 'viewers'
> & {
  seq: number
}

/**
 * One live held in memory
 * @typedef {Object} LiveRoom
 */

interface LiveRoom {
  view: ModViewState
  queue: SceneEvent[]
  timer: ReturnType<typeof setTimeout> | null
  seq: number
  // Chatters who already spoke in this live
  seen: Set<string>
  // Pending write of the shared memory
  shareTimer: ReturnType<typeof setTimeout> | null
}

// Badges of people who never "arrive"
const REGULAR_BADGES = ['broadcaster', 'moderator', 'bot']

// Survives dev hot reloads
const globalForRooms = globalThis as unknown as { liveRooms?: Map<string, LiveRoom> }

const rooms = (globalForRooms.liveRooms ??= new Map())

/**
 * Redis client with its namespace
 * @param {string} liveId - Live
 * @return {{ cache: NonNullable<ReturnType<NonNullable<ReturnType<typeof runtime>>['redis']['cache']>>, key: string } | null} - Client
 */

const shared = (liveId: string) => {
  const container = runtime()
  const cache = container?.redis.isReady() ? container.redis.cache : null

  return cache ? { cache, key: `${container!.redis.prefix}${LIVE_TOPICS.room(liveId)}` } : null
}

/**
 * Memory part of a room
 * @param {LiveRoom} room - Room
 * @return {RoomMemory} - Memory
 */

const memoryOf = (room: LiveRoom): RoomMemory => ({
  messages: room.view.messages,
  acts: room.view.acts,
  held: room.view.held,
  pinned: room.view.pinned,
  poll: room.view.poll,
  prediction: room.view.prediction,
  viewers: room.view.viewers,
  seq: room.seq,
})

/**
 * Room of a live, opened on first use
 * @param {string} liveId - Live
 * @return {LiveRoom} - Room
 */

const roomOf = (liveId: string): LiveRoom => {
  const known = rooms.get(liveId)
  if (known) return known

  // Clock start keeps flushes rising across restarts
  const room: LiveRoom = {
    view: blankModView({
      platform: LivePlatforms.Twitch,
      name: '',
      avatar: null,
      title: '',
      liveconLevel: null,
    }),
    queue: [],
    timer: null,
    seq: Date.now(),
    seen: new Set(),
    shareTimer: null,
  }
  rooms.set(liveId, room)

  return room
}

/**
 * Send what a room gathered
 * @param {string} liveId - Live
 * @param {LiveRoom} room - Room
 * @return {Promise<void>} - Sent
 */

const flushRoom = async (liveId: string, room: LiveRoom): Promise<void> => {
  room.timer = null
  const events = shedChatBurst(room.queue)
  room.queue = []
  if (!events.length) return

  room.seq += 1
  room.view = applySceneBatch(room.view, events)
  await publishLive(LIVE_TOPICS.live(liveId), {
    type: LIVE_STREAM_EVENTS.batch,
    seq: room.seq,
    events,
  })

  // Other instances read it, a few seconds late at most
  room.shareTimer ??= setTimeout(() => {
    room.shareTimer = null
    void shareMemory(liveId, room)
  }, LIVE_SETTINGS.memoryShareSeconds * SECOND_MS)
}

/**
 * Write a room's memory to Redis
 * @param {string} liveId - Live
 * @param {LiveRoom} room - Room
 * @return {Promise<void>} - Written
 */

const shareMemory = async (liveId: string, room: LiveRoom): Promise<void> => {
  const redis = shared(liveId)
  if (!redis) return
  await redis.cache
    .set(redis.key, JSON.stringify(memoryOf(room)), 'EX', ROOM_TTL_SECONDS)
    .catch((error: unknown) => logger.warn('[room] memory not shared', error))
}

/**
 * Mark the first line of a chatter in this live
 * @param {LiveRoom} room - Room
 * @param {SceneEvent} event - Event
 * @return {SceneEvent} - Event, marked when it opens a chatter's talk
 */

const markFirst = (room: LiveRoom, event: SceneEvent): SceneEvent => {
  if (event.kind !== 'message') return event

  const { author } = event.message
  if (room.seen.has(author.id) || room.seen.size >= LIVE_SETTINGS.seenChattersMax) return event
  room.seen.add(author.id)
  if (author.badges.some((badge) => REGULAR_BADGES.includes(badge))) return event

  return { ...event, message: { ...event.message, isFirst: true } }
}

/**
 * Reject a held message Twitch never settled
 * @param {string} liveId - Live
 * @param {string} heldId - Held message
 * @return {void}
 */

const scheduleExpiry = (liveId: string, heldId: string): void => {
  // Twitch's own expiry lands first
  const wait =
    LIVE_SETTINGS.heldExpireMinutes * MINUTE_MS + LIVE_SETTINGS.heldExpireGraceSeconds * SECOND_MS

  setTimeout(() => {
    // Handled by then, or the live is over
    const held: HeldMessage[] = rooms.get(liveId)?.view.held ?? []
    if (!held.some((entry) => entry.id === heldId)) return
    pushRoomEvent(liveId, {
      kind: 'expire',
      heldId,
      by: APP_NAME,
      at: new Date().toISOString(),
    })
  }, wait)
}

/**
 * Gather one Mod View event
 * @param {string} liveId - Live
 * @param {SceneEvent} event - Event
 * @return {void}
 */

export const pushRoomEvent = (liveId: string, event: SceneEvent): void => {
  const room = roomOf(liveId)
  room.queue.push(markFirst(room, event))
  if (event.kind === 'hold') scheduleExpiry(liveId, event.held.id)

  // A stalled flush never piles up
  if (room.queue.length > LIVE_SETTINGS.roomMessages * LIVE_SETTINGS.roomQueueFactor) {
    room.queue = shedChatBurst(room.queue)
  }

  room.timer ??= setTimeout(() => {
    void flushRoom(liveId, room).catch((error: unknown) =>
      logger.warn('[room] flush failed', error instanceof Error ? error.message : '')
    )
  }, LIVE_SETTINGS.feedFlushMs)
}

/**
 * Chat memory of a live
 * @param {string} liveId - Live
 * @return {Promise<RoomMemory | null>} - Memory
 */

export const readRoomMemory = async (liveId: string): Promise<RoomMemory | null> => {
  const room = rooms.get(liveId)
  if (room) return memoryOf(room)

  const redis = shared(liveId)
  const raw = redis ? await redis.cache.get(redis.key).catch(() => null) : null
  if (!raw) return null

  try {
    return JSON.parse(raw) as RoomMemory
  } catch {
    return null
  }
}

/**
 * Close a live's room
 * @param {string} liveId - Live
 * @return {Promise<void>} - Closed
 */

export const closeRoom = async (liveId: string): Promise<void> => {
  const room = rooms.get(liveId)
  if (room?.timer) clearTimeout(room.timer)
  if (room?.shareTimer) clearTimeout(room.shareTimer)
  rooms.delete(liveId)

  const redis = shared(liveId)
  if (redis) await redis.cache.del(redis.key).catch(() => null)
}
