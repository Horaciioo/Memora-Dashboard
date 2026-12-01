'use client'

import { GolfLoadScene } from '@/composites/play/golf/loading/GolfLoadScene'
import { PlayLoadingScreen } from '@/composites/play/loading/PlayLoadingScreen'
import type { PlayLoadingProps } from '@/composites/play/loading/PlayLoadingScreen'
import { GOLF_LOADING_TIPS } from '@/declarations/play/golf/loadingTips'

/**
 * Golf loading scene & tips
 * @param {PlayLoadingProps} props - Placement & progress
 * @return {JSX.Element}
 */

export const GolfLoading = (props: PlayLoadingProps) => (
  <PlayLoadingScreen {...props} Scene={GolfLoadScene} tips={GOLF_LOADING_TIPS} />
)
