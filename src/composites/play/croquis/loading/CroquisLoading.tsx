'use client'

import { CroquisLoadScene } from '@/composites/play/croquis/loading/CroquisLoadScene'
import { PlayLoadingScreen } from '@/composites/play/loading/PlayLoadingScreen'
import type { PlayLoadingProps } from '@/composites/play/loading/PlayLoadingScreen'
import { CROQUIS_LOADING_TIPS } from '@/declarations/play/croquis/loadingTips'

/**
 * Croquis loading tips
 * @param {PlayLoadingProps} props - Placement & progress
 * @return {JSX.Element}
 */

export const CroquisLoading = (props: PlayLoadingProps) => (
  <PlayLoadingScreen {...props} Scene={CroquisLoadScene} tips={CROQUIS_LOADING_TIPS} />
)
