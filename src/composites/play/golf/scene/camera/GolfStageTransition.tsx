'use client'

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

import { stageBallSpot, stageFrame } from '@/composites/play/golf/scene/camera/stage'
import type { GolfStageSpot } from '@/composites/play/golf/scene/camera/stage'
import type { GolfRig } from '@/composites/play/golf/scene/camera/rig'
import { playGolfSound } from '@/composites/play/golf/sound'
import { GOLF_SCENE } from '@/declarations/play/golf/scene'
import { SECOND_MS } from '@/utils/constants/time'

const { transition: look } = GOLF_SCENE

export interface GolfStageTransitionProps {
  rigRef: RefObject<GolfRig>
  // Hole closed
  closedAt: number | null
  serverNow: () => number
  // Players on course or in cup
  playerIds: string[]
  // Next tee on the same map
  nextTee: GolfStageSpot | null
  // Last hole victory takes over
  isLast: boolean
}

/**
 * End of hole hop & flight
 * @param {GolfStageTransitionProps} props - Clock & balls
 * @return {null}
 */

export const GolfStageTransition = ({
  rigRef,
  closedAt,
  serverNow,
  playerIds,
  nextTee,
  isLast,
}: GolfStageTransitionProps) => {
  const hasSounded = useRef<number | null>(null)
  const center = useRef(new Vector3())
  // Short version balls stay
  const isStill = useRef(false)
  useEffect(() => {
    isStill.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])
  // Sequence dropped with the scene
  useEffect(
    () => () => {
      rigRef.current.stage = null
      rigRef.current.pin = null
    },
    [rigRef]
  )

  useFrame(() => {
    const rig = rigRef.current
    const seconds = closedAt === null ? -1 : (serverNow() - closedAt) / SECOND_MS
    // Held until the next hole arrives
    const isOn = !isLast && !isStill.current && seconds >= 0
    if (!isOn) {
      rig.stage = null
      rig.pin = null
      return
    }

    // Spots taken once
    if (!rig.stage) {
      const from = new Map<string, GolfStageSpot>()
      playerIds.forEach((id) => {
        const spot = rig.spots.get(id)
        if (spot) from.set(id, { x: spot.x, y: spot.y, z: spot.z })
      })
      rig.stage = {
        seconds,
        from,
        ranks: new Map(playerIds.map((id, rank) => [id, rank])),
        to: nextTee,
      }
    }
    rig.stage.seconds = seconds
    if (hasSounded.current !== closedAt) {
      hasSounded.current = closedAt
      playGolfSound('stage')
    }

    // Framing follows drawn balls
    const { from, ranks, to } = rig.stage
    const spots = [...from.entries()].map(([id, spot]) =>
      stageBallSpot(spot, to, seconds, ranks.get(id) ?? 0)
    )
    const frame = stageFrame(to && seconds > look.prep + look.gather ? [...spots, to] : spots)
    // Course change climbs after hop
    const climb = !to && seconds > look.prep + look.gather + look.bounce ? look.climb : 1
    center.current.set(frame.x, 0, frame.z)
    rig.pin = { center: center.current, reach: frame.reach * climb }
  })

  return null
}
