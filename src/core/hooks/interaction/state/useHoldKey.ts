'use client'

import { useEffect, useRef } from 'react'

/**
 * Tell key held down or left
 * @param {string} key - Key name
 * @param {(isHeld: boolean) => void} onChange - Called on press & release
 * @param {boolean} [isActive] - Listens
 * @return {void}
 */

export const useHoldKey = (
  key: string,
  onChange: (isHeld: boolean) => void,
  isActive = true
): void => {
  const handler = useRef(onChange)
  useEffect(() => {
    handler.current = onChange
  }, [onChange])

  useEffect(() => {
    if (!isActive) return

    let isHeld = false
    let focused: Element | null = null
    const set = (next: boolean) => {
      if (next === isHeld) return
      isHeld = next
      handler.current(next)

      // The release gives focus back
      if (next) focused = document.activeElement
      else if (focused instanceof HTMLElement && document.activeElement === document.body) {
        window.focus()
        focused.focus({ preventScroll: true })
      }
    }

    const onDown = (event: KeyboardEvent) => {
      // Alt with another key is shortcut
      if (event.key === key) {
        // Browser menu keeps focus off release
        event.preventDefault()
        set(true)
      } else set(false)
    }
    const onUp = (event: KeyboardEvent) => {
      if (event.key !== key) return
      event.preventDefault()
      set(false)
    }
    const onLeave = () => set(false)

    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    // Release outside window never heard
    window.addEventListener('blur', onLeave)

    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('blur', onLeave)
      // An option switched off lets go
      set(false)
    }
  }, [key, isActive])
}
