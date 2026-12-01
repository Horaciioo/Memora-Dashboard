import { Ticket } from '@/composites/intelligence/Ticket'
import { InstallStarter } from '@/composites/intelligence/InstallStarter'
import { INTELLIGENCE_STARTERS } from '@/declarations/intelligence/starters'
import { TICKET_STYLES } from '@/declarations/ui/variants'
import type { ScenarioId } from '@/types/organisation/scenario'
import { cn } from '@/utils/classnames'

export interface IntelligenceStartersProps {
  // No device hears Memora
  needsApp: boolean
  // Memora leads a talk
  tell: (id: ScenarioId, entry: string) => void
}

/**
 * Talks offered under the composer
 * @param {boolean} needsApp - App still missing
 * @param {(id: ScenarioId, entry: string) => void} tell - Memora leads a talk
 * @return {JSX.Element}
 */

export const IntelligenceStarters = ({ needsApp, tell }: IntelligenceStartersProps) => (
  <>
    <div className={TICKET_STYLES.row} role="group">
      {INTELLIGENCE_STARTERS.map((starter) => (
        <Ticket key={starter.label}>
          <button
            type="button"
            className={cn(TICKET_STYLES.cover, TICKET_STYLES[starter.cover])}
            onClick={() => tell(starter.scenario, starter.entry)}
          >
            {starter.label}
          </button>
        </Ticket>
      ))}
    </div>
    {needsApp && <InstallStarter />}
  </>
)
