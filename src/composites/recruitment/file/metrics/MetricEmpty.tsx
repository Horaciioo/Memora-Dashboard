import { MY_STATS_COPY } from '@/declarations/recruitment/copy'
import { ILLUSTRATIONS } from '@/declarations/ui/decor/illustrations'
import { MY_STATS } from '@/declarations/ui/variants'

/**
 * Drawn figure for empty metric
 * @return {JSX.Element}
 */

export const MetricEmpty = () => {
  const Figure = ILLUSTRATIONS.stats

  return (
    <div className={MY_STATS.empty}>
      <Figure className="h-24 w-24" />
      <p>{MY_STATS_COPY.empty}</p>
    </div>
  )
}
