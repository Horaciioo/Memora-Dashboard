'use client'

import { Section } from '@/components/structures/page/Section'
import { PromotionTimeline } from '@/composites/academy/timeline/PromotionTimeline'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { AvatarStack } from '@/components/elements/display/avatars/Avatar'
import { RecordId } from '@/components/elements/display/RecordId'
import { Status } from '@/components/elements/display/Status'
import { CommentThread } from '@/components/structures/data/comments/CommentThread'
import type { EditableEntry } from '@/components/structures/inline/EditableDetailGrid'
import {
  FileOverview,
  type FileOverviewGroup,
} from '@/components/structures/page/file/FileOverview'
import { useSessionState } from '@/composites/academy/session/SessionFileContext'
import { useRecordFile } from '@/core/hooks/data/work/useRecordFile'
import { API_ROUTES } from '@/core/lib/api/routes'
import { pickedOptions } from '@/core/lib/forms/options'
import { ACADEMY_ENTITY } from '@/declarations/academy/copy'
import { SESSION_FILE_COPY } from '@/declarations/ui/copy'
import { ICONS, isIconName } from '@/declarations/ui/glyphs/icons'
import { FILE_BOX } from '@/declarations/ui/variants'
import type { WorkPerson } from '@/types/organisation/work'
import { sessionState } from '@/utils/format/domains/academy'
import { formatDayRange } from '@/utils/format/time/dates'

// Portraits drawn side by side
const people = (list: WorkPerson[]) =>
  list.length > 0 ? <AvatarStack size="sm" people={list} /> : null

/**
 * Academy session overview
 * @return {JSX.Element}
 */

export const OverviewTab = () => {
  const { detail, fields, can, comments } = useSessionState()
  const { summary } = detail
  const record = useRecordFile({
    path: API_ROUTES.session(summary.id),
    entity: ACADEMY_ENTITY,
    initialValues: summary.values,
  })

  const fieldFor = (name: string) => fields.session.find((field) => field.name === name)!
  const state = sessionState(summary)
  const FunctionGlyph =
    summary.function.icon && isIconName(summary.function.icon) ? ICONS[summary.function.icon] : null
  const referents = pickedOptions(fieldFor('referentIds'), record.values.referentIds)
  const { recruitment } = summary
  const period = Array.isArray(record.values.period) ? record.values.period : null

  const entries: EditableEntry[] = [
    { label: SESSION_FILE_COPY.id, display: <RecordId id={summary.id} /> },
    {
      label: SESSION_FILE_COPY.status,
      field: fieldFor('status'),
      display: <Status label={state.label} accent={state.accent} icon="statusDot" />,
    },
    {
      label: SESSION_FILE_COPY.jobFunction,
      display: (
        <span className="inline-flex items-center gap-2">
          {FunctionGlyph && <FunctionGlyph className="size-5" aria-hidden="true" />}
          {summary.function.name}
        </span>
      ),
    },
    {
      label: SESSION_FILE_COPY.period,
      field: fieldFor('period'),
      display: period ? formatDayRange(period[0], period[1]) : null,
      wide: true,
    },
  ]

  const team: EditableEntry[] = [
    {
      label: SESSION_FILE_COPY.referents,
      field: fieldFor('referentIds'),
      display:
        referents.length > 0 ? (
          <AvatarStack
            size="sm"
            people={referents.map((option) => ({
              id: option.value,
              name: option.label,
              src: option.image,
            }))}
          />
        ) : null,
    },
    { label: SESSION_FILE_COPY.responsables, display: people(recruitment?.responsables ?? []) },
  ]

  const groups: FileOverviewGroup[] = [
    {
      id: 'session',
      title: SESSION_FILE_COPY.informations,
      rows: [entries, team],
    },
  ]

  return (
    <FileOverview
      groups={groups}
      values={record.values}
      issues={record.issues}
      disabled={!can.manage}
      onCommit={record.saveField}
    >
      <div className={FILE_BOX.stack}>
        <Section title={ACADEMY_COPY.tabTimeline} bare>
          <PromotionTimeline />
        </Section>
        {can.readNotes && (
          <CommentThread
            comments={comments.comments}
            fields={fields.comment}
            issues={comments.issues}
            isSaving={comments.isSaving}
            canWrite={can.writeNotes}
            label={summary.function.name}
            onOpen={comments.clearIssues}
            onAdd={comments.add}
            onRemove={comments.remove}
          />
        )}
      </div>
    </FileOverview>
  )
}
