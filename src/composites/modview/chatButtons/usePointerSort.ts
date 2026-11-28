'use client'

import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'

/**
 * Rows reordered by mouse or finger
 * @param {(from: string, to: string) => void} move - Reorder gesture
 * @return {Object} - Held row and handlers
 */

export const usePointerSort = (move: (from: string, to: string) => void) => {
  const rows = useRef(new Map<string, HTMLLIElement>())
  const [heldId, setHeldId] = useState<string | null>(null)

  const drag = (event: PointerEvent<HTMLUListElement>) => {
    if (!heldId) return
    const over = [...rows.current].find(([, row]) => {
      const box = row.getBoundingClientRect()

      return event.clientY >= box.top && event.clientY <= box.bottom
    })
    if (over && over[0] !== heldId) move(heldId, over[0])
  }
  const drop = () => setHeldId(null)

  return {
    heldId,
    // The list keeps the pointer
    list: { onPointerMove: drag, onPointerUp: drop, onPointerCancel: drop },
    register: (id: string) => (node: HTMLLIElement | null) => {
      if (node) rows.current.set(id, node)
      else rows.current.delete(id)
    },
    grab: (id: string) => (event: PointerEvent<HTMLElement>) => {
      event.preventDefault()
      event.currentTarget.closest('ul')?.setPointerCapture(event.pointerId)
      setHeldId(id)
    },
  }
}
