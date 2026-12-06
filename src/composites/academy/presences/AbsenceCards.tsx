import { Status } from '@/components/elements/display/Status'
import { RecordCard } from '@/components/structures/data/lists/RecordCard'
import { ABSENCE_COPY } from '@/declarations/absences/copy'
import { ABSENCE_STATUS_REGISTRY } from '@/declarations/reference/registries'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { RECORD_CARDS } from '@/declarations/ui/variants'
import type { JuniorAbsenceView } from '@/types/training/parkour'
import { formatDayRange } from '@/utils/format/time/dates'

/**
 * Absences as small boxes
 * @param {Object} props - Component props
 * @param {(JuniorAbsenceView & { name?: string })[]} props.absences - Absences
 * @return {JSX.Element}
 */

export const AbsenceCards = ({
  absences,
}: {
  absences: (JuniorAbsenceView & { name?: string })[]
}) => {
  const CalendarIcon = ICONS.meetings

  return (
    <ul className={RECORD_CARDS.grid}>
      {absences.map((absence) => {
        const status = ABSENCE_STATUS_REGISTRY.get(absence.status)
        const range = formatDayRange(absence.startDate, absence.endDate)
        const duration =
          absence.dayCount === 1
            ? ABSENCE_COPY.durationOne
            : ABSENCE_COPY.duration.replace('{days}', String(absence.dayCount))

        return (
          <li key={absence.id}>
            <RecordCard
              glyph={<CalendarIcon className={RECORD_CARDS.glyph} aria-hidden="true" />}
              title={absence.name ?? range}
              meta={absence.name ? [range, duration] : [duration]}
            >
              <Status label={status.label} accent={status.accent} />
            </RecordCard>
          </li>
        )
      })}
    </ul>
  )
}
