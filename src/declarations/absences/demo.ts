import { AbsenceKinds, AbsenceThemes } from '@/utils/constants/organisation/absences'
import type { AbsenceKindName, AbsenceThemeName } from '@/utils/constants/organisation/workflow'

/**
 * Memora's absence demo step
 * @typedef {Object} AbsenceAutopilot
 * @property {AbsenceKindName} kind - Type picked
 * @property {AbsenceThemeName} theme - Theme picked
 * @property {string} reason - Reason typed letter by letter
 * @property {number} startInDays - Days from today to first day
 * @property {number} extraDays - Days beyond shortest declared absence
 * @property {number} pauseMs - Rest between two gestures
 * @property {number} typingMsPerChar - Time per typed letter
 */

export interface AbsenceAutopilot {
  kind: AbsenceKindName
  theme: AbsenceThemeName
  reason: string
  startInDays: number
  extraDays: number
  pauseMs: number
  typingMsPerChar: number
}

/**
 * Example played in first visit
 * @type {AbsenceAutopilot}
 */

export const ABSENCE_DEMO_SCRIPT: AbsenceAutopilot = {
  kind: AbsenceKinds.Full,
  theme: AbsenceThemes.Classic,
  reason: 'Je pars en vacances au Portugal, connexion presque impossible.',
  startInDays: 3,
  extraDays: 5,
  pauseMs: 1100,
  typingMsPerChar: 45,
}
