import type { ReactNode } from 'react'

import { STOPGO_SET } from '@/composites/play/hub/scenery/stopgoSet'

export interface ScenerySet {
  // Blurred layer on the horizon
  far: ReactNode
  // Sharp layer at the screen corners
  near: ReactNode
  // Layer pinned to the top edge
  top?: ReactNode
  // Halo token
  halo?: string
}

// Set of each hub ground
export const SCENERY_SETS: Record<string, ScenerySet> = {
  stopgo: STOPGO_SET,
}
