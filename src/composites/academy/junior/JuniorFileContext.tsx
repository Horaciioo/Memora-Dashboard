'use client'

import { useRoutedTab } from '@/core/hooks/interaction/layout/useRoutedTab'
import { createContext, useContext, useState } from 'react'
import type { ModeratingNowView } from '@/types/live/moderation'
import type { ReactNode } from 'react'

import { useComments, type CommentsState } from '@/core/hooks/data/work/useComments'
import { useJuniorFile, type JuniorFileState } from '@/core/hooks/data/academy/useJuniorFile'
import {
  useJuniorActions,
  usePromotionActions,
  type JuniorActions,
  type PromotionActions,
} from '@/core/hooks/data/academy/useParkourActions'
import { API_ROUTES } from '@/core/lib/api/routes'
import { FSI_TABS } from '@/declarations/academy/guides'
import type {
  AcademyReviewView,
  JuniorNoteView,
  JuniorObjectiveView,
  JuniorSkillView,
  JuniorView,
} from '@/types/training/academy'
import type { CourseCard } from '@/types/training/courses'
import type {
  JuniorAbsenceView,
  JuniorLiveView,
  ParkourView,
  PeriodView,
  PimTimeline,
} from '@/types/training/parkour'
import type { CommentView } from '@/types/content/comments'
import type { FieldDefinition } from '@/types/content/forms'

/**
 * Junior file form declarations
 * @typedef {Object} JuniorFields
 */

export interface JuniorFields {
  junior: FieldDefinition[]
  note: FieldDefinition[]
  objective: FieldDefinition[]
  review: FieldDefinition[]
  comment: FieldDefinition[]
}

/**
 * Viewer file actions
 * @typedef {Object} JuniorRights
 */

export interface JuniorRights {
  viewerId: string
  manage: boolean
  // Responsable or above
  lead: boolean
  readLogs: boolean
  writeSkills: boolean
  readNotes: boolean
  writeNotes: boolean
  readObjectives: boolean
  writeObjectives: boolean
  readReviews: boolean
  writeReviews: boolean
  validateReviews: boolean
}

/**
 * Server junior resolution
 * @typedef {Object} JuniorSurroundings
 */

export interface JuniorSurroundings {
  sessionId: string
  sessionTitle: string
  functionName: string
  timeline: PimTimeline
  periods: PeriodView[]
  parkour: ParkourView | null
  lives: JuniorLiveView[]
  courses: CourseCard[]
  absences: JuniorAbsenceView[]
  moderating: ModeratingNowView | null
  // Recruitment session the junior came from
  recruitment: { path: string; name: string } | null
}

/**
 * Initial rows of the file
 * @typedef {Object} JuniorRows
 */

export interface JuniorRows {
  junior: JuniorView
  skills: JuniorSkillView[]
  notes: JuniorNoteView[]
  objectives: JuniorObjectiveView[]
  reviews: AcademyReviewView[]
  comments: CommentView[]
}

/**
 * Form standing open
 * @typedef {'note' | 'objective' | 'review' | 'referent' | null} JuniorDialog
 */

export type JuniorDialog = 'note' | 'objective' | 'review' | 'referent' | null

/**
 * Open check-ins or decisions
 * @typedef {'reviews' | 'decisions' | null} JuniorFlow
 */

export type JuniorFlow = 'reviews' | 'decisions' | null

/**
 * Junior file shared tabs
 * @typedef {Object} JuniorFileContextState
 */

export interface JuniorFileContextState extends JuniorSurroundings {
  file: JuniorFileState
  comments: CommentsState
  actions: JuniorActions
  promotion: PromotionActions
  fields: JuniorFields
  can: JuniorRights
  tab: string
  setTab: (tab: string) => void
  dialog: JuniorDialog
  closeDialog: () => void
  flow: JuniorFlow
  setFlow: (flow: JuniorFlow) => void
  editingNote: JuniorNoteView | null
  editingObjective: JuniorObjectiveView | null
  pendingNote: JuniorNoteView | null
  pendingObjective: JuniorObjectiveView | null
  pendingReview: AcademyReviewView | null
  setPendingNote: (note: JuniorNoteView | null) => void
  setPendingObjective: (objective: JuniorObjectiveView | null) => void
  setPendingReview: (review: AcademyReviewView | null) => void
  noteForm: (note: JuniorNoteView | null) => void
  objectiveForm: (objective: JuniorObjectiveView | null) => void
  reviewForm: () => void
  referentForm: () => void
}

const FileContext = createContext<JuniorFileContextState | null>(null)

/**
 * Open junior file state
 * @return {JuniorFileContextState} - Shared state
 */

export const useJuniorState = (): JuniorFileContextState => {
  const state = useContext(FileContext)
  if (!state) throw new Error('useJuniorState needs a JuniorFileProvider')

  return state
}

export interface JuniorFileProviderProps {
  rows: JuniorRows
  surroundings: JuniorSurroundings
  fields: JuniorFields
  can: JuniorRights
  children: ReactNode
}

/**
 * Junior file state for tabs
 * @param {JuniorRows} rows - Rows resolved server-side
 * @param {JuniorSurroundings} surroundings - Promotion
 * @param {JuniorFields} fields - Declarations of the forms
 * @param {JuniorRights} can - What the viewer may do
 * @param {ReactNode} children - Tabs & drawers
 * @return {JSX.Element}
 */

export const JuniorFileProvider = ({
  rows,
  surroundings,
  fields,
  can,
  children,
}: JuniorFileProviderProps) => {
  const file = useJuniorFile(rows.junior, rows.skills, rows.notes, rows.objectives, rows.reviews)
  const comments = useComments(
    rows.comments,
    API_ROUTES.juniorComments(rows.junior.id),
    API_ROUTES.academyComment
  )
  const actions = useJuniorActions(rows.junior.id)
  const promotion = usePromotionActions(rows.junior.sessionId)
  const { tab = FSI_TABS.informations, setTab } = useRoutedTab('junior')
  const [dialog, setDialog] = useState<JuniorDialog>(null)
  const [flow, setFlow] = useState<JuniorFlow>(null)
  const [editingNote, setEditingNote] = useState<JuniorNoteView | null>(null)
  const [editingObjective, setEditingObjective] = useState<JuniorObjectiveView | null>(null)
  const [pendingNote, setPendingNote] = useState<JuniorNoteView | null>(null)
  const [pendingObjective, setPendingObjective] = useState<JuniorObjectiveView | null>(null)
  const [pendingReview, setPendingReview] = useState<AcademyReviewView | null>(null)

  const open = (next: Exclude<JuniorDialog, null>) => {
    file.clearIssues()
    setDialog(next)
  }

  const state: JuniorFileContextState = {
    ...surroundings,
    file,
    comments,
    actions,
    promotion,
    fields,
    can,
    tab,
    setTab,
    dialog,
    closeDialog: () => setDialog(null),
    flow,
    setFlow,
    editingNote,
    editingObjective,
    pendingNote,
    pendingObjective,
    pendingReview,
    setPendingNote,
    setPendingObjective,
    setPendingReview,
    noteForm: (note) => {
      setEditingNote(note)
      open('note')
    },
    objectiveForm: (objective) => {
      setEditingObjective(objective)
      open('objective')
    },
    reviewForm: () => open('review'),
    referentForm: () => open('referent'),
  }

  return <FileContext.Provider value={state}>{children}</FileContext.Provider>
}
