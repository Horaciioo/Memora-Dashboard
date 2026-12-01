import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * One card of a launch vote
 * @typedef {Object} PlayVoteChoice
 */

export interface PlayVoteChoice {
  key: string
  label: string
  hint: string
  // Glyph on the card, a big number when absent
  icon?: IconName
}

// Cards of an on or off step
export const onOff = (on: Omit<PlayVoteChoice, 'key'>, off: Omit<PlayVoteChoice, 'key'>) => [
  { key: 'on', ...on },
  { key: 'off', ...off },
]

/**
 * One step of a launch vote
 * @typedef {Object} PlayVoteStepSpec
 */

export interface PlayVoteStepSpec {
  key: string
  title: string
  lead: string
  choices: PlayVoteChoice[]
  // Card kept when nobody votes, the first by default
  initial?: string
  // Table sizes asking this step, every size by default
  isAsked?: (seated: number) => boolean
}

// Words shared by the steps counting rounds
export const ROUNDS_COPY = {
  title: 'Manches',
  lead: 'Combien de manches ?',
  label: (count: number) => `${count} manches`,
  hint: (count: number) => `${count} manches pour désigner le gagnant.`,
}

// Host settings built from the cards chosen
export type PlayVoteSettings = (
  chosen: Record<string, string>,
  seated: number
) => Record<string, unknown>
