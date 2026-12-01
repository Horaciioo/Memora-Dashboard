'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import type { HeldRoutes } from '@/declarations/ui/responsive'
import { WipNotice } from '@/components/structures/page/states/WipNotice'

export interface MobileHoldProps {
  routes: HeldRoutes
  children: ReactNode
}

// Classes showing page from one width
const HOLD_CLASSES = {
  phone: { page: 'hidden md:contents', notice: 'md:hidden' },
  laptop: { page: 'hidden 2xl:contents', notice: '2xl:hidden' },
} as const

/**
 * Areas in development on small screen
 * @param {HeldRoutes} routes - Held areas per screen class
 * @param {ReactNode} children - Routed page
 * @return {JSX.Element}
 */

export const MobileHold = ({ routes, children }: MobileHoldProps) => {
  const pathname = usePathname()
  const isIn = (list: readonly string[]) =>
    list.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  // Wider hold wins on route
  const kind = isIn(routes.laptop) ? 'laptop' : isIn(routes.phone) ? 'phone' : null

  if (!kind) return <>{children}</>

  return (
    <>
      <div className={HOLD_CLASSES[kind].page}>{children}</div>
      <div className={HOLD_CLASSES[kind].notice}>
        <WipNotice />
      </div>
    </>
  )
}
