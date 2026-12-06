import { CHRISTMAS_FEATURE } from '@/declarations/features'
import { useFeatures } from '@/managers/front-end/FeaturesManager'
import { isChristmas } from '@/utils/season'

/**
 * Season switched on & due
 * @return {boolean} - Decor shows
 */

export const useChristmas = (): boolean => {
  const { isOpen } = useFeatures()

  return isOpen(CHRISTMAS_FEATURE) && isChristmas()
}
