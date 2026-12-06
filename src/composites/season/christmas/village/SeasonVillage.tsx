'use client'

import { useChristmas } from '@/composites/season/christmas/useChristmas'
import { SnowyVillage } from '@/composites/season/christmas/village/SnowyVillage'

/**
 * Village while season runs
 * @return {JSX.Element | null}
 */

export const SeasonVillage = () => (useChristmas() ? <SnowyVillage /> : null)
