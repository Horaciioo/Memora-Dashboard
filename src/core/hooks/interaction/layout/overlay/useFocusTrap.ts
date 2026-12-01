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
 * Keep focus in overlay then return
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
  // Latest handler
  const dismissRef = useRef(onDismiss)

  useEffect(() => {
    dismissRef.current = onDismiss
  })

  useEffect(() => {
    if (!active) return

    // Trigger remembered for focus return
    restoreRef.current = document.activeElement as HTMLElement | null

    // Claim the keyboard
    const token = Symbol('trap')
    opened.push(token)

    const container = containerRef.current
    // Finger never gets keyboard unasked
    const candidates = [...(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])]
    // Marked field wins on pointer device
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

      // Cycle within container not leaving it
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
