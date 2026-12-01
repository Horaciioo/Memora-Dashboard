'use client'

import { useMemo, useState } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { FloatingAdd } from '@/composites/search/assistant/FloatingAdd'
import { ASSISTANT_OFFERS } from '@/declarations/assistant/offers'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { PageOptions, type PageOption } from '@/components/structures/page/header/PageOptions'
import { AbsenceWizard } from '@/composites/absences/AbsenceWizard'
import { AbsenceList } from '@/composites/absences/AbsenceList'
import { useAbsences } from '@/core/hooks/data/people/useAbsences'
import { ABSENCE_COPY } from '@/declarations/absences/copy'
import { ABSENCE_DEMO_SCRIPT } from '@/declarations/absences/demo'
import { TOUR_BEACONS } from '@/declarations/tour/beacons'
import { beaconProps } from '@/declarations/ui/decor/beacons'
import { ACTION_COPY, PAGE_OPTIONS_COPY } from '@/declarations/ui/copy'
import { ABSENCE_PAGE } from '@/declarations/ui/variants'
import { useTour } from '@/managers/front-end/TourManager'
import type { FieldDefinition } from '@/types/content/forms'
import type { MemberAbsence } from '@/types/people/members'
import { AbsenceStatuses } from '@/utils/constants/organisation/absences'
import { hasStarted, isFinishedAbsence } from '@/utils/format/domains/absences'
import { toDayKey } from '@/utils/format/domains/calendar'
import { startOfDay } from '@/utils/format/time/days'

// The example declaration saves nothing
const SAVE_NOTHING = async () => true
const DO_NOTHING = () => undefined

export interface AbsencesPanelProps {
  mine: MemberAbsence[]
  // Kept for the page contract
  fields: FieldDefinition[]
  thresholdDays: number
  canCreate: boolean
}

/**
 * Own absences: declared from a calendar on top, listed below
 * @param {AbsencesPanelProps} props - Own requests
 * @return {JSX.Element}
 */

export const AbsencesPanel = ({ mine, thresholdDays, canCreate }: AbsencesPanelProps) => {
  const { absences, isSaving, issues, clearIssues, create, remove } = useAbsences(mine)
  const [pendingDeletion, setPendingDeletion] = useState<MemberAbsence | null>(null)
  const [showFinished, setShowFinished] = useState(false)
  const [isDeclaring, setDeclaring] = useState(false)
  const { scene } = useTour()

  // Current absences first
  const [current, finished] = useMemo(() => {
    const today = startOfDay(new Date()).getTime()

    return [
      absences.filter((absence) => !isFinishedAbsence(absence, today)),
      absences.filter((absence) => isFinishedAbsence(absence, today)),
    ]
  }, [absences])

  const visible = showFinished ? absences : current
  // An absence runs today
  const isAway = current.some((absence) => hasStarted(absence, startOfDay(new Date()).getTime()))

  const pageOptions: PageOption[] =
    finished.length > 0
      ? [
          {
            id: 'finished',
            label: PAGE_OPTIONS_COPY.showFinished,
            checked: showFinished,
            onChange: setShowFinished,
          },
        ]
      : []

  const openDeclaration = () => {
    clearIssues()
    setDeclaring(true)
  }

  // Days a new absence cannot cover
  const booked = useMemo(
    () =>
      absences
        .filter(
          (absence) =>
            absence.status !== AbsenceStatuses.Refused &&
            absence.status !== AbsenceStatuses.Cancelled
        )
        .map((absence) => ({
          start: toDayKey(absence.startDate),
          end: toDayKey(absence.endDate),
        })),
    [absences]
  )

  // The first visit shows how it is done
  if (scene === 'absence') {
    return (
      <div className={ABSENCE_PAGE.page}>
        <div {...beaconProps(TOUR_BEACONS.absencesWizard)}>
          <AbsenceWizard
            booked={[]}
            thresholdDays={thresholdDays}
            isSaving={false}
            issues={[]}
            onSubmit={SAVE_NOTHING}
            onEdit={DO_NOTHING}
            onClose={DO_NOTHING}
            autopilot={ABSENCE_DEMO_SCRIPT}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={ABSENCE_PAGE.page}>
      <PageOptions options={pageOptions} />

      {isDeclaring && canCreate && (
        <AbsenceWizard
          booked={booked}
          thresholdDays={thresholdDays}
          isSaving={isSaving}
          issues={issues}
          onSubmit={create}
          onEdit={clearIssues}
          onClose={() => setDeclaring(false)}
        />
      )}

      {canCreate && !isDeclaring && (
        <FloatingAdd offer={ASSISTANT_OFFERS.absence} onClick={openDeclaration} />
      )}

      {!isDeclaring && (
        <EmptyState
          figure="absences"
          title={isAway ? ABSENCE_COPY.anotherTitle : ABSENCE_COPY.emptyTitle}
          action={
            <span {...beaconProps(TOUR_BEACONS.absencesDeclare)}>
              <Button variant="primary" icon="add" disabled={!canCreate} onClick={openDeclaration}>
                {ABSENCE_COPY.declare}
              </Button>
            </span>
          }
        />
      )}

      {visible.length > 0 && <AbsenceList absences={visible} onRemove={setPendingDeletion} />}

      <ConfirmDialog
        open={pendingDeletion !== null}
        title={ABSENCE_COPY.deleteTitle}
        description={ABSENCE_COPY.deleteDescription}
        confirmLabel={ACTION_COPY.confirm}
        pending={isSaving}
        onCancel={() => setPendingDeletion(null)}
        onConfirm={async () => {
          await remove(pendingDeletion!.id)
          setPendingDeletion(null)
        }}
      />
    </div>
  )
}
