'use client'

import { Byline } from '@/components/elements/display/avatars/Byline'
import { Button } from '@/components/elements/actions/Button'
import { Status } from '@/components/elements/display/Status'
import { EmptyState } from '@/components/elements/feedback/EmptyState'
import { AddRow } from '@/components/structures/inline/AddRow'
import { Section } from '@/components/structures/page/Section'
import { useJuniorState } from '@/composites/academy/junior/JuniorFileContext'
import { useEditGestures } from '@/core/hooks/interaction/gestures/useEditGestures'
import { ACADEMY_COPY } from '@/declarations/academy/copy'
import { GUIDE_BEACONS } from '@/declarations/academy/guides'
import { ACADEMY_STAGE_REGISTRY, NOTE_KIND_REGISTRY } from '@/declarations/academy/registries'
import { BEACON_ATTRIBUTE } from '@/declarations/ui/decor/beacons'
import { REVIEW_DESK } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'
import { formatDayTime } from '@/utils/format/time/dates'

/**
 * Confidential notes written on the junior
 * @return {JSX.Element}
 */

export const NotesTab = () => {
  const { file, can, noteForm, setPendingNote } = useJuniorState()
  const gestures = useEditGestures()

  return (
    <div {...{ [BEACON_ATTRIBUTE]: GUIDE_BEACONS.fsiNoteAdd }}>
      <Section title={ACADEMY_COPY.tabNotes} bare>
        {!can.readNotes ? (
          <EmptyState
            figure="notes"
            title={ACADEMY_COPY.confidential}
            description={ACADEMY_COPY.noteLocked}
            action={
              <Button icon="blocked" disabled>
                {ACADEMY_COPY.confidential}
              </Button>
            }
          />
        ) : file.notes.length === 0 ? (
          <EmptyState
            figure="notes"
            title={ACADEMY_COPY.noteEmptyTitle}
            description={ACADEMY_COPY.noteEmptyDescription}
            action={
              <Button
                variant="primary"
                icon="add"
                disabled={!can.writeNotes}
                onClick={() => noteForm(null)}
              >
                {ACADEMY_COPY.noteAdd}
              </Button>
            }
          />
        ) : (
          <div className="flex flex-col gap-3">
            <div className={REVIEW_DESK.notes}>
              {file.notes.map((note) => {
                const kind = NOTE_KIND_REGISTRY.get(note.kind)

                return (
                  <article
                    key={note.id}
                    className={cn(REVIEW_DESK.note, can.writeNotes && REVIEW_DESK.noteEditable)}
                    {...gestures({
                      canEdit: can.writeNotes,
                      label: kind.label,
                      onEdit: () => noteForm(note),
                      onRemove: () => setPendingNote(note),
                    })}
                  >
                    <header className="flex flex-wrap items-center gap-2">
                      <Status label={kind.label} accent={kind.accent} />
                      <span className="text-xs text-[var(--color-ink-subtle)]">
                        <Byline
                          name={note.authorName}
                          avatar={note.authorAvatar}
                          items={[ACADEMY_STAGE_REGISTRY.label(note.stage)]}
                          date={formatDayTime(note.createdAt)}
                        />
                      </span>
                    </header>
                    <p className="text-sm whitespace-pre-wrap">{note.body}</p>
                  </article>
                )
              })}
            </div>
            <AddRow
              label={ACADEMY_COPY.noteAdd}
              disabled={!can.writeNotes}
              onClick={() => noteForm(null)}
            />
          </div>
        )}
      </Section>
    </div>
  )
}
