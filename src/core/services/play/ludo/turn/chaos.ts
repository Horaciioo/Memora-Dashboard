import type { LudoLine } from '@/core/lib/play/ludo'
import { LUDO_CHAOS } from '@/declarations/play/ludo/chaos'

/**
 * Screen time for chaos lines
 * @param {LudoLine[]} lines - Chaos lines
 * @return {number} - Milliseconds
 */

export const chaosMs = (lines: LudoLine[]): number =>
  lines.filter((line) => line.kind === 'EFFECT').length * LUDO_CHAOS.effectMs +
  lines.filter((line) => line.kind === 'DUEL').length * LUDO_CHAOS.duelMs
