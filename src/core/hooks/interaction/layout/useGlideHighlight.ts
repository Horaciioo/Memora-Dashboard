'use client'

import { useEffect, useRef } from 'react'

// Rows a highlight can rest on
const ROWS = 'a[href], button:not(:disabled), [role^="menuitem"]'

/**
 * Highlight gliding to the row under the pointer or the focus
 * @return {RefObject<HTMLSpanElement | null>} - Highlight ref
 */

export const useGlideHighlight = () => {
  const highlightRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const highlight = highlightRef.current
    const list = highlight?.parentElement
    if (!highlight || !list) return

    const hide = () => {
      highlight.style.opacity = '0'
    }

    // Measured against the list
    const light = (target: EventTarget | null) => {
      const row = target instanceof Element ? target.closest<HTMLElement>(ROWS) : null
      // A gap keeps the last row lit
      if (!row || !list.contains(row)) return

      const frame = list.getBoundingClientRect()
      const box = row.getBoundingClientRect()
      const left = box.left - frame.left + list.scrollLeft - list.clientLeft
      const top = box.top - frame.top + list.scrollTop - list.clientTop
      // A hidden highlight appears in place
      const isFresh = highlight.style.opacity !== '1'

      highlight.style.transition = isFresh ? 'none' : ''
      highlight.style.width = `${box.width}px`
      highlight.style.height = `${box.height}px`
      highlight.style.transform = `translate(${left}px, ${top}px)`
      highlight.toggleAttribute('data-danger', row.hasAttribute('data-danger'))
      if (isFresh) void highlight.offsetWidth
      highlight.style.transition = ''
      highlight.style.opacity = '1'
    }

    // Nothing glides under a finger
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') light(event.target)
    }
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(':focus-visible'))
        light(event.target)
    }
    const onBlur = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !list.contains(event.relatedTarget)) hide()
    }

    list.addEventListener('pointerover', onPointer)
    list.addEventListener('pointerleave', hide)
    list.addEventListener('focusin', onFocus)
    list.addEventListener('focusout', onBlur)
    list.addEventListener('scroll', hide, { passive: true })

    return () => {
      list.removeEventListener('pointerover', onPointer)
      list.removeEventListener('pointerleave', hide)
      list.removeEventListener('focusin', onFocus)
      list.removeEventListener('focusout', onBlur)
      list.removeEventListener('scroll', hide)
    }
  }, [])

  return highlightRef
}
