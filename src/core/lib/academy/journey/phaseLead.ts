import type { ParkourPhase } from '@/core/lib/academy/journey/parkour'
import { PARKOUR_PHASES } from '@/declarations/academy/parkour'
import { formatDay } from '@/utils/format/time/dates'

/**
 * What phase asks of junior circle
 * @param {ParkourPhase} phase - Phase in course
 * @param {number | null} livesNeeded - Lives before the check-in
 * @param {string | null} deadlineAt - ISO end of the 3rd period
 * @return {string} - Sentence ready to read
 */

export const phaseLead = (
  phase: ParkourPhase,
  livesNeeded: number | null,
  deadlineAt: string | Date | null
): string =>
  PARKOUR_PHASES[phase].lead
    .replace('{lives}', String(livesNeeded ?? ''))
    .replace('{deadline}', deadlineAt ? formatDay(deadlineAt) : '')
