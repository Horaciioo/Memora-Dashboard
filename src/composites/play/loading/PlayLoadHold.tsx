'use client'

import { useEffect } from 'react'

import { usePlaySessionLoadStore } from '@/core/store/play/playSessionLoad'

/**
 * Session loading while mounted
 * @param {Object} props - Part
 * @param {string} props.name - Part being loaded
 * @return {null}
 */

export const PlayLoadHold = ({ name }: { name: string }) => {
  const hold = usePlaySessionLoadStore((state) => state.hold)
  useEffect(() => hold(name), [hold, name])

  return null
}
