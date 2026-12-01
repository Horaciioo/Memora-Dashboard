import type { IconName } from '@/declarations/ui/glyphs/icons'

/**
 * One card of a launch vote
 * @typedef {Object} PlayVoteChoice
 */

export interface PlayVoteChoice {
  key: string
  label: string
  hint: string
  // Glyph on the card
  icon?: IconName
}

// On or off step cards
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
  // Card kept when nobody votes
  initial?: string
  // Table sizes asking this step
  isAsked?: (seated: number) => boolean
}

// Words shared by counting steps
export const ROUNDS_COPY = {
  title: 'Manches',
  lead: 'Combien de manches ?',
  label: (count: number) => `${count} manches`,
  hint: (count: number) => `${count} manches pour désigner le gagnant.`,
}

// Host settings from chosen cards
export type PlayVoteSettings = (
  chosen: Record<string, string>,
  seated: number
) => Record<string, unknown>
