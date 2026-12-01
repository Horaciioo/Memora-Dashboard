import { useState } from 'react'

import type { MemberAbsence, MemberSocial } from '@/types/people/members'

// Drawers of the file
type MemberDialog = 'identity' | 'note' | 'socials' | 'absence' | null

/**
 * Open drawers & rows waiting for removal
 * @param {() => void} clearIssues - Resets form issues
 * @return {Object} - Dialog state & openers
 */

export const useMemberFileDialogs = (clearIssues: () => void) => {
  const [dialog, setDialog] = useState<MemberDialog>(null)
  const [pendingNote, setPendingNote] = useState<string | null>(null)
  const [editingAbsence, setEditingAbsence] = useState<MemberAbsence | null>(null)
  const [editingSocial, setEditingSocial] = useState<MemberSocial | null>(null)
  const [pendingAbsence, setPendingAbsence] = useState<MemberAbsence | null>(null)
  const [pendingSocial, setPendingSocial] = useState<MemberSocial | null>(null)

  const openDialog = (next: MemberDialog) => {
    clearIssues()
    setDialog(next)
  }

  const openAbsence = (absence: MemberAbsence | null) => {
    setEditingAbsence(absence)
    openDialog('absence')
  }

  const openSocial = (social: MemberSocial | null) => {
    setEditingSocial(social)
    openDialog('socials')
  }

  return {
    dialog,
    closeDialog: () => setDialog(null),
    openDialog,
    openAbsence,
    openSocial,
    editingAbsence,
    editingSocial,
    pendingNote,
    pendingAbsence,
    pendingSocial,
    setPendingNote,
    setPendingAbsence,
    setPendingSocial,
  }
}

export type MemberFileDialogsState = ReturnType<typeof useMemberFileDialogs>
