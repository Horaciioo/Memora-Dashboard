'use client'

import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'

// Pull in pixels that releases sheet
const DISMISS_DISTANCE = 96

/**
 * Pull sheet down by grip
 * @param {() => void} onDismiss - Called once pull is far
 * @return {{ offset: number, isDragging: boolean, handlers: object }} - Live offset & grip handlers
 */

export const useSheetDrag = (onDismiss: () => void) => {
  const [offset, setOffset] = useState(0)
  const [isDragging, setDragging] = useState(false)
  const startY = useRef<number | null>(null)

  const end = () => {
    const pulled = offset
    startY.current = null
    setDragging(false)
    setOffset(0)
    if (pulled > DISMISS_DISTANCE) onDismiss()
  }

  const handlers = {
    onPointerDown: (event: PointerEvent) => {
      startY.current = event.clientY
      setDragging(true)
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: PointerEvent) => {
      if (startY.current === null) return

      setOffset(Math.max(0, event.clientY - startY.current))
    },
    onPointerUp: end,
    onPointerCancel: end,
  }

  return { offset, isDragging, handlers }
}
