'use client'

import { useState } from 'react'
import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import type { DragEvent, HTMLAttributes } from 'react'

import { usePlacement } from '@/core/hooks/data/academy/useSteering'
import { canBePlaced, isPlacement } from '@/core/lib/academy/journey/steering'
import type { TimelineItem } from '@/components/structures/data/timelines/Timeline'

/**
 * Drag junior onto moment
 * @param {boolean} enabled - Viewer may move juniors
 * @return {Object} - Chip & moment props
 */

export const usePlacementDrag = (enabled: boolean) => {
  const { place } = usePlacement()
  const [dragged, setDragged] = useState<string | null>(null)
  const [over, setOver] = useState<string | null>(null)

  const stop = () => {
    setDragged(null)
    setOver(null)
  }

  // Props of a draggable junior
  const chip = (
    juniorId: string,
    phase: ParkourPhase
  ): HTMLAttributes<HTMLElement> & { draggable?: boolean } =>
    enabled && canBePlaced(phase)
      ? {
          draggable: true,
          onDragStart: (event: DragEvent) => {
            event.dataTransfer.setData('text/plain', juniorId)
            event.dataTransfer.effectAllowed = 'move'
            setDragged(juniorId)
          },
          onDragEnd: stop,
        }
      : {}

  // Drop outline & handlers of a moment
  const target = (key: string, here: string[]): Pick<TimelineItem, 'dropProps' | 'dropState'> => {
    if (!enabled || !dragged || !isPlacement(key) || here.includes(dragged)) return {}

    return {
      dropState: over === key ? 'over' : 'ready',
      dropProps: {
        onDragOver: (event) => {
          event.preventDefault()
          setOver(key)
        },
        onDragLeave: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(null)
        },
        onDrop: (event) => {
          event.preventDefault()
          stop()
          void place(dragged, key)
        },
      },
    }
  }

  return { chip, target }
}
