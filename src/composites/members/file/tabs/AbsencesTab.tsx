import { Button } from '@/components/elements/actions/Button'
import { AbsenceReason } from '@/components/elements/display/AbsenceReason'
import { Status } from '@/components/elements/display/Status'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { AddRow } from '@/components/structures/inline/AddRow'
import { Section } from '@/components/structures/page/Section'
import { useEditGestures } from '@/core/hooks/interaction/gestures/useEditGestures'
import { MEMBER_COPY } from '@/declarations/members/copy'
import { ABSENCE_STATUS_REGISTRY } from '@/declarations/reference/registries'
import { MEMBER_FILE } from '@/declarations/ui/blocks'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_STYLES } from '@/declarations/ui/variants'
import type { MemberAbsence } from '@/types/people/members'
import { cn } from '@/utils/classnames'
import {
  absenceDurationText,
  absenceReasonText,
  isFinishedAbsence,
} from '@/utils/format/domains/absences'
import { formatDayRange } from '@/utils/format/time/dates'
import { startOfDay } from '@/utils/format/time/days'

const CalendarIcon = ICONS.meetings

interface AbsencesTabProps {
  absences: MemberAbsence[]
  canPost: boolean
  onOpen: (absence: MemberAbsence | null) => void
  onRemove: (absence: MemberAbsence) => void
}

/**
 * Absences of the file
 * @param {Object} props - Tab
 * @param {MemberAbsence[]} props.absences - Absences
 * @param {boolean} props.canPost - Viewer may post absences
 * @param {(absence: MemberAbsence | null) => void} props.onOpen - Opens the absence drawer
 * @param {(absence: MemberAbsence) => void} props.onRemove - Asks to remove an absence
 * @return {JSX.Element}
 */

export const AbsencesTab = ({ absences, canPost, onOpen, onRemove }: AbsencesTabProps) => {
  const gestures = useEditGestures()
  const today = startOfDay(new Date()).getTime()

  return (
    <Section
      title={MEMBER_COPY.tabAbsences}
      raised={absences.length > 0}
      bare={absences.length === 0}
    >
      {absences.length === 0 ? (
        <EmptyState
          figure="absences"
          title={MEMBER_COPY.absencesEmptyTitle}
          description={MEMBER_COPY.absencesEmptyDescription}
          action={
            canPost ? (
              <Button variant="primary" icon="add" onClick={() => onOpen(null)}>
                {MEMBER_COPY.absenceFirst}
              </Button>
            ) : null
          }
        />
      ) : (
        <>
          <ul className={HOME_STYLES.rows}>
            {absences.map((absence) => {
              const status = ABSENCE_STATUS_REGISTRY.get(absence.status)
              const canEditAbsence = canPost && !isFinishedAbsence(absence, today)

              return (
                <li
                  key={absence.id}
                  className={cn(
                    HOME_STYLES.line,
                    HOME_STYLES.item,
                    canEditAbsence && MEMBER_FILE.clickable
                  )}
                  {...gestures({
                    canEdit: canEditAbsence,
                    label: formatDayRange(absence.startDate, absence.endDate),
                    onEdit: () => onOpen(absence),
                    canRemove: canPost,
                    onRemove: () => onRemove(absence),
                  })}
                >
                  <CalendarIcon className={HOME_STYLES.rowGlyph} aria-hidden="true" />
                  <span className={HOME_STYLES.rowBody}>
                    <span className={HOME_STYLES.rowTitle}>
                      {formatDayRange(absence.startDate, absence.endDate)}
                    </span>
                    <span className={HOME_STYLES.rowMeta}>{absenceDurationText(absence)}</span>
                    <AbsenceReason
                      reason={absenceReasonText(absence)}
                      className={MEMBER_FILE.reasonTag}
                    />
                  </span>
                  <Status label={status.label} accent={status.accent} />
                </li>
              )
            })}
          </ul>
          {canPost && <AddRow label={MEMBER_COPY.absenceAdd} onClick={() => onOpen(null)} />}
        </>
      )}
    </Section>
  )
}
