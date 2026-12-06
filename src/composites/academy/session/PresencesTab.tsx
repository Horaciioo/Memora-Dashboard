'use client'

import { useMemo } from 'react'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { RecordCard } from '@/components/structures/data/lists/RecordCard'
import { FilterBar } from '@/components/structures/data/lists/FilterBar'
import { Section } from '@/components/structures/page/Section'
import { AbsenceCards } from '@/composites/academy/presences/AbsenceCards'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { useRosterFilters } from '@/core/hooks/data/academy/useRosterFilters'
import type { ExtraRosterFilter } from '@/core/hooks/data/academy/useRosterFilters'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { PRESENCE_OUTCOME_REGISTRY } from '@/declarations/academy/registries'
import { ROSTER_COPY } from '@/declarations/academy/roster'
import { TONES } from '@/declarations/ui/theme/tones'
import { ACCOMPANIED_LIVES, RECORD_CARDS } from '@/declarations/ui/variants'
import type { PresenceTally } from '@/types/training/parkour'
import { cn } from '@/utils/classnames'
import { PresenceOutcomes } from '@/utils/constants/organisation/meetings'

// Outcomes in reading order
const OUTCOMES = [
  PresenceOutcomes.Present,
  PresenceOutcomes.Absent,
  PresenceOutcomes.Excused,
  PresenceOutcomes.Silent,
] as const

// Tally field of each outcome
const TALLY_KEY: Record<(typeof OUTCOMES)[number], keyof Omit<PresenceTally, 'juniorId'>> = {
  [PresenceOutcomes.Present]: 'present',
  [PresenceOutcomes.Absent]: 'absent',
  [PresenceOutcomes.Excused]: 'excused',
  [PresenceOutcomes.Silent]: 'silent',
}

/**
 * Junior lives answers period
 * @return {JSX.Element}
 */

export const PresencesTab = () => {
  const { session, presences, absences, openJunior } = useSessionState()

  const outcomeFilter = useMemo<ExtraRosterFilter>(
    () => ({
      definition: {
        name: 'outcome',
        label: ROSTER_COPY.outcome,
        allLabel: ROSTER_COPY.allOutcomes,
        options: OUTCOMES.map((value) => ({
          value,
          label: PRESENCE_OUTCOME_REGISTRY.label(value),
        })),
      },
      keep: (junior, value) => {
        const tally = presences.find((entry) => entry.juniorId === junior.id)

        return (tally?.[TALLY_KEY[value as (typeof OUTCOMES)[number]]] ?? 0) > 0
      },
    }),
    [presences]
  )
  const roster = useRosterFilters(session.juniors, { extra: outcomeFilter })

  const rows = roster.visible.flatMap((junior) => {
    const tally = presences.find((entry) => entry.juniorId === junior.id)

    return tally ? [{ junior, tally }] : []
  })

  const away = roster.visible.flatMap((junior) =>
    absences
      .filter((absence) => absence.juniorId === junior.id)
      .map((absence) => ({ ...absence, name: junior.displayName }))
  )

  return (
    <Section description={ACADEMY_COPY.presencesSessionLead} bare>
      <FilterBar {...roster.bar} />
      {away.length > 0 && (
        <Section title={ACADEMY_COPY.absencesTitle} bare>
          <AbsenceCards absences={away} />
        </Section>
      )}
      {rows.length === 0 ? (
        <EmptyState
          figure="academy"
          variant={roster.isFiltered ? 'filter' : 'start'}
          title={roster.isFiltered ? ROSTER_COPY.emptyFiltered : ACADEMY_COPY.livesEmpty}
          description={roster.isFiltered ? undefined : ACADEMY_COPY.presencesSessionLead}
        />
      ) : (
        <ul className={RECORD_CARDS.grid}>
          {rows.map(({ junior, tally }) => (
            <li key={junior.id}>
              <button type="button" className="h-full w-full" onClick={() => openJunior(junior)}>
                <RecordCard
                  glyph={<Avatar name={junior.displayName} src={junior.avatarUrl} size="sm" />}
                  title={junior.displayName}
                >
                  {OUTCOMES.map((status) => {
                    const total = tally[TALLY_KEY[status]]
                    const option = PRESENCE_OUTCOME_REGISTRY.get(status)

                    return (
                      <span key={status} className={ACCOMPANIED_LIVES.date}>
                        <span
                          className={cn(
                            ACCOMPANIED_LIVES.figure,
                            total > 0 ? TONES[option.tone].text : ACCOMPANIED_LIVES.figureZero
                          )}
                        >
                          {total}
                        </span>{' '}
                        {option.label.toLowerCase()}
                      </span>
                    )
                  })}
                </RecordCard>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
