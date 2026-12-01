import type { GolfShotState } from '@/core/lib/play/golf/course/board'
import { pathAt } from '@/core/lib/play/golf/physics/frames'
import type { GolfEventKind, GolfShotEvent, GolfShotResult } from '@/core/lib/play/golf/types'
import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'

// Key of track predicted on screen
const LOCAL_KEY = 'local'

// Pulse key of a ball holed
export const CUP_PULSE = 'cup'

/**
 * Track one ball is replaying
 * @typedef {Object} GolfMotionTrack
 */

export interface GolfMotionTrack {
  // Shot id
  key: string
  path: number[]
  frameMs: number
  frames: number
  events: GolfShotEvent[]
  // Local ms of frame zero
  startedAt: number
  // Server ms of the stroke
  serverStart: number
  // Events already heard
  played: number
  // Ball hit
  isLead: boolean
  // Ball sent off by a flash
  isFlash: boolean
}

/**
 * Every ball in motion
 * @typedef {Object} GolfMotion
 */

export interface GolfMotion {
  tracks: Map<string, GolfMotionTrack>
  // Shots already handled
  seen: Set<string>
  // Local ms each bumper last hit
  pulses: Map<string, number>
  // Last ball dropped in water
  splash: { x: number; y: number; z: number; at: number } | null
  // Where ball last dropped in hole
  cupAt: { x: number; z: number } | null
}

/**
 * Empty motion
 * @return {GolfMotion} - Motion
 */

export const createMotion = (): GolfMotion => ({
  tracks: new Map(),
  seen: new Set(),
  pulses: new Map(),
  splash: null,
  cupAt: null,
})

/**
 * Track predicted here
 * @param {GolfMotionTrack} track - Track
 * @return {boolean} - Predicted
 */

export const isLocalTrack = (track: GolfMotionTrack): boolean => track.key === LOCAL_KEY

/**
 * Fractional frame of a track
 * @param {GolfMotionTrack} track - Track
 * @param {number} now - Local ms
 * @return {number} - Frame
 */

export const frameOf = (track: GolfMotionTrack, now: number): number =>
  Math.max(0, (now - track.startedAt) / track.frameMs)

/**
 * Track played to its last frame
 * @param {GolfMotionTrack} track - Track
 * @param {number} now - Local ms
 * @return {boolean} - Over
 */

export const isTrackOver = (track: GolfMotionTrack, now: number): boolean =>
  frameOf(track, now) >= track.frames - 1

/**
 * Spot of ball on track
 * @param {GolfMotionTrack} track - Track
 * @param {number} now - Local ms
 * @return {{ x: number, y: number, z: number }} - Metres
 */

export const trackSpot = (
  track: GolfMotionTrack,
  now: number
): { x: number; y: number; z: number } => pathAt(track.path, frameOf(track, now))

/**
 * Events reached since the last call
 * @param {GolfMotionTrack} track - Track
 * @param {number} now - Local ms
 * @return {GolfShotEvent[]} - New events
 */

export const dueEvents = (track: GolfMotionTrack, now: number): GolfShotEvent[] => {
  const frame = frameOf(track, now)
  const due: GolfShotEvent[] = []
  while (track.played < track.events.length && track.events[track.played].f <= frame) {
    due.push(track.events[track.played])
    track.played += 1
  }

  return due
}

/**
 * Event of kind a ball reached
 * @param {GolfMotionTrack} track - Track
 * @param {string} id - Ball
 * @param {string[]} kinds - Kinds
 * @param {number} now - Local ms
 * @return {GolfShotEvent | undefined} - Event
 */

export const reachedEvent = (
  track: GolfMotionTrack,
  id: string,
  kinds: string[],
  now: number
): GolfShotEvent | undefined => {
  const frame = frameOf(track, now)

  return track.events.find(
    (event) => event.id === id && kinds.includes(event.kind) && event.f <= frame
  )
}

/**
 * Tracks of stroke per ball moved
 * @param {GolfMotion} motion - Motion
 * @param {Pick<GolfShotResult, 'paths' | 'frameMs' | 'frames' | 'events' | 'flashId'>} track - Stroke
 * @param {Object} timing - Start & ball hit
 * @return {void}
 */

const startTracks = (
  motion: GolfMotion,
  {
    paths,
    frameMs,
    frames,
    events,
    flashId,
  }: Pick<GolfShotResult, 'paths' | 'frameMs' | 'frames' | 'events' | 'flashId'>,
  timing: Pick<GolfMotionTrack, 'key' | 'startedAt' | 'serverStart'> & { leadId: string }
): void => {
  const { leadId, ...start } = timing
  const track = {
    ...start,
    path: [] as number[],
    frameMs,
    frames,
    events,
    played: 0,
    isLead: false,
    isFlash: false,
  }
  // Sounds already behind are skipped
  const frame = frameOf(track, performance.now())
  while (track.played < events.length && events[track.played].f < frame) track.played += 1
  for (const [id, path] of Object.entries(paths)) {
    motion.tracks.set(id, { ...track, path, isLead: id === leadId, isFlash: id === flashId })
  }
}

/**
 * Play a predicted stroke straight away
 * @param {GolfMotion} motion - Motion
 * @param {GolfShotResult} result - Local stroke
 * @param {number} serverNow - Server ms
 * @param {string} viewerId - Screen owner
 * @return {void}
 */

export const playLocal = (
  motion: GolfMotion,
  result: GolfShotResult,
  serverNow: number,
  viewerId: string
): void =>
  startTracks(motion, result, {
    key: LOCAL_KEY,
    startedAt: performance.now(),
    serverStart: serverNow,
    leadId: viewerId,
  })

/**
 * Drop a prediction the server refused
 * @param {GolfMotion} motion - Motion
 * @return {void}
 */

export const dropLocal = (motion: GolfMotion): void => {
  for (const [id, track] of motion.tracks) if (track.key === LOCAL_KEY) motion.tracks.delete(id)
}

/**
 * Clock of a replay
 * @param {GolfShotState} shot - Replayed stroke
 * @param {GolfMotion} motion - Motion
 * @return {number | null} - Local ms of frame zero
 */

const replayStart = (shot: GolfShotState, motion: GolfMotion): number | null => {
  if (!shot.track.replay) return null
  const replaced = Object.keys(shot.track.paths)
    .map((id) => motion.tracks.get(id))
    .find((track) => track && !isLocalTrack(track))

  return replaced ? replaced.startedAt + (shot.at - replaced.serverStart) : null
}

/**
 * Clock of a stroke
 * @param {GolfShotState} shot - Stroke
 * @param {GolfMotion} motion - Motion
 * @param {Object} context - Screen
 * @param {number} context.now - Local ms
 * @param {number} context.elapsed - Server ms since
 * @param {string} context.viewerId - Screen owner
 * @return {number} - Local ms of frame zero
 */

const strokeStart = (
  shot: GolfShotState,
  motion: GolfMotion,
  { now, elapsed, viewerId }: { now: number; elapsed: number; viewerId: string }
): number => {
  const local = shot.accountId === viewerId ? motion.tracks.get(viewerId) : undefined
  if (local?.key === LOCAL_KEY) return local.startedAt

  return now - Math.max(0, elapsed - GOLF_SETTINGS.lateShotMs)
}

/**
 * Replay unseen server strokes
 * @param {GolfMotion} motion - Motion
 * @param {GolfShotState[]} shots - Recent strokes
 * @param {number} serverNow - Server ms
 * @param {string} viewerId - Screen owner
 * @return {void}
 */

export const syncShots = (
  motion: GolfMotion,
  shots: GolfShotState[],
  serverNow: number,
  viewerId: string
): void => {
  const now = performance.now()
  for (const shot of shots) {
    if (motion.seen.has(shot.id)) continue
    motion.seen.add(shot.id)
    const elapsed = serverNow - shot.at
    if (elapsed >= Math.max(0, shot.track.frames - 1) * shot.track.frameMs) continue

    const startedAt =
      replayStart(shot, motion) ?? strokeStart(shot, motion, { now, elapsed, viewerId })
    startTracks(motion, shot.track, {
      key: shot.id,
      startedAt,
      serverStart: shot.at,
      // Replay sounds from first ball
      leadId: shot.track.replay ? (Object.keys(shot.track.paths)[0] ?? '') : shot.accountId,
    })
  }
}

/**
 * Latest ball event in window
 * @param {GolfMotionTrack} track - Track
 * @param {string} id - Ball
 * @param {GolfEventKind[]} kinds - Kinds sought
 * @param {number} now - Local ms
 * @param {number} windowMs - Look-back
 * @return {{ event: GolfShotEvent, ageMs: number } | undefined} - Event & age
 */

export const recentEvent = (
  track: GolfMotionTrack,
  id: string,
  kinds: GolfEventKind[],
  now: number,
  windowMs: number
): { event: GolfShotEvent; ageMs: number } | undefined => {
  const frame = frameOf(track, now)
  for (let index = track.events.length - 1; index >= 0; index -= 1) {
    const event = track.events[index]
    if (event.id !== id || !kinds.includes(event.kind) || event.f > frame) continue
    const ageMs = (frame - event.f) * track.frameMs
    return ageMs <= windowMs ? { event, ageMs } : undefined
  }

  return undefined
}
