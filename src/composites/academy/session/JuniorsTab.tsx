'use client'

import { useRouter } from 'next/navigation'

import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { Button } from '@/components/elements/actions/Button'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { FilterBar } from '@/components/structures/data/lists/FilterBar'
import { AddRow } from '@/components/structures/inline/AddRow'
import { RowList, type RowListGroup } from '@/components/structures/data/lists/RowList'
import { Section } from '@/components/structures/page/Section'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { useRosterFilters } from '@/core/hooks/data/academy/useRosterFilters'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { GUIDE_BEACONS } from '@/declarations/academy/guides'
import { PARKOUR_PHASES } from '@/declarations/academy/parkour'
import { ROSTER_COPY } from '@/declarations/academy/roster'
import { ACADEMY_JUNIOR_STATUS_REGISTRY } from '@/declarations/academy/registries'
import { ROUTES } from '@/declarations/navigation'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/decor/beacons'

/**
 * Juniors of the session
 * @return {JSX.Element}
 */

export const JuniorsTab = () => {
  const router = useRouter()
  const { detail, session, can, hasCandidates, juniorForm, juniorMenu, openJunior } =
    useSessionState()
  const roster = useRosterFilters(session.juniors, { withStatus: true })

  // One heading per outcome
  const groups: RowListGroup[] = ACADEMY_JUNIOR_STATUS_REGISTRY.keys
    .map((status) => ({
      id: status,
      label: ACADEMY_JUNIOR_STATUS_REGISTRY.label(status),
      accent: ACADEMY_JUNIOR_STATUS_REGISTRY.get(status).accent,
      items: roster.visible
        .filter((junior) => junior.status === status)
        .map((junior) => ({
          id: junior.id,
          title: junior.displayName,
          lead: <Avatar name={junior.displayName} src={junior.avatarUrl} size="md" />,
          trail: PARKOUR_PHASES[junior.phase].label,
          menu: juniorMenu(junior),
          onOpen: () => openJunior(junior),
        })),
    }))
    .filter((group) => group.items.length > 0)

  // Accepted
  if (detail.awaiting.length > 0 && !roster.isFiltered) {
    groups.push({
      id: 'awaiting',
      label: ACADEMY_COPY.awaitingTitle,
      accent: 'neutral',
      items: detail.awaiting.map((candidate) => ({
        id: candidate.id,
        title: candidate.name,
        lead: <Avatar name={candidate.name} src={candidate.avatarUrl} size="md" />,
        trail: ACADEMY_COPY.awaitingTrail,
        menu: [],
        onOpen: () => router.push(ROUTES.candidate(candidate.sessionId, candidate.id)),
      })),
    })
  }

  return (
    <div {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.sessionJuniors }}>
      <Section bare>
        {session.juniors.length === 0 && detail.awaiting.length === 0 ? (
          <EmptyState
            figure="academy"
            title={hasCandidates ? ACADEMY_COPY.juniorEmptyTitle : ACADEMY_COPY.noMembersTitle}
            description={
              hasCandidates
                ? ACADEMY_COPY.juniorEmptyDescription
                : ACADEMY_COPY.noMembersDescription
            }
            action={
              hasCandidates ? (
                <Button
                  variant="primary"
                  icon="add"
                  disabled={!can.manage}
                  onClick={() => juniorForm(null)}
                >
                  {ACADEMY_COPY.juniorAdd}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  icon="members"
                  onClick={() => router.push(ROUTES.members)}
                >
                  {ACADEMY_COPY.openMembers}
                </Button>
              )
            }
          />
        ) : (
          <div className="flex flex-col gap-6">
            {session.juniors.length > 0 && <FilterBar {...roster.bar} />}
            {groups.length === 0 ? (
              <EmptyState
                variant="filter"
                figure="academy"
                title={ROSTER_COPY.emptyFiltered}
                compact
              />
            ) : (
              <RowList groups={groups} />
            )}
            <AddRow
              label={ACADEMY_COPY.juniorAdd}
              disabled={!can.manage || !hasCandidates}
              onClick={() => juniorForm(null)}
            />
          </div>
        )}
      </Section>
    </div>
  )
}
