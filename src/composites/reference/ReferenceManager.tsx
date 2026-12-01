'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { DivisionLogo } from '@/components/elements/display/marks/DivisionLogo'
import { divisionTier } from '@/declarations/members/divisions'
import { NetworkLogo, hasNetworkLogo } from '@/components/elements/display/marks/NetworkLogo'
import { Status } from '@/components/elements/display/Status'
import { Button } from '@/components/elements/actions/Button'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { EraseYoutuberDialog } from '@/composites/reference/EraseYoutuberDialog'
import { DiscordIdentifierList } from '@/composites/discord/DiscordIdentifierList'
import { AddRow } from '@/components/structures/inline/AddRow'
import { ConfirmDialog } from '@/components/structures/overlays/ConfirmDialog'
import { FormDrawer } from '@/components/structures/overlays/FormDrawer'
import { referenceSubject } from '@/declarations/ui/subjects'
import { Section } from '@/components/structures/page/Section'
import { useDragAndDrop } from '@/core/hooks/interaction/gestures/useDragAndDrop'
import { useReference } from '@/core/hooks/data/system/useReference'
import { ROUTES } from '@/declarations/navigation'
import { REFERENCE_COPY, REFERENCE_FIELD_COPY } from '@/declarations/reference/copy'
import { frozenRows } from '@/declarations/reference/frozen'
import type { ReferenceSection } from '@/declarations/reference/sections'
import { ACTION_COPY } from '@/declarations/ui/copy'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { GROUP_STYLES, LIST_STYLES, SECTION_STYLES } from '@/declarations/ui/variants'

import { useEditGestures } from '@/core/hooks/interaction/gestures/useEditGestures'
import { useMenu, type MenuItem } from '@/managers/front-end'
import type { FieldDefinition } from '@/types/content/forms'
import type { ReferenceRow } from '@/types/content/reference'
import { cn } from '@/utils/classnames'

export interface ReferenceManagerProps {
  section: ReferenceSection
  fields: FieldDefinition[]
  initialRows: ReferenceRow[]
  canManage: boolean
  // Admin may erase a creator with all their data
  canErase?: boolean
}

// Big creator card
const CREATOR_CARD = 'min-h-48 flex-col justify-center gap-4 text-center'

// Single drop container
const CONTAINER = 'reference'

/**
 * Editor of one reference collection
 * @param {ReferenceSection} section - Collection metadata
 * @param {FieldDefinition[]} fields - Field declarations
 * @param {ReferenceRow[]} initialRows - Rows resolved server-side
 * @param {boolean} canManage - Member may write
 * @param {boolean} [canErase] - Admin may erase a creator with their data
 * @return {JSX.Element}
 */

export const ReferenceManager = ({
  section,
  fields,
  initialRows,
  canManage,
  canErase = false,
}: ReferenceManagerProps) => {
  const { rows, isSaving, issues, create, update, remove, reorder, clearIssues } = useReference(
    section.key,
    initialRows
  )
  const router = useRouter()
  const { contextMenu } = useMenu()
  const gestures = useEditGestures()
  const [editing, setEditing] = useState<ReferenceRow | null>(null)
  const [isCreating, setCreating] = useState(false)
  const [pendingDeletion, setPendingDeletion] = useState<ReferenceRow | null>(null)

  // A brand-new row has nothing to archive yet
  const creationFields = fields.filter((field) => field.name !== 'archived')

  const { over, itemProps, containerProps } = useDragAndDrop((item, _container, index) => {
    const current = rows.map((row) => row.id)
    const from = current.indexOf(item.id)
    if (from === -1) return

    // Rebuild the identifier list
    const without = current.filter((id) => id !== item.id)
    const target = Math.min(index > from ? index - 1 : index, without.length)
    without.splice(Math.max(0, target), 0, item.id)

    void reorder(without)
  })

  const openCreate = () => {
    clearIssues()
    setCreating(true)
  }

  const openRow = (row: ReferenceRow) => {
    if (section.openable) router.push(ROUTES.settingsRecord(section.key, row.id))
  }

  const rowMenu = (row: ReferenceRow): MenuItem[] => [
    ...(section.openable
      ? [
          {
            id: 'open',
            label: ACTION_COPY.open,
            icon: 'forward' as const,
            onSelect: () => openRow(row),
          },
        ]
      : []),
    {
      id: 'edit',
      label: ACTION_COPY.edit,
      icon: 'edit',
      disabled: !canManage,
      onSelect: () => {
        clearIssues()
        setEditing(row)
      },
    },
    // A creator goes with everything of theirs, however much they are used
    section.key === 'creators'
      ? {
          id: 'delete',
          label: REFERENCE_COPY.eraseMenu,
          icon: 'remove',
          danger: true,
          separatorBefore: true,
          disabled: !canManage || !canErase,
          onSelect: () => setPendingDeletion(row),
        }
      : {
          id: 'delete',
          label: ACTION_COPY.delete,
          icon: 'remove',
          danger: true,
          separatorBefore: true,
          disabled: !canManage || row.usage > 0,
          onSelect: () => setPendingDeletion(row),
        },
  ]

  const DragIcon = ICONS.drag
  const LockIcon = ICONS.lock
  const frozen = frozenRows(section.key)

  // Editable rows
  const editable =
    rows.length === 0 ? (
      <EmptyState
        figure={section.figure}
        title={section.emptyTitle}
        description={section.emptyDescription}
        action={
          <Button variant="primary" icon="add" onClick={openCreate} disabled={!canManage}>
            {`${ACTION_COPY.add} ${section.singular.toLowerCase()}`}
          </Button>
        }
      />
    ) : section.key === 'discord-identifiers' ? (
      <DiscordIdentifierList
        rows={rows}
        canManage={canManage}
        addLabel={`${ACTION_COPY.add} ${section.singular.toLowerCase()}`}
        menu={rowMenu}
        onEdit={(row) => {
          clearIssues()
          setEditing(row)
        }}
        onCreate={openCreate}
      />
    ) : section.key === 'creators' ? (
      <div
        className={cn(
          'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3',
          over === CONTAINER && 'is-drop-target rounded-[var(--radius-lg)]'
        )}
        {...(section.reorderable && canManage ? containerProps(CONTAINER) : {})}
      >
        {rows.map((row, index) => (
          <div
            key={row.id}
            data-drop-index={index}
            className={cn(LIST_STYLES.item, LIST_STYLES.itemClickable, CREATOR_CARD)}
            onClick={() => openRow(row)}
            onContextMenu={contextMenu(rowMenu(row), row.label)}
            {...(section.reorderable && canManage
              ? itemProps({ id: row.id, from: CONTAINER })
              : {})}
          >
            <Avatar name={row.label} src={row.image} size="xl" />
            <span className="text-lg font-semibold">{row.label}</span>
          </div>
        ))}
        <AddRow
          label={`${ACTION_COPY.add} ${section.singular.toLowerCase()}`}
          disabled={!canManage}
          onClick={openCreate}
          className="min-h-48"
        />
      </div>
    ) : (
      <div
        className={cn(
          LIST_STYLES.stack,
          over === CONTAINER && 'is-drop-target rounded-[var(--radius-lg)]'
        )}
        {...(section.reorderable && canManage ? containerProps(CONTAINER) : {})}
      >
        {rows.map((row, index) => (
          <div
            key={row.id}
            data-drop-index={index}
            className={cn(
              LIST_STYLES.item,
              (section.openable || canManage) && LIST_STYLES.itemClickable
            )}
            {...(section.openable
              ? { onClick: () => openRow(row) }
              : gestures({
                  canEdit: canManage,
                  onEdit: () => {
                    clearIssues()
                    setEditing(row)
                  },
                }))}
            onContextMenu={contextMenu(rowMenu(row), row.label)}
            {...(section.reorderable && canManage
              ? itemProps({ id: row.id, from: CONTAINER })
              : {})}
          >
            {section.reorderable && canManage && (
              <DragIcon
                className="h-4 w-4 shrink-0 cursor-grab text-[var(--color-ink-subtle)]"
                aria-hidden="true"
              />
            )}
            {row.image !== undefined &&
              (section.key === 'socials' && hasNetworkLogo(row.label) ? (
                <NetworkLogo network={row.label} className="h-8 w-8" />
              ) : section.key === 'divisions' && divisionTier(row.label) !== null ? (
                <DivisionLogo label={row.label} className="h-9 w-9" />
              ) : (
                <Avatar name={row.label} src={row.image} size="md" />
              ))}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex flex-wrap items-center gap-2 font-medium">
                {row.label}
                {row.badges.map((badge) => (
                  <Status key={badge} label={badge} accent={row.accent} tone={'neutral'} />
                ))}
              </span>
              {row.hint && (
                <span className="truncate text-xs text-[var(--color-ink-subtle)]">{row.hint}</span>
              )}
            </div>
            {!section.noUsage && (
              <span className="shrink-0 text-xs text-[var(--color-ink-subtle)] tabular-nums">
                {`${row.usage} ${row.usage === 1 ? REFERENCE_COPY.usageOne : REFERENCE_COPY.usage}`}
              </span>
            )}
          </div>
        ))}
        <AddRow
          label={`${ACTION_COPY.add} ${section.singular.toLowerCase()}`}
          disabled={!canManage}
          onClick={openCreate}
        />
      </div>
    )

  return (
    <>
      <Section bare>
        {frozen.length > 0 ? (
          <div className={GROUP_STYLES.ruledStack}>
            <section className={GROUP_STYLES.ruledSection}>
              <h2 className={SECTION_STYLES.title}>{REFERENCE_FIELD_COPY.encadrementRows}</h2>
              <div className={LIST_STYLES.stack}>
                {frozen.map((row) => (
                  <div key={row.id} className={LIST_STYLES.item}>
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="font-medium">{row.label}</span>
                      {row.hint && (
                        <span className="truncate text-xs text-[var(--color-ink-subtle)]">
                          {row.hint}
                        </span>
                      )}
                    </div>
                    <LockIcon
                      className="h-4 w-4 shrink-0 text-[var(--color-ink-subtle)]"
                      aria-label={REFERENCE_FIELD_COPY.frozenLocked}
                    />
                  </div>
                ))}
              </div>
            </section>
            <section className={GROUP_STYLES.ruledSection}>
              <h2 className={SECTION_STYLES.title}>{REFERENCE_FIELD_COPY.editableRows}</h2>
              {editable}
            </section>
          </div>
        ) : (
          editable
        )}
      </Section>

      <FormDrawer
        subject={referenceSubject(section)}
        open={isCreating}
        title={`${ACTION_COPY.add} ${section.singular.toLowerCase()}`}
        fields={creationFields}
        issues={issues}
        isSaving={isSaving}
        onSubmit={create}
        onClose={() => setCreating(false)}
      />

      <FormDrawer
        subject={referenceSubject(section)}
        open={editing !== null}
        title={editing ? `${ACTION_COPY.edit} ${editing.label}` : ACTION_COPY.edit}
        fields={fields}
        initialValues={editing?.values}
        issues={issues}
        isSaving={isSaving}
        onSubmit={(values) => update(editing!.id, values)}
        onClose={() => setEditing(null)}
      />

      {pendingDeletion && section.key === 'creators' && (
        <EraseYoutuberDialog
          name={pendingDeletion.label}
          isPending={isSaving}
          onClose={() => setPendingDeletion(null)}
          onConfirm={async () => {
            await remove(pendingDeletion.id)
            setPendingDeletion(null)
          }}
        />
      )}

      <ConfirmDialog
        open={pendingDeletion !== null && section.key !== 'creators'}
        title={REFERENCE_COPY.deleteTitle}
        description={REFERENCE_COPY.deleteDescription}
        pending={isSaving}
        onCancel={() => setPendingDeletion(null)}
        onConfirm={async () => {
          await remove(pendingDeletion!.id)
          setPendingDeletion(null)
        }}
      />
    </>
  )
}
