'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ANNOUNCEMENT_PARAM } from '@/declarations/work/announcements'
import { Fragment, useState } from 'react'
import { SegmentedControl } from '@/components/elements/actions/SegmentedControl'
import { MemberModerationView } from '@/composites/lives/MemberModerationView'
import { MEMBER_MODERATION_COPY } from '@/declarations/lives/moderation'
import { MEMBER_MODERATION } from '@/declarations/ui/variants'
import type { MemberModerationView as MemberModerationViewData } from '@/types/live/moderation'
import type { ReactNode } from 'react'
import { CopyValue } from '@/components/elements/actions/CopyValue'
import { AbsenceReason } from '@/components/elements/display/AbsenceReason'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { NetworkLogo, hasNetworkLogo } from '@/components/elements/display/marks/NetworkLogo'
import { Status } from '@/components/elements/display/Status'
import { RevealMark } from '@/components/elements/display/marks/RevealMark'
import { OptionMark } from '@/components/elements/forms/selects/OptionMark'
import { Button } from '@/components/elements/actions/Button'
import { ActivityTimeline } from '@/components/structures/data/timelines/ActivityTimeline'
import { AddRow } from '@/components/structures/inline/AddRow'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import {
  EditableDetailGrid,
  type EditableEntry,
} from '@/components/structures/inline/EditableDetailGrid'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import { FORM_SUBJECTS } from '@/declarations/ui/subjects'
import { Section } from '@/components/structures/page/Section'
import { FileTabs } from '@/components/structures/page/file/FileTabs'
import { useMemberFile } from '@/core/hooks/data/people/useMemberFile'
import { useAuthContext } from '@/managers/infrastructure/Security/AuthManager'
import { ACCESS_EDITABLE } from '@/declarations/access/editing'
import { ROUTES } from '@/declarations/navigation'
import { MEMBER_ADMIN_COPY } from '@/declarations/members/admin'
import { MEMBER_COPY, MEMBER_FIELD_COPY } from '@/declarations/members/copy'
import { TEMPORARY_KINDS, TEMPORARY_SEATS } from '@/declarations/members/seats'
import { isFieldVisible } from '@/core/lib/forms/visibility'
import { ABSENCE_STATUS_REGISTRY } from '@/declarations/reference/registries'
import { ACTION_COPY, FIELD_COPY } from '@/declarations/ui/copy'
import { MEMBER_BLOCK, MEMBER_FILE } from '@/declarations/ui/blocks'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { HOME_STYLES, RECORD_ROW } from '@/declarations/ui/variants'
import { MemberJourney } from '@/composites/members/MemberJourney'
import { RoleGlyph } from '@/composites/members/MemberBadges'
import { MemberOverview } from '@/composites/members/MemberOverview'
import { NoteStamp } from '@/composites/members/NoteStamp'
import { MemberRail } from '@/composites/members/MemberRail'
import { MemberAdminTab } from '@/composites/members/admin/MemberAdminTab'
import { PlayAdminPanel } from '@/composites/play/member/PlayAdminPanel'
import { PLAY_MEMBER_COPY } from '@/declarations/play/admin'
import type { PlayAdminState } from '@/types/games/play/admin'
import type { PlayPresence } from '@/types/games/play/lobby'
import { DepartureMessageDialog } from '@/composites/members/admin/DepartureMessageDialog'
import { SanctionDrawer } from '@/composites/members/admin/SanctionDrawer'
import type { SanctionInput } from '@/composites/members/admin/SanctionDrawer'
import { useMemberAdmin } from '@/core/hooks/data/people/useMemberAdmin'
import { ADMINISTRATION_ROLES } from '@/declarations/access/roles'
import { DepartureKinds } from '@/utils/constants/access/hierarchy'
import type { DepartureKindName } from '@/utils/constants/access/hierarchy'
import { MemberAccessPanel } from '@/composites/members/MemberAccessPanel'
import { MemberRoles, MemberStatuses } from '@/utils/constants/access/hierarchy'
import { cn } from '@/utils/classnames'
import { useEditGestures } from '@/core/hooks/interaction/gestures/useEditGestures'
import { useMenu, type MenuItem } from '@/managers/front-end'
import { useSeal } from '@/managers/infrastructure/Security/SealManager'
import type { ActivityEntry } from '@/core/services/system/activity/ActivityService'
import type { PermissionLayers } from '@/core/lib/permissions'
import type {
  FieldDefinition,
  FieldOption,
  FieldValue,
  FormValues,
  OptionMark as OptionMarkKind,
} from '@/types/content/forms'
import { ErasedValue } from '@/composites/members/ErasedValue'
import type {
  MemberAbsence,
  MemberAdminState,
  MemberDetail,
  MemberParticipation,
  MemberSocial,
} from '@/types/people/members'
import type { PermissionName } from '@/utils/constants/access/permissions'
import {
  absenceDurationText,
  absenceReasonText,
  isFinishedAbsence,
} from '@/utils/format/domains/absences'
import { formatDay, formatDayRange } from '@/utils/format/time/dates'
import { startOfDay } from '@/utils/format/time/days'

export interface MemberFileTabsProps {
  detail: MemberDetail
  recruitmentSessionId: string | null
  memberFields: FieldDefinition[]
  noteFields: FieldDefinition[]
  socialFields: FieldDefinition[]
  absenceFields: FieldDefinition[]
  activity: ActivityEntry[]
  overrides: PermissionLayers
  inherited: Record<string, PermissionName[]>
  canUpdate: boolean
  canReadNotes: boolean
  canWriteNotes: boolean
  canReadLogs: boolean
  canManageAccess: boolean
  canPostAbsence: boolean
  // Moderation history
  moderation?: MemberModerationViewData | null
  canOpenReports: boolean
  canDeleteLives: boolean
  // Heavy gestures, Responsables only
  adminState: MemberAdminState | null
  canDelete: boolean
  // Memora Play
  participations: MemberParticipation[]
  playPresence: PlayPresence | null
  playActivity: ActivityEntry[]
  playAdmin: PlayAdminState | null
}

// Views of the logs tab
type LogView = 'activity' | 'moderation' | 'play'

// Empty state of a journal view
type LogEmpty = { title: string; description: string }

// Views of the Admin tab
type AdminView = 'admin' | 'play'

// Empty journal copy
const MEMBER_LOG_EMPTY: LogEmpty = {
  title: MEMBER_COPY.logsEmptyTitle,
  description: MEMBER_COPY.logsEmptyDescription,
}
const PLAY_LOG_EMPTY: LogEmpty = {
  title: PLAY_MEMBER_COPY.logsEmptyTitle,
  description: PLAY_MEMBER_COPY.logsEmptyDescription,
}

// Before the server state is known
const NO_ADMIN_STATE: MemberAdminState = {
  frozenAt: null,
  suspension: null,
  departure: null,
  isGone: false,
}

// Contact fields edited in place
const ExternalIcon = ICONS.forward
const CalendarIcon = ICONS.meetings

// Roles that sit in the Administration
const LEAD_ROLES: string[] = ADMINISTRATION_ROLES

const CONTACT_FIELD_NAMES = ['discordId', 'birthday', 'languages', 'timezone']

// Functions of a junior in training, then of a junior Responsable
const JUNIOR_RESPONSABLE_PREFIX = 'Junior Responsable'
const JUNIOR_FUNCTION_PREFIX = 'Junior'

/**
 * Row of a primary function: regular, junior, junior Responsable
 * @param {FieldOption} option - Function option
 * @return {number} - Row index
 */

const functionRow = (option: FieldOption): number =>
  option.label.startsWith(JUNIOR_RESPONSABLE_PREFIX)
    ? 2
    : option.label.startsWith(JUNIOR_FUNCTION_PREFIX)
      ? 1
      : 0

// Assignment fields edited in place
const ASSIGNMENT_FIELD_NAMES = [
  'youtuberIds',
  'divisionId',
  'primaryFunctionIds',
  'secondaryFunctionIds',
  ...TEMPORARY_KINDS.map((kind) => TEMPORARY_SEATS[kind].field),
  'joinedAt',
  'leftAt',
]

/**
 * Label of a select value
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @return {ReactNode} - Matching option label
 */

const optionLabel = (field: FieldDefinition, value: FieldValue): ReactNode => {
  if (typeof value !== 'string' || value === '') return null

  return field.options?.find((option) => option.value === value)?.label ?? null
}

/**
 * One select value drawn with its mark, the logo of a division
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @param {OptionMarkKind} mark - Mark drawn before the label
 * @return {ReactNode} - Marked label
 */

const optionWithMark = (
  field: FieldDefinition,
  value: FieldValue,
  mark: OptionMarkKind
): ReactNode => {
  if (typeof value !== 'string' || value === '') return null

  const option = field.options?.find((entry) => entry.value === value)
  if (!option) return null

  return (
    <span className={MEMBER_BLOCK.mark}>
      <OptionMark mark={mark} option={option} />
      {option.label}
    </span>
  )
}

/**
 * Label of one stored entry
 * @param {FieldDefinition} field - Field carrying the options
 * @param {string} value - Stored entry
 * @return {string} - Matching option label
 */

const optionText = (field: FieldDefinition, value: string): string =>
  field.options?.find((option) => option.value === value)?.label ?? value

/**
 * Every selected option of a multiselect field, one row per group with a divider between rows
 * @param {FieldDefinition} field - Field carrying the options
 * @param {FieldValue} value - Stored value
 * @param {OptionMarkKind} [mark] - Glyph drawn before each label
 * @param {(option: FieldOption) => number} [groupOf] - Row an option belongs to
 * @return {ReactNode} - Marked labels
 */

const optionMarks = (
  field: FieldDefinition,
  value: FieldValue,
  mark: OptionMarkKind = 'glyph',
  groupOf: (option: FieldOption) => number = () => 0
): ReactNode => {
  if (!Array.isArray(value)) return null

  const options = value
    .map((entry) => field.options?.find((option) => option.value === entry))
    .filter((option): option is FieldOption => option !== undefined)

  if (options.length === 0) return null

  const rows: FieldOption[][] = []
  options.forEach((option) => {
    const index = groupOf(option)
    rows[index] = [...(rows[index] ?? []), option]
  })

  return (
    <span className={MEMBER_BLOCK.rows}>
      {rows
        .filter((row) => row !== undefined)
        .map((row, index) => (
          <Fragment key={row[0].value}>
            {index > 0 && <span aria-hidden="true" className={MEMBER_BLOCK.divider} />}
            <span className={MEMBER_BLOCK.marks}>
              {row.map((option) => (
                <span key={option.value} className={MEMBER_BLOCK.mark}>
                  <OptionMark mark={mark} option={option} />
                  {option.label}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
    </span>
  )
}

/**
 * Tabs of one moderator file
 * @param {MemberDetail} detail - File resolved server-side
 * @param {string | null} recruitmentSessionId - Session holding their application
 * @param {FieldDefinition[]} memberFields - Declarations of the file form
 * @param {FieldDefinition[]} noteFields - Declarations of the note form
 * @param {FieldDefinition[]} socialFields - Declarations of the social form
 * @param {FieldDefinition[]} absenceFields - Declarations of the absence form
 * @param {ActivityEntry[]} activity - Journal entries
 * @param {PermissionLayers} overrides - Permission overwrites
 * @param {Record<string, PermissionName[]>} inherited - Permissions inheritance grants
 * @param {boolean} canUpdate - Member may edit the file
 * @param {boolean} canReadNotes - Member may read private remarks
 * @param {boolean} canWriteNotes - Member may write private remarks
 * @param {boolean} canReadLogs - Member may read the journal
 * @param {boolean} canManageAccess - Member may change permissions
 * @param {boolean} canPostAbsence - Viewer may post an absence for them
 * @return {JSX.Element}
 */

export const MemberFileTabs = ({
  detail,
  recruitmentSessionId,
  memberFields,
  noteFields,
  socialFields,
  absenceFields,
  activity,
  overrides,
  inherited,
  canUpdate,
  canReadNotes,
  canWriteNotes,
  canReadLogs,
  canManageAccess,
  canPostAbsence,
  moderation,
  canOpenReports,
  canDeleteLives,
  adminState,
  canDelete,
  participations,
  playPresence,
  playActivity,
  playAdmin,
}: MemberFileTabsProps) => {
  const router = useRouter()
  const file = useMemberFile(detail, overrides)
  const { session, isAdmin } = useAuthContext()
  const { contextMenu } = useMenu()
  const gestures = useEditGestures()
  const { factor, promptUnlock } = useSeal()
  const [tab, setTab] = useState('overview')
  const [logView, setLogView] = useState<LogView>(
    moderation === undefined ? 'activity' : 'moderation'
  )
  const [adminView, setAdminView] = useState<AdminView>(adminState ? 'admin' : 'play')
  const [dialog, setDialog] = useState<'identity' | 'note' | 'socials' | 'absence' | null>(null)
  const [pendingNote, setPendingNote] = useState<string | null>(null)
  const [editingAbsence, setEditingAbsence] = useState<MemberAbsence | null>(null)
  const [editingSocial, setEditingSocial] = useState<MemberSocial | null>(null)
  const [pendingAbsence, setPendingAbsence] = useState<MemberAbsence | null>(null)
  const [pendingSocial, setPendingSocial] = useState<MemberSocial | null>(null)
  // Kept in sync with every inline commit
  const [identityValues, setIdentityValues] = useState<FormValues>(detail.values)

  const { summary } = detail
  // The root account is edited by its own holder only
  const isLocked = summary.isRoot && !session?.isRoot
  const canEdit = canUpdate && !isLocked

  const fieldByName = new Map(memberFields.map((field) => [field.name, field]))
  const fieldFor = (name: string): FieldDefinition => fieldByName.get(name)!

  const admin = useMemberAdmin(detail.summary.id, adminState ?? NO_ADMIN_STATE)
  const [isSanctioning, setIsSanctioning] = useState(false)
  // Arriving from the announcements page shows the departure message
  const isFocused = useSearchParams().has(ANNOUNCEMENT_PARAM)
  const [departureMessage, setDepartureMessage] = useState<string | null>(
    isFocused ? (adminState?.departure?.body ?? null) : null
  )

  // Departure and its message
  const depart = async (kind: DepartureKindName) => {
    const departure = await admin.depart(kind)
    if (departure) setDepartureMessage(departure.body)

    return departure !== null
  }

  // Sanction from the drawer
  const sanction = ({ kind, until, reason }: SanctionInput) =>
    kind === 'temporary' ? admin.suspend(until, reason) : depart(DepartureKinds.Dismissal)

  // Everything not already edited in place lands behind the portrait
  const inlineNames = new Set([...CONTACT_FIELD_NAMES, ...ASSIGNMENT_FIELD_NAMES])
  const restFields = memberFields.filter((field) => !inlineNames.has(field.name))

  const openDialog = (next: typeof dialog) => {
    file.clearIssues()
    setDialog(next)
  }

  // A member always tends their own social rows
  const canWriteSocials = canUpdate || session?.id === summary.id

  const openAbsence = (absence: MemberAbsence | null) => {
    setEditingAbsence(absence)
    openDialog('absence')
  }

  const openSocial = (social: MemberSocial | null) => {
    setEditingSocial(social)
    openDialog('socials')
  }

  // Every PATCH replaces the whole record
  const saveField = async (name: string, value: FieldValue): Promise<boolean> => {
    const next = { ...identityValues, [name]: value }
    const saved = await file.saveIdentity(next)

    if (saved) {
      setIdentityValues(next)
      router.refresh()
    }

    return saved
  }

  const contactEntries: EditableEntry[] = [
    {
      label: FIELD_COPY.discordId,
      field: fieldFor('discordId'),
      display: identityValues.discordId ? (
        <CopyValue value={String(identityValues.discordId)} />
      ) : null,
    },
    {
      label: FIELD_COPY.birthday,
      field: fieldFor('birthday'),
      display:
        typeof identityValues.birthday === 'string' && identityValues.birthday ? (
          <span className="flex flex-wrap items-center gap-3">
            {formatDay(identityValues.birthday)}
            <RevealMark
              icon={identityValues.celebrateBirthday ? 'success' : 'failure'}
              tone={identityValues.celebrateBirthday ? 'success' : 'danger'}
              label={
                identityValues.celebrateBirthday
                  ? MEMBER_COPY.birthdayCelebrated
                  : MEMBER_COPY.birthdayQuiet
              }
            />
          </span>
        ) : null,
    },
    {
      label: FIELD_COPY.languages,
      field: fieldFor('languages'),
      display: optionMarks(fieldFor('languages'), identityValues.languages, 'flag'),
    },
    {
      label: MEMBER_FIELD_COPY.timezone,
      field: fieldFor('timezone'),
      display: optionText(fieldFor('timezone'), String(identityValues.timezone ?? '')) || null,
    },
  ]

  const assignmentEntries: EditableEntry[] = [
    {
      label: MEMBER_FIELD_COPY.youtuber,
      field: fieldFor('youtuberIds'),
      display: optionMarks(fieldFor('youtuberIds'), identityValues.youtuberIds, 'avatar'),
    },
    {
      label: FIELD_COPY.division,
      field: fieldFor('divisionId'),
      display:
        optionWithMark(fieldFor('divisionId'), identityValues.divisionId, 'division') ??
        // A junior sits in no division yet
        (summary.role === MemberRoles.Junior || summary.status === MemberStatuses.Academy
          ? MEMBER_COPY.unofficial
          : null),
    },
    {
      label: MEMBER_FIELD_COPY.primaryFunctions,
      field: fieldFor('primaryFunctionIds'),
      display:
        optionMarks(
          fieldFor('primaryFunctionIds'),
          identityValues.primaryFunctionIds,
          'glyph',
          functionRow
        ) ?? (LEAD_ROLES.includes(summary.role) ? MEMBER_COPY.administration : null),
    },
    {
      label: MEMBER_FIELD_COPY.secondaryFunctions,
      field: fieldFor('secondaryFunctionIds'),
      display: optionMarks(fieldFor('secondaryFunctionIds'), identityValues.secondaryFunctionIds),
    },
    // A temporary function shows the session it lasts through
    ...TEMPORARY_KINDS.flatMap((kind) => {
      const field = fieldByName.get(TEMPORARY_SEATS[kind].field)
      if (!field || !isFieldVisible(field, identityValues)) return []

      return [
        {
          label: field.label,
          field,
          display: optionLabel(field, identityValues[field.name] ?? null),
        },
      ]
    }),
    {
      label: FIELD_COPY.joinedAt,
      field: fieldFor('joinedAt'),
      display:
        typeof identityValues.joinedAt === 'string' && identityValues.joinedAt
          ? formatDay(identityValues.joinedAt)
          : null,
    },
    {
      label: FIELD_COPY.leftAt,
      field: fieldFor('leftAt'),
      display:
        typeof identityValues.leftAt === 'string' && identityValues.leftAt
          ? formatDay(identityValues.leftAt)
          : null,
    },
  ]

  const noteMenu = (noteId: string, pinned: boolean): MenuItem[] => [
    {
      id: 'pin',
      label: pinned ? MEMBER_COPY.noteUnpin : MEMBER_COPY.notePin,
      icon: 'star',
      disabled: !canWriteNotes,
      onSelect: () => void file.pinNote(noteId, !pinned),
    },
    {
      id: 'delete',
      label: ACTION_COPY.delete,
      icon: 'remove',
      danger: true,
      separatorBefore: true,
      disabled: !canWriteNotes,
      onSelect: () => setPendingNote(noteId),
    },
  ]

  // Contact kept beside the portrait
  const RAIL_FIELDS = ['discordId', 'birthday']

  // Erased personal data never comes back
  const ERASED_FIELDS = ['birthday', 'languages']
  const sealErased = (entry: EditableEntry): EditableEntry =>
    detail.erased && entry.field && ERASED_FIELDS.includes(entry.field.name)
      ? { label: entry.label, display: <ErasedValue /> }
      : entry

  const railEntries = [
    ...contactEntries.filter((entry) => entry.field && RAIL_FIELDS.includes(entry.field.name)),
    ...assignmentEntries.filter((entry) => entry.label === MEMBER_FIELD_COPY.youtuber),
  ].map(sealErased)
  const fileContactEntries = contactEntries
    .filter((entry) => entry.field && !RAIL_FIELDS.includes(entry.field.name))
    .map(sealErased)

  // Boxes of the file tab, each answering one question
  const boxes: { title: string; labels: string[] }[] = [
    {
      title: MEMBER_COPY.boxAccess,
      labels: [
        MEMBER_FIELD_COPY.memoraId,
        MEMBER_FIELD_COPY.primaryFunctions,
        MEMBER_FIELD_COPY.secondaryFunctions,
        FIELD_COPY.division,
      ],
    },
    {
      title: MEMBER_COPY.boxPresence,
      labels: [
        FIELD_COPY.joinedAt,
        FIELD_COPY.leftAt,
        FIELD_COPY.languages,
        MEMBER_FIELD_COPY.timezone,
      ],
    },
  ]
  const memoraIdEntry: EditableEntry = {
    label: MEMBER_FIELD_COPY.memoraId,
    display: <span className={MEMBER_FILE.memoraId}>{summary.id}</span>,
  }
  const pool = [memoraIdEntry, ...assignmentEntries, ...fileContactEntries]

  const identityTab = () => (
    <div className={MEMBER_FILE.main}>
      {boxes.map((box) => (
        <Section key={box.title} title={box.title} raised>
          <EditableDetailGrid
            entries={box.labels
              .map((label) => pool.find((entry) => entry.label === label))
              .filter((entry): entry is EditableEntry => entry !== undefined)}
            values={identityValues}
            issues={file.issues}
            disabled={!canEdit}
            onCommit={saveField}
          />
        </Section>
      ))}
    </div>
  )

  const pinnedNotes = file.notes.filter((note) => note.pinned)

  const rail = (
    <MemberRail
      summary={summary}
      canEdit={canEdit}
      isLocked={isLocked}
      onEditPortrait={() => openDialog('identity')}
      onRename={(next) => saveField('displayName', next)}
      isFrozen={adminState?.frozenAt != null}
    >
      <EditableDetailGrid
        stacked
        entries={railEntries}
        values={identityValues}
        issues={file.issues}
        disabled={!canEdit}
        onCommit={saveField}
      />
      {canReadNotes && pinnedNotes.length > 0 && (
        <div className={MEMBER_FILE.pinned}>
          <span className={MEMBER_FILE.pinnedLabel}>{MEMBER_COPY.railPinned}</span>
          {pinnedNotes.map((note) => (
            <article key={note.id} className={MEMBER_FILE.pinnedNote}>
              <span className={MEMBER_FILE.noteHead}>
                <NoteStamp note={note} />
              </span>
              <p className={MEMBER_FILE.noteBody}>{note.body}</p>
            </article>
          ))}
        </div>
      )}
    </MemberRail>
  )

  const overviewTab = () => (
    <MemberOverview
      member={{ id: summary.id, name: summary.displayName, avatarUrl: summary.avatarUrl }}
      canManageSeats={adminState !== null}
      absences={file.absences}
      participations={participations}
      functions={summary.functions.map((fn) => fn.label)}
      playPresence={playPresence}
      onNavigate={setTab}
    />
  )

  const accessTab = () => (
    <MemberAccessPanel
      overrides={file.overrides}
      inherited={inherited}
      youtubers={summary.youtubers}
      sealed={!isAdmin && !factor.seal.isUnsealed}
      isSaving={file.isSaving}
      onSave={file.saveOverrides}
      onSealed={promptUnlock}
    />
  )

  const notesTab = () => {
    // Pinned first
    const ordered = [...file.notes].sort(
      (left, right) => Number(right.pinned) - Number(left.pinned)
    )

    return (
      <Section title={MEMBER_COPY.notesTitle} bare>
        {file.notes.length === 0 ? (
          <EmptyState
            figure="notes"
            title={MEMBER_COPY.notesEmptyTitle}
            description={MEMBER_COPY.notesEmptyDescription}
            action={
              <Button
                variant="primary"
                icon="add"
                disabled={!canWriteNotes}
                onClick={() => openDialog('note')}
              >
                {MEMBER_COPY.noteAdd}
              </Button>
            }
          />
        ) : (
          <div className={MEMBER_FILE.notesGrid}>
            {ordered.map((note) => (
              <article
                key={note.id}
                onContextMenu={contextMenu(noteMenu(note.id, note.pinned))}
                className={cn(MEMBER_FILE.note, note.pinned && MEMBER_FILE.notePinned)}
              >
                <span className={MEMBER_FILE.noteHead}>
                  {note.pinned && <Status label={MEMBER_COPY.notePin} tone="warning" icon="star" />}
                  <NoteStamp note={note} />
                </span>
                <p className={MEMBER_FILE.noteBody}>{note.body}</p>
              </article>
            ))}
            <AddRow
              tile="note"
              label={MEMBER_COPY.noteAdd}
              disabled={!canWriteNotes}
              onClick={() => openDialog('note')}
            />
          </div>
        )}
      </Section>
    )
  }

  const today = startOfDay(new Date()).getTime()

  const absencesTab = () => (
    <Section
      title={MEMBER_COPY.tabAbsences}
      raised={file.absences.length > 0}
      bare={file.absences.length === 0}
    >
      {file.absences.length === 0 ? (
        <EmptyState
          figure="absences"
          title={MEMBER_COPY.absencesEmptyTitle}
          description={MEMBER_COPY.absencesEmptyDescription}
          action={
            canPostAbsence ? (
              <Button variant="primary" icon="add" onClick={() => openAbsence(null)}>
                {MEMBER_COPY.absenceFirst}
              </Button>
            ) : null
          }
        />
      ) : (
        <>
          <ul className={HOME_STYLES.rows}>
            {file.absences.map((absence) => {
              const status = ABSENCE_STATUS_REGISTRY.get(absence.status)
              const canEditAbsence = canPostAbsence && !isFinishedAbsence(absence, today)

              return (
                <li
                  key={absence.id}
                  className={cn(
                    HOME_STYLES.line,
                    HOME_STYLES.item,
                    canEditAbsence && 'cursor-pointer'
                  )}
                  {...gestures({
                    canEdit: canEditAbsence,
                    label: formatDayRange(absence.startDate, absence.endDate),
                    onEdit: () => openAbsence(absence),
                    canRemove: canPostAbsence,
                    onRemove: () => setPendingAbsence(absence),
                  })}
                >
                  <CalendarIcon className={HOME_STYLES.rowGlyph} aria-hidden="true" />
                  <span className={HOME_STYLES.rowBody}>
                    <span className={HOME_STYLES.rowTitle}>
                      {formatDayRange(absence.startDate, absence.endDate)}
                    </span>
                    <span className={HOME_STYLES.rowMeta}>{absenceDurationText(absence)}</span>
                    <AbsenceReason reason={absenceReasonText(absence)} className="self-start" />
                  </span>
                  <Status label={status.label} accent={status.accent} />
                </li>
              )
            })}
          </ul>
          {canPostAbsence && (
            <AddRow label={MEMBER_COPY.absenceAdd} onClick={() => openAbsence(null)} />
          )}
        </>
      )}
    </Section>
  )

  const socialsTab = () => (
    <Section title={MEMBER_COPY.socialsTitle} maturity="alpha" bare>
      {file.socials.length === 0 ? (
        <EmptyState
          figure="settings"
          title={MEMBER_COPY.socialsEmptyTitle}
          description={MEMBER_COPY.socialsEmptyDescription}
          action={
            <Button
              variant="primary"
              icon="add"
              disabled={!canWriteSocials}
              onClick={() => openSocial(null)}
            >
              {MEMBER_COPY.socialAdd}
            </Button>
          }
        />
      ) : (
        <div className={MEMBER_FILE.socialsGrid}>
          {file.socials.map((social) => (
            <div
              key={social.id}
              className={cn(MEMBER_FILE.social, canWriteSocials && 'cursor-pointer')}
              {...gestures({
                canEdit: canWriteSocials,
                label: social.label,
                onEdit: () => openSocial(social),
                onRemove: () => setPendingSocial(social),
              })}
            >
              {hasNetworkLogo(social.label) ? (
                <span className={MEMBER_FILE.socialLogo}>
                  <NetworkLogo network={social.label} className="h-6 w-6" />
                </span>
              ) : (
                <Avatar name={social.label} size="md" />
              )}
              <span className={RECORD_ROW.body}>
                <span className={RECORD_ROW.title}>{social.label}</span>
                <span className={RECORD_ROW.meta}>{social.handle}</span>
              </span>
              {social.url && (
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={ACTION_COPY.open}
                  title={ACTION_COPY.open}
                  className={RECORD_ROW.link}
                >
                  <ExternalIcon className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
          <AddRow
            className={MEMBER_FILE.socialAdd}
            label={MEMBER_COPY.socialAdd}
            disabled={!canWriteSocials}
            onClick={() => openSocial(null)}
          />
        </div>
      )}
    </Section>
  )

  const pathTab = () => (
    <MemberJourney
      summary={summary}
      onOpen={(href) => router.push(href)}
      hrefs={{
        recruitment: recruitmentSessionId ? ROUTES.recruitment(recruitmentSessionId) : null,
        academy:
          summary.academyJuniorId && summary.academySessionId
            ? ROUTES.junior(summary.academySessionId, summary.academyJuniorId)
            : null,
      }}
    />
  )

  const activityLog = (entries = activity, empty = MEMBER_LOG_EMPTY) => (
    <Section
      title={MEMBER_COPY.tabLogs}
      maturity="beta"
      raised={entries.length > 0}
      bare={entries.length === 0}
    >
      {entries.length === 0 ? (
        <EmptyState
          figure="notes"
          title={empty.title}
          description={empty.description}
          action={<Status label={empty.title} tone="neutral" />}
        />
      ) : (
        <ActivityTimeline entries={entries} />
      )}
    </Section>
  )

  // Activity and moderation are two views of the same tab
  const memberAdminTab = () =>
    adminState && (
      <MemberAdminTab
        admin={admin}
        onDepart={depart}
        onShowMessage={setDepartureMessage}
        onSanction={() => setIsSanctioning(true)}
        canDelete={canDelete}
        roleSection={
          isAdmin ? (
            <Section title={MEMBER_ADMIN_COPY.sectionRole} raised>
              <EditableDetailGrid
                stacked
                entries={[
                  {
                    label: '',
                    field: fieldFor('role'),
                    display: (
                      <span className="inline-flex items-center gap-2">
                        <RoleGlyph role={summary.role} />
                        {optionLabel(fieldFor('role'), identityValues.role)}
                      </span>
                    ),
                  },
                ]}
                values={identityValues}
                issues={file.issues}
                disabled={!canEdit}
                onCommit={saveField}
              />
            </Section>
          ) : null
        }
      />
    )

  // Views of the logs tab the viewer may open
  const logViews: { value: LogView; label: string }[] = [
    ...(moderation !== undefined
      ? [{ value: 'moderation' as const, label: MEMBER_MODERATION_COPY.viewModeration }]
      : []),
    ...(canReadLogs
      ? [
          { value: 'activity' as const, label: MEMBER_MODERATION_COPY.viewActivity },
          { value: 'play' as const, label: PLAY_MEMBER_COPY.logsView },
        ]
      : []),
  ]
  const logContent: Record<LogView, () => ReactNode> = {
    moderation: () =>
      moderation !== undefined && (
        <MemberModerationView
          view={moderation}
          canOpenReports={canOpenReports}
          canDelete={canDeleteLives}
          accountId={detail.summary.id}
        />
      ),
    activity: () => activityLog(),
    play: () => activityLog(playActivity, PLAY_LOG_EMPTY),
  }

  const logsTab = () => (
    <div className={MEMBER_MODERATION.stack}>
      {logViews.length > 1 && (
        <div className={MEMBER_MODERATION.switch}>
          <SegmentedControl
            label={MEMBER_MODERATION_COPY.views}
            value={logView}
            onChange={setLogView}
            options={logViews}
          />
        </div>
      )}
      {logContent[logView]()}
    </div>
  )

  // Administration and Play are two views of the Admin tab
  const adminTab = () => (
    <div className={MEMBER_MODERATION.stack}>
      {adminState && playAdmin && (
        <div className={MEMBER_MODERATION.switch}>
          <SegmentedControl
            label={PLAY_MEMBER_COPY.view}
            value={adminView}
            onChange={setAdminView}
            options={[
              { value: 'admin', label: PLAY_MEMBER_COPY.viewAdmin },
              { value: 'play', label: PLAY_MEMBER_COPY.viewPlay },
            ]}
          />
        </div>
      )}
      {adminView === 'play' && playAdmin ? (
        <PlayAdminPanel memberId={detail.summary.id} initial={playAdmin} />
      ) : (
        memberAdminTab()
      )}
    </div>
  )

  return (
    <div className={MEMBER_FILE.layout}>
      {/* On a phone the identity box belongs to the overview alone */}
      <div className={cn(MEMBER_FILE.railStack, tab !== 'overview' && 'hidden md:flex')}>
        {rail}
      </div>

      <div className={MEMBER_FILE.main}>
        <FileTabs
          label={MEMBER_COPY.title}
          value={tab}
          onChange={setTab}
          tabs={[
            {
              value: 'overview',
              label: MEMBER_COPY.tabOverview,
              icon: 'dashboard',
              render: overviewTab,
            },
            {
              value: 'identity',
              label: MEMBER_COPY.tabIdentity,
              icon: 'sheet',
              render: identityTab,
            },
            {
              value: 'notes',
              label: MEMBER_COPY.tabNotes,
              icon: 'note',
              visible: canReadNotes,
              render: notesTab,
            },
            {
              value: 'absences',
              label: MEMBER_COPY.tabAbsences,
              icon: 'absences',
              render: absencesTab,
            },
            {
              value: 'socials',
              label: MEMBER_COPY.tabSocials,
              icon: 'link',
              render: socialsTab,
            },
            {
              value: 'access',
              label: MEMBER_COPY.tabAccess,
              icon: 'key',
              visible: canManageAccess && ACCESS_EDITABLE,
              render: accessTab,
            },
            {
              value: 'path',
              label: MEMBER_COPY.tabPath,
              icon: 'path',
              render: pathTab,
            },
            {
              value: 'admin',
              label: MEMBER_ADMIN_COPY.tab,
              icon: 'alert',
              danger: true,
              visible: adminState !== null || playAdmin !== null,
              render: adminTab,
            },
            {
              value: 'logs',
              label: MEMBER_COPY.tabLogs,
              icon: 'history',
              visible: canReadLogs || moderation !== undefined,
              render: logsTab,
            },
          ]}
        />
      </div>

      {isSanctioning && (
        <SanctionDrawer
          open
          isSaving={admin.isSaving}
          onSubmit={sanction}
          onClose={() => setIsSanctioning(false)}
        />
      )}

      <DepartureMessageDialog
        open={departureMessage !== null}
        body={departureMessage ?? ''}
        onClose={() => setDepartureMessage(null)}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.member}
        open={dialog === 'identity'}
        title={`${ACTION_COPY.edit} ${summary.displayName}`}
        fields={restFields}
        initialValues={identityValues}
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={async (values) => {
          const next = { ...identityValues, ...values }
          const saved = await file.saveIdentity(next)

          if (saved) {
            setIdentityValues(next)
            router.refresh()
          }

          return saved
        }}
        onClose={() => setDialog(null)}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.note}
        open={dialog === 'note'}
        title={MEMBER_COPY.noteAdd}
        fields={noteFields}
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={file.addNote}
        onClose={() => setDialog(null)}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.absence}
        open={dialog === 'absence'}
        recordId={editingAbsence?.id}
        title={editingAbsence ? MEMBER_COPY.absenceEdit : MEMBER_COPY.absenceAdd}
        fields={absenceFields}
        initialValues={
          editingAbsence
            ? {
                dates: [editingAbsence.startDate.slice(0, 10), editingAbsence.endDate.slice(0, 10)],
                kind: editingAbsence.kind,
                theme: editingAbsence.theme,
                reason: editingAbsence.reason ?? '',
              }
            : undefined
        }
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={(values) =>
          editingAbsence ? file.updateAbsence(editingAbsence.id, values) : file.addAbsence(values)
        }
        onClose={() => setDialog(null)}
      />

      <FormDrawer
        subject={FORM_SUBJECTS.social}
        open={dialog === 'socials'}
        title={editingSocial ? MEMBER_COPY.socialEdit : MEMBER_COPY.socialAdd}
        fields={socialFields}
        initialValues={
          editingSocial
            ? { networkId: editingSocial.networkId, handle: editingSocial.handle }
            : undefined
        }
        issues={file.issues}
        isSaving={file.isSaving}
        onSubmit={(values) =>
          editingSocial ? file.updateSocial(editingSocial.id, values) : file.addSocial(values)
        }
        onClose={() => setDialog(null)}
      />

      <ConfirmDialog
        open={pendingAbsence !== null}
        title={MEMBER_COPY.absenceDeleteTitle}
        description={MEMBER_COPY.absenceDeleteDescription}
        pending={file.isSaving}
        onCancel={() => setPendingAbsence(null)}
        onConfirm={async () => {
          await file.removeAbsence(pendingAbsence!.id)
          setPendingAbsence(null)
        }}
      />

      <ConfirmDialog
        open={pendingSocial !== null}
        title={MEMBER_COPY.socialDeleteTitle}
        description={MEMBER_COPY.socialDeleteDescription}
        pending={file.isSaving}
        onCancel={() => setPendingSocial(null)}
        onConfirm={async () => {
          await file.removeSocial(pendingSocial!.id)
          setPendingSocial(null)
        }}
      />

      <ConfirmDialog
        open={pendingNote !== null}
        title={ACTION_COPY.delete}
        description={MEMBER_COPY.notesLead}
        pending={file.isSaving}
        onCancel={() => setPendingNote(null)}
        onConfirm={async () => {
          await file.removeNote(pendingNote!)
          setPendingNote(null)
        }}
      />
    </div>
  )
}
