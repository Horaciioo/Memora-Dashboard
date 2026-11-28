'use client'

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { isTextEntry, isTouchDevice } from '@/core/lib/ui/touch'

// Anything reachable with the tab key
const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

// Open overlays
const opened: symbol[] = []

/**
 * Keep focus inside an overlay and give it back on close
 * @param {boolean} active - Trap is on
 * @param {() => void} onDismiss - Escape handler
 * @return {RefObject<HTMLDivElement | null>} - Ref of the trapped container
 */

export const useFocusTrap = (
  active: boolean,
  onDismiss: () => void
): RefObject<HTMLDivElement | null> => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  // Latest handler, so a new callback never re-runs the trap
  const dismissRef = useRef(onDismiss)

  useEffect(() => {
    dismissRef.current = onDismiss
  })

  useEffect(() => {
    if (!active) return

    // Remember the trigger so focus goes back to it
    restoreRef.current = document.activeElement as HTMLElement | null

    // Claim the keyboard
    const token = Symbol('trap')
    opened.push(token)

    const container = containerRef.current
    // A finger never gets the keyboard unasked, so a field is not the first thing focused
    const candidates = [...(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])]
    // A marked field wins on a pointer device
    const marked = candidates.find((element) => element.hasAttribute('data-autofocus'))
    const first = isTouchDevice()
      ? candidates.find((element) => !isTextEntry(element))
      : (marked ?? candidates[0])
    first?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (opened[opened.length - 1] !== token) return

      if (event.key === 'Escape') {
        event.stopPropagation()
        dismissRef.current()
        return
      }

      if (event.key !== 'Tab' || !container) return

      // Cycle within the container instead of leaving it
      const focusable = [...container.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (focusable.length === 0) return

      const edge = event.shiftKey ? focusable[0] : focusable[focusable.length - 1]
      if (document.activeElement !== edge) return

      event.preventDefault()
      ;(event.shiftKey ? focusable[focusable.length - 1] : focusable[0]).focus()
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      opened.splice(opened.indexOf(token), 1)
      restoreRef.current?.focus()
    }
  }, [active])

  return containerRef
}
