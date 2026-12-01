'use client'

import { useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'

import { useIsMobileShell } from '@/core/hooks/interaction/layout/measure/useBreakpoint'

export interface PlayOnlyProps {
  // Screen the content is drawn for
  on: 'phone' | 'desk'
  children: ReactNode
}

// Nothing to subscribe only server answers
const noSubscription = () => () => undefined

/**
 * One screen kind in first paint
 * @param {PlayOnlyProps} props - Screen & content
 * @return {JSX.Element | null}
 */

export const PlayOnly = ({ on, children }: PlayOnlyProps) => {
  const isPhone = useIsMobileShell()
  // The server cannot tell the screen
  const isReady = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  )

  if (isReady && isPhone !== (on === 'phone')) return null

  return <>{children}</>
}
