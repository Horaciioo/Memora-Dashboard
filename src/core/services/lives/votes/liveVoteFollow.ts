import 'server-only'

import { pushRoomEvent } from '@/core/lib/lives/chat/room'
import type { SceneEvent } from '@/core/lib/modview/view/scene'
import type { TwitchSeat } from '@/core/lib/platforms/twitch/helix'
import { readChannelOwnerSeat } from '@/core/services/platforms/PlatformAccountService'
import { SECOND_MS } from '@/utils/constants/time'
import { LIVE_SETTINGS } from '@/declarations/configurations/settings'

/**
 * What sets one vote apart from another
 * @typedef {Object} VoteSource
 */

export interface VoteSource<Row extends { id: string }, View> {
  // Right the channel owner must have granted
  scope: string
  read: (seat: TwitchSeat) => Promise<Row | null>
  toView: (row: Row, startedBy: string | null, now: number) => View | null
  toEvent: (view: View | null) => SceneEvent
}

/**
 * Keep a live's room told where one of its votes stands
 * @param {VoteSource} source - Vote followed
 * @return {Object} - Sync, announce and forget
 */

export const createVoteFollow = <Row extends { id: string }, View>(
  source: VoteSource<Row, View>
) => {
  // Running follows, per live
  const follows = new Map<string, ReturnType<typeof setInterval>>()
  // Last state told, per live
  const told = new Map<string, string>()
  // Members who launched one
  const authors = new Map<string, string>()

  const tell = async (liveId: string, seat: TwitchSeat): Promise<View | null> => {
    const row = await source.read(seat)
    const view = row ? source.toView(row, authors.get(row.id) ?? null, Date.now()) : null
    const key = JSON.stringify(view)
    if (told.get(liveId) !== key) {
      told.set(liveId, key)
      pushRoomEvent(liveId, source.toEvent(view))
    }

    return view
  }

  const stop = (liveId: string): void => {
    const timer = follows.get(liveId)
    if (timer) clearInterval(timer)
    follows.delete(liveId)
  }

  const follow = (liveId: string, broadcasterId: string): void => {
    if (follows.has(liveId)) return

    const timer = setInterval(() => {
      void sync(liveId, broadcasterId, true).catch(() => null)
    }, LIVE_SETTINGS.pollRefreshSeconds * SECOND_MS)
    follows.set(liveId, timer)
  }

  // Read once, followed while it shows
  const sync = async (
    liveId: string,
    broadcasterId: string,
    isFollowing = false
  ): Promise<void> => {
    const owner = await readChannelOwnerSeat(broadcasterId, source.scope)
    if (!owner) {
      if (isFollowing) stop(liveId)
      return
    }

    if (await tell(liveId, owner.seat)) follow(liveId, broadcasterId)
    else stop(liveId)
  }

  // Notes who launched the vote just created
  const announce = async (liveId: string, seat: TwitchSeat, author: string): Promise<void> => {
    const row = await source.read(seat)
    if (row) authors.set(row.id, author)
    await tell(liveId, seat)
    follow(liveId, seat.broadcasterId)
  }

  const forget = (liveId: string): void => {
    stop(liveId)
    told.delete(liveId)
  }

  return { sync, announce, forget }
}
