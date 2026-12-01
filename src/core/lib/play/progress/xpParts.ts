import { PLAY_SETTINGS } from '@/declarations/play/settings'
import { PlayXpParts } from '@/declarations/play/progress/xp'
import type { PlayXpPartName } from '@/declarations/play/progress/xp'
import { outcomeXp } from '@/core/lib/play/progress/levels'
import { PlayOutcomes } from '@/utils/constants/games/play'
import type { PlayOutcomeName } from '@/utils/constants/games/play'
import type { PlayBoost } from '@/core/lib/play/progress/boost'
import type { PlayXpPart } from '@/types/games/play/endgame'

/**
 * Inputs of the XP a player earns from one game
 * @typedef {Object} XpPartsInput
 * @property {PlayOutcomeName} outcome - Result
 * @property {boolean} isFirstGame - First game on this title
 * @property {boolean} isFirstWin - First win on this title
 * @property {number} winnerFactor - Winner multiplier of the game
 * @property {number} botRatio - Share kept beside bots, 1 without
 * @property {PlayBoost[]} [boosts] - Live boosts of the game
 */

export interface XpPartsInput {
  outcome: PlayOutcomeName
  isFirstGame: boolean
  isFirstWin: boolean
  winnerFactor: number
  botRatio: number
  boosts?: PlayBoost[]
}

/**
 * XP of one game cut into the lines shown at the end, summing to what is paid
 * @param {XpPartsInput} input - Game result
 * @return {PlayXpPart[]} - Lines
 */

export const xpPartsOf = ({
  outcome,
  isFirstGame,
  isFirstWin,
  winnerFactor,
  botRatio,
  boosts = [],
}: XpPartsInput): PlayXpPart[] => {
  const played = outcomeXp(PlayOutcomes.Loss)
  const total = outcomeXp(outcome)
  const parts: PlayXpPart[] = [{ key: PlayXpParts.Played, xp: Math.min(played, total) }]
  if (total > played) {
    parts.push({
      key: outcome === PlayOutcomes.Win ? PlayXpParts.Win : PlayXpParts.Draw,
      xp: total - played,
    })
  }

  // Each factor adds its own share to what is already earned
  let running = total
  const scale = (key: PlayXpPartName, factor: number) => {
    const delta = Math.round(running * factor) - running
    if (!delta) return
    parts.push({ key, xp: delta })
    running += delta
  }
  if (isFirstGame) scale(PlayXpParts.FirstGame, PLAY_SETTINGS.xp.firstGameMultiplier)
  if (outcome === PlayOutcomes.Win) {
    scale(PlayXpParts.Mode, winnerFactor)
    if (isFirstWin) scale(PlayXpParts.FirstWin, 1 + PLAY_SETTINGS.xp.firstWinBonus)
  }
  // Boosts widen what was earned, before the bots cut it
  for (const boost of boosts) scale(boost.key, 1 + boost.percent / 100)
  scale(PlayXpParts.Bots, botRatio)

  return parts
}
