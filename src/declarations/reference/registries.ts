import { createRegistry } from '@/core/lib/registry'
import type { IconName } from '@/declarations/ui/glyphs/icons'
import { AbsenceStatuses } from '@/utils/constants/organisation/absences'
import { AttendeeKinds } from '@/utils/constants/organisation/meetings'
import { EventVisibilities } from '@/utils/constants/organisation/calendar'
import { FunctionKinds } from '@/utils/constants/access/functions'
import { WorkflowPhases, WorkflowScopes } from '@/utils/constants/organisation/workflow'
import type {
  AbsenceStatusName,
  AttendeeKindName,
  EventVisibilityName,
  FunctionKindName,
  WorkflowPhaseName,
  WorkflowScopeName,
} from '@/utils/constants/organisation/workflow'

/**
 * Labelled option
 * @typedef {Object} LabelledOption
 * @property {string} label - Display label
 * @property {string} [accent] - Colour token
 * @property {IconName} [icon] - Glyph
 */

interface LabelledOption {
  label: string
  accent?: string
  icon?: IconName
}

const WORKFLOW_SCOPE_MAP: Record<WorkflowScopeName, LabelledOption> = {
  [WorkflowScopes.Project]: { label: 'Projets' },
  [WorkflowScopes.Task]: { label: 'Tâches' },
  [WorkflowScopes.Meeting]: { label: 'Réunions' },
}

export const WORKFLOW_SCOPE_REGISTRY = createRegistry(WORKFLOW_SCOPE_MAP)

// Declared in flow order
const WORKFLOW_PHASE_MAP: Record<WorkflowPhaseName, LabelledOption> = {
  [WorkflowPhases.Todo]: { label: 'À faire', accent: 'neutral' },
  [WorkflowPhases.Doing]: { label: 'En cours', accent: 'info' },
  [WorkflowPhases.Done]: { label: 'Terminé', accent: 'success' },
}

export const WORKFLOW_PHASE_REGISTRY = createRegistry(WORKFLOW_PHASE_MAP)

const FUNCTION_KIND_MAP: Record<FunctionKindName, LabelledOption & { plural: string }> = {
  [FunctionKinds.Primary]: {
    label: 'Fonction principale',
    plural: 'Fonctions principales',
    accent: 'brand',
  },
  [FunctionKinds.Secondary]: {
    label: 'Fonction secondaire',
    plural: 'Fonctions secondaires',
    accent: 'info',
  },
}

export const FUNCTION_KIND_REGISTRY = createRegistry(FUNCTION_KIND_MAP)

const ATTENDEE_KIND_MAP: Record<AttendeeKindName, LabelledOption> = {
  [AttendeeKinds.Lead]: { label: 'Auditeur principal', accent: 'brand' },
  [AttendeeKinds.Assistant]: { label: 'Assistant', accent: 'info' },
  [AttendeeKinds.Participant]: { label: 'Modérateur participant', accent: 'neutral' },
}

export const ATTENDEE_KIND_REGISTRY = createRegistry(ATTENDEE_KIND_MAP)

const ABSENCE_STATUS_MAP: Record<AbsenceStatusName, LabelledOption> = {
  [AbsenceStatuses.Pending]: { label: 'En attente', accent: 'warning' },
  [AbsenceStatuses.Approved]: { label: 'Validée', accent: 'success' },
  [AbsenceStatuses.Refused]: { label: 'Refusée', accent: 'danger' },
  [AbsenceStatuses.Cancelled]: { label: 'Annulée', accent: 'neutral' },
}

export const ABSENCE_STATUS_REGISTRY = createRegistry(ABSENCE_STATUS_MAP)

const EVENT_VISIBILITY_MAP: Record<EventVisibilityName, LabelledOption> = {
  [EventVisibilities.Everyone]: { label: 'Tout Memora', accent: 'success', icon: 'members' },
  [EventVisibilities.Responsables]: {
    label: 'Administration entière',
    accent: 'warning',
    icon: 'flame',
  },
  [EventVisibilities.Admins]: { label: 'Administrateurs seuls', accent: 'danger', icon: 'crown' },
  [EventVisibilities.Team]: { label: 'Une équipe', accent: 'info', icon: 'teams' },
  [EventVisibilities.Youtuber]: {
    label: 'Toute l’équipe du YouTubeur',
    accent: 'info',
    icon: 'teams',
  },
}

export const EVENT_VISIBILITY_REGISTRY = createRegistry(EVENT_VISIBILITY_MAP)
