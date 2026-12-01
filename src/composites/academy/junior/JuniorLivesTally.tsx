import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { PRESENCE_OUTCOME_REGISTRY } from '@/declarations/academy/registries'
import { TONES } from '@/declarations/ui/theme/tones'
import { ACCOMPANIED_LIVES } from '@/declarations/ui/variants'
import type { JuniorLiveView } from '@/types/training/parkour'
import { cn } from '@/utils/classnames'
import { PresenceOutcomes } from '@/utils/constants/organisation/meetings'
import type { PresenceOutcomeName } from '@/utils/constants/organisation/workflow'

const PARTS: {
  outcome: PresenceOutcomeName
  units: readonly [string, string]
  hideZero: boolean
}[] = [
  { outcome: PresenceOutcomes.Present, units: ACADEMY_COPY.livesTallyPresent, hideZero: false },
  { outcome: PresenceOutcomes.Absent, units: ACADEMY_COPY.livesTallyAbsent, hideZero: false },
  { outcome: PresenceOutcomes.Excused, units: ACADEMY_COPY.livesTallyExcused, hideZero: true },
  { outcome: PresenceOutcomes.Silent, units: ACADEMY_COPY.livesTallySilent, hideZero: false },
]

/**
 * Coloured count per outcome
 * @param {JuniorLiveView[]} lives - Lives of the period
 * @return {JSX.Element}
 */

export const JuniorLivesTally = ({ lives }: { lives: JuniorLiveView[] }) => {
  const shown = PARTS.map((part) => ({
    ...part,
    count: lives.filter((live) => live.outcome === part.outcome).length,
  })).filter((part) => part.count > 0 || !part.hideZero)

  return (
    <span className={ACCOMPANIED_LIVES.tally}>
      {shown.map((part, index) => (
        <span key={part.outcome}>
          <span
            className={cn(
              ACCOMPANIED_LIVES.tallyCount,
              TONES[PRESENCE_OUTCOME_REGISTRY.get(part.outcome).tone].text
            )}
          >
            {part.count}
          </span>{' '}
          {part.units[part.count > 1 ? 1 : 0]}
          {index < shown.length - 1 && ', '}
        </span>
      ))}
    </span>
  )
}
