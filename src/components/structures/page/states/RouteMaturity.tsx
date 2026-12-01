'use client'

import { usePathname } from 'next/navigation'

import { MaturityTag } from '@/components/elements/display/MaturityTag'
import { maturityOfPath } from '@/declarations/navigation'

/**
 * Page tag for nav stage
 * @return {JSX.Element | null}
 */

export const RouteMaturity = () => {
  const maturity = maturityOfPath(usePathname())

  return maturity ? <MaturityTag maturity={maturity} /> : null
}
