'use client'

import { useEffect } from 'react'
import type { RefObject } from 'react'

/**
 * Keeps newest line in sight
 * @param {RefObject<HTMLElement | null>} box - Scrolling thread
 * @param {boolean} [isOn] - Thread is mounted
 * @return {void}
 */

export const useFollowNewest = (box: RefObject<HTMLElement | null>, isOn: boolean = true): void => {
  useEffect(() => {
    const element = box.current
    if (!element) return

    const bottom = () => element.scrollTo({ top: element.scrollHeight })
    const follow = new MutationObserver(bottom)
    follow.observe(element, { childList: true, subtree: true, characterData: true })
    bottom()

    return () => follow.disconnect()
  }, [box, isOn])
}
