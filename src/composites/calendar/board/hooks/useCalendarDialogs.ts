import { useState } from 'react'

import { CALENDAR_SETTINGS } from '@/declarations/configurations/settings'
import type { FormValues } from '@/types/content/forms'
import type { CalendarEntry } from '@/types/organisation/calendar'
import { dayBounds, toFieldValue } from '@/utils/format/domains/calendar'

// Dialogs of the board
type CalendarDialog = 'form' | 'detail' | 'bulk' | null

interface DialogsStart {
  // Entry the board opens straight onto
  linked: CalendarEntry | null
  // Values the form opens with
  startWith?: FormValues
}

/**
 * Dialogs & selection state
 * @param {() => void} clearIssues - Resets form issues
 * @param {DialogsStart} start - Entry or form opened on arrival
 * @param {boolean} canManage - Member may select entries
 * @return {Object} - Dialog state & openers
 */

export const useCalendarDialogs = (
  clearIssues: () => void,
  { linked, startWith }: DialogsStart,
  canManage: boolean
) => {
  const [dialog, setDialog] = useState<CalendarDialog>(
    linked ? 'detail' : startWith ? 'form' : null
  )
  const [editing, setEditing] = useState<CalendarEntry | null>(null)
  const [draft, setDraft] = useState<FormValues | null>(startWith ?? null)
  const [opened, setOpened] = useState<CalendarEntry | null>(linked)
  const [selection, setSelection] = useState<string[]>([])
  const [pendingDeletion, setPendingDeletion] = useState<CalendarEntry[] | null>(null)
  // Day of phone month open
  const [pickedDay, setPickedDay] = useState<string | null>(null)

  const openForm = (entry: CalendarEntry | null, prefill?: FormValues) => {
    clearIssues()
    setEditing(entry)
    setDraft(entry ? null : (prefill ?? null))
    setDialog('form')
  }

  const openEntry = (entry: CalendarEntry, additive: boolean) => {
    // A modifier key gathers a selection
    if (additive && !entry.readOnly && canManage) {
      setSelection((current) =>
        current.includes(entry.id)
          ? current.filter((id) => id !== entry.id)
          : [...current, entry.id]
      )
      return
    }

    setOpened(entry)
    setDialog('detail')
  }

  return {
    dialog,
    editing,
    draft,
    opened,
    selection,
    setSelection,
    pendingDeletion,
    setPendingDeletion,
    pickedDay,
    setPickedDay,
    openForm,
    openEntry,
    closeDialog: () => setDialog(null),
    openBulk: () => {
      clearIssues()
      setDialog('bulk')
    },
    // Day picked opens its morning form
    openFormOn: (dayKey: string) => {
      const { dayStartHour, dayEndHour } = CALENDAR_SETTINGS

      openForm(null, {
        startsAt: toFieldValue(dayBounds(dayKey, dayStartHour, dayEndHour).startsAt),
      })
    },
  }
}

export type CalendarDialogs = ReturnType<typeof useCalendarDialogs>
